import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import FadeContent from '@/components/FadeContent';

interface MarkdownViewerProps {
  content: string;
  filePath: string;
}

export default function MarkdownViewer({ content, filePath }: MarkdownViewerProps) {
  return (
    <FadeContent
      key={filePath}
      triggerKey={filePath}
      blur={true}
      duration={0.5}
      className="w-full max-w-4xl mx-auto px-8 py-10"
    >
      <article className="prose prose-invert prose-neutral max-w-none prose-headings:font-semibold prose-headings:text-neutral-100 prose-p:text-neutral-300 prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline prose-strong:text-neutral-200 prose-code:text-neutral-200 prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[#1a1a1a] prose-pre:border prose-pre:border-white/10 prose-table:text-sm prose-th:text-neutral-200 prose-th:border-white/10 prose-td:border-white/10 prose-hr:border-white/10 prose-blockquote:border-l-neutral-600 prose-blockquote:text-neutral-400 prose-li:text-neutral-300 prose-li:marker:text-neutral-500">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
          {content}
        </ReactMarkdown>
      </article>
    </FadeContent>
  );
}
