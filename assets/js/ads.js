/* Load only the ad unit intended for the current viewport. */
(function () {
  'use strict';

  function loadDesktopAd() {
    var container = document.getElementById('desktop-ad-container');
    if (!container || container.dataset.loaded === 'true') return;

    var target = document.createElement('div');
    target.id = 'container-1a3101eb2197c7aa27f24970c86a94b8';
    container.appendChild(target);

    var script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://pl31622392.profitableratecpmnetwork.com/1a3101eb2197c7aa27f24970c86a94b8/invoke.js';
    container.appendChild(script);
    container.dataset.loaded = 'true';
  }

  function loadMobileAd() {
    var container = document.getElementById('mobile-ad-container');
    if (!container || container.dataset.loaded === 'true') return;

    window.atOptions = {
      key: 'b2eecbb77859ad4e35df0af6795506f0',
      format: 'iframe',
      height: 50,
      width: 320,
      params: {}
    };

    var script = document.createElement('script');
    script.src = 'https://www.highrevenueformat.com/b2eecbb77859ad4e35df0af6795506f0/invoke.js';
    container.appendChild(script);
    container.dataset.loaded = 'true';
  }

  function initAds() {
    if (window.matchMedia('(min-width: 1500px)').matches) {
      loadDesktopAd();
    } else if (window.matchMedia('(max-width: 767px)').matches &&
               window.matchMedia('(min-width: 340px)').matches) {
      loadMobileAd();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAds, { once: true });
  } else {
    initAds();
  }
})();
