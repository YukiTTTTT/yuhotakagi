// 公演カードの自動生成（concerts-data.js のデータから表示を作ります）
(function () {
  var container = document.querySelector('.concerts-container');
  if (!container || typeof CONCERTS === "undefined") return;
  var PAGE_URL = 'https://yuhotakagi.com/concerts.html';
  var ICON_TW = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z\"/></svg>";
  var ICON_FB = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z\"/></svg>";
  var ICON_EM = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z\"/></svg>";
  var ICON_CAL = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">\r\n                                        <path d=\"M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7v-5z\"/>\r\n                                    </svg>";
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function gcal(c) {
    var dp = c.date.split('/');
    var tm = /([0-9]{1,2}):([0-9]{2})/.exec(c.datetime || '');
    var hh = tm ? +tm[1] : 13, mm = tm ? +tm[2] : 0;
    function f(y, m, d, h, mi) { return y + pad(m) + pad(d) + "T" + pad(h) + pad(mi) + "00"; }
    var start = f(dp[0], +dp[1], +dp[2], hh, mm);
    var e = new Date(+dp[0], +dp[1] - 1, +dp[2], hh + 2, mm);
    var end = f(e.getFullYear(), e.getMonth() + 1, e.getDate(), e.getHours(), e.getMinutes());
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(c.title.replace(/\n/g, ' ')) + '&dates=' + start + '/' + end + '&location=' + encodeURIComponent(c.venue || '') + '&details=' + encodeURIComponent(PAGE_URL);
  }
  function itemHTML(c) {
    var titleFlat = c.title.replace(/\n/g, ' ');
    var titleBR = esc(c.title).replace(/\n/g, '<br>');
    var h = '';
    h += '<div class="concert-item"' + (c.program && c.program.length ? ' data-program="' + esc(c.program.join('\n')) + '"' : '') + '>';
    h += '<div class="concert-date">' + esc(c.date) + '</div>';
    h += '<div class="concert-info">';
    h += '<a href="' + esc(c.image) + '" data-lightbox="concert-images" data-title="' + esc(c.imageTitle || titleFlat) + '"><img src="' + esc(c.image) + '" alt="' + esc(c.alt || titleFlat) + '" loading="lazy"></a>';
    h += '<h3>' + titleBR + '</h3>';
    h += '<p>日時：' + esc(c.datetime) + '</p>';
    h += '<p>会場：' + esc(c.venue) + '</p>';
    (c.lines || []).forEach(function (line) {
      if (typeof line === "string") { h += '<p>' + esc(line) + '</p>'; }
      else { h += '<p>' + esc(line.label || "") + '<a href="' + esc(line.href) + '">' + esc(line.text) + '</a></p>'; }
    });
    if (c.link) { h += '<p>詳細：<a href="' + esc(c.link.url) + '" target="_blank" rel="noopener noreferrer">' + esc(c.link.text) + '</a></p>'; }
    h += '<div class="concert-actions-container"><div class="share-concert"><span>シェア：</span>';
    h += '<a href="https://twitter.com/intent/tweet?text=' + encodeURIComponent(titleFlat) + '&url=' + encodeURIComponent(PAGE_URL) + '" target="_blank" rel="noopener noreferrer" class="share-button twitter" aria-label="Twitter">' + ICON_TW + '</a>';
    h += '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(PAGE_URL) + '" target="_blank" rel="noopener noreferrer" class="share-button facebook" aria-label="Facebook">' + ICON_FB + '</a>';
    h += '<a href="mailto:?subject=' + encodeURIComponent(titleFlat) + '&body=' + encodeURIComponent(c.date + " " + (c.venue || "") + "にて開催されます。" + PAGE_URL) + '" class="share-button email" aria-label="Email">' + ICON_EM + '</a>';
    h += '</div>';
    h += '<a href="' + gcal(c) + '" target="_blank" rel="noopener noreferrer" class="calendar-button">' + ICON_CAL + 'カレンダーに追加</a>';
    h += '</div></div></div>';
    return h;
  }

  // 構造化データ（MusicEvent）を今後の公演分だけ自動生成して head に挿入
  function addEventSchema() {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var events = [];
    CONCERTS.forEach(function (c) {
      var dm = (c.datetime || c.date || "").match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
      if (!dm) return;
      var start = new Date(+dm[1], +dm[2] - 1, +dm[3]);
      if (start < now) return;
      var tm = (c.datetime || "").match(/(\d{1,2}):(\d{2})開演/);
      var hh = tm ? ("0" + tm[1]).slice(-2) : "13";
      var mm = tm ? tm[2] : "00";
      var ev = {
        "@type": "MusicEvent",
        "name": (c.title || "").replace(/\n/g, " "),
        "startDate": dm[1] + "-" + ("0" + dm[2]).slice(-2) + "-" + ("0" + dm[3]).slice(-2) + "T" + hh + ":" + mm + ":00+09:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "url": PAGE_URL,
        "performer": { "@type": "Person", "name": "髙木優帆", "alternateName": "高木優帆" }
      };
      if (c.venue) { ev.location = { "@type": "Place", "name": c.venue }; }
      if (c.image) { ev.image = new URL(c.image, PAGE_URL).href; }
      events.push(ev);
    });
    if (!events.length) return;
    var el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": events });
    document.head.appendChild(el);
  }
  container.innerHTML = CONCERTS.map(itemHTML).join("");
  addEventSchema();
})();
