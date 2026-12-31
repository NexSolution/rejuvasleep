// Launch tracking: remembers where a visitor came from (?src=… on your links) and logs funnel steps.
// No personal data: a random visitor id stays on the device.
(function () {
  var CFG = window.REJUVA_CONFIG || {};
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var clean = function (s) { return String(s || "").replace(/[^a-zA-Z0-9_.-]/g, "").slice(0, 60); };

  var visitor = get("rejuva_vid");
  if (!visitor) { visitor = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); set("rejuva_vid", visitor); }

  // First touch wins: the link that first brought them keeps the credit
  var q = new URLSearchParams(location.search);
  var fromUrl = clean(q.get("src") || q.get("utm_campaign") || q.get("utm_source") || q.get("ref"));
  if (!fromUrl && /tiktok/i.test(document.referrer)) fromUrl = "tiktok";
  if (!fromUrl && /instagram/i.test(document.referrer)) fromUrl = "instagram";
  if (fromUrl && !get("rejuva_src")) set("rejuva_src", fromUrl);

  window.rsSource = function () { return get("rejuva_src") || ""; };
  var sent = {};
  var PIXEL = { quiz_done: "Lead" };
  window.rsTrack = function (event) {
    if (!CFG.supabaseUrl || sent[event]) return;
    sent[event] = 1;
    if (PIXEL[event] && window.rsPixel) window.rsPixel(PIXEL[event], { content_name: "Sleep Aging Quiz" });
    try {
      fetch(CFG.supabaseUrl + "/rest/v1/funnel_events", {
        method: "POST", keepalive: true,
        headers: { apikey: CFG.supabaseKey, authorization: "Bearer " + CFG.supabaseKey, "content-type": "application/json", prefer: "return=minimal" },
        body: JSON.stringify({ visitor: visitor, event: event, src: window.rsSource() || null })
      }).catch(function () {});
    } catch (e) {}
  };
  var page = document.documentElement.getAttribute("data-track");
  if (page) window.rsTrack(page);
})();
