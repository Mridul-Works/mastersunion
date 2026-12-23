(async () => {
  await new Promise(r => setTimeout(r, 2500));
  const W = innerWidth;
  const get = async (p) => (await fetch('/__port-tmp/' + p, { cache: 'no-store' })).text();
  const data = JSON.parse(await get(`hits-${W}.json`));
  const keyLines = (await get(`keys-${W}.txt`)).trim().split('\n');
  const KEEP = new Set((await get('keep.txt')).split(/\r?\n/).filter(Boolean));
  const ROOTSEL = 'main section, footer.site-footer, header.union-top-bar, header.homepage-tablet-nav, .quick-links, .student-chat-surface';
  const elementKeys = () => { const roots = [...document.querySelectorAll(ROOTSEL)]; const list = []; const seen = new Set(); roots.forEach((r, ri) => { const id = (r.id || 'root') + ri; [r, ...r.querySelectorAll('*')].forEach((e, i) => { if (!seen.has(e)) { seen.add(e); list.push([e, id + '@' + i]); } }); }); const main = document.querySelector('main'); let j = 0; [main, ...main.querySelectorAll('*')].forEach(e => { if (!e.closest(ROOTSEL)) list.push([e, 'shell@' + j]); j += e.closest(ROOTSEL) ? 0 : 1; }); return list; };
  const keyed = elementKeys(); const byKey = new Map(keyed.map(([e, k]) => [k, e]));
  const expected = new Map(keyLines.map(l => { const [a, b, t] = l.split('@'); return [a + '@' + b, t]; }));
  const bad = new Set(); for (const [k, t] of expected) { const e = byKey.get(k); if (!e || e.tagName.toLowerCase() !== t) bad.add(k); }
  const order = new Map(); let gi = 0;
  const walk = (list, conds) => { for (const r of list) { if (r instanceof CSSLayerBlockRule) continue; if (r instanceof CSSStyleRule) order.set(conds.join('|') + '§' + r.style.cssText + '§' + r.selectorText, gi++); else if (r.cssRules) { let c = null; if (r instanceof CSSMediaRule) c = '@media ' + r.conditionText; else if (r instanceof CSSSupportsRule) c = '@supports ' + r.conditionText; walk(r.cssRules, c ? [...conds, c] : conds); } } };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules, []); } catch {} }
  const findOrder = (h) => { const pre = h.conds.join('|') + '§' + h.css + '§'; for (const [k, v] of order) if (k.startsWith(pre) && k.includes(h.part)) return v; return -1; };
  const util = 'absolute bg-white border-black border-t brightness-0 fixed flex-wrap font-display font-mono font-serif gap-10 gap-3 gap-5 grid group invert mt-16 mx-auto p-6 pt-10 py-4 py-6 relative rounded-2xl rounded-full rounded-xl snap-x sr-only text-black text-sm text-xs max-w-6xl max-w-7xl max-w-3xl'.split(' ');
  const escU = (u) => u.replace(/[^a-zA-Z0-9_-]/g, m => '\\' + m);
  const utilSrc = '\\.(?:' + util.map(u => escU(u).replace(/[\\.*+?^${}()|[\]]/g, '\\$&')).join('|') + ')(?![\\w-])';
  const ATTR = /\[class[*^$|~]?=(?:"[^"]*"|'[^']*'|[^\]]*)\]/g;
  const isPattern = (s) => /\[class/.test(s) || new RegExp(utilSrc).test(s);
  const group = (s, st) => { let d = 0, k = st; for (; k < s.length; k++) { if (s[k] === '(') d++; else if (s[k] === ')') { d--; if (d === 0) break; } } return k; };
  const dropNots = (s) => { let out = s, m, re = /:not\(/g; while ((m = re.exec(out))) { const end = group(out, m.index + 4); const g = out.slice(m.index, end + 1); if (/\.|\[class/.test(g.slice(5, -1).replace(/\[role[^\]]*\]/g, ''))) { out = out.slice(0, m.index) + out.slice(end + 1); re.lastIndex = m.index; } } return out; };
  const stripPos = (s) => { let out = s, changed = true; while (changed) { changed = false; const re = /:(is|where)\(/g; let m; while ((m = re.exec(out))) { const end = group(out, m.index + m[0].length - 1); const g = out.slice(m.index, end + 1); if (isPattern(g)) { out = out.slice(0, m.index) + out.slice(end + 1); changed = true; break; } } } return out.replace(ATTR, '').replace(new RegExp(utilSrc, 'g'), ''); };
  const compounds = (sel) => { const out = []; let cur = '', d = 0, q = null; for (let i = 0; i < sel.length; i++) { const ch = sel[i]; if (q) { cur += ch; if (ch === q) q = null; continue; } if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; } if (ch === '(' || ch === '[') d++; if (ch === ')' || ch === ']') d--; if (d === 0 && /[\s>+~]/.test(ch)) { let comb = ''; while (i < sel.length && /[\s>+~]/.test(sel[i])) { comb += sel[i]; i++; } i--; if (cur) { out.push(cur); cur = ''; } out.push(comb.trim() ? ' ' + comb.trim() + ' ' : ' '); continue; } cur += ch; } if (cur) out.push(cur); return out; };
  const LIB = /^(group|peer)(\/|$)|^lucide($|-)|^ui-/;
  const myCls = (e) => (e?.getAttribute('class') || '').split(/\s+/).filter(c => c && !KEEP.has(c) && !LIB.test(c))[0];
  const rules = new Map(); const manual = []; const unresolved = []; let still = 0, viaParent = 0;
  const add = (h, sel) => { const o = findOrder(h); const id = o + '§' + h.conds.join('|') + '§' + h.css; if (!rules.has(id)) rules.set(id, { order: o, conds: h.conds, css: h.css, sels: new Set() }); rules.get(id).sels.add(sel); };
  for (const h of data.hits) {
    if (bad.has(h.key)) { unresolved.push(h.key + ' (dom drift)'); continue; }
    const e = byKey.get(h.key);
    const parts = compounds(h.part); const si = parts.length - 1;
    if (!isPattern(dropNots(h.part))) { still++; continue; }
    const anc = parts.slice(0, si);
    const ancPat = anc.some(p => p.trim() && isPattern(dropNots(p)));
    if (ancPat) {
      const comb = parts[si - 1]?.trim();
      const pc = myCls(e.parentElement);
      if (comb === '>' && pc) { const sel = '.' + CSS.escape(pc) + ' > ' + dropNots(parts[si]); let ok = false; try { ok = e.matches(sel); } catch {} if (ok) { add(h, sel); viaParent++; continue; } }
      manual.push({ key: h.key, part: h.part.slice(0, 200), conds: h.conds, css: h.css, cls: myCls(e), parent: pc, note: 'ancestor' }); continue;
    }
    const cls = myCls(e);
    if (!cls) { unresolved.push(h.key + ' no semantic class: "' + e.getAttribute('class') + '" ' + h.part.slice(0, 60)); continue; }
    const subj = stripPos(dropNots(parts[si]));
    const tag = subj.match(/^[a-zA-Z]+/)?.[0] ?? '';
    const ctx = anc.join('');
    const notsKept = (parts[si].match(/:not\((nav \*|\[role="dialog"\] \*)\)/g) || []).join('');
    const sel = ctx + tag + '.' + CSS.escape(cls) + subj.slice(tag.length).replace(/:not\((nav \*|\[role="dialog"\] \*)\)/g, '') + notsKept;
    let ok = false; try { ok = e.matches(sel); } catch {}
    if (!ok) { manual.push({ key: h.key, part: h.part.slice(0, 200), newSel: sel, conds: h.conds, css: h.css, cls, note: 'no match' }); continue; }
    add(h, sel);
  }
  const prev = JSON.parse(localStorage.getItem('__regen') || '{}');
  prev[W] = { rules: [...rules.values()].map(r => ({ ...r, sels: [...r.sels] })), manual, unresolved };
  localStorage.setItem('__regen', JSON.stringify(prev));
  const all = new Map();
  for (const w of Object.keys(prev)) for (const r of prev[w].rules) { const id = r.order + '§' + r.conds.join('|') + '§' + r.css; if (!all.has(id)) all.set(id, { ...r, sels: new Set() }); r.sels.forEach(s => all.get(id).sels.add(s)); }
  const list = [...all.values()].sort((a, b) => a.order - b.order);
  const fmt = (css) => css.split(/;\s*/).filter(Boolean).map(d => '  ' + d.trim() + ';').join('\n');
  let out = '';
  for (const r of list) { let block = [...r.sels].sort().join(',\n') + ' {\n' + fmt(r.css) + '\n}'; for (const c of [...r.conds].reverse()) block = c + ' {\n' + block.split('\n').map(l => '  ' + l).join('\n') + '\n}'; out += block + '\n\n'; }
  return JSON.stringify({ W, widths: Object.keys(prev), rules: rules.size, still, viaParent, manual, unresolved, total: list.length }) + '\n#####CSS#####\n' + out;
})()
