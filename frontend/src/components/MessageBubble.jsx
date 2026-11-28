import Markdown from 'react-markdown'

const markdownComponents = {
  p: ({ children }) => (
    <p className="font-body text-body-md leading-relaxed text-pretty wrap-anywhere">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-light-on-surface">{children}</strong>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md leading-relaxed">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-5 flex flex-col gap-1.5 font-body text-body-md leading-relaxed">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="font-body text-body-md text-pretty wrap-anywhere">{children}</li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline text-light-primary hover:text-light-primary-container wrap-anywhere focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
    >
      {children}
    </a>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto max-w-full rounded-xl bg-light-surface-container p-3 font-mono text-mono-md">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="font-mono text-mono-md bg-light-surface-container px-1.5 py-0.5 rounded-sm wrap-anywhere">
      {children}
    </code>
  ),
}

// Modern AI chat message row
export default function MessageBubble({ message }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end w-full">
        <div className="max-w-[82%] sm:max-w-[72%] bg-light-primary text-light-on-primary rounded-2xl rounded-br-md px-4 py-2.5 shadow-sm min-w-0">
          <p className="font-body text-body-md leading-relaxed text-pretty whitespace-pre-wrap wrap-anywhere">
            {message.content}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3.5 w-full min-w-0">
      <div className="w-8 h-8 rounded-lg bg-light-primary-tint border border-light-outline-variant/80 flex items-center justify-center shrink-0 mt-0.5">
        <span
          className="material-symbols-outlined text-[17px] text-light-primary"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          school
        </span>
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-2.5 pt-0.5 text-light-on-surface">
        <Markdown components={markdownComponents}>{message.content}</Markdown>
      </div>
    </div>
  )
}
