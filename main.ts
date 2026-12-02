import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// One line, one intersection, consequences that come back tomorrow.
const line = "GREENLIGHT — you're the traffic light at one cursed intersection; every crash you allow returns tomorrow as a ghost car still obeying you.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
