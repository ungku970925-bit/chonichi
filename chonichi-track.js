/* 초니치 GA4 이벤트 추적 (2026-12-23)
   - a[data-track] 클릭 → chonichi_click (track, from, to, cta, link_url, link_text)
   - files/* 다운로드 링크 클릭 → file_download (file_name, file_extension, link_url, link_text)
   gtag.js·설정은 각 페이지 <head>의 공식 스니펫에서 로드합니다. */
(function () {
  function send(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  }
  function label(a) {
    return (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest("a[data-track], a[href^='files/']");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var link = a.href || href;
    if (href.indexOf("files/") === 0) {
      var file = href.slice(6);
      var ext = file.indexOf(".") > -1 ? file.split(".").pop().toLowerCase() : "";
      send("file_download", {
        file_name: file,
        file_extension: ext,
        link_url: link,
        link_text: label(a)
      });
      return;
    }
    var params = {
      track: a.getAttribute("data-track") || "",
      link_url: link,
      link_text: label(a)
    };
    if (a.getAttribute("data-from")) params.from = a.getAttribute("data-from");
    if (a.getAttribute("data-to")) params.to = a.getAttribute("data-to");
    if (a.getAttribute("data-cta")) params.cta = a.getAttribute("data-cta");
    send("chonichi_click", params);
  }, true);
})();
