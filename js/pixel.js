// Ads pixels (Meta, optional TikTok). Sends page views plus the steps that matter:
// Lead = quiz finished, CompleteRegistration = account created, InitiateCheckout, Subscribe / Purchase = paid.
(function () {
  var CFG = window.REJUVA_CONFIG || {};
  var meta = CFG.metaPixelId, tt = CFG.tiktokPixelId;
  if (meta) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", meta);
    fbq("track", "PageView");
  }
  if (tt) {
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
      ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.load = function (e) { var s = d.createElement("script"); s.async = !0; s.src = "https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=" + e + "&lib=" + t; var x = d.getElementsByTagName("script")[0]; x.parentNode.insertBefore(s, x) };
      ttq.load(tt); ttq.page() }(window, document, "ttq");
  }
  var TT_NAME = { Lead: "SubmitForm", CompleteRegistration: "CompleteRegistration", InitiateCheckout: "InitiateCheckout", Subscribe: "Subscribe", Purchase: "CompletePayment", AddToCart: "AddToCart" };
  // rsPixel("Subscribe", { value: 9.99, currency: "USD" }, "event-id")
  window.rsPixel = function (name, params, eventId) {
    try { if (window.fbq) fbq("track", name, params || {}, eventId ? { eventID: eventId } : undefined); } catch (e) {}
    try { if (window.ttq && TT_NAME[name]) ttq.track(TT_NAME[name], params || {}); } catch (e) {}
  };
})();
