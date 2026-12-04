package com.github.boombuds;

import android.app.Service;
import android.content.ComponentName;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.os.Message;
import android.os.Messenger;
import android.os.RemoteException;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.Arrays;
import java.util.Locale;

/** Supplies the public game shortcuts displayed by GenTV (GHCP 1). */
public final class HomeContentService extends Service {
    private static final String HOST_PACKAGE = "com.gentv.tv";
    private static final String BIND_ACTION = HOST_PACKAGE + ".home.BIND_CONTENT";
    private static final String ACTION_ID = HOST_PACKAGE + ".home.ACTION_ID";
    private static final String LOCAL = "local";
    private static final String NETWORK = "network";
    private static final int PROTOCOL_MAJOR = 1;
    private static final int REQUEST = 1;
    private static final int SNAPSHOT = 2;
    private HandlerThread worker;
    private Messenger messenger;

    static String launchScreen(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) return null;
        String action = intent.getStringExtra(ACTION_ID);
        return LOCAL.equals(action) || NETWORK.equals(action) ? action : null;
    }

    @Override public void onCreate() {
        super.onCreate();
        worker = new HandlerThread("BoomBudsHomeContent");
        worker.start();
        messenger = new Messenger(new Handler(worker.getLooper(), this::handleRequest));
    }

    @Override public IBinder onBind(Intent intent) {
        return BIND_ACTION.equals(intent.getAction()) ? messenger.getBinder() : null;
    }

    private boolean handleRequest(Message request) {
        if (request.what != REQUEST || request.replyTo == null) return true;
        String[] packages = getPackageManager().getPackagesForUid(request.sendingUid);
        if (packages == null || !Arrays.asList(packages).contains(HOST_PACKAGE)) return true;

        Bundle data = request.getData();
        if (data.getInt("protocolMajor") != PROTOCOL_MAJOR) return true;
        try {
            Message reply = Message.obtain(null, SNAPSHOT);
            reply.arg1 = request.arg1;
            reply.getData().putString("snapshot", snapshot(data.getString("locale", "")));
            request.replyTo.send(reply);
        } catch (RemoteException ignored) {
            // GenTV may unbind when the user moves away.
        } catch (JSONException error) {
            Log.e("BoomBudsHomeContent", "Could not encode shortcuts", error);
        }
        return true;
    }

    private String snapshot(String languageTag) throws JSONException {
        Locale locale = languageTag.isEmpty() ? Locale.getDefault() : Locale.forLanguageTag(languageTag);
        Configuration configuration = new Configuration(getResources().getConfiguration());
        configuration.setLocale("en".equals(locale.getLanguage()) ? Locale.ENGLISH : Locale.SIMPLIFIED_CHINESE);
        Context localized = createConfigurationContext(configuration);
        String activity = new ComponentName(this, MainActivity.class).flattenToString();
        return new JSONObject()
            .put("protocolMajor", PROTOCOL_MAJOR)
            .put("snapshotId", "game-shortcuts-v2-" + configuration.getLocales().get(0).getLanguage())
            .put("template", "media_row")
            .put("title", localized.getString(R.string.app_name))
            .put("privacy", "public")
            .put("ttlSeconds", 300)
            .put("items", new JSONArray()
                .put(card(LOCAL, localized.getString(R.string.gentv_local),
                    localized.getString(R.string.gentv_local_description), R.raw.gentv_local_cover, activity))
                .put(card(NETWORK, localized.getString(R.string.gentv_network),
                    localized.getString(R.string.gentv_network_description), R.raw.gentv_network_cover, activity)))
            .toString();
    }

    private JSONObject card(String id, String title, String description, int cover, String activity)
        throws JSONException {
        String image = new Uri.Builder()
            .scheme(ContentResolver.SCHEME_ANDROID_RESOURCE)
            .authority(getPackageName())
            .appendPath(Integer.toString(cover))
            .build()
            .toString();
        return new JSONObject().put("id", id).put("title", title).put("subtitle", description)
            .put("image", image).put("activity", activity).put("actionId", id);
    }

    @Override public void onDestroy() {
        worker.quitSafely();
        super.onDestroy();
    }
}
