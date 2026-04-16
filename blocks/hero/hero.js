import { renderBlock } from '../../scripts/multi-theme.js';

export default async function decorate(block) {
  renderBlock(block);
}

export async function decorateBlock(block) {
  if (!block.querySelector(':scope > div:first-child picture')) {
    block.classList.add('no-image');
  }
}
