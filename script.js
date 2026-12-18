(function () {
  var state = { f: "all", q: "", news: [] };
  var $ = function (id) { return document.getElementById(id); };
  $("yr").textContent = new Date().getFullYear();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function safeUrl(u) { return /^(https?:\/\/|[\w./-])/i.test(u || "") && !/^javascript:/i.test(u) ? u : "#"; }

  function renderNews() {
    var box = $("newsList");
    box.textContent = "";
    var q = state.q.toLowerCase();
    var items = state.news.filter(function (n) {
      return (state.f === "all" || n.border === state.f) &&
        (n.title + " " + n.summary).toLowerCase().indexOf(q) !== -1;
    });
    items.forEach(function (n) {
      var a = el("article", "news " + n.border);
      a.appendChild(el("span", "tag", n.border === "india" ? "Bangladesh–India" : "Myanmar–Bangladesh"));
      a.appendChild(el("h3", "", n.title));
      a.appendChild(el("p", "", n.summary));
      a.appendChild(el("p", "tag", n.date));
      if (n.link) {
        var l = el("a", "more", "Read more");
        l.href = safeUrl(n.link); l.target = "_blank"; l.rel = "noopener";
        a.appendChild(l);
      }
      box.appendChild(a);
    });
    $("empty").hidden = items.length > 0;
  }

  function renderVideos(list) {
    var box = $("videoList");
    list.forEach(function (v) {
      var card = el("div", "vid");
      var frame = el("div", "frame");
      if (v.file) {
        var vid = document.createElement("video");
        vid.controls = true; vid.preload = "metadata"; vid.src = safeUrl(v.file);
        frame.appendChild(vid);
      } else if (v.youtube) {
        var b = el("button", "play");
        b.setAttribute("aria-label", "Play " + v.title);
        b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + encodeURIComponent(v.youtube) + "/hqdefault.jpg)";
        b.appendChild(el("span", "", "▶"));
        b.onclick = function () {
          var f = document.createElement("iframe");
          f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1";
          f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
          f.title = v.title; frame.textContent = ""; frame.appendChild(f);
        };
        frame.appendChild(b);
      }
      card.appendChild(frame);
      card.appendChild(el("h3", "", v.title));
      box.appendChild(card);
    });
  }

  function renderApk(a) {
    $("apkName").textContent = a.name;
    $("apkDesc").textContent = a.description;
    $("apkMeta").textContent = "Version " + a.version + " · " + a.size + " · Android " + a.android;
    $("apkBtn").href = safeUrl(a.file);
    $("heroApk").href = "#app";
  }

  document.querySelectorAll(".chip").forEach(function (c) {
    c.onclick = function () {
      document.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("active"); });
      c.classList.add("active"); state.f = c.dataset.f; renderNews();
    };
  });
  $("q").oninput = function (e) { state.q = e.target.value; renderNews(); };

  fetch("data/news.json")
    .then(function (r) { return r.json(); })
    .then(function (d) {
      state.news = d.news.sort(function (a, b) { return b.date.localeCompare(a.date); });
      renderNews(); renderVideos(d.videos); renderApk(d.apk);
    })
    .catch(function () {
      $("newsList").textContent = "Could not load data/news.json. Open the site through GitHub Pages or a local server.";
    });
})();
