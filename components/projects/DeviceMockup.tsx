"use client";

import Image from "next/image";

type DeviceMockupProps = {
  src: string;
  alt: string;
  variant: "laptop" | "desktop";
  metric?: string;
  domain?: string;
};

export default function DeviceMockup({
  src,
  alt,
  variant,
  metric,
  domain,
}: DeviceMockupProps) {
  return (
    <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden border-b-2 border-[#18181b] bg-[#ece7db] px-4 pt-5 pb-4">
      {/* Subtle studio dot pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(20, 20, 24, 0.16) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Metric badge in top-right corner of showcase stage */}
      {metric && (
        <span className="font-pixel absolute top-2.5 right-2.5 z-10 border-2 border-[#18181b] bg-[#ffb000] px-2 py-1 text-[0.48rem] text-[#111114] shadow-[2px_2px_0_0_#18181b]">
          {metric}
        </span>
      )}

      {variant === "laptop" ? (
        <div className="relative z-[1] flex w-[88%] flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          {/* Laptop Lid / Screen */}
          <div className="w-full rounded-t-[6px] border-2 border-[#18181b] bg-[#1d1d24] p-1.5 shadow-[4px_4px_0_0_#18181b]">
            {/* Top bezel camera + mini retro address bar */}
            <div className="mb-1 flex items-center justify-between px-1">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f56]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffb000]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#4dff88]" />
              </div>
              {domain ? (
                <span className="font-term max-w-[140px] truncate text-[11px] leading-none text-[#a1a1aa]">
                  {domain}
                </span>
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-[#3f3f4d]" />
              )}
              <span className="w-4" />
            </div>

            {/* Viewport screen — exact 16:9 aspect-video + object-contain so zero text is ever cropped */}
            <div className="relative aspect-video w-full overflow-hidden border border-[#111114] bg-[#0b0b0d]">
              <Image
                src={src}
                alt={alt}
                fill
                unoptimized
                className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Laptop metallic base + center thumb notch */}
          <div className="relative h-2.5 w-[108%] rounded-b-[4px] border-2 border-t-0 border-[#18181b] bg-[#d4cfc2] shadow-[4px_4px_0_0_#18181b]">
            <span className="absolute top-0 left-1/2 h-1 w-10 -translate-x-1/2 rounded-b-sm bg-[#8a867c]" />
          </div>
        </div>
      ) : (
        <div className="relative z-[1] flex w-[84%] flex-col items-center transition-transform duration-300 group-hover:-translate-y-1">
          {/* Desktop PC Monitor Bezel */}
          <div className="w-full rounded-[4px] border-2 border-[#18181b] bg-[#1d1d24] p-1.5 pb-2 shadow-[4px_4px_0_0_#18181b]">
            {/* Viewport screen — exact 16:9 aspect-video + object-contain so zero text is ever cropped */}
            <div className="relative aspect-video w-full overflow-hidden border border-[#111114] bg-[#0b0b0d]">
              <Image
                src={src}
                alt={alt}
                fill
                unoptimized
                className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            {/* Bottom monitor chin with power LED */}
            <div className="mt-1.5 flex items-center justify-between px-1.5">
              <span className="font-pixel text-[0.3rem] tracking-widest text-[#71717a]">
                ENSOR.CRT
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#4dff88] shadow-[0_0_4px_#4dff88]" />
            </div>
          </div>

          {/* Monitor neck stand */}
          <div className="h-3 w-7 border-x-2 border-[#18181b] bg-[#c7c1b3]" />

          {/* Monitor base foot */}
          <div className="h-2 w-20 rounded-t-[2px] border-2 border-[#18181b] bg-[#d4cfc2] shadow-[3px_3px_0_0_#18181b]" />
        </div>
      )}
    </div>
  );
}
