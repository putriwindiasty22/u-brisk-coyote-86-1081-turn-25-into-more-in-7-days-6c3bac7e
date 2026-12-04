import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Buy five $5 thrift-store jackets at Goodwill today, wash them and list each at $15 on Facebook Marketplace within 24 hours, target $75 by day 7; if none sells by day 3, cut to $10 and relist on eBay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
