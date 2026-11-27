# ML Kit: il plugin Flutter referenzia gli script OCR non inclusi (cinese,
# devanagari, giapponese, coreano) anche se l'app usa solo il latino.
# Senza queste regole R8 interrompe la build per classi mancanti.
-dontwarn com.google.mlkit.vision.text.chinese.**
-dontwarn com.google.mlkit.vision.text.devanagari.**
-dontwarn com.google.mlkit.vision.text.japanese.**
-dontwarn com.google.mlkit.vision.text.korean.**
