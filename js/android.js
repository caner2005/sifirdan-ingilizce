/* Yalnızca Android uygulamasında çalışır: WebView'de bulunmayan seslendirme, konuşma tanıma ve dosya kaydını Android'e bağlar. */
if (window.AndroidApp) {
  const live = new Map(); let n = 0, rec = null;
  window.AndroidCb = {
    tts(id, ok) { const u = live.get(id); live.delete(id); if (!u) return; if (ok) u.onend && u.onend({}); else u.onerror && u.onerror({ error: 'synthesis-failed' }); },
    result(list) { if (rec && rec.onresult) rec.onresult({ results: [list.map(transcript => ({ transcript }))] }); },
    error(code) { if (rec && rec.onerror) rec.onerror({ error: code }); },
    end() { const r = rec; rec = null; if (r && r.onend) r.onend({}); },
    toast(m) { toast(m); }
  };
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = 'en-US'; this.rate = 1; };
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
    getVoices: () => [{ name: 'Android Amerikan sesi', lang: 'en-US' }, { name: 'Android İngiliz sesi', lang: 'en-GB' }],
    speak(u) { const id = String(++n); live.set(id, u); AndroidApp.speak(id, u.text, u.lang, u.rate); },
    cancel() { const ids = [...live.keys()]; AndroidApp.stopSpeak(); ids.forEach(id => setTimeout(() => AndroidCb.tts(id, false))); }
  } });
  window.webkitSpeechRecognition = AndroidApp.canListen() ? class {
    start() { rec = this; AndroidApp.listen(this.lang); }
    abort() { AndroidApp.stopListen(); AndroidCb.end(); }
  } : undefined;
}
