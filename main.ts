import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Crunch Toast

Toast 1 slice of white bread until golden and crisp at the edges. While it is still hot, spread on 1 tbsp smooth peanut butter so it melts into the crumb. Drizzle over 1 tsp honey, then scatter a small handful of crushed salted potato crisps on top. Finish with a pinch of chilli flakes. Sweet, salty, creamy and crunchy — ready in 3 minutes, no pan, no mess.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = `${outputDir}/entry.txt`;
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, RECIPE, "utf8");
// Read back and verify: the file on disk must be byte-identical to the recipe.
const written = readFileSync(entryPath, "utf8");
if (written !== RECIPE) {
  console.error(`entry.txt verification failed: wrote ${RECIPE.length} chars, read back ${written.length}`);
  process.exit(1);
}
