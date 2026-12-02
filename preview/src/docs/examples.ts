import type { ComponentType } from "react";

// Every demo is a file in src/examples: rendered as is, and its source shown verbatim.
const modules = import.meta.glob<{ default: ComponentType }>("../examples/*.tsx", { eager: true });
const sources = import.meta.glob<string>("../examples/*.tsx", { eager: true, query: "?raw", import: "default" });

export function getExample(file: string) {
  const key = `../examples/${file}.tsx`;
  const mod = modules[key];
  if (!mod) throw new Error(`No example src/examples/${file}.tsx`);
  return { Component: mod.default, source: sources[key].trimEnd() };
}
