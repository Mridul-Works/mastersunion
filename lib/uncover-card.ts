// For piles of position: sticky cards ("Ten things"). Tabbing to a
// link on a card that lies under the pile: the browser thinks the link is on
// screen and does not scroll, so go to where that card is on top. The card has
// [data-stack-card] and its list is a grid with equal rows.
export function uncoverCard(link: HTMLElement, index: number) {
  const card = link.closest<HTMLElement>("[data-stack-card]");
  const list = card?.parentElement;
  if (!card || !list || !link.matches(":focus-visible")) return;
  const style = getComputedStyle(card);
  if (style.position !== "sticky") return;
  const step = card.offsetHeight + parseFloat(getComputedStyle(list).rowGap);
  const top = list.getBoundingClientRect().top + window.scrollY + index * step;
  window.scrollTo({ top: top - parseFloat(style.top), behavior: "instant" });
}
