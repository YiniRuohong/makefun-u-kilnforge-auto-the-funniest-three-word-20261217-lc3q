import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;
const DEFAULT_OUTPUT = "/output/entry.txt";

export function validateEntry(text: string): string {
  const length = text.length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(`entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

function assertSentence(text: string): void {
  const length = text.length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(`sentence must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("sentence must not end with whitespace");
  }
}

async function main(): Promise<void> {
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? DEFAULT_OUTPUT);
  assertSentence(SENTENCE);
  const entry = validateEntry(SENTENCE);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${entry}\n`, "utf8");
  console.log(entry.length);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  await main();
}