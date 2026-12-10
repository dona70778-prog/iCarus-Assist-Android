package it.carmassist.carm_assist

import android.content.Intent
import android.net.Uri
import androidx.core.content.FileProvider
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import java.io.File

class MainActivity : FlutterActivity() {

    private val INSTALL_CHANNEL = "carm_install"

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)

        // Channel Dart → Kotlin per l'aggiornamento OTA.
        // Dal sito embedded: postMessage({action:'checkUpdate'}) in JS
        //                     -> bridge CarmAndroid (Dart scarica l'APK)
        //                     -> invokeMethod('installApk', {path}) qui sotto,
        //                        che apre l'installer Android nativo.
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, INSTALL_CHANNEL)
            .setMethodCallHandler { call, result ->
                when (call.method) {
                    "installApk" -> {
                        val path = call.argument<String>("path")
                        if (path.isNullOrBlank()) {
                            result.error("no_path", "percorso APK mancante", null)
                            return@setMethodCallHandler
                        }
                        runOnUiThread { installApk(path) }
                        result.success(true)
                    }
                    else -> result.notImplemented()
                }
            }
    }

    private fun installApk(path: String) {
        val file = File(path)
        if (!file.exists()) return

        // Android 7+ richiede un content:// URI via FileProvider, altrimenti
        // scatta FileUriExposedException.
        try {
            val uri = FileProvider.getUriForFile(
                this, "it.carmassist.carm_assist.fileprovider", file
            )
            startActivity(Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(uri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            })
        } catch (e: Exception) {
            // Fallback (pre-Android 7 / provider non configurato): URI file.
            try {
                val uri = Uri.fromFile(file)
                startActivity(Intent(Intent.ACTION_VIEW).apply {
                    setDataAndType(uri, "application/vnd.android.package-archive")
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                })
            } catch (e2: Exception) {
                // Nessuna installazione possibile.
            }
        }
    }
}
