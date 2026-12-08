document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('mmenu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  // Menu page: switch between the Hamburg and East Aurora menus
  var tabs = document.querySelectorAll('.loc-tab');
  var menus = document.querySelectorAll('.loc-menu');
  if (tabs.length && menus.length) {
    var show = function (key) {
      tabs.forEach(function (t) {
        t.classList.toggle('active', t.getAttribute('data-menu') === key);
      });
      menus.forEach(function (m) {
        m.hidden = m.getAttribute('data-menu') !== key;
      });
    };
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var key = t.getAttribute('data-menu');
        show(key);
        if (history.replaceState) { history.replaceState(null, '', '#' + key); }
      });
    });
    var fromHash = function () {
      var hash = location.hash.replace('#', '');
      if (hash === 'east-aurora' || hash === 'hamburg') {
        show(hash);
      } else if (hash) {
        var target = document.getElementById(hash);
        var wrap = target && target.closest ? target.closest('.loc-menu') : null;
        if (wrap) {
          show(wrap.getAttribute('data-menu'));
          target.scrollIntoView();
        }
      }
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
});
