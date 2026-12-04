import { Code, CodeBlock, CopyButton } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex flex-col gap-4 text-sm">
      <p>
        Filter on <Code>kind:sha256</Code> to see samples only.
      </p>
      <CodeBlock title="upload.sh" copy>
        {`mx upload --visibility group --group analysts samples/*.exe`}
      </CodeBlock>
      <CodeBlock copy>{`{ "verdict": "malicious", "engines": 52 }`}</CodeBlock>
      <div className="flex items-center gap-2 font-mono text-xs">
        44d88612fea8a8f36de82e1278abb02f <CopyButton value="44d88612fea8a8f36de82e1278abb02f" label="Copy hash" />
      </div>
    </div>
  );
}
