import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  useDialogClose,
} from "@cochaviz/site-theme";

function Done() {
  const close = useDialogClose();
  return (
    <Button variant="primary" onClick={close}>
      Done
    </Button>
  );
}

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Show the key</Button>
      </DialogTrigger>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Your new API key</DialogTitle>
          <DialogDescription>Copy it now: it isn't shown again.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <code className="font-mono text-sm break-all">mx_3f9a1c0e7b2d4a6f8e1c3b5d7f9a2c4e</code>
        </DialogBody>
        <DialogFooter>
          <Done />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
