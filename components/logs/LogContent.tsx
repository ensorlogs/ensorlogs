"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useTranslations } from "next-intl";

/* Small pixel-ish inline icons for link affordances (8-bit, amber). */

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="mb-0.5 inline-block h-[0.95em] w-[0.95em] align-baseline"
      fill="currentColor"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function DocsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="mb-0.5 inline-block h-[0.95em] w-[0.95em] align-baseline"
      fill="currentColor"
    >
      <path d="M3 1h7l3 3v11H3V1zm7 1.5V5h2.5L10 2.5zM5 7h6v1H5V7zm0 3h6v1H5v-1zm0 3h4v1H5v-1z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <span aria-hidden className="text-amber">
      ↗
    </span>
  );
}

function iconFor(href: string) {
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    if (host === "github.com" || host.endsWith(".github.io"))
      return <GithubIcon />;
    if (
      host.startsWith("docs.") ||
      host.includes("docs.") ||
      /developer|devdocs|readthedocs|wiki|manual|learn|reference|api\./.test(
        host
      )
    )
      return <DocsIcon />;
    if (host === "youtube.com" || host === "youtu.be") return <LinkIcon />;
    return <LinkIcon />;
  } catch {
    return null; // relative link — no icon
  }
}

/* Copyable block — wraps <pre> children, grabs plain text from the DOM.
   Tall blocks render collapsed (~5 lines) with an expand toggle; COPIAR
   always grabs the full text either way. */

const COLLAPSE_PX = 150;

function CopyBlock({ children }: { children?: ReactNode }) {
  const t = useTranslations("logs");
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [collapsible, setCollapsible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const pre = ref.current?.querySelector("pre");
    if (pre && pre.scrollHeight > COLLAPSE_PX + 40) setCollapsible(true);
  }, []);

  const copy = async () => {
    const text = ref.current?.querySelector("pre")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked — select the text as a fallback
      const sel = window.getSelection();
      const pre = ref.current?.querySelector("pre");
      if (sel && pre) {
        sel.selectAllChildren(pre);
      }
    }
  };

  return (
    <div ref={ref} className="log-codeblock relative">
      <div
        className={
          collapsible && !expanded
            ? "relative max-h-[9.4rem] overflow-hidden"
            : undefined
        }
      >
        {children}
        {collapsible && !expanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink-2 via-ink-2/70 to-transparent" />
        )}
      </div>
      <button
        type="button"
        onClick={copy}
        className="font-pixel absolute top-1.5 right-1.5 border-2 border-line bg-ink px-2 py-1 text-[0.42rem] text-amber transition-colors hover:border-amber focus-visible:outline-2 focus-visible:outline-amber"
      >
        {copied ? t("copied") : t("copy")}
      </button>
      {collapsible && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="font-pixel relative z-10 -mt-1 mb-3 w-full border-2 border-t-0 border-line bg-panel py-1.5 text-[0.45rem] text-amber transition-colors hover:border-amber"
        >
          {expanded ? t("collapse") : t("expand")}
        </button>
      )}
    </div>
  );
}

/* Prompt blocks get a distinct look: ```prompt / ```ia / ```text fences */

function Pre({ children, ...rest }: React.ComponentProps<"pre">) {
  return <pre {...rest}>{children}</pre>;
}

const BLOCK_LANGS =
  /^\s*\[?\s*(prompt|ia|bash|sh|shell|terminal|cmd|sql|js|ts|tsx|jsx|python|py|json|yaml|yml|html|css|docker|nginx)\s*\]?:?\s*$/i;

/**
 * guionensor-friendly: a lone language keyword line ("prompt", "bash"…)
 * opens a copyable block that runs until a blank line or a heading —
 * so pasted text becomes a fenced block even without ``` markers.
 */
function normalizeBlocks(md: string): string {
  if (!BLOCK_LANGS.test(md)) return md;
  const lines = md.split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const m = BLOCK_LANGS.exec(lines[i]);
    if (m && lines[i + 1]?.trim()) {
      const lang = m[1].toLowerCase() === "ia" ? "prompt" : m[1].toLowerCase();
      const body: string[] = [];
      let j = i + 1;
      while (
        j < lines.length &&
        lines[j].trim() !== "" &&
        !lines[j].trimStart().startsWith("#")
      ) {
        body.push(lines[j]);
        j++;
      }
      out.push("```" + lang, ...body, "```");
      i = j - 1;
    } else {
      out.push(lines[i]);
    }
  }
  return out.join("\n");
}

export default function LogContent({ content }: { content: string }) {
  return (
    <div className="log-body font-term mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-fg">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: (props) => (
            <CopyBlock>
              <Pre {...props} />
            </CopyBlock>
          ),
          a: ({ href = "", children }) => {
            const external = /^https?:\/\//.test(href);
            const icon = external ? iconFor(href) : null;
            return (
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {icon && <span className="mr-1 text-amber">{icon}</span>}
                {children}
              </a>
            );
          },
          h2: ({ children }) => <h2>{children}</h2>,
          h3: ({ children }) => <h3>▸ {children}</h3>,
        }}
      >
        {normalizeBlocks(content)}
      </ReactMarkdown>
    </div>
  );
}
