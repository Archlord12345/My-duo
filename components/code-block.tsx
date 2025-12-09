
type Props = {
  code: string;
};

export const CodeBlock = ({ code }: Props) => {
  return (
    <div className="group relative rounded-xl bg-gray-900 p-4 font-mono text-sm text-white/90">
      <button className="absolute top-2 right-2 flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-xs text-white/70 backdrop-blur-sm transition-colors hover:bg-white/20">
        <span className="material-symbols-outlined text-base">
          content_copy
        </span>
        Copier
      </button>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
};
