// 自定义导航点击事件处理
(function() {
  'use strict';

  function initNav() {
    var siteDataSection = document.querySelector('.site-data');
    if (siteDataSection) {
      var dataItems = siteDataSection.querySelectorAll('a');
      dataItems.forEach(function(item) {
        item.style.display = 'block';
        item.style.padding = '8px 0';
        item.style.textDecoration = 'none';
        item.style.transition = 'color 0.3s ease';
      });
    }

    var headlines = document.querySelectorAll('.headline');
    headlines.forEach(function(headline) {
      if (headline.getAttribute('data-nav-bound') === '1') return;
      var text = headline.textContent.trim();
      var targetUrl = '';
      if (text === '文章') targetUrl = '/archives/';
      else if (text === '标签') targetUrl = '/tags/';
      else if (text === '分类') targetUrl = '/categories/';

      if (targetUrl) {
        headline.setAttribute('data-nav-bound', '1');
        headline.style.cursor = 'pointer';
        headline.addEventListener('click', function() {
          window.location.href = targetUrl;
        });
        headline.style.transition = 'color 0.3s ease';
      }
    });
  }

  // 全站注册 Service Worker（hexo-offline 默认只向首页注入注册脚本）
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(window.location.protocol)) return;
    navigator.serviceWorker.register('/service-worker.js').catch(function() {});
  }

  function initAll() {
    initNav();
    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
  window.addEventListener('pjax:complete', initNav);
})();
