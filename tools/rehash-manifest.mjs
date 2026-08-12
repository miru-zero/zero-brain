// re-hash ทุกไฟล์ .md ใน brain แล้วอัพเดต sha256 ใน .kb/manifest.jsonl + audit
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { homedir } from 'node:os';

// portable: argv[2] > ZERO_BRAIN_ROOT > ~/.zero/brain
const ROOT = process.argv[2] ?? process.env.ZERO_BRAIN_ROOT ?? path.join(homedir(), '.zero', 'brain');
const KB = path.join(ROOT, '.kb');
const now = new Date().toISOString();

const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

const lines = fs.readFileSync(path.join(KB, 'manifest.jsonl'), 'utf8').split('\n').filter(Boolean);
// dedupe ด้วย id — เก็บ record ที่ updated ล่าสุด (manifest เคยปน record ซ้ำจากหลาย tool ที่ append โดยไม่แทนที่)
const byId = new Map();
for (const l of lines) {
  const rec = JSON.parse(l);
  const prev = byId.get(rec.id);
  if (!prev || String(rec.updated ?? '') >= String(prev.updated ?? '')) byId.set(rec.id, l);
}
const deduped = [...byId.values()];
let updated = 0, missing = 0;
const out = deduped.map((l) => {
  const rec = JSON.parse(l);
  const fp = path.join(ROOT, rec.path);
  if (!fs.existsSync(fp)) { missing++; return l; }
  const h = sha(fp);
  if (h !== rec.sha256) {
    updated++;
    return JSON.stringify({ ...rec, sha256: h, updated: now });
  }
  return l;
});

const tmp = path.join(KB, 'manifest.jsonl.tmp');
fs.writeFileSync(tmp, out.join('\n') + '\n');
fs.renameSync(tmp, path.join(KB, 'manifest.jsonl'));

const audit = { ts: now, actor: 'miru-kimi-work', action: 'brain_rehash_manifest', target: '.kb/manifest.jsonl', detail: process.argv[3] ?? `re-hashed manifest (${updated} records updated, ${missing} missing files)` };
fs.appendFileSync(path.join(KB, 'audit.jsonl'), JSON.stringify(audit) + '\n');
console.log(JSON.stringify({ manifest_records: lines.length, dedup_removed: lines.length - deduped.length, updated, missing }, null, 2));
