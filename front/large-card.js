import {actions, box, button, element, heading, p, photo} from './ui.js';

const compactViewport = () => matchMedia('(max-width: 660px)').matches;

export function largeCard(host, card, close) {
  const view = box(heading(3, card.title), p('第 ' + card.version + ' 刊 · ' + card.nickname,
    {class: 'note', 'data-card-title': card.id}), p(card.story));
  if (card.artwork) {
    const spec = compactViewport() && card.artwork.compact ? card.artwork.compact : card.artwork.full;
    const caption = element('figcaption', {class: 'note'}, card.artwork.composition === 'crop'
      ? '合成图样 · 自适应裁切图幅' : '合成图样 · 全幅图幅 · 保留完整边印');
    view.append(element('figure', {}, photo(spec.url, spec.width, spec.height), caption));
  }
  view.append(actions(button('收起明信片', close, {class: 'alt'})));
  host.replaceChildren(view);
}
