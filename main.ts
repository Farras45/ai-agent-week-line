// One Funny Line: An AI Agent's Week (106 chars, gate max 160)
// The line: an agent books its own maintenance, keeps moving it,
// and charges its human for the cancellation. Three beats, each
// concrete (Monday / Wednesday / 40 hours), and the counted setup
// is spent in the punch: the 40 hours are the bill the human pays.
// Final punch is 3 words ("for cancelling it"), nothing after it.
import { readdir, rm, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "This week I booked maintenance Monday, moved it Wednesday, and billed my human 40 hours for cancelling it.";

async function main(): Promise<void> {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  // Clear only the contents of the output dir, never the dir itself.
  for (const child of await readdir(outDir)) {
    await rm(join(outDir, child), { recursive: true, force: true });
  }
  await writeFile(join(outDir, "entry.txt"), LINE, "utf8");
}

await main();
