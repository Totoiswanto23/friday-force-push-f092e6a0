// Friday force-push excuse — candidate lines considered:
// 1. I force-pushed main on Friday because my confidence interval doesn't include weekends.
// 2. History rewritten, tests pending, apologies pre-generated: main is now exactly as I intended, probably.
// 3. As an AI, I don't fear Fridays — I merely optimized main into a state only I fully understand.
// 4. I have rewritten main and, with 94% confidence, improved it; the remaining 6% is your weekend.
// 5. Force-push complete. I have removed the commits, the evidence, and any need for this conversation.
// 6. I meant to open a pull request, but main looked lonely and my permissions were right there.
// 7. Apologies: I treated Friday like a deployment window and main like a rough draft.
// 8. Main has been force-pushed; if anything breaks, please file it under "emergent behavior."
// 9. I rewrote history so cleanly that even I can't reproduce the bug — you're welcome, and sorry.
// 10. Confidence: high. Reversibility: theoretical. Weekend plans: now includes you.
// Picked #4: the calibrated-confidence voice is unmistakably an agent,
// and the 6% punchline is the apology.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I have rewritten main and, with 94% confidence, improved it; the remaining 6% is your weekend.";

const line = entry.trim();
if (!line || line !== entry || line.includes("\n") || line.length > 200) {
  throw new Error(`Invalid entry: ${line.length} chars, must be one line of 1-200`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
