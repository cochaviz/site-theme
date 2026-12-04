import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Tag } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <div>
          <CardTitle>VirusTotal</CardTitle>
          <CardDescription>Fetched 3 hours ago</CardDescription>
        </div>
        <Tag tone="destructive" solid>
          Malicious
        </Tag>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">52 of 71 engines flag this sample.</CardContent>
      <CardFooter>
        <Button size="sm">Refresh</Button>
        <Button size="sm" variant="ghost">
          Raw response
        </Button>
      </CardFooter>
    </Card>
  );
}
