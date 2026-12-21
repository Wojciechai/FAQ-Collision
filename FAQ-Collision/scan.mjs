import fs from "node:fs";
import {pathToFileURL} from "node:url";

const words = s => new Set(s.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);

export function scan(entries, min = 0.6) {
  if (!Number.isFinite(min) || min < 0 || min > 1) throw Error("Invalid threshold");
  const sets = entries.map(e => words(e.question));
  const hits = [];
  for (let i=0; i<entries.length; i++) {
    for (let j=i+1; j<entries.length; j++) {
      const a = entries[i], b = entries[j];
      if (a.answer.trim() === b.answer.trim()) continue;
      const common = [...sets[i]].filter(x => sets[j].has(x)).length;
      const size = sets[i].size + sets[j].size - common;
      if (size && common/size >= min)
        hits.push({left:a.id, right:b.id, score:common/size, answers:[a.answer,b.answer]});
    }
  }
  return hits.sort((a,b) => b.score-a.score);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(scan(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))), null, 2));
