import { copyFileSync } from "node:fs";
copyFileSync("data/seed.json", "data/db.json");
console.log("data/db.json reset from seed.json");
