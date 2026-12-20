// NotedGeo ad tracking (Google Ads).
//
// Tracking stays off until the IDs below are filled in. All three come from
// Google Ads → Goals → Conversions after the account is set up.
//
//   GOOGLE_TAG_ID     The Google tag ID, which looks like 'AW-123456789'.
//   LEAD_CONVERSION   The "form submitted" conversion's send-to value,
//                     which looks like 'AW-123456789/AbC-dEfGhIjK'.
//   PHONE_CONVERSION  The "phone number clicked" conversion's send-to value.

const GOOGLE_TAG_ID = '';
const LEAD_CONVERSION = '';
const PHONE_CONVERSION = '';

(function () {
  window.notedgeoTrackLead = function () {};
  if (!GOOGLE_TAG_ID) return;

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GOOGLE_TAG_ID);
  document.head.appendChild(tag);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GOOGLE_TAG_ID);

  // Called by the thank-you page after a form request is sent.
  window.notedgeoTrackLead = function () {
    if (LEAD_CONVERSION) window.gtag('event', 'conversion', { send_to: LEAD_CONVERSION });
  };

  // Count taps on any phone number link as a phone lead.
  document.addEventListener('click', function (event) {
    const link = event.target.closest && event.target.closest('a[href^="tel:"]');
    if (link && PHONE_CONVERSION) window.gtag('event', 'conversion', { send_to: PHONE_CONVERSION });
  });
})();
