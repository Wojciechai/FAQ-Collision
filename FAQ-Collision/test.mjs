import assert from "node:assert/strict";
import {scan} from "./scan.mjs";
import fs from "node:fs";
const faq = JSON.parse(fs.readFileSync("faq.json","utf8"));
assert.equal(scan(faq).length,1);
assert.equal(scan(faq)[0].score,0.8);
assert.equal(scan(faq,0.9).length,0);
assert.equal(scan([faq[0],faq[0]]).length,0);
