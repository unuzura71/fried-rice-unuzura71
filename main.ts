// Fried Rice entry for make.fun bounty
// u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// Writes one complete fried rice recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Deterministic, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN WOK FRIED RICE

SAUCE: 2 tbsp soy, 1 tbsp oyster, 1 tsp kecap manis, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
RICE & FILLINGS: 3 cups cold day-old jasmine rice; 150 g chicken thigh, diced, marinated 10 min in 1 tsp soy + 1 tsp cornstarch; 2 eggs; 1/2 cup peas and carrots; 4 garlic cloves; 3 spring onions, whites and greens apart; 1 tbsp ginger; 1 tbsp chilli crisp; 1 tbsp butter.

METHOD: 1. Wok HIGH till smoking, 1 min. 1 tbsp oil; fry chicken 2 min, browned. Remove. 2. Medium-high, scramble eggs 30 sec, soft. Remove. 3. 1 tbsp oil; fry garlic, ginger, onion whites 30 sec. Add rice, break clumps, spread flat, leave 60 sec to crisp - wok hei. 4. Sauce around the edges, toss 1 min. Fold in chicken, egg, peas and carrots; toss 1 min. Off heat, stir in butter, chilli crisp, onion greens.

VARIATIONS: Prawns, lime, basil; or crispy tofu and mushrooms, fried egg on top.

TIPS: 1) Cold day-old rice only. 2) Never crowd the wok. 3) Sauce around the edges, never on top.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
