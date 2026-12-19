(function () {
  var S = {
    en: {
      brand: "Simanto Bangladesh", nav_news: "News", nav_videos: "Videos", nav_app: "App",
      kicker: "Bangladesh–India · Myanmar–Bangladesh",
      h1: "Of the border, by the border, for the border.",
      lead: "Latest reports, videos and our Android app, all in one place.",
      getapp: "Get the app", news_h: "Border news",
      f_all: "All", f_india: "Bangladesh–India", f_myanmar: "Myanmar–Bangladesh",
      search: "Search news", empty: "No news found. Try another search or filter.",
      videos_h: "Videos", apk_btn: "Download APK",
      footer: "Simanto Bangladesh. Install APKs only from this site.",
      more: "Read more", version: "Version", android: "Android",
      all_news: "All news", sources: "Sources",
      notice: "The full Bangla translation of this article is coming soon. Showing the English text for now.",
      art_footer: "Figures come from the organisations named in each article. Check the original sources before republishing.",
      loading: "Loading…", notfound: "Article not found.", loaderr: "Could not load data. Open the site through GitHub Pages or a local server."
    },
    bn: {
      brand: "সীমান্ত বাংলাদেশ", nav_news: "খবর", nav_videos: "ভিডিও", nav_app: "অ্যাপ",
      kicker: "বাংলাদেশ–ভারত · মিয়ানমার–বাংলাদেশ",
      h1: "সীমান্তের, সীমান্ত দ্বারা, সীমান্তের জন্য।",
      lead: "সর্বশেষ প্রতিবেদন, ভিডিও ও আমাদের অ্যান্ড্রয়েড অ্যাপ, সব এক জায়গায়।",
      getapp: "অ্যাপ নিন", news_h: "সীমান্তের খবর",
      f_all: "সব", f_india: "বাংলাদেশ–ভারত", f_myanmar: "মিয়ানমার–বাংলাদেশ",
      search: "খবর খুঁজুন", empty: "কোনো খবর পাওয়া যায়নি। অন্য শব্দে খুঁজুন বা ফিল্টার বদলান।",
      videos_h: "ভিডিও", apk_btn: "APK ডাউনলোড",
      footer: "সীমান্ত বাংলাদেশ। শুধু এই সাইট থেকে APK ইনস্টল করুন।",
      more: "বিস্তারিত পড়ুন", version: "সংস্করণ", android: "অ্যান্ড্রয়েড",
      all_news: "সব খবর", sources: "তথ্যসূত্র",
      notice: "এই নিবন্ধের পূর্ণ বাংলা অনুবাদ শিগগিরই আসছে। আপাতত ইংরেজি পাঠ্য দেখানো হচ্ছে।",
      art_footer: "প্রতিটি নিবন্ধে উল্লিখিত সংস্থাগুলো থেকে তথ্য নেওয়া। প্রকাশের আগে মূল সূত্র যাচাই করুন।",
      loading: "লোড হচ্ছে…", notfound: "নিবন্ধ পাওয়া যায়নি।", loaderr: "ডেটা লোড করা যায়নি। সাইটটি GitHub Pages বা লোকাল সার্ভারে খুলুন।"
    }
  };
  var lang = "en";
  try { lang = localStorage.getItem("lang") === "bn" ? "bn" : "en"; } catch (e) {}
  window.LANG = lang;
  window.T = function (k) { return (S[window.LANG] && S[window.LANG][k]) || S.en[k] || k; };
  window.L = function (o, f) { return (window.LANG === "bn" && o[f + "_bn"]) || o[f]; };
  function apply() {
    document.documentElement.lang = window.LANG;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = window.T(n.dataset.i18n); });
    var b = document.getElementById("langBtn");
    if (b) b.textContent = window.LANG === "bn" ? "English" : "বাংলা";
    var q = document.getElementById("q");
    if (q) { q.placeholder = window.T("search"); q.setAttribute("aria-label", window.T("search")); }
  }
  var btn = document.getElementById("langBtn");
  if (btn) btn.onclick = function () {
    window.LANG = window.LANG === "bn" ? "en" : "bn";
    try { localStorage.setItem("lang", window.LANG); } catch (e) {}
    apply();
    window.dispatchEvent(new Event("langchange"));
  };
  apply();
})();
