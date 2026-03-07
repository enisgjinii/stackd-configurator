let r = null;
function c() {
  return r || (r = import("./theme-app-B8EMgwy3.js")), r;
}
function s(e) {
  const t = () => {
    c().then(({ mountThemeConfigurator: n }) => {
      n(e);
    });
  };
  if (!("IntersectionObserver" in window)) {
    t();
    return;
  }
  const o = new IntersectionObserver((n) => {
    n.forEach((i) => {
      i.isIntersecting && (o.disconnect(), t());
    });
  }, {
    rootMargin: "240px"
  });
  o.observe(e);
}
document.querySelectorAll("[data-stacked-configurator-root]").forEach((e) => {
  s(e);
});
