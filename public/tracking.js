// Google Analytics and Ads tags supplied for Horse Car Recovery.
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-QS91G1M869');
gtag('config', 'AW-18613175414');

(function(d){
  var analytics = d.createElement('script');
  analytics.async = true;
  analytics.src = 'https://www.googletagmanager.com/gtag/js?id=G-QS91G1M869';
  d.head.appendChild(analytics);
  window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
  var manager = d.createElement('script');
  manager.async = true;
  manager.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NZTFSVLP';
  d.head.appendChild(manager);
  var additionalManager = d.createElement('script');
  additionalManager.async = true;
  additionalManager.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PSM4XPSK';
  d.head.appendChild(additionalManager);
})(document);

// Google Ads click-to-call conversion on every page's telephone links.
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
    'send_to': 'AW-18613175414/B7yVCN6X4ccdEPaIuqtF',
    'value': 1.0,
    'currency': 'GBP',
    'event_callback': callback
  });
  return false;
}

document.addEventListener('click', function (event) {
  if (event.target.closest('a[href^="tel:"]')) {
    gtag_report_conversion();
  }
});
