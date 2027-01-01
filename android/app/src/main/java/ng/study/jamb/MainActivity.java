package ng.study.jamb;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

// A window onto the published study app. The page caches itself, so it works offline after the
// first opening and picks up new lessons when there is a connection.
public class MainActivity extends Activity {
    private static final String HOME = "https://skylordblink.github.io/jamb-english-study/";
    private static final int PICK = 1, SAVE = 2;

    private WebView web;
    private TextToSpeech speech;
    private ValueCallback<Uri[]> picking;
    private String backup;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        speech = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS) return;
            speech.setLanguage(Locale.UK);
            speech.setSpeechRate(0.8f);
        });

        web = new WebView(this);
        web.setBackgroundColor(0xFF0F0F10);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.addJavascriptInterface(new Bridge(), "AndroidApp");
        web.setWebViewClient(new WebViewClient() {
            // Only our own pages load here, because they can call the bridge. Other links open in the browser.
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request.getUrl().toString().startsWith(HOME)) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
                } catch (ActivityNotFoundException ignored) { }
                return true;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (!request.isForMainFrame()) return;
                view.loadDataWithBaseURL(null,
                        "<body style='background:#0f0f10;color:#eee;font:18px sans-serif;padding:32px'>"
                        + "<h2>Connect once</h2><p>Turn on the internet for the first opening. After that the app works offline.</p>"
                        + "<p><a style='color:#4ade80' href='" + HOME + "'>Try again</a></p></body>",
                        "text/html", "utf-8", null);
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (picking != null) picking.onReceiveValue(null);
                picking = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try {
                    startActivityForResult(intent, PICK);
                } catch (ActivityNotFoundException e) {
                    picking = null;
                    return false;
                }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl(HOME);
    }

    private class Bridge {
        @JavascriptInterface
        public void speak(String text) {
            speech.speak(text, TextToSpeech.QUEUE_FLUSH, null, "word");
        }

        @JavascriptInterface
        public void saveBackup(String name, String text) {
            runOnUiThread(() -> {
                backup = text;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("application/json").putExtra(Intent.EXTRA_TITLE, name);
                startActivityForResult(intent, SAVE);
            });
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (code == PICK && picking != null) {
            picking.onReceiveValue(uri == null ? null : new Uri[]{uri});
            picking = null;
        }
        if (code == SAVE && uri != null && backup != null) {
            try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                out.write(backup.getBytes(StandardCharsets.UTF_8));
                Toast.makeText(this, "Backup saved", Toast.LENGTH_SHORT).show();
            } catch (Exception e) {
                Toast.makeText(this, "Backup was not saved", Toast.LENGTH_LONG).show();
            }
        }
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        speech.shutdown();
        super.onDestroy();
    }
}
