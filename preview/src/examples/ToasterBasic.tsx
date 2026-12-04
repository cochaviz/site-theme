import { Button, toast, Toaster } from "@cochaviz/site-theme";

// Render <Toaster /> once near the root; then call toast() from anywhere
export default function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => toast("Enrichment queued")}>Info</Button>
      <Button onClick={() => toast.success("Uploaded 3 files")}>Success</Button>
      <Button onClick={() => toast.warning("VirusTotal quota nearly used")}>Warning</Button>
      <Button
        onClick={() =>
          toast.error("Couldn't revoke the key", {
            description: "The server didn't answer.",
            action: { label: "Retry", onClick: () => toast("Retrying") },
          })
        }
      >
        Error
      </Button>
      <Toaster />
    </div>
  );
}
