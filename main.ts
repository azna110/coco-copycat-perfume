import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Paris Morning — inspired by Coco Mademoiselle (30 ml)
Need: 30 ml spray bottle, dropper, 27 ml perfumer's alcohol.
Base: 3 drops patchouli, 2 vetiver, 6 vanilla, 7 white musk fragrance oil.
Heart: 8 drops May rose, 8 jasmine, 6 lychee fragrance oil.
Top: 12 drops Sicilian orange, 8 bergamot FCF.
1. Add base, then heart, to the bottle; swirl 10 seconds. Dark-to-bright lets patchouli settle under the flowers.
2. Add half the citrus and all the alcohol; cap, shake, rest 48 hours dark, shaking daily.
3. Twist: add reserved citrus last, shake, rest overnight — late citrus keeps the opening sparkling.
Patch-test inner elbow 24 hours; obey suppliers' IFRA limits, avoid eyes/flame, stop if irritated. Inspired-by, not the original.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
