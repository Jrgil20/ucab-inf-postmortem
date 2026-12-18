import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

interface MarkdownViewProps {
  source: string;
}

/**
 * El título del documento ya se muestra en el PageHeader de la página;
 * se retira el primer H1 del Markdown para no duplicar el encabezado principal.
 */
function stripLeadingTitle(source: string): string {
  return source.replace(/^\s*#\s+[^\r\n]+\r?\n+/, "");
}

export function MarkdownView({ source }: MarkdownViewProps) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          table: ({ children }) => (
            <div className="table-scroll">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {stripLeadingTitle(source)}
      </ReactMarkdown>
    </div>
  );
}
