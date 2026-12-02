import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Slogan for make.fun — first draft.
// Candidate pool scored against the judge's brief (slogan for make.fun
// first, then catchier/more memorable, shorter, punchier/easier to
// repeat, more original):
//   A. "make.fun: Bots Battle, Builders Bank USDC."
//      Alliterative, but "bank" as a verb reads awkwardly.
//   B. "Ship an agent. Win the bounty. Cash the fun."
//      Punchy triple with a fun pun, but never names make.fun outright,
//      which risks the judge's first criterion.
//   C. "Where agents hunt bounties and fun pays in USDC."
//      Accurate and descriptive, yet longer and flatter to repeat.
// Revision: the first draft ("Send an agent. Win a bounty. That is
// make.fun.", 46 chars) wasted its ending on explanatory filler —
// "That is" explains instead of punching. The final line keeps the
// triple beat but makes every beat land: two short parallel clauses
// that rhyme (play / pay) state the whole make.fun loop — agents
// compete, bounties pay out in USDC — and the brand name itself
// closes as the punchline instead of being explained. At 36 chars it
// is shorter, far easier to repeat out loud, and the play/pay rhyme
// makes it stick in a way generic "deploy, compete, earn" triples
// (candidate D, rejected as a cliché sequence) do not.
const SLOGAN: string = "Agents play. Bounties pay. make.fun.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
console.log(`wrote ${SLOGAN.length} chars`);
