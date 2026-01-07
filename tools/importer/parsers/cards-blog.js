/* global WebImporter */

/**
 * Parser for cards-blog block
 *
 * Source: https://michaelgrob.ch/frameconcept.ch/
 * Base Block: cards
 *
 * Block Structure:
 * - Row 1: Block name header ("Cards-Blog")
 * - Row 2-N: Content rows (2 columns each: [image | title + excerpt])
 *
 * Source HTML Pattern (from cleaned.html):
 * <div class="posts">
 *   <div class="post-container">
 *     <figure class="featured-media">
 *       <a href="..."><img src="..." /></a>
 *     </figure>
 *     <div class="post-header">
 *       <h2 class="post-title"><a href="...">Title</a></h2>
 *     </div>
 *     <div class="post-excerpt">
 *       <p>Excerpt text...</p>
 *     </div>
 *   </div>
 *   ...
 * </div>
 *
 * Generated: 2026-01-07
 */
export default function parse(element, { document }) {
  // Find all post containers
  // VALIDATED: .post-container exists in cleaned.html
  const postContainers = element.querySelectorAll('.post-container');

  // Build cells array - each post becomes one row with 2 columns
  const cells = [];

  postContainers.forEach((post) => {
    // Extract image from featured media
    // VALIDATED: .featured-media img exists in cleaned.html
    const image = post.querySelector('.featured-media img') ||
                  post.querySelector('figure img') ||
                  post.querySelector('img');

    // Extract title link from post header
    // VALIDATED: .post-title a exists in cleaned.html
    const titleLink = post.querySelector('.post-title a') ||
                      post.querySelector('h2 a') ||
                      post.querySelector('a');

    // Extract excerpt paragraph
    // VALIDATED: .post-excerpt p exists in cleaned.html
    const excerpt = post.querySelector('.post-excerpt p') ||
                    post.querySelector('.post-excerpt') ||
                    post.querySelector('p');

    // Build row with 2 columns: [image | title + excerpt]
    const imageCell = [];
    const contentCell = [];

    if (image) {
      // Clone image to avoid moving it from DOM
      const imgClone = image.cloneNode(true);
      imageCell.push(imgClone);
    }

    if (titleLink) {
      // Create heading element with link
      const h2 = document.createElement('h2');
      const linkClone = titleLink.cloneNode(true);
      h2.appendChild(linkClone);
      contentCell.push(h2);
    }

    if (excerpt) {
      // Clone excerpt
      const excerptClone = excerpt.cloneNode(true);
      contentCell.push(excerptClone);
    }

    // Add row if we have content
    if (imageCell.length > 0 || contentCell.length > 0) {
      cells.push([imageCell, contentCell]);
    }
  });

  // Create block using WebImporter utility
  const block = WebImporter.Blocks.createBlock(document, {
    name: 'Cards-Blog',
    cells
  });

  // Replace original element with structured block table
  element.replaceWith(block);
}
