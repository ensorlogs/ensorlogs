import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

// Coordinates measured on page 3 (index 2) of acuerdo-trabajo.pdf.
// pdf-lib origin is bottom-left; pymupdf reported top-left → y = 792 - yTop.
const PAGE_H = 792;
const X = 333;
const FIELD_Y_TOP = { nombre: 177.8, telefono: 228.8, firma: 279.8 };

export type SignedAgreementData = {
  name: string;
  email: string;
  phone: string;
  signaturePngBase64?: string;
  signDateLabel: string;
};

export async function buildSignedAgreementPdf(
  templateBytes: Uint8Array,
  data: SignedAgreementData
): Promise<Uint8Array> {
  const doc = await PDFDocument.load(templateBytes);
  const page = doc.getPage(2); // signature block lives on page 3
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.12, 0.15, 0.2);

  const baseline = (lineYTop: number) => PAGE_H - lineYTop + 9;

  // Nombre — include email so the signed copy carries the client's contact
  page.drawText(`${data.name} — ${data.email}`, {
    x: X,
    y: baseline(FIELD_Y_TOP.nombre),
    size: 10.5,
    font: bold,
    color: ink,
  });

  // Teléfono
  page.drawText(data.phone, {
    x: X,
    y: baseline(FIELD_Y_TOP.telefono),
    size: 10.5,
    font,
    color: ink,
  });

  // Firma — PNG drawn just above the Firma line
  if (data.signaturePngBase64) {
    try {
      const png = Uint8Array.from(atob(data.signaturePngBase64), (c) =>
        c.charCodeAt(0)
      );
      const img = await doc.embedPng(png);
      const lineBottomY = PAGE_H - FIELD_Y_TOP.firma;
      const h = 26;
      const w = (img.width / img.height) * h;
      page.drawImage(img, {
        x: X,
        y: lineBottomY + 4,
        width: w,
        height: h,
      });
    } catch {
      // signature image failed — name/date still stamp the document
    }
  }

  // Fecha de firma — automática, sellada dentro de la casilla del cliente
  page.drawText(`Firmado el ${data.signDateLabel}`, {
    x: X,
    y: 472,
    size: 8,
    font,
    color: rgb(0.4, 0.43, 0.48),
  });

  return doc.save();
}
