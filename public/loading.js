/**
 * Loading screen for /bracodev/ redirect
 * Shows loading animation then redirects to language page
 */

(function() {
  // Detect browser language
  var userLang = navigator.language || navigator.userLanguage;
  var lang = userLang.startsWith('es') ? 'es' : 'en';
  
  // Target URL
  var targetUrl = '/bracodev/' + lang;
  
  // Minimum loading time to show animation (1.5 seconds)
  var minLoadTime = 1500;
  var startTime = Date.now();
  
  // After minimum time, redirect
  function tryRedirect() {
    var elapsed = Date.now() - startTime;
    if (elapsed >= minLoadTime) {
      window.location.href = targetUrl;
    } else {
      setTimeout(tryRedirect, minLoadTime - elapsed);
    }
  }
  
  // Start redirect after page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryRedirect);
  } else {
    tryRedirect();
  }
})();