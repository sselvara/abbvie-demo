/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: botoxblepharospasm cleanup.
 * Selectors from captured DOM of https://www.botoxblepharospasm.com/
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove cookie consent banner (from captured DOM: div#onetrust-consent-sdk)
    // Remove reCAPTCHA widgets (from captured DOM: div.grecaptcha-badge)
    // Remove remediation modal (from captured DOM: div#remediationModal)
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '.grecaptcha-badge',
      '#remediationModal',
      '#fasrecaptchaSubmit',
    ]);
  }
  if (hookName === H.after) {
    // Remove non-authorable content
    // Header (from captured DOM: <header>)
    // Footer (from captured DOM: <footer>)
    // Sticky ISI peekaboo bar (from captured DOM: div.pkbooISI)
    // Search form in header (from captured DOM: form#searchForm)
    // iframes (reCAPTCHA iframes found in captured DOM)
    WebImporter.DOMUtils.remove(element, [
      'header',
      'footer',
      '.pkbooISI',
      'form#searchForm',
      'iframe',
      'link',
      'noscript',
    ]);
  }
}
