import { useState } from "react";
import { FileDropZone } from "@cochaviz/site-theme";

export default function Example() {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <div className="flex flex-col gap-3">
      <FileDropZone
        accept=".zip,.7z"
        hint="Zip or 7z archives"
        onFiles={(f) => setFiles(f.map((x) => x.name))}
        onReject={(f) => setFiles(f.map((x) => `rejected: ${x.name}`))}
      />
      {files.length > 0 && <p className="font-mono text-xs text-muted-foreground">{files.join(", ")}</p>}
    </div>
  );
}
