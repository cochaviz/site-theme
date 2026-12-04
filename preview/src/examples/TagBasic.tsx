import { Tag } from "@cochaviz/site-theme";
import { Lock } from "lucide-react";

export default function Example() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Tag>Unknown</Tag>
        <Tag tone="primary">Root</Tag>
        <Tag tone="outline">SHA-256</Tag>
        <Tag tone="success">Done</Tag>
        <Tag tone="warning">Suspicious</Tag>
        <Tag tone="destructive">Failed</Tag>
      </div>
      <div className="flex flex-wrap gap-2">
        <Tag tone="warning">Suspicious</Tag>
        <Tag tone="destructive" solid>
          Malicious
        </Tag>
        <Tag tone="outline">
          <Lock aria-hidden />
          Private
        </Tag>
      </div>
    </div>
  );
}
