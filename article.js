(function () {
  var box = document.getElementById("art");
  var id = new URLSearchParams(location.search).get("id");
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; }
  fetch("data/articles.json").then(function (r) { return r.json(); }).then(function (all) {
    var a = all.filter(function (x) { return x.id === id; })[0];
    if (!a) { box.textContent = "Article not found."; return; }
    document.title = a.title + " – Border Watch BD";
    box.textContent = "";
    box.appendChild(el("span", "tag", a.border === "india" ? "Bangladesh–India" : "Myanmar–Bangladesh"));
    box.appendChild(el("h1", "", a.title));
    box.appendChild(el("p", "tag", a.date));
    a.body.forEach(function (b) {
      if (b.t === "h") box.appendChild(el("h2", "", b.x));
      else if (b.t === "p") box.appendChild(el("p", "", b.x));
      else if (b.t === "ul") { var u = el("ul"); b.x.forEach(function (i) { u.appendChild(el("li", "", i)); }); box.appendChild(u); }
      else if (b.t === "table") {
        var t = el("table"); b.x.forEach(function (r, i) {
          var tr = el("tr"); r.forEach(function (c) { tr.appendChild(el(i ? "td" : "th", "", c)); }); t.appendChild(tr);
        }); box.appendChild(t);
      }
    });
    box.appendChild(el("h2", "", "Sources"));
    var s = el("ul", "src");
    a.sources.forEach(function (x) {
      var li = el("li"), l = el("a", "", x.title); l.href = x.url; l.target = "_blank"; l.rel = "noopener"; li.appendChild(l); s.appendChild(li);
    });
    box.appendChild(s);
  }).catch(function () { box.textContent = "Could not load article."; });
})();
