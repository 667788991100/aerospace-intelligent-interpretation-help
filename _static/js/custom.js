(function () {
  "use strict";

  function improveNavigation() {
    var brand = document.querySelector(".wy-side-nav-search > a.icon-home");
    if (brand) {
      Array.from(brand.childNodes).forEach(function (node) {
        if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim()) {
          node.nodeValue = "航空信息要素智能解译分系统";
        }
      });
    }

    var mobileBrand = document.querySelector(".wy-nav-top a");
    if (mobileBrand) {
      mobileBrand.textContent = "航空信息要素智能解译分系统用户帮助中心";
    }

    document.querySelectorAll(".wy-menu-vertical li").forEach(function (item) {
      var directLink = item.querySelector(":scope > a");
      if (directLink && directLink.textContent.trim() === "本章导航") {
        item.classList.add("nav-bridge");
      }
    });
  }

  function markHomePage() {
    var path = window.location.pathname;
    if (path.endsWith("/") || path.endsWith("/index.html")) {
      document.body.classList.add("page-home");
    }
  }

  function syncHashNavigation() {
    document.querySelectorAll(".wy-menu-vertical .nav-hash-open").forEach(function (item) {
      item.classList.remove("nav-hash-open");
    });
    document.querySelectorAll(".wy-menu-vertical .nav-hash-current").forEach(function (link) {
      link.classList.remove("nav-hash-current");
    });
    if (!window.location.hash) return;
    var links = Array.from(document.querySelectorAll(".wy-menu-vertical a[href]"));
    var target = links.find(function (link) {
      return link.getAttribute("href") === window.location.hash;
    });
    if (!target) return;
    target.classList.add("nav-hash-current");
    var item = target.closest("li");
    while (item && item.closest(".wy-menu-vertical")) {
      item.classList.add("nav-hash-open");
      item = item.parentElement ? item.parentElement.closest("li") : null;
    }
  }

  function setupDesktopSidebarToggle() {
    var side = document.querySelector(".wy-nav-side");
    var content = document.querySelector(".wy-nav-content-wrap");
    if (!side || !content || document.querySelector(".sidebar-collapse-toggle")) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "sidebar-collapse-toggle";
    button.setAttribute("aria-controls", "help-sidebar");
    side.id = "help-sidebar";

    function applyState(collapsed) {
      document.body.classList.toggle("nav-collapsed", collapsed);
      button.textContent = collapsed ? "›" : "‹";
      button.setAttribute("aria-expanded", collapsed ? "false" : "true");
      button.setAttribute("aria-label", collapsed ? "展开左侧目录" : "收起左侧目录");
      button.title = collapsed ? "展开左侧目录" : "收起左侧目录";
    }

    var stored = window.localStorage.getItem("help-sidebar-collapsed") === "true";
    applyState(stored && window.innerWidth > 768);
    button.addEventListener("click", function () {
      var collapsed = !document.body.classList.contains("nav-collapsed");
      applyState(collapsed);
      window.localStorage.setItem("help-sidebar-collapsed", String(collapsed));
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth <= 768) applyState(false);
    });
    document.body.appendChild(button);
  }

  document.addEventListener("DOMContentLoaded", function () {
    improveNavigation();
    markHomePage();
    syncHashNavigation();
    setupDesktopSidebarToggle();
  });
  window.addEventListener("hashchange", syncHashNavigation);
})();
