import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

const codeSnippet = `import { AikaClient } from "aika-sdk"

const client = new AikaClient({
  apiKey: process.env.AIKA_API_KEY
})`;

const DeveloperPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="section-padding">
      <div className="container-max grid items-start gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Developer</p>
          <h1 className="text-page mb-5">Call Aika with an OpenAI-compatible client.</h1>
          <p className="mb-8 text-body text-brand-neutral">
            The model API follows the OpenAI request and response shape. Point an existing client at your workspace and use an Aika API key.
          </p>
          <p className="text-meta">Python, Node.js, and any OpenAI-compatible SDK.</p>
        </div>

        <div className="code-block overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <span className="font-mono text-meta">client.ts</span>
            <button type="button" onClick={onCopy} className="inline-flex items-center gap-1 text-meta text-ink">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-body">{codeSnippet}</pre>
        </div>
      </div>
    </main>
  );
};

export default DeveloperPage;
