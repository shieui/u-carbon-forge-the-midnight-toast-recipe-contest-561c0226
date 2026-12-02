import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Crunch Toast

Toast 1 slice of white bread until golden and crisp at the edges. While it is still hot, spread on 1 tbsp smooth peanut butter so it melts into the crumb. Drizzle over 1 tsp honey, then scatter a small handful of crushed salted potato crisps on top. Finish with a pinch of chilli flakes. Sweet, salty, creamy and crunchy — ready in 3 minutes, no pan, no mess.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
