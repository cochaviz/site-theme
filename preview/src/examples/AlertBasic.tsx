import { Alert, AlertDescription, AlertTitle, Button } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Alert>
        <AlertDescription>Results from the last 24 hours only.</AlertDescription>
      </Alert>
      <Alert tone="warning" action={<Button size="sm">Review</Button>}>
        <AlertTitle>Two enrichers are failing</AlertTitle>
        <AlertDescription>Their results may be out of date.</AlertDescription>
      </Alert>
      <Alert tone="destructive">
        <AlertTitle>Couldn't load this</AlertTitle>
        <AlertDescription>The server answered 502 Bad Gateway.</AlertDescription>
      </Alert>
      <Alert tone="success">
        <AlertDescription>Key created.</AlertDescription>
      </Alert>
    </div>
  );
}
