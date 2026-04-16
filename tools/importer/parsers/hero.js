/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero.
 * Base: hero.
 * Source: https://www.botoxblepharospasm.com/
 * Generated: 2026-04-16
 *
 * Source HTML structure (from captured DOM):
 * - Background image: <img> sibling before section.body.clearfix inside <main>
 * - Content: section.body.clearfix > div.content > h1, p.subheader, p
 * - Nav: section.body.clearfix > div.navColumn (site nav, excluded from hero)
 *
 * Target block structure (from block library):
 * Row 1: Background image (1 column, optional)
 * Row 2: Title + subheading + paragraph (1 column)
 */
export default function parse(element, { document }) {
  // Extract background image - <img> sibling before section.body.clearfix
  // or search parent for preceding img (from captured DOM: main > img before section)
  let bgImage = element.previousElementSibling;
  if (!bgImage || bgImage.tagName !== 'IMG') {
    // Fallback: find img inside parent that precedes this section
    const parent = element.parentElement;
    if (parent) {
      const imgs = parent.querySelectorAll(':scope > img');
      for (const img of imgs) {
        if (element.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_PRECEDING) {
          bgImage = img;
          break;
        }
      }
    }
  }
  const hasBgImage = bgImage && bgImage.tagName === 'IMG';

  // Extract content from div.content (from captured DOM: div.content inside section.body.clearfix)
  const contentDiv = element.querySelector(':scope > div.content, :scope > .content');

  // Extract heading (from captured DOM: h1 inside div.content)
  const heading = contentDiv ? contentDiv.querySelector('h1, h2') : null;

  // Extract subheader (from captured DOM: p.subheader inside div.content)
  const subheader = contentDiv ? contentDiv.querySelector('p.subheader') : null;

  // Extract remaining paragraphs (from captured DOM: other p elements in div.content)
  const allParagraphs = contentDiv ? Array.from(contentDiv.querySelectorAll('p')) : [];
  const descriptionParagraphs = allParagraphs.filter((p) => p !== subheader);

  // Build cells to match block library structure (1 column per row)
  const cells = [];

  // Row 1: Background image (optional, 1 column)
  if (hasBgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Content in a single cell (heading + subheader + description)
  const contentWrapper = document.createElement('div');
  if (heading) contentWrapper.append(heading);
  if (subheader) contentWrapper.append(subheader);
  descriptionParagraphs.forEach((p) => contentWrapper.append(p));
  cells.push([contentWrapper]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero', cells });
  element.replaceWith(block);
}
