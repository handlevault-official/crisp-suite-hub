// analytics.js — Protected loader for HandleVault & Crisp Suite
(function () {
  if (window.__hvAnalyticsInitialized) {
    return;
  }
  window.__hvAnalyticsInitialized = true;

  var GA_MEASUREMENT_ID = "G-MD145YHSEB";
  var GTM_CONTAINER_ID = "GTM-NCH45NF3";

  // 1. Load Google Tag Manager (GTM) once
  if (GTM_CONTAINER_ID && !document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });

    var gtmScript = document.createElement("script");
    gtmScript.async = true;
    gtmScript.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_CONTAINER_ID);
    document.head.appendChild(gtmScript);
  }

  // 2. Load Google Analytics 4 (gtag.js) once
  if (GA_MEASUREMENT_ID && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = window.gtag || gtag;

    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: true
    });

    var gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(gaScript);
  }

  // Helper for custom events
  window.hvTrackEvent = function (eventName, params) {
    if (typeof window.gtag === "function" && eventName) {
      window.gtag("event", eventName, params || {});
    }
  };
})();
