/* global WebImporter */

/**
 * Transformer for Frameconcept website cleanup
 * Purpose: Remove navigation, sidebar, footer and non-content elements
 * Applies to: michaelgrob.ch/frameconcept.ch (all templates)
 * Generated: 2026-01-07
 *
 * SELECTORS EXTRACTED FROM:
 * - Captured DOM during migration workflow
 * - cleaned.html from page scraping phase
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform'
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove mobile navigation
    // EXTRACTED: Found <div class="mobile-navigation"> in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '.mobile-navigation'
    ]);

    // Remove sidebar with menu and credits
    // EXTRACTED: Found <div class="sidebar"> with nav menu and credits
    WebImporter.DOMUtils.remove(element, [
      '.sidebar'
    ]);

    // Remove skip link
    // EXTRACTED: Found <a class="skip-link">
    WebImporter.DOMUtils.remove(element, [
      '.skip-link'
    ]);

    // Remove nav toggle button
    // EXTRACTED: Found <button class="nav-toggle">
    WebImporter.DOMUtils.remove(element, [
      '.nav-toggle'
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove remaining unwanted elements
    // Standard HTML elements - safe to remove
    WebImporter.DOMUtils.remove(element, [
      'noscript',
      'iframe',
      'link'
    ]);
  }
}
