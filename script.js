(function () {
  var state = { f: "all", q: "", news: [], videos: [], apk: null };
  var $ = function (id) { return document.getElementById(id); };
  $("yr").textContent = new Date().getFullYear();
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function safeUrl(u) { return /^(https?:\/\/|[\w./-])/i.test(u || "") && !/^javascript:/i.test(u) ? u : "#"; }

  function renderNews() {
    var box = $("newsList"); box.textContent = "";
    var q = state.q.toLowerCase();
    var items = state.news.filter(function (n) {
      var txt = (n.title + " " + n.summary + " " + (n.title_bn || "") + " " + (n.summary_bn || "")).toLowerCase();
      return (state.f === "all" || n.border === state.f) && txt.indexOf(q) !== -1;
    });
    items.forEach(function (n) {
      var a = el("article", "news " + n.border);
      a.appendChild(el("span", "tag", T("f_" + n.border)));
      a.appendChild(el("h3", "", L(n, "title")));
      a.appendChild(el("p", "", L(n, "summary")));
      a.appendChild(el("p", "tag", n.date));
      if (n.link) {
        var l = el("a", "more", T("more")); l.href = safeUrl(n.link);
        if (/^https?:/i.test(n.link)) { l.target = "_blank"; l.rel = "noopener"; }
        a.appendChild(l);
      }
      box.appendChild(a);
    });
    $("empty").hidden = items.length > 0;
  }

  function renderVideos() {
    var box = $("videoList"); box.textContent = "";
    state.videos.forEach(function (v) {
      var title = L(v, "title"), card = el("div", "vid"), frame = el("div", "frame");
      if (v.file) {
        var vid = document.createElement("video");
        vid.controls = true; vid.preload = "metadata"; vid.src = safeUrl(v.file); frame.appendChild(vid);
      } else if (v.youtube) {
        var b = el("button", "play");
        b.setAttribute("aria-label", title);
        b.style.backgroundImage = "url(https://i.ytimg.com/vi/" + encodeURIComponent(v.youtube) + "/hqdefault.jpg)";
        b.appendChild(el("span", "", "▶"));
        b.onclick = function () {
          var f = document.createElement("iframe");
          f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1";
          f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; f.title = title;
          frame.textContent = ""; frame.appendChild(f);
        };
        frame.appendChild(b);
      }
      card.appendChild(frame); card.appendChild(el("h3", "", title)); box.appendChild(card);
    });
  }

  function renderApk() {
    var a = state.apk; if (!a) return;
    $("apkName").textContent = L(a, "name");
    $("apkDesc").textContent = L(a, "description");
    $("apkMeta").textContent = T("version") + " " + a.version + " · " + a.size + " · " + T("android") + " " + a.android;
    $("apkBtn").href = safeUrl(a.file);
  }

  function renderAll() { renderNews(); renderVideos(); renderApk(); }

  document.querySelectorAll(".chip[data-f]").forEach(function (c) {
    c.onclick = function () {
      document.querySelectorAll(".chip[data-f]").forEach(function (x) { x.classList.remove("active"); });
      c.classList.add("active"); state.f = c.dataset.f; renderNews();
    };
  });
  $("q").oninput = function (e) { state.q = e.target.value; renderNews(); };
  window.addEventListener("langchange", renderAll);

  fetch("data/news.json").then(function (r) { return r.json(); }).then(function (d) {
    state.news = d.news.sort(function (a, b) { return b.date.localeCompare(a.date); });
    state.videos = d.videos; state.apk = d.apk; renderAll();
  }).catch(function () { $("newsList").textContent = T("loaderr"); });
})();
