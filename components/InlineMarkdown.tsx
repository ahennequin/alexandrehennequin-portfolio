import Link from "next/link";
import ReactMarkdown from "react-markdown";

export default function InlineMarkdown({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => <>{children}</>,
        code: ({ children }) => (
          <code className="break-all font-mono text-sm text-ink">{children}</code>
        ),
        a: ({ href = "", children }) => (
          <Link href={href} className="text-signal hover:underline">
            {children}
          </Link>
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
