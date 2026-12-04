import { Tabs, TabsContent, TabsList, TabsTrigger } from "@cochaviz/site-theme";

export default function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="relations">Relations</TabsTrigger>
        <TabsTrigger value="raw">Raw</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-sm">What is known about it.</TabsContent>
      <TabsContent value="relations" className="text-sm">What it is connected to.</TabsContent>
      <TabsContent value="raw" className="text-sm">The data as stored.</TabsContent>
    </Tabs>
  );
}
