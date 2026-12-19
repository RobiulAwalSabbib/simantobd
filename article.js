(function () {
  var box = document.getElementById("art"), data = null;
  var id = new URLSearchParams(location.search).get("id");
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; }
  function render() {
    var a = data; box.textContent = "";
    if (!a) { box.appendChild(el("p", "", T("notfound"))); return; }
    var title = L(a, "title"), body = (LANG === "bn" && a.body_bn) || a.body;
    document.title = title + " – Simanto Bangladesh";
    box.appendChild(el("span", "tag", T("f_" + a.border)));
    box.appendChild(el("h1", "", title));
    box.appendChild(el("p", "tag", a.date));
    if (LANG === "bn" && !a.body_bn) box.appendChild(el("p", "notice", T("notice")));
    body.forEach(function (b) {
      if (b.t === "h") box.appendChild(el("h2", "", b.x));
      else if (b.t === "p") box.appendChild(el("p", "", b.x));
      else if (b.t === "ul") { var u = el("ul"); b.x.forEach(function (i) { u.appendChild(el("li", "", i)); }); box.appendChild(u); }
      else if (b.t === "table") {
        var t = el("table"); b.x.forEach(function (r, i) {
          var tr = el("tr"); r.forEach(function (c) { tr.appendChild(el(i ? "td" : "th", "", c)); }); t.appendChild(tr);
        }); box.appendChild(t);
      }
    });
    box.appendChild(el("h2", "", T("sources")));
    var s = el("ul", "src");
    a.sources.forEach(function (x) {
      var li = el("li"), l = el("a", "", x.title); l.href = x.url; l.target = "_blank"; l.rel = "noopener"; li.appendChild(l); s.appendChild(li);
    });
    box.appendChild(s);
  }
  window.addEventListener("langchange", render);
  fetch("data/articles.json").then(function (r) { return r.json(); }).then(function (all) {
    data = all.filter(function (x) { return x.id === id; })[0] || null; render();
  }).catch(function () { box.textContent = T("loaderr"); });
})();
