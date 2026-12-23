TARNI STUDIO — SMTN GROUP / GITHUB PAGES WEBSITE PACK
===================================================
केवल वेबसाइट का सोर्स कोड है। ऐप, पुराने प्रोजेक्ट या मौजूदा वेबसाइट को बदला नहीं गया है।
यह पैक Tarni Studio Pack 08 (com.tarnistudio, version 1.7) के उपलब्ध सोर्स पर आधारित है।

1. ZIP Extract करें।
2. मौजूदा SMTN Group GitHub Pages repository खोलें। उसकी Settings > Pages में
   वर्तमान publishing branch और folder देखें। अगर root publish हो रहा है,
   तो उसमें पहले से मौजूद Tarni Sky, KidsRay आदि के साथ tarniSTUDIO नहीं,
   ठीक इसी नाम का 'tarnistudio' फोल्डर रखें। अगर /docs publish हो रहा है,
   तो docs के अंदर 'tarnistudio' रखें।
3. पुराने index.html, CSS, KidsRay, Tarni Sky और मौजूदा फाइलों को न हटाएँ,
   न overwrite करें। ZIP में दिए 'tarnistudio/' फोल्डर को सुरक्षित जोड़ें।
   अगर ऐसा फोल्डर पहले से है तो पहले उसका बैकअप लें और सामग्री जाँचें।
4. नई सपोर्ट ईमेल बनने तक site-config.js में supportEmail: "" खाली है।
   ईमेल बन जाने पर केवल "" में असली सार्वजनिक ईमेल लिख दें।
   Contact पेज के English/Hindi दोनों भाग स्वतः अपडेट होंगे।
   वास्तविक, उपयोग में आने वाला Privacy Contact उपलब्ध कराए बिना
   Play Console में policy submit न करें।
5. GitHub Pages पर commit करें, और Pages deployment पूरा होने दें।
   अपनी असली प्रकाशित वेबसाइट URL के बाद /tarnistudio/ जोड़ें।
   ये पेज उसी folder के अंदर हैं:
   index.html                 - मुख्य वेबसाइट
   privacy-policy.html        - गोपनीयता नीति (English + Hindi)
   terms-and-conditions.html  - नियम और शर्तें (English + Hindi)
   permissions.html           - App Permissions (English + Hindi)
   credits.html               - Credits (English + Hindi)
   contact.html               - Contact & Support (English + Hindi)
6. पहले से मौजूद SMTN Group root index.html में लिंक जोड़ना हो, तो
   root पर मौजूद उस पेज के अनुकूल सही जगह पर यह एक लाइन जोड़ें:
   <a href="tarnistudio/">Tarni Studio</a>
   यह बदलाव optional है। पिछला root index.html replace न करें।

ADMOB: app-ads.txt
------------------
' app-ads-line-to-merge.txt ' केवल प्रस्तावित record हेतु है, इसे वेबसाइट में
इस नाम से upload न करें। AdMob के वास्तविक app-ads.txt record से मिलाएँ।
मौजूदा domain root app-ads.txt खोलें; यदि एकदम यही line पहले से है तो
कुछ न करें। नहीं है तो अलग लाइन पर verified record append करें।
पुराने apps/publishers के records कभी delete न करें। अगर root file नहीं है,
तो verified record से root पर app-ads.txt बनाएँ।
ब्राउज़र में वास्तविक hostname/app-ads.txt खोलकर जाँचें।
subfolder /tarnistudio/app-ads.txt alone पर्याप्त नहीं है।

PLAY CONSOLE
------------
Developer website: आपकी मौजूदा असली वेबसाइट (यदि वही domain है) पर /tarnistudio/
Privacy policy: उस वेबसाइट पर /tarnistudio/privacy-policy.html
App support email: नई, निगरानी की जाने वाली असली ईमेल
Data safety: यह form वास्तविक final app build और उसके SDKs के data handling के अनुसार भरें।
वर्जन के वास्तविक build के merged Android manifest की भी जाँच करें।
Privacy policy का link ऐप Settings में जोड़ना है; website ZIP इसमें app code बदलता नहीं है।
अगर वेबसाइट और app में दिखने वाले developer का नाम / कानूनी जानकारी अलग है तो
सही जानकारी website और Play Console में मिलाएँ। आयु/target audience वास्तविक सेटिंग के अनुसार रखें।
Credits प्रमुख libraries को पहचानता है; final build के resolved dependencies के वास्तविक
license/NOTICE texts और asset अधिकार जाँचकर उनकी distribution obligations पूरी करें।
Policy में कानून या Play approval की गारंटी नहीं दी गई है। अंतिम policy और build जाँच आवश्यक है।
प्रोजेक्ट, keystore, पासवर्ड, google-services.json, निजी user data या APK गलती से
इस public website repository में upload न करें।

REFERENCE LINKS
---------------
https://support.google.com/googleplay/android-developer/answer/10144311
https://developers.google.com/admob/android/privacy/play-data-disclosure
https://developers.google.com/ml-kit/terms
https://support.google.com/admob/answer/9363762
