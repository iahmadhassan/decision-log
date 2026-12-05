import { Children, isValidElement, useEffect, useId, useRef, useState, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import caseStudyMarkdown from "../content/case-study.md?raw";
import "./case-study.css";

type MarkdownCodeProps = {
  children?: ReactNode;
  className?: string;
};

type Mermaid = typeof import("mermaid")["default"];

let mermaidPromise: Promise<Mermaid> | undefined;
let nextDiagramId = 0;

function loadMermaid() {
  mermaidPromise ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "neutral",
      themeVariables: {
        fontFamily: '"Instrument Sans", sans-serif',
      },
    });
    return mermaid;
  });

  return mermaidPromise;
}

function MermaidDiagram({ chart }: { chart: string }) {
  const diagramRef = useRef<HTMLDivElement>(null);
  const reactId = useId().replace(/:/g, "");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    const diagramId = `case-study-${reactId}-${++nextDiagramId}`;
    setStatus("loading");

    loadMermaid()
      .then(async (mermaid) => {
        const { svg, bindFunctions } = await mermaid.render(diagramId, chart);
        if (cancelled || !diagramRef.current) return;

        diagramRef.current.innerHTML = svg;
        bindFunctions?.(diagramRef.current);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.error("Could not render the case-study Mermaid diagram.", error);
        setStatus("error");
      });

    return () => {
      cancelled = true;
      diagramRef.current?.replaceChildren();
    };
  }, [chart, reactId]);

  return (
    <figure className="case-study-diagram">
      {status === "error" ? (
        <div role="alert">
          <p>Couldn’t render this diagram. Check its Mermaid syntax.</p>
          <pre className="case-study-code-block">
            <code>{chart}</code>
          </pre>
        </div>
      ) : (
        <div
          ref={diagramRef}
          className="case-study-diagram-canvas"
          role="img"
          aria-label="Architecture diagram"
          aria-busy={status === "loading"}
        />
      )}
    </figure>
  );
}

const markdownComponents: Components = {
  pre({ children }) {
    const code = Children.toArray(children).find((child) =>
      isValidElement<MarkdownCodeProps>(child),
    );

    if (code && isValidElement<MarkdownCodeProps>(code)) {
      const language = /(?:^|\s)language-(\S+)/.exec(code.props.className ?? "")?.[1];
      if (language === "mermaid") {
        return (
          <MermaidDiagram
            chart={String(code.props.children ?? "").replace(/\n$/, "")}
          />
        );
      }
    }

    return <pre className="case-study-code-block">{children}</pre>;
  },
};

export default function CaseStudyPage({
  onNavigateHome,
}: {
  onNavigateHome: (href?: string) => void;
}) {
  return (
    <main className="case-study-page">
      <nav className="case-study-nav" aria-label="Case study navigation">
        <a
          href="#top"
          className="case-study-home-link"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome("#top");
          }}
        >
          <span aria-hidden="true">←</span> Decision Log
        </a>
        <span className="case-study-nav-label">Case study</span>
      </nav>

      <article className="case-study-article">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {caseStudyMarkdown}
        </ReactMarkdown>
      </article>
    </main>
  );
}
