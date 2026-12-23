(async () => {
const ROOTSEL = 'main section, footer.site-footer, header.union-top-bar, header.homepage-tablet-nav, .quick-links, .student-chat-surface';
const elementKeys = () => {
  const roots = [...document.querySelectorAll(ROOTSEL)];
  const list = [];
  const seen = new Set();
  roots.forEach((r, ri) => { const id = (r.id || 'root') + ri; [r, ...r.querySelectorAll('*')].forEach((e, i) => { if (!seen.has(e)) { seen.add(e); list.push([e, id + '@' + i]); } }); });
  const main = document.querySelector('main');
  let j = 0; [main, ...main.querySelectorAll('*')].forEach(e => { if (!e.closest(ROOTSEL)) { list.push([e, 'shell@' + j]); } j += e.closest(ROOTSEL) ? 0 : 1; });
  return list;
};
const cap = 
async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await wait(200); }
  for (let i = 0; i < 40 && [...document.images].some(im => !im.complete); i++) await wait(250);
  window.scrollTo(0, 0); await wait(1200);
  const props = ['display','position','fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing','textTransform','textAlign','textDecorationLine','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','borderTopWidth','borderBottomWidth','borderLeftWidth','borderTopStyle','borderTopLeftRadius','borderBottomRightRadius','boxShadow','opacity','zIndex','gap','flexDirection','flexWrap','alignItems','justifyContent','gridTemplateColumns','overflowX','overflowY','objectFit','objectPosition','backgroundImage','filter','backdropFilter','mixBlendMode','transitionDuration','animationName','color','backgroundColor','borderTopColor','borderBottomColor','textDecorationColor','fill','stroke','width','maxWidth','minHeight','top','left','cursor','pointerEvents','visibility','whiteSpace','aspectRatio'];
  const keyed = elementKeys();
  const lines = [`vp@${innerWidth}x${innerHeight}@h=${document.documentElement.scrollHeight}`];
  keyed.forEach(([e, key]) => { const cs = getComputedStyle(e); const b = e.getBoundingClientRect(); lines.push(`${key}@${e.tagName.toLowerCase()}@${Math.round(b.width)}x${Math.round(b.height)}@${props.map(p => cs[p]).join('@')}`); });
  return lines.join('\n');
}
;
await new Promise(r => setTimeout(r, 2500));
return await cap();
})()
