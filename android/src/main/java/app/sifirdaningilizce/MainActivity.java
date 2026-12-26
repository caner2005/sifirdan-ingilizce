package app.sifirdaningilizce;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Locale;

/** Uygulamayı assets içinden açar; ses, mikrofon ve dosya işlerini Android'e bağlar. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final int REQ_OPEN = 1, REQ_SAVE = 2, REQ_MIC = 3;

    private WebView web;
    private TextToSpeech tts;
    private int ttsState = 0; // 0: hazırlanıyor, 1: hazır, -1: yok
    private Runnable pendingSpeak, afterMic;
    private SpeechRecognizer recognizer;
    private ValueCallback<Uri[]> fileCallback;
    private String saveText;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.zemin));
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());

        tts = new TextToSpeech(this, status -> runOnUiThread(() -> {
            ttsState = status == TextToSpeech.SUCCESS ? 1 : -1;
            Runnable r = pendingSpeak;
            pendingSpeak = null;
            if (r != null) r.run();
        }), "com.google.android.tts"); // yoksa telefonun varsayılan motoru kullanılır
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { }
            @Override public void onDone(String id) { ttsDone(id, true); }
            @Override public void onError(String id) { ttsDone(id, false); }
        });
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private void js(String code) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(code, null); });
    }

    private void ttsDone(String id, boolean ok) {
        js("AndroidCb.tts(" + JSONObject.quote(id) + "," + ok + ")");
    }

    private void message(String m) { js("AndroidCb.toast(" + JSONObject.quote(m) + ")"); }

    private void speak(String id, String text, String lang, float rate) {
        if (ttsState == 0) { pendingSpeak = () -> speak(id, text, lang, rate); return; }
        if (ttsState < 0 || tts.setLanguage(Locale.forLanguageTag(lang)) < TextToSpeech.LANG_AVAILABLE) {
            message("Telefonda İngilizce ses yok. Ayarlar > Metin okuma bölümünden yükleyebilirsin.");
            ttsDone(id, false);
            return;
        }
        bestVoice(lang);
        tts.setSpeechRate(rate);
        if (tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) != TextToSpeech.SUCCESS) ttsDone(id, false);
    }

    /** Kaydı olmayan metinler için telefondaki en kaliteli çevrimdışı sesi seçer. */
    private void bestVoice(String lang) {
        Voice best = null;
        try {
            for (Voice v : tts.getVoices()) {
                if (!v.getLocale().toLanguageTag().equals(lang) || v.isNetworkConnectionRequired()
                        || v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                if (best == null || v.getQuality() > best.getQuality()) best = v;
            }
        } catch (RuntimeException e) { return; }
        if (best != null) tts.setVoice(best);
    }

    private void withMic(Runnable r) {
        afterMic = r;
        if (hasMic()) runAfterMic();
        else requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
    }

    private boolean hasMic() {
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private void runAfterMic() {
        Runnable r = afterMic;
        afterMic = null;
        if (r != null) r.run();
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        if (code == REQ_MIC) runAfterMic();
    }

    private void listenError(String code) {
        js("AndroidCb.error(" + JSONObject.quote(code) + ");AndroidCb.end()");
    }

    private void stopRecognizer() {
        if (recognizer != null) { recognizer.destroy(); recognizer = null; }
    }

    private void listen(String lang) {
        if (!hasMic()) { listenError("not-allowed"); return; }
        stopRecognizer();
        recognizer = SpeechRecognizer.createSpeechRecognizer(this);
        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override public void onResults(Bundle b) {
                ArrayList<String> l = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                stopRecognizer();
                if (l == null || l.isEmpty()) listenError("no-speech");
                else js("AndroidCb.result(" + new JSONArray(l) + ");AndroidCb.end()");
            }
            @Override public void onError(int e) {
                stopRecognizer();
                String c;
                switch (e) {
                    case SpeechRecognizer.ERROR_NO_MATCH:
                    case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: c = "no-speech"; break;
                    case SpeechRecognizer.ERROR_NETWORK:
                    case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: c = "network"; break;
                    case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: c = "not-allowed"; break;
                    case SpeechRecognizer.ERROR_AUDIO: c = "audio-capture"; break;
                    default: c = "kod " + e;
                }
                listenError(c);
            }
            @Override public void onReadyForSpeech(Bundle b) { }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float v) { }
            @Override public void onBufferReceived(byte[] b) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onPartialResults(Bundle b) { }
            @Override public void onEvent(int t, Bundle b) { }
        });
        recognizer.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
                .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5));
    }

    /** JavaScript tarafının çağırdığı işlevler (js/android.js). */
    private class Bridge {
        @JavascriptInterface public void speak(String id, String text, String lang, float rate) {
            runOnUiThread(() -> MainActivity.this.speak(id, text, lang, rate));
        }
        @JavascriptInterface public void stopSpeak() {
            runOnUiThread(() -> { pendingSpeak = null; tts.stop(); });
        }
        /** Durum ve gezinme çubuklarını uygulamanın temasına uydurur. */
        @JavascriptInterface public void bars(boolean dark) {
            runOnUiThread(() -> {
                getWindow().setStatusBarColor(Color.parseColor(dark ? "#0f1118" : "#ffffff"));
                getWindow().setNavigationBarColor(Color.parseColor(dark ? "#181b25" : "#ffffff"));
                getWindow().getDecorView().setSystemUiVisibility(dark ? 0
                        : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
            });
        }
        @JavascriptInterface public boolean canListen() {
            return SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
        }
        @JavascriptInterface public void listen(String lang) {
            runOnUiThread(() -> withMic(() -> MainActivity.this.listen(lang)));
        }
        @JavascriptInterface public void stopListen() {
            runOnUiThread(() -> { afterMic = null; stopRecognizer(); });
        }
        @JavascriptInterface public void save(String name, String text) {
            runOnUiThread(() -> {
                saveText = text;
                start(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/json").putExtra(Intent.EXTRA_TITLE, name), REQ_SAVE);
            });
        }
    }

    private boolean start(Intent i, int code) {
        try { startActivityForResult(i, code); return true; }
        catch (RuntimeException e) { message("Telefonda dosya seçici açılamadı."); return false; }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (code == REQ_OPEN && fileCallback != null) {
            fileCallback.onReceiveValue(uri == null ? null : new Uri[]{uri});
            fileCallback = null;
        } else if (code == REQ_SAVE) {
            String text = saveText;
            saveText = null;
            if (uri == null || text == null) return;
            try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) {
                o.write(text.getBytes(StandardCharsets.UTF_8));
                message("Yedek kaydedildi.");
            } catch (IOException | RuntimeException e) { message("Yedek kaydedilemedi."); }
        }
    }

    private class Chrome extends WebChromeClient {
        @Override public void onPermissionRequest(PermissionRequest r) {
            boolean audioOnly = r.getResources().length == 1
                    && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
            if (!audioOnly || !HOST.equals(r.getOrigin().getHost())) { r.deny(); return; }
            withMic(() -> { if (hasMic()) r.grant(r.getResources()); else r.deny(); });
        }
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (fileCallback != null) fileCallback.onReceiveValue(null);
            fileCallback = cb;
            if (!start(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), REQ_OPEN)) {
                fileCallback = null;
                cb.onReceiveValue(null);
            }
            return true;
        }
    }

    private class Client extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return !HOST.equals(r.getUrl().getHost());
        }
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost()) || u.getPath() == null) return null;
            String p = u.getPath().substring(1);
            String type = p.endsWith(".html") ? "text/html" : p.endsWith(".js") ? "text/javascript"
                    : p.endsWith(".css") ? "text/css" : p.endsWith(".ogg") ? "audio/ogg" : "application/octet-stream";
            try { return new WebResourceResponse(type, "UTF-8", getAssets().open(p)); }
            catch (IOException e) {
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                        Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
            }
        }
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    @Override protected void onStop() { super.onStop(); tts.stop(); }

    @Override protected void onDestroy() {
        stopRecognizer();
        tts.shutdown();
        web.destroy();
        web = null;
        super.onDestroy();
    }
}
