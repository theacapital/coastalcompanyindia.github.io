/* Coastal Company website: language switch, today's catch, zones, recipes, 9 AM countdown.
   Prices, zones and recipes match the Android app (lib/catalog.dart, lib/logic.dart,
   lib/recipes_data.dart). Kannada and Tamil text is a first draft for a native speaker to check. */
(function () {
  'use strict';

  // ---------- Text in English, Kannada, Tamil ----------
  var T = {
    skip: ['Skip to content', 'ವಿಷಯಕ್ಕೆ ಹೋಗಿ', 'உள்ளடக்கத்திற்குச் செல்'],
    nav_catch: ["Today's catch", 'ಇಂದಿನ ಮೀನು', 'இன்றைய மீன்கள்'],
    nav_how: ['How it works', 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ', 'எப்படி வேலை செய்கிறது'],
    nav_delivery: ['Delivery', 'ಡೆಲಿವರಿ', 'டெலிவரி'],
    nav_recipes: ['Recipes', 'ಅಡುಗೆಗಳು', 'சமையல்'],
    nav_app: ['Get the app', 'ಆ್ಯಪ್ ಪಡೆಯಿರಿ', 'ஆப் பெறுங்கள்'],
    order_btn: ['Order online', 'ಆನ್‌ಲೈನ್ ಆರ್ಡರ್', 'ஆன்லைனில் ஆர்டர்'],
    login_btn: ['Login', 'ಲಾಗಿನ್', 'உள்நுழைய'],
    order_short: ['Order', 'ಆರ್ಡರ್', 'ஆர்டர்', 'ऑर्डर'],
    apk_note: [
      "Android app · v1.3.18 · 74 MB — after download, allow 'Install unknown apps'",
      "ಆಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್ · v1.3.18 · 74 MB — ಡೌನ್‌ಲೋಡ್ ಆದ ನಂತರ 'Install unknown apps' ಅನುಮತಿಸಿ",
      "ஆண்ட்ராய்டு ஆப் · v1.3.18 · 74 MB — பதிவிறக்கிய பின் 'Install unknown apps' அனுமதியை இயக்குங்கள்",
      "Android ऐप · v1.3.18 · 74 MB — डाउनलोड के बाद 'Install unknown apps' की अनुमति दें"
    ],
    apk_desk: [
      'Android phone? Open this page on your phone to download the app.',
      'ಆಂಡ್ರಾಯ್ಡ್ ಫೋನ್ ಇದೆಯೇ? ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಈ ಪುಟವನ್ನು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ.',
      'ஆண்ட்ராய்டு போன் உள்ளதா? ஆப்பைப் பதிவிறக்க இந்தப் பக்கத்தை உங்கள் போனில் திறங்கள்.',
      'Android फ़ोन है? ऐप डाउनलोड करने के लिए यह पेज अपने फ़ोन पर खोलें।'
    ],
    order_note: [
      'iPhone or any phone: tap Order online. It works in the browser, no app needed.',
      'ಐಫೋನ್ ಅಥವಾ ಯಾವುದೇ ಫೋನ್: ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ. ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆ್ಯಪ್ ಬೇಕಿಲ್ಲ.',
      'ஐபோன் அல்லது எந்த போனும்: ஆன்லைனில் ஆர்டர் அழுத்துங்கள். பிரவுசரிலேயே வேலை செய்யும், ஆப் தேவையில்லை.'
    ],
    wa_btn: ['WhatsApp us', 'WhatsApp ಮಾಡಿ', 'WhatsApp செய்யுங்கள்'],
    privacy: ['Privacy policy', 'ಗೌಪ್ಯತಾ ನೀತಿ', 'தனியுரிமைக் கொள்கை'],
    terms: ['Terms, refunds & delivery', 'ನಿಯಮಗಳು, ಮರುಪಾವತಿ ಮತ್ತು ಡೆಲಿವರಿ', 'விதிமுறைகள், பணம் திருப்பித் தருதல், டெலிவரி'],
    hero_title: ['Fresh from the coast, delivered to you.', 'ಕರಾವಳಿಯಿಂದ ತಾಜಾ, ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ.', 'கடற்கரையிலிருந்து புதிதாக, உங்கள் வீட்டு வாசலுக்கு.'],
    cta_app: ['Get the Android app', 'ಆಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್ ಪಡೆಯಿರಿ', 'ஆண்ட்ராய்டு ஆப் பெறுங்கள்'],
    cta_catch: ["See today's catch", 'ಇಂದಿನ ಮೀನು ನೋಡಿ', 'இன்றைய மீன்களைப் பாருங்கள்'],
    clock_open: ["Today's booking closes in", 'ಇಂದಿನ ಬುಕಿಂಗ್ ಮುಚ್ಚಲು ಉಳಿದಿದೆ', 'இன்றைய முன்பதிவு முடிய'],
    clock_closed: ["Today's booking is closed · Book now for", 'ಇಂದಿನ ಬುಕಿಂಗ್ ಮುಗಿದಿದೆ · ಈಗ ಬುಕ್ ಮಾಡಿ', 'இன்றைய முன்பதிவு முடிந்தது · இப்போது முன்பதிவு'],
    tomorrow: ['Tomorrow', 'ನಾಳೆಗೆ', 'நாளைக்கு'],
    clock_open_short: ['Closes in', 'ಮುಚ್ಚಲು', 'முடிய'],
    slots_label: ['Delivery slots', 'ಡೆಲಿವರಿ ಸಮಯ', 'டெலிவரி நேரம்'],
    slot1: ['9 AM – 11 AM', 'ಬೆಳಿಗ್ಗೆ 9 – 11', 'காலை 9 – 11'],
    slot2: ['4 PM – 8 PM', 'ಸಂಜೆ 4 – 8', 'மாலை 4 – 8'],
    badge1: ['Cleaned & cut to order', 'ಆರ್ಡರ್‌ಗೆ ತಕ್ಕಂತೆ ಸ್ವಚ್ಛ, ಕತ್ತರಿಸಿದ', 'ஆர்டருக்கு ஏற்ப சுத்தம், வெட்டியது'],
    badge2: ['Pay at the door · UPI or cash', 'ಬಾಗಿಲಲ್ಲಿ ಪಾವತಿ · UPI ಅಥವಾ ನಗದು', 'வாசலில் கட்டணம் · UPI அல்லது பணம்'],
    badge3: ['Within 25 km', '25 ಕಿ.ಮೀ ಒಳಗೆ', '25 கி.மீ.க்குள்'],
    catch_eyebrow: ['Priced fresh every morning', 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಹೊಸ ಬೆಲೆ', 'தினமும் காலை புதிய விலை'],
    catch_title: ["Today's catch", 'ಇಂದಿನ ಮೀನು', 'இன்றைய மீன்கள்'],
    all: ['All', 'ಎಲ್ಲಾ', 'அனைத்தும்'],
    per_kg: ['/ kg', '/ ಕೆ.ಜಿ', '/ கிலோ'],
    sold_out: ['Not today', 'ಇಂದು ಇಲ್ಲ', 'இன்று இல்லை'],
    sample_note: [
      'Sample prices for preview. For today\'s live prices, tap Order online or open the app.',
      'ಮುನ್ನೋಟಕ್ಕಾಗಿ ಮಾದರಿ ಬೆಲೆಗಳು. ಇಂದಿನ ನಿಜವಾದ ಬೆಲೆಗೆ ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ ಅಥವಾ ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
      'முன்னோட்டத்திற்கான மாதிரி விலைகள். இன்றைய உண்மையான விலைக்கு ஆன்லைனில் ஆர்டர் அழுத்துங்கள் அல்லது ஆப்பைத் திறக்கவும்.'
    ],
    how_eyebrow: ['Simple and fresh', 'ಸರಳ ಮತ್ತು ತಾಜಾ', 'எளிமையாக, புதிதாக'],
    how_title: ['How pre-booking works', 'ಮುಂಗಡ ಬುಕಿಂಗ್ ಹೇಗೆ', 'முன்பதிவு எப்படி'],
    s1_t: ['Book before 9 AM', 'ಬೆಳಿಗ್ಗೆ 9ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ', 'காலை 9க்குள் முன்பதிவு'],
    s1_d: ['Choose your seafood, how it is cut, and a delivery slot in the app.', 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಮೀನು, ಕತ್ತರಿಸುವ ರೀತಿ ಮತ್ತು ಸಮಯ ಆಯ್ಕೆ ಮಾಡಿ.', 'ஆப்பில் கடல் உணவு, வெட்டும் முறை, நேரத்தைத் தேர்வு செய்யுங்கள்.'],
    s4_t: ['At your door', 'ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ', 'உங்கள் வாசலில்'],
    s4_d: ['Pay by UPI or cash when it arrives.', 'ಬಂದಾಗ UPI ಅಥವಾ ನಗದಿನಲ್ಲಿ ಪಾವತಿಸಿ.', 'வந்ததும் UPI அல்லது பணமாகச் செலுத்துங்கள்.'],
    cuts_title: ['Cut the way you cook', 'ನಿಮ್ಮ ಅಡುಗೆಗೆ ತಕ್ಕ ಕಟ್', 'உங்கள் சமையலுக்கு ஏற்ற வெட்டு'],
    del_eyebrow: ['Within 25 km of our shop', 'ನಮ್ಮ ಅಂಗಡಿಯಿಂದ 25 ಕಿ.ಮೀ ಒಳಗೆ', 'எங்கள் கடையிலிருந்து 25 கி.மீ.க்குள்'],
    del_title: ['Delivery charges', 'ಡೆಲಿವರಿ ಶುಲ್ಕ', 'டெலிவரி கட்டணம்'],
    del_sub: [
      'Three simple zones. The charge is fixed when you book and does not change after weighing.',
      'ಮೂರು ಸರಳ ವಲಯಗಳು. ಶುಲ್ಕ ಬುಕ್ ಮಾಡುವಾಗಲೇ ನಿಗದಿ, ತೂಕದ ನಂತರ ಬದಲಾಗುವುದಿಲ್ಲ.',
      'மூன்று எளிய மண்டலங்கள். கட்டணம் முன்பதிவின்போதே நிர்ணயம், எடைக்குப் பின் மாறாது.'
    ],
    zone: ['Zone', 'ವಲಯ', 'மண்டலம்'],
    km: ['km', 'ಕಿ.ಮೀ', 'கி.மீ'],
    to: ['to', 'ರಿಂದ', 'முதல்'],
    free_from: ['Free from {n}', '{n} ಮೇಲೆ ಉಚಿತ', '{n} முதல் இலவசம்'],
    min_order: ['Minimum order ₹300', 'ಕನಿಷ್ಠ ಆರ್ಡರ್ ₹300', 'குறைந்தபட்ச ஆர்டர் ₹300'],
    rec_eyebrow: ['Free recipes', 'ಉಚಿತ ಅಡುಗೆಗಳು', 'இலவச சமையல் குறிப்புகள்'],
    rec_title: ['Cook it like the coast', 'ಕರಾವಳಿಯ ರುಚಿಯಲ್ಲಿ ಅಡುಗೆ', 'கடற்கரை சுவையில் சமையுங்கள்'],
    rec_sub: [
      'Every recipe is free. Only the seafood comes from us; the rest is from your kitchen.',
      'ಎಲ್ಲಾ ಅಡುಗೆಗಳು ಉಚಿತ. ಸಮುದ್ರಾಹಾರ ನಮ್ಮಿಂದ; ಉಳಿದದ್ದು ನಿಮ್ಮ ಅಡುಗೆಮನೆಯಿಂದ.',
      'எல்லா சமையல் குறிப்புகளும் இலவசம். கடல் உணவு எங்களிடம்; மற்றவை உங்கள் சமையலறையில்.'
    ],
    min: ['min', 'ನಿಮಿಷ', 'நிமிடம்'],
    rec_all: ['Show all {n} recipes', 'ಎಲ್ಲಾ {n} ಅಡುಗೆಗಳನ್ನು ನೋಡಿ', 'அனைத்து {n} சமையல் குறிப்புகளையும் பாருங்கள்'],
    add_cart: ['Add to cart', 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ', 'கூடையில் சேர்', 'कार्ट में डालें'],
    rec_out: ['Not available today.', 'ಇಂದು ಲಭ್ಯವಿಲ್ಲ.', 'இன்று கிடைக்காது.', 'आज उपलब्ध नहीं।'],
    rec_fish: ['Seafood from Coastal', 'ಕೋಸ್ಟಲ್‌ನಿಂದ ಸಮುದ್ರಾಹಾರ', 'கோஸ்டலிலிருந்து கடல் உணவு', 'कोस्टल का सीफ़ूड'],
    rec_kitchen: ['From your kitchen', 'ನಿಮ್ಮ ಅಡುಗೆಮನೆಯಿಂದ', 'உங்கள் சமையலறையிலிருந்து', 'आपकी रसोई से'],
    sig_tab: ['Pickle & masala', 'ಉಪ್ಪಿನಕಾಯಿ & ಮಸಾಲ', 'ஊறுகாய் & மசாலா', 'अचार और मसाला'],
    dl_short: ['Download app', 'ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್', 'ஆப் பதிவிறக்கு', 'ऐप डाउनलोड करें'],
    up_to_km: ['Up to {n} km', '{n} ಕಿ.ಮೀ ವರೆಗೆ', '{n} கி.மீ வரை', '{n} km तक'],
    chat_hi: ['Hi! What would you like to know?', 'ನಮಸ್ಕಾರ! ನಿಮಗೆ ಏನು ತಿಳಿಯಬೇಕು?', 'வணக்கம்! என்ன தெரிந்துகொள்ள வேண்டும்?', 'नमस्ते! आप क्या जानना चाहते हैं?'],
    chat_wa: ['Chat with us on WhatsApp', 'WhatsApp ನಲ್ಲಿ ಮಾತನಾಡಿ', 'WhatsApp-இல் பேசுங்கள்', 'WhatsApp पर बात करें'],
    sig_soon: ['Coming soon', 'ಶೀಘ್ರದಲ್ಲೇ', 'விரைவில்', 'जल्द आ रहा है'],
    sig_brand: ['Coastal Signature', 'ಕೋಸ್ಟಲ್ ಸಿಗ್ನೇಚರ್', 'கோஸ்டல் சிக்னேச்சர்', 'कोस्टल सिग्नेचर'],
    sig_title: ['The taste of the coast, in a jar.', 'ಕರಾವಳಿಯ ರುಚಿ, ಈಗ ಜಾಡಿಯಲ್ಲಿ.', 'கடற்கரையின் சுவை, இனி ஜாடியில்.', 'समुद्र किनारे का स्वाद, अब जार में।'],
    sig_sub: ['Something special is on its way. Be the first to taste it.', 'ವಿಶೇಷವಾದದ್ದು ಬರುತ್ತಿದೆ. ಮೊದಲು ರುಚಿ ನೋಡುವವರು ನೀವಾಗಿ.', 'ஸ்பெஷலான ஒன்று வருகிறது. முதலில் ருசிப்பவர் நீங்களாக இருங்கள்.', 'कुछ ख़ास आ रहा है। सबसे पहले स्वाद आप लें।'],
    sig_p: ['Seafood pickle', 'ಸಮುದ್ರಾಹಾರ ಉಪ್ಪಿನಕಾಯಿ', 'கடல் உணவு ஊறுகாய்', 'सीफ़ूड अचार'],
    sig_pd: ['Spicy, tangy, hard to share.', 'ಖಾರ, ಹುಳಿ, ಹಂಚಲು ಮನಸ್ಸೇ ಬಾರದು.', 'காரம், புளிப்பு, பகிர மனசே வராது.', 'तीखा, खट्टा, बाँटने का मन न करे।'],
    sig_m: ['Seafood masala', 'ಸಮುದ್ರಾಹಾರ ಮಸಾಲ', 'கடல் உணவு மசாலா', 'सीफ़ूड मसाला'],
    sig_md: ['A new taste for your fish curry.', 'ನಿಮ್ಮ ಮೀನು ಸಾರಿಗೆ ಹೊಸ ರುಚಿ.', 'உங்கள் மீன் குழம்புக்கு புது சுவை.', 'आपकी मछली करी को नया स्वाद।'],
    sig_btn: ['Tell me first on WhatsApp', 'WhatsApp ನಲ್ಲಿ ಮೊದಲು ತಿಳಿಸಿ', 'WhatsApp-இல் முதலில் சொல்லுங்கள்', 'WhatsApp पर मुझे पहले बताएँ'],
    rec_open: ['See the recipe', 'ಅಡುಗೆ ವಿಧಾನ ನೋಡಿ', 'செய்முறை பார்க்க', 'रेसिपी देखें'],
    people: ['people', 'ಜನ', 'பேர்', 'लोग'],
    people_less: ['Fewer people', 'ಕಡಿಮೆ ಜನ', 'குறைவான பேர்', 'कम लोग'],
    people_more: ['More people', 'ಹೆಚ್ಚು ಜನ', 'அதிக பேர்', 'ज़्यादा लोग'],
    rec_kcal: ['About {n} kcal per person', 'ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ ಸುಮಾರು {n} kcal', 'ஒருவருக்கு சுமார் {n} kcal', 'प्रति व्यक्ति लगभग {n} kcal'],
    rec_how: ['How to cook', 'ಮಾಡುವ ವಿಧಾನ', 'செய்முறை', 'बनाने का तरीका'],
    rec_close: ['Close', 'ಮುಚ್ಚಿ', 'மூடு', 'बंद करें'],
    kg: ['kg', 'ಕೆಜಿ', 'கிலோ', 'किलो'],
    uses: ['Uses', 'ಬಳಸುವುದು', 'தேவை'],
    p1_t: ['Not available? We call you.', 'ಸಿಗದಿದ್ದರೆ? ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.', 'கிடைக்கவில்லையா? அழைக்கிறோம்.'],
    p1_d: ['If a fish runs out, our team phones you and you decide together.', 'ಮೀನು ಮುಗಿದರೆ ನಮ್ಮ ತಂಡ ಕರೆ ಮಾಡಿ ನಿಮ್ಮೊಂದಿಗೆ ತೀರ್ಮಾನಿಸುತ್ತದೆ.', 'மீன் தீர்ந்தால் எங்கள் குழு அழைத்து உங்களுடன் முடிவு செய்யும்.'],
    p2_t: ['Weighed before cleaning', 'ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ', 'சுத்தம் செய்வதற்கு முன் எடை'],
    p2_d: ['You pay for this weight. After cleaning, it weighs less.', 'ಈ ತೂಕಕ್ಕೆ ಪಾವತಿ. ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ತೂಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', 'இந்த எடைக்குத்தான் கட்டணம். சுத்தம் செய்த பின் எடை குறையும்.'],
    p3_t: ['Cancel until 9 AM', 'ಬೆಳಿಗ್ಗೆ 9ರವರೆಗೆ ರದ್ದು', 'காலை 9 வரை ரத்து'],
    p3_d: ['Plans changed? Cancel free before the cut-off.', 'ಯೋಜನೆ ಬದಲಾಯಿತೇ? 9ರೊಳಗೆ ಉಚಿತವಾಗಿ ರದ್ದು ಮಾಡಿ.', 'திட்டம் மாறியதா? 9 மணிக்குள் இலவசமாக ரத்து செய்யுங்கள்.'],
    app_eyebrow: ['App and online', 'ಆ್ಯಪ್ ಮತ್ತು ಆನ್‌ಲೈನ್', 'ஆப் மற்றும் ஆன்லைன்'],
    app_title: ['Book in under a minute', 'ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಬುಕ್ ಮಾಡಿ', 'ஒரு நிமிடத்தில் முன்பதிவு'],
    app_sub: [
      'Live prices, cleaning options, order tracking with notifications at every step, and free recipes. In English, Tamil, Kannada, Hindi, Telugu and Malayalam.',
      'ದಿನದ ಬೆಲೆ, ಕತ್ತರಿಸುವ ಆಯ್ಕೆ, ಪ್ರತಿ ಹಂತಕ್ಕೂ ನೋಟಿಫಿಕೇಶನ್‌ನೊಂದಿಗೆ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್, ಮತ್ತು ಉಚಿತ ಅಡುಗೆಗಳು. ಇಂಗ್ಲಿಷ್, ತಮಿಳು, ಕನ್ನಡ, ಹಿಂದಿ, ತೆಲುಗು ಮತ್ತು ಮಲಯಾಳಂನಲ್ಲಿ.',
      'அன்றைய விலை, வெட்டும் தேர்வுகள், ஒவ்வொரு கட்டத்திலும் நோட்டிஃபிகேஷனுடன் ஆர்டர் கண்காணிப்பு, இலவச சமையல் குறிப்புகள். ஆங்கிலம், தமிழ், கன்னடம், இந்தி, தெலுங்கு, மலையாளத்தில்.'
    ],
    dl_btn: ['Download for Android', 'ಆಂಡ್ರಾಯ್ಡ್‌ಗೆ ಡೌನ್‌ಲೋಡ್', 'ஆண்ட்ராய்டுக்கு பதிவிறக்கு'],
    play_soon: ['Google Play · coming soon', 'Google Play · ಶೀಘ್ರದಲ್ಲೇ', 'Google Play · விரைவில்'],
    faq_title: ['Good to know', 'ತಿಳಿದಿರಲಿ', 'தெரிந்துகொள்ளுங்கள்'],
    q1: ['When will my order arrive?', 'ನನ್ನ ಆರ್ಡರ್ ಯಾವಾಗ ಬರುತ್ತದೆ?', 'என் ஆர்டர் எப்போது வரும்?'],
    a1: [
      'Book before 9 AM for delivery the same day, or pick tomorrow if that suits you better. Choose 9 AM – 11 AM or 4 PM – 8 PM. After 9 AM, your order comes the next day.',
      'ಅದೇ ದಿನದ ಡೆಲಿವರಿಗೆ ಬೆಳಿಗ್ಗೆ 9ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ, ಅಥವಾ ಬೇಕಿದ್ದರೆ ನಾಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. 9 – 11 ಅಥವಾ 4 – 8 ಆಯ್ಕೆ ಮಾಡಿ. 9ರ ನಂತರ ಮಾಡಿದರೆ ಮರುದಿನ ಬರುತ್ತದೆ.',
      'அதே நாள் டெலிவரிக்கு காலை 9க்குள் முன்பதிவு செய்யுங்கள், வேண்டுமானால் நாளையைத் தேர்வு செய்யலாம். 9 – 11 அல்லது 4 – 8 தேர்வு செய்யுங்கள். 9க்குப் பிறகு செய்தால் அடுத்த நாள் வரும்.'
    ],
    q2: ['How is the weight billed?', 'ತೂಕಕ್ಕೆ ಬಿಲ್ ಹೇಗೆ?', 'எடைக்கு பில் எப்படி?'],
    a2: ['Seafood is priced per kg. You pay for exactly the weight you book, plus delivery. We weigh it before cleaning. After cleaning, it weighs less.', 'ಬೆಲೆ ಪ್ರತಿ ಕೆ.ಜಿಗೆ. ನೀವು ಬುಕ್ ಮಾಡಿದ ತೂಕಕ್ಕೆ ಮಾತ್ರ ಪಾವತಿ, ಜೊತೆಗೆ ಡೆಲಿವರಿ. ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ ಮಾಡುತ್ತೇವೆ. ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ತೂಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', 'விலை ஒரு கிலோவுக்கு. நீங்கள் முன்பதிவு செய்த எடைக்கு மட்டுமே கட்டணம், கூடவே டெலிவரி. சுத்தம் செய்வதற்கு முன் எடை போடுவோம். சுத்தம் செய்த பின் எடை குறையும்.'],
    q3: ['Do you sell other groceries?', 'ಬೇರೆ ದಿನಸಿ ಮಾರುತ್ತೀರಾ?', 'மற்ற மளிகைப் பொருட்கள் விற்கிறீர்களா?'],
    a3: [
      'No. We sell only our own fresh seafood. Recipes list the other ingredients for you to use from your kitchen.',
      'ಇಲ್ಲ. ನಾವು ನಮ್ಮ ತಾಜಾ ಸಮುದ್ರಾಹಾರ ಮಾತ್ರ ಮಾರುತ್ತೇವೆ. ಉಳಿದ ಪದಾರ್ಥಗಳು ನಿಮ್ಮ ಅಡುಗೆಮನೆಯಿಂದ.',
      'இல்லை. எங்கள் புதிய கடல் உணவு மட்டுமே. மற்ற பொருட்கள் உங்கள் சமையலறையிலிருந்து.'
    ],
    q4: ['Which areas do you deliver to?', 'ಯಾವ ಪ್ರದೇಶಗಳಿಗೆ ಡೆಲಿವರಿ?', 'எந்தப் பகுதிகளுக்கு டெலிவரி?'],
    q5: ['I have an iPhone. How do I order?', 'ನನ್ನ ಬಳಿ ಐಫೋನ್ ಇದೆ. ಹೇಗೆ ಆರ್ಡರ್ ಮಾಡಲಿ?', 'என்னிடம் ஐபோன் உள்ளது. எப்படி ஆர்டர் செய்வது?'],
    a5: [
      'Tap Order online. It opens in Safari or any browser, with the same live prices, map, order tracking and recipes as the Android app.',
      'ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ. Safari ಅಥವಾ ಯಾವುದೇ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ; ಆಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್‌ನಂತೆಯೇ ದಿನದ ಬೆಲೆ, ನಕ್ಷೆ, ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್, ಅಡುಗೆಗಳು.',
      'ஆன்லைனில் ஆர்டர் அழுத்துங்கள். Safari அல்லது எந்த பிரவுசரிலும் திறக்கும்; ஆண்ட்ராய்டு ஆப் போலவே அன்றைய விலை, வரைபடம், ஆர்டர் கண்காணிப்பு, சமையல் குறிப்புகள்.'
    ],
    q6: ['How do I contact you?', 'ನಿಮ್ಮನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸುವುದು?', 'உங்களை எப்படி தொடர்பு கொள்வது?'],
    a6: [
      'WhatsApp or call our {town} shop on {phone}, or email coastalcompanyindia@gmail.com.',
      'ನಮ್ಮ {town} ಅಂಗಡಿಗೆ {phone} ಗೆ WhatsApp ಅಥವಾ ಕರೆ ಮಾಡಿ, ಅಥವಾ coastalcompanyindia@gmail.com ಗೆ ಇಮೇಲ್ ಮಾಡಿ.',
      'எங்கள் {town} கடைக்கு {phone} க்கு WhatsApp அல்லது அழைக்கவும், அல்லது coastalcompanyindia@gmail.com க்கு மின்னஞ்சல் செய்யவும்.'
    ],
    a4: [
      'Anywhere within 25 km of our shop in Bangalore. Further away? Put your pin on the map and tap "Notify me when you come". We will tell you when we start delivering there.',
      'ಬೆಂಗಳೂರಿನ ನಮ್ಮ ಅಂಗಡಿಯಿಂದ 25 ಕಿ.ಮೀ ಒಳಗೆ ಎಲ್ಲಿಯಾದರೂ. ಅದಕ್ಕಿಂತ ದೂರವೇ? ನಕ್ಷೆಯಲ್ಲಿ ಪಿನ್ ಇಟ್ಟು "ನೀವು ಬಂದಾಗ ನನಗೆ ತಿಳಿಸಿ" ಒತ್ತಿ. ಅಲ್ಲಿ ಡೆಲಿವರಿ ಶುರುವಾದಾಗ ತಿಳಿಸುತ್ತೇವೆ.',
      'பெங்களூருவில் உள்ள எங்கள் கடையிலிருந்து 25 கி.மீ.க்குள் எங்கும். அதற்கு மேல் தூரமா? வரைபடத்தில் பின் வைத்து "நீங்கள் வரும்போது எனக்குத் தெரிவியுங்கள்" அழுத்துங்கள். அங்கு டெலிவரி தொடங்கும்போது சொல்கிறோம்.'
    ],
    q7: ['Do you supply restaurants and hotels?', 'ರೆಸ್ಟೋರೆಂಟ್, ಹೋಟೆಲ್‌ಗಳಿಗೆ ಪೂರೈಸುತ್ತೀರಾ?', 'உணவகங்கள், ஹோட்டல்களுக்கு வழங்குகிறீர்களா?'],
    a7: [
      'Yes. In the app, open Account and tap "Apply as a restaurant". Once the shop approves, you get restaurant prices and a GST bill.',
      'ಹೌದು. ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಾತೆ ತೆರೆದು "ರೆಸ್ಟೋರೆಂಟ್ ಆಗಿ ಅರ್ಜಿ ಹಾಕಿ" ಒತ್ತಿ. ಅಂಗಡಿ ಒಪ್ಪಿದ ನಂತರ ರೆಸ್ಟೋರೆಂಟ್ ಬೆಲೆ ಮತ್ತು GST ಬಿಲ್ ಸಿಗುತ್ತದೆ.',
      'ஆம். ஆப்பில் கணக்கு திறந்து "உணவகமாக விண்ணப்பிக்கவும்" அழுத்துங்கள். கடை ஒப்புதல் தந்ததும் உணவக விலையும் GST பில்லும் கிடைக்கும்.'
    ],
    tagline: ['Fresh from the coast, delivered to you.', 'ಕರಾವಳಿಯಿಂದ ತಾಜಾ, ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ.', 'கடற்கரையிலிருந்து புதிதாக, உங்கள் வாசலுக்கு.'],
    foot_visit: ['Find us', 'ನಮ್ಮ ವಿಳಾಸ', 'எங்கள் முகவரி'],
    foot_addr: ['{addr}', '{addr}', '{addr}'],
    foot_hours_t: ['Bookings', 'ಬುಕಿಂಗ್', 'முன்பதிவு'],
    credits_t: ['Photo credits', 'ಫೋಟೋ ಕೃಪೆ', 'புகைப்பட நன்றி'],
    credits_d: [
      'Our product pictures are made with AI. The fish you get may look a little different.',
      'ನಮ್ಮ ಉತ್ಪನ್ನಗಳ ಚಿತ್ರಗಳನ್ನು AI ಬಳಸಿ ಮಾಡಲಾಗಿದೆ. ನಿಮಗೆ ಸಿಗುವ ಮೀನು ಸ್ವಲ್ಪ ಬೇರೆಯಾಗಿ ಕಾಣಬಹುದು.',
      'எங்கள் பொருட்களின் படங்கள் AI மூலம் உருவாக்கப்பட்டவை. உங்களுக்குக் கிடைக்கும் மீன் சற்று வேறுபட்டுத் தெரியலாம்.'
    ],
    foot_hours: [
      'Daily until 9 AM · Delivery 9 AM – 11 AM and 4 PM – 8 PM',
      'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರವರೆಗೆ · ಡೆಲಿವರಿ 9 – 11 ಮತ್ತು ಸಂಜೆ 4 – 8',
      'தினமும் காலை 9 வரை · டெலிவரி 9 – 11, மாலை 4 – 8'
    ],
    hero_eyebrow: ['{town}', '{town}', '{town}'],
    hero_sub: ['Pre-book fish, prawns and squid before 9 AM. We weigh it before cleaning, clean and cut it the way you cook, and deliver it the same day.', 'ಬೆಳಿಗ್ಗೆ 9ರೊಳಗೆ ಮೀನು, ಸಿಗಡಿ, ಬೊಂಡಾಸ್ ಮುಂಗಡ ಬುಕ್ ಮಾಡಿ. ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ ಮಾಡಿ, ನೀವು ಅಡುಗೆ ಮಾಡುವಂತೆ ಕತ್ತರಿಸಿ, ಅದೇ ದಿನ ತಲುಪಿಸುತ್ತೇವೆ.', 'காலை 9 மணிக்குள் மீன், இறால், கணவாய் முன்பதிவு செய்யுங்கள். சுத்தம் செய்வதற்கு முன் எடை போட்டு, நீங்கள் சமைக்கும் விதத்தில் வெட்டி, அதே நாளில் கொண்டு வருகிறோம்.'],
    hero_sub_pre: ['Pre-book fish, prawns and squid by 11:59 PM and pay online. We weigh it before cleaning, clean and cut it the way you cook, and deliver it the next day.', 'ರಾತ್ರಿ 11:59ರೊಳಗೆ ಮೀನು, ಸಿಗಡಿ, ಬೊಂಡಾಸ್ ಬುಕ್ ಮಾಡಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ. ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ ಮಾಡಿ, ನೀವು ಅಡುಗೆ ಮಾಡುವಂತೆ ಕತ್ತರಿಸಿ, ಮರುದಿನ ತಲುಪಿಸುತ್ತೇವೆ.', 'இரவு 11:59க்குள் மீன், இறால், கணவாய் முன்பதிவு செய்து ஆன்லைனில் பணம் செலுத்துங்கள். சுத்தம் செய்வதற்கு முன் எடை போட்டு, நீங்கள் சமைக்கும் விதத்தில் வெட்டி, அடுத்த நாள் கொண்டு வருகிறோம்.'],
    slick: ['In Dharapuram, Slick delivers your order.', 'ಧಾರಾಪುರಂನಲ್ಲಿ ನಿಮ್ಮ ಆರ್ಡರ್ ಅನ್ನು Slick ಡೆಲಿವರಿ ಮಾಡುತ್ತದೆ.', 'தாராபுரத்தில் உங்கள் ஆர்டரை Slick டெலிவரி செய்கிறது.', 'धारापुरम में आपका ऑर्डर Slick डिलीवर करता है।'],
    soon_note: ['Our {town} shop opens soon. WhatsApp us on {phone} to hear first.', 'ನಮ್ಮ {town} ಅಂಗಡಿ ಶೀಘ್ರದಲ್ಲೇ ಆರಂಭ. ಮೊದಲು ತಿಳಿಯಲು {phone} ಗೆ WhatsApp ಮಾಡಿ.', 'எங்கள் {town} கடை விரைவில் தொடங்குகிறது. முதலில் தெரிந்துகொள்ள {phone} க்கு WhatsApp செய்யுங்கள்.'],
    badge2_pre: ['Pay online when you book', 'ಬುಕ್ ಮಾಡುವಾಗಲೇ ಆನ್‌ಲೈನ್ ಪಾವತಿ', 'முன்பதிவின்போதே ஆன்லைன் கட்டணம்'],
    badge3_pre: ['Within 15 km', '15 ಕಿ.ಮೀ ಒಳಗೆ', '15 கி.மீ.க்குள்'],
    clock_open_pre: ['Tomorrow\'s booking closes in', 'ನಾಳೆಯ ಬುಕಿಂಗ್ ಮುಚ್ಚಲು ಉಳಿದಿದೆ', 'நாளைய முன்பதிவு முடிய'],
    catch_sub: ['Prices are per kg, weighed before cleaning. After cleaning, it weighs less.', 'ಬೆಲೆ ಪ್ರತಿ ಕೆ.ಜಿಗೆ, ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲಿನ ತೂಕ. ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ತೂಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', 'விலை ஒரு கிலோவுக்கு, சுத்தம் செய்வதற்கு முன் எடை. சுத்தம் செய்த பின் எடை குறையும்.'],
    price_app: ['Price in the app', 'ಬೆಲೆ ಆ್ಯಪ್‌ನಲ್ಲಿ', 'விலை ஆப்பில்'],
    sample_note_pre: ['{town} prices are set every day in the app. Tap Order online to see today\'s prices.', '{town} ಬೆಲೆಗಳನ್ನು ಪ್ರತಿದಿನ ಆ್ಯಪ್‌ನಲ್ಲಿ ನಿಗದಿ ಮಾಡಲಾಗುತ್ತದೆ. ಇಂದಿನ ಬೆಲೆ ನೋಡಲು ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ.', '{town} விலைகள் தினமும் ஆப்பில் நிர்ணயிக்கப்படும். இன்றைய விலையைப் பார்க்க ஆன்லைனில் ஆர்டர் அழுத்துங்கள்.'],
    s1_t_pre: ['Book by 11:59 PM', 'ರಾತ್ರಿ 11:59ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ', 'இரவு 11:59க்குள் முன்பதிவு'],
    s1_d_pre: ['Choose your seafood, how it is cut, and a delivery slot for tomorrow in the app.', 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಮೀನು, ಕತ್ತರಿಸುವ ರೀತಿ ಮತ್ತು ನಾಳೆಯ ಸಮಯ ಆಯ್ಕೆ ಮಾಡಿ.', 'ஆப்பில் கடல் உணவு, வெட்டும் முறை, நாளைய நேரத்தைத் தேர்வு செய்யுங்கள்.'],
    s2_t: ['Weighed, then cleaned', 'ತೂಕ, ನಂತರ ಸ್ವಚ್ಛ', 'எடை, பிறகு சுத்தம்'],
    s2_d: ['We weigh it before cleaning, then clean and cut it exactly the way you asked.', 'ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ ಮಾಡಿ, ನಂತರ ನೀವು ಕೇಳಿದಂತೆಯೇ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಕತ್ತರಿಸುತ್ತೇವೆ.', 'சுத்தம் செய்வதற்கு முன் எடை போட்டு, பிறகு நீங்கள் கேட்டபடியே சுத்தம் செய்து வெட்டுகிறோம்.'],
    s2_t_pre: ['Pay online', 'ಆನ್‌ಲೈನ್ ಪಾವತಿ', 'ஆன்லைனில் கட்டணம்'],
    s2_d_pre: ['Pay when you book, by UPI, card or net banking. The price is fixed.', 'ಬುಕ್ ಮಾಡುವಾಗಲೇ UPI, ಕಾರ್ಡ್ ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಪಾವತಿಸಿ. ಬೆಲೆ ನಿಗದಿ.', 'முன்பதிவின்போதே UPI, கார்டு அல்லது நெட் பேங்கிங் மூலம் செலுத்துங்கள். விலை நிலையானது.'],
    s3_t: ['You pay for exactly the weight you book', 'ಬುಕ್ ಮಾಡಿದ ತೂಕಕ್ಕೆ ಮಾತ್ರ ಪಾವತಿ', 'முன்பதிவு செய்த எடைக்கு மட்டுமே கட்டணம்'],
    s3_d: ['Book 1 kg, pay for 1 kg. We weigh it before cleaning. After cleaning, it weighs less.', '1 ಕೆ.ಜಿ ಬುಕ್ ಮಾಡಿದರೆ 1 ಕೆ.ಜಿಗೆ ಪಾವತಿ. ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ ಮಾಡುತ್ತೇವೆ. ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ತೂಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', '1 கிலோ முன்பதிவு செய்தால் 1 கிலோவுக்குத்தான் கட்டணம். சுத்தம் செய்வதற்கு முன் எடை போடுவோம். சுத்தம் செய்த பின் எடை குறையும்.'],
    s3_t_pre: ['Weighed, then cleaned', 'ತೂಕ, ನಂತರ ಸ್ವಚ್ಛ', 'எடை, பிறகு சுத்தம்'],
    s3_d_pre: ['The exact weight you booked, weighed before cleaning, then cut the way you asked. After cleaning, it weighs less.', 'ನೀವು ಬುಕ್ ಮಾಡಿದ ನಿಖರ ತೂಕ, ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು ತೂಕ ಮಾಡಿ, ನಂತರ ನೀವು ಕೇಳಿದಂತೆ ಕತ್ತರಿಸುತ್ತೇವೆ. ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ತೂಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', 'நீங்கள் முன்பதிவு செய்த சரியான எடை, சுத்தம் செய்வதற்கு முன் எடை போட்டு, பிறகு நீங்கள் கேட்டபடி வெட்டுகிறோம். சுத்தம் செய்த பின் எடை குறையும்.'],
    s4_d_pre: ['Delivered the next day in the slot you chose. Nothing to pay at the door.', 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಸಮಯದಲ್ಲಿ ಮರುದಿನ ತಲುಪಿಸುತ್ತೇವೆ. ಬಾಗಿಲಲ್ಲಿ ಪಾವತಿ ಇಲ್ಲ.', 'நீங்கள் தேர்வு செய்த நேரத்தில் அடுத்த நாள் கொண்டு வருகிறோம். வாசலில் கட்டணம் இல்லை.'],
    del_eyebrow_pre: ['Up to 15 km from our shop', 'ನಮ್ಮ ಅಂಗಡಿಯಿಂದ 15 ಕಿ.ಮೀ ವರೆಗೆ', 'எங்கள் கடையிலிருந்து 15 கி.மீ வரை'],
    del_sub_pre: ['₹15 per km by road from our shop, up to 15 km. You see the exact charge in the app before you pay.', 'ನಮ್ಮ ಅಂಗಡಿಯಿಂದ ರಸ್ತೆ ದೂರಕ್ಕೆ ಪ್ರತಿ ಕಿ.ಮೀಗೆ ₹15, 15 ಕಿ.ಮೀ ವರೆಗೆ. ಪಾವತಿಸುವ ಮೊದಲು ಆ್ಯಪ್‌ನಲ್ಲಿ ನಿಖರ ಶುಲ್ಕ ಕಾಣುತ್ತದೆ.', 'எங்கள் கடையிலிருந்து சாலை தூரத்திற்கு ஒரு கி.மீ.க்கு ₹15, 15 கி.மீ வரை. பணம் செலுத்தும் முன் ஆப்பில் சரியான கட்டணம் தெரியும்.'],
    per_km_t: ['By distance', 'ದೂರದ ಪ್ರಕಾರ', 'தூரத்தின்படி'],
    per_km: ['per km', 'ಪ್ರತಿ ಕಿ.ಮೀ', 'ஒரு கி.மீ.க்கு'],
    a1_pre: ['Book by 11:59 PM and we deliver the next day. Choose 9 AM – 11 AM or 4 PM – 8 PM.', 'ರಾತ್ರಿ 11:59ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ, ಮರುದಿನ ತಲುಪಿಸುತ್ತೇವೆ. 9 – 11 ಅಥವಾ 4 – 8 ಆಯ್ಕೆ ಮಾಡಿ.', 'இரவு 11:59க்குள் முன்பதிவு செய்யுங்கள், அடுத்த நாள் கொண்டு வருகிறோம். 9 – 11 அல்லது 4 – 8 தேர்வு செய்யுங்கள்.'],
    q2_pre: ['How do I pay?', 'ಹೇಗೆ ಪಾವತಿಸುವುದು?', 'எப்படி பணம் செலுத்துவது?'],
    a2_pre: ['Online when you book. The app shows how, for example by UPI from any UPI app. You pay for the exact weight you book (weighed before cleaning) plus delivery. Nothing to pay at the door. After cleaning, it weighs less.', 'ಬುಕ್ ಮಾಡುವಾಗಲೇ ಆನ್‌ಲೈನ್. ಹೇಗೆ ಎಂದು ಆ್ಯಪ್ ತೋರಿಸುತ್ತದೆ, ಉದಾಹರಣೆಗೆ ಯಾವುದೇ UPI ಆ್ಯಪ್ ಮೂಲಕ. ನೀವು ಬುಕ್ ಮಾಡಿದ ನಿಖರ ತೂಕಕ್ಕೆ (ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು) ಮತ್ತು ಡೆಲಿವರಿಗೆ ಪಾವತಿ. ಬಾಗಿಲಲ್ಲಿ ಏನೂ ಪಾವತಿಸಬೇಕಿಲ್ಲ. ಸ್ವಚ್ಛಗೊಳಿಸಿದ ನಂತರ ತೂಕ ಕಡಿಮೆಯಾಗುತ್ತದೆ.', 'முன்பதிவின்போதே ஆன்லைனில். எப்படி என்று ஆப் காட்டும், உதாரணமாக எந்த UPI ஆப் மூலமும். நீங்கள் முன்பதிவு செய்த சரியான எடைக்கும் (சுத்தம் செய்வதற்கு முன்) டெலிவரிக்கும் கட்டணம். வாசலில் எதுவும் செலுத்த வேண்டாம். சுத்தம் செய்த பின் எடை குறையும்.'],
    q8: ['Can I cancel my order?', 'ಆರ್ಡರ್ ರದ್ದು ಮಾಡಬಹುದೇ?', 'ஆர்டரை ரத்து செய்யலாமா?'],
    a8: ['Yes, free, until 9 AM on the delivery day, before we start cleaning. Open the Orders tab in the app and tap Cancel.', 'ಹೌದು, ಡೆಲಿವರಿ ದಿನ ಬೆಳಿಗ್ಗೆ 9ರವರೆಗೆ ಉಚಿತವಾಗಿ, ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲು. ಆ್ಯಪ್‌ನ ಆರ್ಡರ್‌ಗಳ ಟ್ಯಾಬ್ ತೆರೆದು ರದ್ದು ಒತ್ತಿ.', 'ஆம், டெலிவரி நாள் காலை 9 வரை இலவசமாக, சுத்தம் செய்யத் தொடங்கும் முன். ஆப்பில் ஆர்டர்கள் பகுதியைத் திறந்து ரத்து அழுத்துங்கள்.'],
    a8_pre: ['No. Once an order is booked and paid, it cannot be cancelled, because we buy and prepare the fish for you. Please check the items, weight and day before you pay.', 'ಇಲ್ಲ. ಬುಕ್ ಮಾಡಿ ಪಾವತಿಸಿದ ನಂತರ ಆರ್ಡರ್ ರದ್ದು ಮಾಡಲು ಆಗುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ನಿಮಗಾಗಿ ಮೀನು ತಂದು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ. ಪಾವತಿಸುವ ಮೊದಲು ಐಟಂ, ತೂಕ ಮತ್ತು ದಿನವನ್ನು ಪರಿಶೀಲಿಸಿ.', 'இல்லை. முன்பதிவு செய்து பணம் செலுத்திய பிறகு ஆர்டரை ரத்து செய்ய முடியாது, ஏனெனில் உங்களுக்காக மீன் வாங்கித் தயார் செய்கிறோம். பணம் செலுத்தும் முன் பொருட்கள், எடை, நாளைச் சரிபார்க்கவும்.'],
    a4_pre: ['Within 15 km of our {town} shop ({addr}). Further away? Put your pin on the map and tap "Notify me when you come". We will tell you when we start delivering there.', 'ನಮ್ಮ {town} ಅಂಗಡಿಯಿಂದ ({addr}) 15 ಕಿ.ಮೀ ಒಳಗೆ. ಅದಕ್ಕಿಂತ ದೂರವೇ? ನಕ್ಷೆಯಲ್ಲಿ ಪಿನ್ ಇಟ್ಟು "ನೀವು ಬಂದಾಗ ನನಗೆ ತಿಳಿಸಿ" ಒತ್ತಿ. ಅಲ್ಲಿ ಡೆಲಿವರಿ ಶುರುವಾದಾಗ ತಿಳಿಸುತ್ತೇವೆ.', 'எங்கள் {town} கடையிலிருந்து ({addr}) 15 கி.மீ.க்குள். அதற்கு மேல் தூரமா? வரைபடத்தில் பின் வைத்து "நீங்கள் வரும்போது எனக்குத் தெரிவியுங்கள்" அழுத்துங்கள். அங்கு டெலிவரி தொடங்கும்போது சொல்கிறோம்.'],
    a7_pre: ['Yes. In the app, open Account and tap "Apply as a restaurant". Once approved, you get restaurant prices, a GST bill and frozen fish. In {town}, frozen fish is only for restaurants.', 'ಹೌದು. ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಾತೆ ತೆರೆದು "ರೆಸ್ಟೋರೆಂಟ್ ಆಗಿ ಅರ್ಜಿ ಹಾಕಿ" ಒತ್ತಿ. ಒಪ್ಪಿಗೆಯಾದ ನಂತರ ರೆಸ್ಟೋರೆಂಟ್ ಬೆಲೆ, GST ಬಿಲ್ ಮತ್ತು ಫ್ರೋಜನ್ ಮೀನು ಸಿಗುತ್ತದೆ. {town} ಅಂಗಡಿಯಲ್ಲಿ ಫ್ರೋಜನ್ ಮೀನು ರೆಸ್ಟೋರೆಂಟ್‌ಗಳಿಗೆ ಮಾತ್ರ.', 'ஆம். ஆப்பில் கணக்கு திறந்து "உணவகமாக விண்ணப்பிக்கவும்" அழுத்துங்கள். ஒப்புதல் கிடைத்ததும் உணவக விலை, GST பில், ஃப்ரோசன் மீன் கிடைக்கும். {town} கடையில் ஃப்ரோசன் மீன் உணவகங்களுக்கு மட்டுமே.'],
    foot_hours_pre: ['Daily until 11:59 PM for next-day delivery · 9 AM – 11 AM and 4 PM – 8 PM', 'ಪ್ರತಿದಿನ ರಾತ್ರಿ 11:59ರವರೆಗೆ, ಮರುದಿನ ಡೆಲಿವರಿ · 9 – 11 ಮತ್ತು ಸಂಜೆ 4 – 8', 'தினமும் இரவு 11:59 வரை, அடுத்த நாள் டெலிவரி · 9 – 11, மாலை 4 – 8']
  };

  var CATS = {
    fish: ['Fish', 'ಮೀನು', 'மீன்'],
    prawns: ['Prawns', 'ಸಿಗಡಿ', 'இறால்'],
    crab: ['Crab', 'ಏಡಿ', 'நண்டு'],
    squid: ['Squid', 'ಬೊಂಡಾಸ್', 'கணவாய்']
  };

  var CUTS = {
    whole: ['Whole', 'ಪೂರ್ತಿ', 'முழுது'],
    cleaned: ['Cleaned', 'ಸ್ವಚ್ಛಗೊಳಿಸಿದ', 'சுத்தம் செய்தது'],
    curry: ['Curry cut', 'ಸಾರಿಗೆ ತುಂಡು', 'குழம்பு துண்டு'],
    fry: ['Fry cut', 'ಫ್ರೈ ತುಂಡು', 'வறுவல் துண்டு'],
    fillet: ['Fillet', 'ಫಿಲೆಟ್', 'ஃபில்லெட்'],
    deveined: ['Cleaned & deveined', 'ಸ್ವಚ್ಛ, ನರ ತೆಗೆದದ್ದು', 'சுத்தம், நரம்பு எடுத்தது']
  };

  // Same list and sample prices as lib/catalog.dart
  var ITEMS = [
    { id: 'seer', cat: 'fish', price: 1100, tn: 1250, cuts: ['fry', 'curry', 'fillet', 'cleaned', 'whole'], name: ['Seer fish (Vanjaram)', 'ಅಂಜಲ್ (ಸುರ್ಮೈ)', 'வஞ்சிரம்', 'सुरमई'] },
    { id: 'seer_big', cat: 'fish', price: 1400, tn: 1400, only: 'tn', cuts: ['fry', 'curry', 'fillet', 'cleaned'], name: ['Seer fish, big (4 kg+ fish)', 'ಅಂಜಲ್, ದೊಡ್ಡದು (4 ಕೆಜಿ+)', 'வஞ்சிரம், பெரியது (4 கிலோ+)', 'सुरमई, बड़ी (4 किलो+)'] },
    { id: 'pomfret', cat: 'fish', price: 900, tn: 1150, cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Pomfret', 'ಮಾಂಜಿ (ಪಾಂಫ್ರೆಟ್)', 'வாவல்', 'पापलेट'] },
    { id: 'pomfret_big', cat: 'fish', price: 1350, tn: 1350, only: 'tn', cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Pomfret, big (200 g+ each)', 'ಮಾಂಜಿ, ದೊಡ್ಡದು (200 ಗ್ರಾಂ+)', 'வாவல், பெரியது (200 கிராம்+)', 'पापलेट, बड़ा (200 ग्राम+)'] },
    { id: 'black_pomfret', cat: 'fish', price: 950, tn: 950, only: 'tn', cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Black pomfret', 'ಕಪ್ಪು ಮಾಂಜಿ', 'கருப்பு வாவல்', 'काला पापलेट (हलवा)'] },
    { id: 'mackerel', cat: 'fish', price: 280, tn: 400, cuts: ['cleaned', 'curry', 'fry', 'whole'], name: ['Mackerel (Bangude)', 'ಬಂಗುಡೆ', 'அயிலை (கானாங்கெளுத்தி)', 'बांगड़ा'] },
    { id: 'mackerel_small', cat: 'fish', price: 360, tn: 360, only: 'tn', cuts: ['cleaned', 'curry', 'fry', 'whole'], name: ['Mackerel, small', 'ಬಂಗುಡೆ, ಸಣ್ಣದು', 'அயிலை, சிறியது', 'बांगड़ा, छोटा'] },
    { id: 'sardine', cat: 'fish', price: 200, tn: 400, cuts: ['cleaned', 'whole'], name: ['Sardine (Mathi)', 'ಬೂತಾಯಿ', 'மத்தி', 'मत्ती (सार्डिन)'] },
    { id: 'chaalai_mathi', cat: 'fish', price: 350, tn: 350, only: 'tn', cuts: ['cleaned', 'whole'], name: ['Chaalai mathi, medium', 'ಚಾಳೈ ಮತ್ತಿ, ಮಧ್ಯಮ', 'சாளை மத்தி, நடுத்தரம்', 'चालै मत्ती, मध्यम'] },
    { id: 'netholi', cat: 'fish', price: 550, tn: 550, only: 'tn', cuts: ['cleaned', 'whole'], name: ['Netholi (Anchovy)', 'ನೆತ್ತೊಳಿ (ಆಂಚೊವಿ)', 'நெத்திலி', 'नेत्तोली (एंचोवी)'] },
    { id: 'salmon', cat: 'fish', price: 750, tn: 1050, cuts: ['fry', 'curry', 'fillet', 'cleaned'], name: ['Indian salmon (Rawas)', 'ರಾವಸ್', 'காலா', 'रावस'] },
    { id: 'lady_fish', cat: 'fish', price: 950, tn: 950, only: 'tn', cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Lady fish (Kilangan), medium', 'ಕಾಣೆ ಮೀನು, ಮಧ್ಯಮ', 'கிழங்கான், நடுத்தரம்', 'लेडी फ़िश (किलंगन), मध्यम'] },
    { id: 'lady_fish_small', cat: 'fish', price: 750, tn: 750, only: 'tn', cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Lady fish (Kilangan), small', 'ಕಾಣೆ ಮೀನು, ಸಣ್ಣದು', 'கிழங்கான், சிறியது', 'लेडी फ़िश (किलंगन), छोटी'] },
    { id: 'tuna_little', cat: 'fish', price: 390, tn: 390, only: 'tn', cuts: ['curry', 'cleaned', 'whole'], name: ['Little tuna (Choorai), small', 'ಸಣ್ಣ ಟ್ಯೂನಾ', 'சூரை, சிறியது', 'छोटी टूना'] },
    { id: 'yellowfin_tuna', cat: 'fish', price: 460, tn: 460, only: 'tn', cuts: ['curry', 'fry', 'fillet', 'cleaned'], name: ['Yellowfin tuna', 'ಯೆಲ್ಲೋಫಿನ್ ಟ್ಯೂನಾ', 'மஞ்சள் துடுப்பு சூரை', 'येलोफ़िन टूना'] },
    { id: 'rohu', cat: 'fish', price: 260, tn: 260, cuts: ['curry', 'fry', 'cleaned', 'whole'], name: ['Rohu', 'ರೋಹು', 'ரோகு'], out: true },
    { id: 'katla_1', cat: 'fish', price: 280, tn: 280, only: 'tn', cuts: ['curry', 'fry', 'cleaned', 'whole'], name: ['Katla (1 kg+ fish)', 'ಕಾಟ್ಲಾ (1 ಕೆಜಿ+)', 'கட்லா (1 கிலோ+)', 'कतला (1 किलो+)'] },
    { id: 'katla_2', cat: 'fish', price: 320, tn: 320, only: 'tn', cuts: ['curry', 'fry', 'cleaned', 'whole'], name: ['Katla (2 kg+ fish)', 'ಕಾಟ್ಲಾ (2 ಕೆಜಿ+)', 'கட்லா (2 கிலோ+)', 'कतला (2 किलो+)'] },
    { id: 'katla_3', cat: 'fish', price: 480, tn: 480, only: 'tn', cuts: ['curry', 'fry', 'cleaned', 'whole'], name: ['Katla (3 kg+ fish)', 'ಕಾಟ್ಲಾ (3 ಕೆಜಿ+)', 'கட்லா (3 கிலோ+)', 'कतला (3 किलो+)'] },
    { id: 'karimeen', cat: 'fish', price: 550, tn: 550, only: 'tn', cuts: ['cleaned', 'fry', 'whole'], name: ['Karimeen (Pearl spot), medium', 'ಕರಿಮೀನ್, ಮಧ್ಯಮ', 'கரிமீன், நடுத்தரம்', 'करिमीन (पर्ल स्पॉट), मध्यम'] },
    { id: 'karimeen_big', cat: 'fish', price: 650, tn: 650, only: 'tn', cuts: ['cleaned', 'fry', 'whole'], name: ['Karimeen (Pearl spot), big', 'ಕರಿಮೀನ್, ದೊಡ್ಡದು', 'கரிமீன், பெரியது', 'करिमीन (पर्ल स्पॉट), बड़ी'] },
    { id: 'roopchand', cat: 'fish', price: 250, tn: 250, only: 'tn', cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Roopchand', 'ರೂಪ್‌ಚಂದ್', 'ரூப்சந்த்', 'रूपचंद'] },
    { id: 'tilapia', cat: 'fish', price: 220, tn: 220, only: 'tn', cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Tilapia', 'ತಿಲಾಪಿಯಾ', 'திலேப்பியா', 'तिलापिया'] },
    { id: 'prawns', cat: 'prawns', price: 550, tn: 550, cuts: ['deveined', 'whole'], name: ['Prawns, medium', 'ಸಿಗಡಿ, ಮಧ್ಯಮ', 'இறால், நடுத்தரம்', 'झींगा, मध्यम'] },
    { id: 'tiger_prawns', cat: 'prawns', price: 950, noTn: true, cuts: ['deveined', 'whole'], name: ['Tiger prawns, large', 'ಟೈಗರ್ ಸಿಗಡಿ, ದೊಡ್ಡದು', 'புலி இறால், பெரியது', 'टाइगर झींगा, बड़ा'] },
    { id: 'sea_prawns', cat: 'prawns', price: 860, tn: 860, only: 'tn', cuts: ['deveined', 'whole'], name: ['Sea prawns', 'ಸಮುದ್ರ ಸಿಗಡಿ', 'கடல் இறால்', 'समुद्री झींगा'] },
    { id: 'crab', cat: 'crab', price: 480, noTn: true, cuts: ['cleaned', 'whole'], name: ['Mud crab', 'ಏಡಿ', 'நண்டு', 'केकड़ा'] },
    { id: 'squid', cat: 'squid', price: 420, tn: 700, cuts: ['cleaned', 'whole'], name: ['Squid', 'ಬೊಂಡಾಸ್', 'கணவாய்', 'स्क्विड'] },
    { id: 'squid_small', cat: 'squid', price: 600, tn: 600, only: 'tn', cuts: ['cleaned', 'whole'], name: ['Squid, small', 'ಬೊಂಡಾಸ್, ಸಣ್ಣದು', 'கணவாய், சிறியது', 'स्क्विड, छोटा'] }
  ];

  // Our own pictures, with the logo (same as lib/photos.dart)
  var PHOTOS = {};
  ITEMS.forEach(function (i) { PHOTOS[i.id] = 'img/fish/' + i.id + '.jpg?v=3'; });

  // Made from the app's recipes: recipes.js, by tool/export_recipes_test.dart.
  var RECIPES = Object.keys(window.COASTAL_RECIPES || {}).map(function (id) {
    var r = window.COASTAL_RECIPES[id];
    return { id: id, item: r.item, cut: r.cut, min: r.min, title: r.title, blurb: r.blurb };
  });

  // ---------- Line drawings (no photos) ----------
  function art(kind, stroke, fill, accent, shape) {
    var s = 'stroke="' + stroke + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
    var a = 'stroke="' + accent + '" stroke-width="2.5" stroke-linecap="round" fill="none"';
    if (kind === 'prawns') {
      return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M30 54 C 14 40 22 12 52 10 C 82 8 100 26 96 44 C 93 56 80 58 74 50" fill="' + fill + '" ' + s + '/>' +
        '<path d="M44 14 C 40 26 42 38 50 48 M60 11 C 56 24 58 38 66 48 M76 15 C 72 26 74 38 80 46" ' + a + '/>' +
        '<path d="M30 54 L 18 62 M30 54 L 22 66 M30 54 L 30 66" ' + s + ' fill="none"/>' +
        '<path d="M94 30 C 104 20 112 12 118 6 M92 26 C 100 14 104 8 106 2" ' + a + '/>' +
        '<circle cx="88" cy="32" r="2.6" fill="' + stroke + '"/></svg>';
    }
    if (kind === 'crab') {
      return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M34 44 L 18 56 M36 48 L 24 64 M86 44 L 102 56 M84 48 L 96 64" ' + s + ' fill="none"/>' +
        '<path d="M38 30 C 30 20 24 14 16 16 M82 30 C 90 20 96 14 104 16" ' + s + ' fill="none"/>' +
        '<path d="M16 16 C 8 10 10 2 18 4 C 22 6 22 12 16 16 Z M104 16 C 112 10 110 2 102 4 C 98 6 98 12 104 16 Z" fill="' + fill + '" ' + s + '/>' +
        '<ellipse cx="60" cy="40" rx="28" ry="17" fill="' + fill + '" ' + s + '/>' +
        '<path d="M44 38 C 52 32 68 32 76 38" ' + a + '/>' +
        '<circle cx="52" cy="24" r="2.6" fill="' + stroke + '"/><circle cx="68" cy="24" r="2.6" fill="' + stroke + '"/></svg>';
    }
    if (kind === 'squid') {
      return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M60 4 C 76 14 80 30 74 42 L 46 42 C 40 30 44 14 60 4 Z" fill="' + fill + '" ' + s + '/>' +
        '<path d="M50 42 C 46 54 38 58 34 66 M56 42 C 54 54 50 60 50 68 M64 42 C 66 54 70 60 70 68 M70 42 C 74 54 82 58 86 66" ' + s + ' fill="none"/>' +
        '<path d="M52 20 C 56 24 64 24 68 20" ' + a + '/>' +
        '<circle cx="54" cy="34" r="2.4" fill="' + stroke + '"/><circle cx="66" cy="34" r="2.4" fill="' + stroke + '"/></svg>';
    }
    var k = { pomfret: 1.4, sardine: 0.7, mackerel: 0.9, seer: 0.8, rohu: 1.1 }[shape] || 1;
    return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0 35) scale(1 ' + k + ') translate(0 -35)">' +
      '<path d="M8 35 C 28 10 70 8 92 30 L 114 14 L 107 35 L 114 56 L 92 40 C 70 62 28 60 8 35 Z" fill="' + fill + '" ' + s + '/>' +
      '<path d="M40 20 C 47 28 47 42 40 50" ' + a + '/>' +
      '<path d="M54 14 C 60 4 72 4 76 16" ' + s + ' fill="none"/>' +
      '<path d="M58 30 l6 5 l-6 5 M70 30 l6 5 l-6 5" ' + a + '/>' +
      '<circle cx="24" cy="31" r="3" fill="' + stroke + '"/></g></svg>';
  }

  function cutArt(kind) {
    var w = 'stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    var g = 'stroke="#D8B47C" stroke-width="2.4" fill="none" stroke-linecap="round"';
    var fish = '<path d="M6 32 C 16 18 36 17 46 29 L 56 21 L 53 32 L 56 43 L 46 35 C 36 47 16 46 6 32 Z" ' + w + '/>';
    var svgs = {
      whole: fish + '<circle cx="15" cy="30" r="1.8" fill="#fff"/>',
      cleaned: fish + '<path d="M30 8 v6 M27 11 h6 M46 10 v4 M44 12 h4" ' + g + '/>',
      curry: '<rect x="6" y="22" width="14" height="20" rx="3" ' + w + '/><rect x="24" y="22" width="14" height="20" rx="3" ' + w + '/><rect x="42" y="22" width="14" height="20" rx="3" ' + w + '/><path d="M13 28 v8 M31 28 v8 M49 28 v8" ' + g + '/>',
      fry: fish + '<path d="M22 20 L 18 44 M30 19 L 26 45 M38 21 L 34 43" ' + g + '/>',
      fillet: '<path d="M8 24 C 22 16 42 16 56 24 L 56 40 C 42 48 22 48 8 40 Z" ' + w + '/><path d="M16 30 C 24 34 30 34 38 30 M22 36 C 30 40 38 38 46 34" ' + g + '/>',
      deveined: '<path d="M18 48 C 6 38 12 14 34 12 C 54 10 62 26 58 38 C 56 46 46 48 42 42" ' + w + '/><path d="M24 40 C 20 30 26 20 36 18 C 46 16 52 24 52 32" stroke="#D8B47C" stroke-width="2.4" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/>'
    };
    return '<svg viewBox="0 0 62 62" xmlns="http://www.w3.org/2000/svg">' + svgs[kind] + '</svg>';
  }

  // ---------- Towns ----------
  // 'door': book before 9 AM, fixed weight, pay at the door, zones, cancel until 9 AM.
  // 'pre': book by 11:59 PM for the next day, pay online, fixed weight,
  //        Rs 15 per km up to 15 km, no cancelling. soon: shows "opening soon".
  var TOWNS = {
    blr: { slug: 'bangalore', mode: 'door', soon: false, phone: '8903751421',
      name: ['Bangalore', 'ಬೆಂಗಳೂರು', 'பெங்களூரு'],
      addr: ['Bangalore', 'ಬೆಂಗಳೂರು', 'பெங்களூரு'] },
    cbe: { slug: 'coimbatore', mode: 'pre', soon: true, phone: '9080980785',
      name: ['Coimbatore', 'ಕೊಯಮತ್ತೂರು', 'கோயம்புத்தூர்'],
      addr: ['Near Ondipudur bus stand, Coimbatore', 'ಒಂಡಿಪುದೂರ್ ಬಸ್ ನಿಲ್ದಾಣದ ಬಳಿ, ಕೊಯಮತ್ತೂರು', 'ஒண்டிப்புதூர் பேருந்து நிலையம் அருகில், கோயம்புத்தூர்'] },
    dpm: { slug: 'dharapuram', mode: 'pre', soon: true, phone: '9159889998',
      name: ['Dharapuram', 'ಧಾರಾಪುರಂ', 'தாராபுரம்'],
      addr: ['Near the bus stand, Dharapuram', 'ಬಸ್ ನಿಲ್ದಾಣದ ಬಳಿ, ಧಾರಾಪುರಂ', 'பேருந்து நிலையம் அருகில், தாராபுரம்'] }
  };
  var town = 'blr';
  (function () {
    var q = (location.search.match(/[?&]town=([a-z]+)/) || [])[1];
    for (var k in TOWNS) if (TOWNS[k].slug === q || k === q) { town = k; return; }
    try { var s = localStorage.getItem('coastal_town'); if (TOWNS[s]) town = s; } catch (e) {}
  })();
  function T0() { return TOWNS[town]; }
  function pre() { return T0().mode === 'pre'; }

  // ---------- Language ----------
  // Each array is [English, Kannada, Tamil, Hindi]; Hindi comes from hi.js.
  // Bangalore: English, Kannada, Tamil. Coimbatore, Dharapuram: English, Tamil, Hindi.
  var LANGS = ['en', 'kn', 'ta', 'hi'];
  var TOWN_LANGS = { blr: ['en', 'kn', 'ta'], cbe: ['en', 'ta', 'hi'], dpm: ['en', 'ta', 'hi'] };
  var HI = window.COASTAL_HI || {};
  HI.login_btn = HI.login_btn || 'लॉगिन';
  for (var hk in HI) if (T[hk]) T[hk][3] = HI[hk];
  TOWNS.blr.name[3] = 'बेंगलुरु'; TOWNS.blr.addr[3] = 'बेंगलुरु';
  TOWNS.cbe.name[3] = 'कोयंबटूर'; TOWNS.cbe.addr[3] = 'ओंडिपुदूर बस स्टैंड के पास, कोयंबटूर';
  TOWNS.dpm.name[3] = 'धारापुरम'; TOWNS.dpm.addr[3] = 'बस स्टैंड के पास, धारापुरम';
  var lang = 'en';
  try { var saved = localStorage.getItem('coastal_lang'); if (LANGS.indexOf(saved) >= 0) lang = saved; } catch (e) {}
  function fitLang() { if (TOWN_LANGS[town].indexOf(lang) < 0) lang = 'en'; }
  fitLang();
  function li() { return LANGS.indexOf(lang); }
  // This language's text, or English if it has none.
  function L(arr) { var v = arr[li()]; return v == null ? arr[0] : v; }
  function tr(key) {
    var v = (pre() && T[key + '_pre']) || T[key];
    if (!v) return key;
    return L(v).replace(/\{town\}/g, L(T0().name)).replace(/\{addr\}/g, L(T0().addr)).replace(/\{phone\}/g, T0().phone);
  }
  function pick(arr) { return L(arr); }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function applyText() {
    // Real prices on screen: no "sample prices" note.
    document.querySelector('[data-i18n="sample_note"]').hidden = !!live[town];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = tr(el.getAttribute('data-i18n')); });
    document.querySelectorAll('.lang button').forEach(function (b) {
      var l = b.getAttribute('data-lang');
      b.hidden = TOWN_LANGS[town].indexOf(l) < 0;
      b.setAttribute('aria-pressed', String(l === lang));
    });
    document.querySelectorAll('.town button').forEach(function (b) {
      var k = b.getAttribute('data-town');
      b.textContent = L(TOWNS[k].name);
      b.setAttribute('aria-pressed', String(k === town));
    });
    var t = T0();
    document.querySelectorAll('[data-tel]').forEach(function (a) { a.href = 'tel:+91' + t.phone; a.textContent = t.phone; });
    document.getElementById('sig-wa').href = 'https://wa.me/91' + t.phone + '?text=' + encodeURIComponent('Hi Coastal Company, tell me when the seafood pickle and masala are ready.');
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/91' + t.phone; });
    var soon = document.getElementById('soon-note');
    document.querySelectorAll('.slick').forEach(function (el) { el.hidden = town !== 'dpm'; });
    soon.hidden = !t.soon;
    soon.textContent = t.soon ? tr('soon_note') : '';
    document.getElementById('promise-cancel').hidden = pre();
    document.getElementById('min-order').hidden = pre();
  }

  // ---------- Today's catch ----------
  var filter = 'all';
  function renderFilters() {
    var keys = ['all', 'fish', 'prawns', 'crab', 'squid'].filter(function (k) {
      return k === 'all' || townItems().some(function (i) { return i.cat === k; });
    });
    document.getElementById('filters').innerHTML = keys.map(function (k) {
      var label = k === 'all' ? tr('all') : pick(CATS[k]);
      return '<button type="button" role="tab" data-filter="' + k + '" aria-selected="' + (filter === k) + '">' + esc(label) + '</button>';
    }).join('') + '<a href="#signature">✦ ' + esc(tr('sig_tab')) + '<small>' + esc(tr('sig_soon')) + '</small></a>';
  }
  // The shops' own list and prices, from the same server as the app. Until it
  // arrives (or if it cannot be reached) the list in this file shows.
  var API = 'https://fofvlgbyzmxgkzrhwobg.supabase.co';
  var API_KEY = 'sb_publishable_FfOM3AbKmgYfEyZeymgqYw_JdEy7y_7'; // public key, the same one the app uses
  var live = {}; // town -> items
  function loadLive(t) {
    if (!window.fetch) return;
    fetch(API + '/rest/v1/today_items?select=*&city=eq.' + t + '&listed=is.true&frozen=is.false', { headers: { apikey: API_KEY } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (rows) {
        var order = {};
        ITEMS.forEach(function (i, n) { order[i.id] = n; });
        var list = rows.map(function (row) {
          var base = itemById(row.id);
          var kind = (/^own_(fish|prawns|crab|squid)_/.exec(row.id) || [])[1];
          if (!base && !(kind && row.name)) return null;
          return {
            id: row.id, cat: base ? base.cat : kind, live: row.price_per_kg,
            out: !row.in_stock, photo: row.photo || null,
            cuts: base ? base.cuts : (row.cuts || []).filter(function (c) { return CUTS[c]; }),
            name: row.name ? [row.name, row.name, row.name, row.name] : base.name
          };
        }).filter(Boolean);
        if (!list.length) return;
        list.sort(function (x, y) {
          var p = order[x.id] == null ? 999 : order[x.id], q = order[y.id] == null ? 999 : order[y.id];
          return p - q;
        });
        live[t] = list;
        if (t === town) { if (!list.some(function (i) { return i.cat === filter; })) filter = 'all'; renderAll(); }
      })
      .catch(function (e) { if (window.console) console.warn('Live prices not loaded', e); });
  }
  function townItems() {
    return live[town] || ITEMS.filter(function (i) { return i.tn != null; });
  }
  function priceOf(i) { return i.live != null ? i.live : i.tn; }
  function isOut(i) { return !!live[town] && !!i.out; }
  // The shop's own photo, the stock photo, or a drawing.
  function photoOf(i) {
    if (i.photo) return API + '/storage/v1/object/public/item-photos/' + encodeURI(i.photo);
    return PHOTOS[i.id] || null;
  }

  function renderCatch() {
    var list = townItems().filter(function (i) { return filter === 'all' || i.cat === filter; });
    document.getElementById('catch-grid').innerHTML = list.map(function (i, n) {
      return '<article class="fish-card' + (isOut(i) ? ' out' : '') + '" data-id="' + esc(i.id) + '" data-cat="' + esc(i.cat) + '" style="animation-delay:' + (n * 50) + 'ms">' +
        (isOut(i) ? '<span class="sold">' + esc(tr('sold_out')) + '</span>' : '') +
        '<div class="art' + (photoOf(i) ? ' photo' : '') + '">' + (photoOf(i) ? '<img src="' + esc(photoOf(i)) + '" alt="' + esc(pick(i.name)) + '" loading="lazy" width="900" height="600">' : art(i.cat, '#06244A', '#FFFFFF', '#AE7E44', i.id)) + '</div>' +
        '<div class="cat">' + esc(pick(CATS[i.cat])) + '</div>' +
        '<h3>' + esc(pick(i.name)) + '</h3>' +
        '<div class="price"><b>₹' + priceOf(i) + '</b><span>' + esc(tr('per_kg')) + '</span></div>' +
        '<div class="cut-tags">' + i.cuts.slice(0, 3).map(function (c) { return '<span>' + esc(pick(CUTS[c])) + '</span>'; }).join('') + '</div>' +
        '</article>';
    }).join('');
  }

  function renderCuts() {
    document.getElementById('cuts-grid').innerHTML = ['whole', 'cleaned', 'curry', 'fry', 'fillet', 'deveined'].map(function (c) {
      return '<div class="cut">' + cutArt(c) + '<span>' + esc(pick(CUTS[c])) + '</span></div>';
    }).join('');
  }

  function renderZones() {
    var rate = '<b>₹15 <small>' + esc(tr('per_km')) + '</small></b>';
    // Bangalore: free delivery from an amount, by distance.
    var free = pre() ? '' : '<ul>' + [[12, 2000], [25, 3000]].map(function (f) {
      return '<li><span>' + esc(tr('up_to_km').replace('{n}', f[0])) + '</span><span>' + esc(tr('free_from').replace('{n}', '₹' + f[1])) + '</span></li>';
    }).join('') + '</ul>';
    document.getElementById('zones').innerHTML = '<div class="rate reveal in">' + rate + free + '</div>';
  }

  function itemById(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; return null; }

  function kcalText(id) {
    var full = (window.COASTAL_RECIPES || {})[id];
    return full ? tr('rec_kcal').replace('{n}', full.kcal) : '';
  }
  // The seafood this town sells for a recipe: its own, or the nearest one in
  // stock that is cut the same way (lib/recipes_data.dart recipeItem).
  function recipeItem(r) {
    var sold = townItems(), own = null, found = null;
    [r.item].concat((window.COASTAL_STANDINS || {})[r.item] || []).forEach(function (id) {
      var i = sold.filter(function (x) { return x.id === id; })[0];
      if (!i || i.cuts.indexOf(r.cut) < 0) return;
      own = own || i;
      if (!found && !isOut(i)) found = i;
    });
    return found || own;
  }
  var showAllRecipes = false;
  function renderRecipes() {
    // Only recipes for fish the shop sells.
    var sold = RECIPES.filter(recipeItem);
    var list = showAllRecipes ? sold : sold.slice(0, 6);
    var more = document.getElementById('recipe-more');
    more.hidden = showAllRecipes;
    more.textContent = tr('rec_all').replace('{n}', sold.length);
    document.getElementById('recipe-grid').innerHTML = list.map(function (r) {
      var item = recipeItem(r);
      var pic = '<img src="img/dishes/' + r.id + '.jpg" alt="' + esc(pick(r.title)) + '" loading="lazy" width="1200" height="800">';
      return '<article class="recipe reveal in"><div class="recipe-top">' + pic +
        '<span class="time">' + r.min + ' ' + esc(tr('min')) + '</span></div>' +
        '<div class="recipe-body"><h3><button type="button" class="recipe-open" data-recipe="' + r.id + '" aria-haspopup="dialog">' + esc(pick(r.title)) + '</button></h3><p>' + esc(pick(r.blurb)) + '</p>' +
        '<span class="uses">' + esc(tr('uses')) + ': ' + esc(pick(item.name)) + '</span><span class="uses">' + esc(kcalText(r.id)) + '</span><span class="see" aria-hidden="true">' + esc(tr('rec_open')) + ' →</span></div></article>';
    }).join('');
  }

  // ---------- One recipe, opened (text from recipes.js) ----------
  // Amounts are written for 4 people. Same rules as lib/recipe_scale.dart.
  var people = 4, openId = null, goingBack = false;
  var FRAC = { '¼': 0.25, '½': 0.5, '¾': 0.75 };
  var PLURAL = { cup: 'cups', sprig: 'sprigs', piece: 'pieces', clove: 'cloves', handful: 'handfuls' };
  function qty(v) {
    var whole = Math.floor(v), f = '';
    for (var k in FRAC) if (Math.abs(v - whole - FRAC[k]) < 0.01) f = k;
    return whole === 0 ? (f || '0') : whole + f;
  }
  function scaled(num, fine) {
    var m = /^(\d+)?([¼½¾])?/.exec(num);
    var v = (Number(m[1] || 0) + (FRAC[m[2]] || 0)) * people / 4;
    var step = fine ? 0.25 : (v < 2 ? 0.5 : 1);
    return Math.max(step, Math.round(v / step) * step);
  }
  function plural(v, rest) {
    return rest.replace(/^[a-z]+/, function (w) {
      for (var k in PLURAL) if (w === k || w === PLURAL[k]) return v > 1 ? PLURAL[k] : k;
      return w;
    });
  }
  function amountFor(arr) {
    var text = pick(arr), num = /^(\d+[¼½¾]?|[¼½¾])/;
    if (people === 4 || !num.test(arr[0]) || !num.test(text)) return text;
    var v = scaled(arr[0], /^[\d¼½¾]+ (tsp|tbsp|cups?|inch)\b/.test(arr[0]));
    return text.replace(/^[\d¼½¾]+( ?)(.*)$/, function (_, sp, rest) { return qty(v) + sp + plural(v, rest); });
  }
  // Cups of water inside a step.
  function stepFor(text) {
    if (people === 4) return text;
    return text.replace(/(\d+[¼½¾]?|[¼½¾]) (cups?\b|ಕಪ್|கப்|कप)/g, function (_, n, unit) {
      var v = scaled(n, true);
      return qty(v) + ' ' + plural(v, unit);
    });
  }
  // Seafood, rounded up to what can be ordered, like the app.
  function kgFor(kg) {
    return Number(Math.max(kg[1], Math.ceil(kg[0] * people / kg[2] - 0.000001) * kg[2]).toFixed(2));
  }
  function fillRecipe() {
    var full = window.COASTAL_RECIPES[openId];
    var r = RECIPES.filter(function (x) { return x.id === openId; })[0];
    var rows = full.ing.map(function (i) { return [pick(i[0]), amountFor(i[1])]; });
    var item = recipeItem(r) || itemById(r.item), kg = kgFor(full.kg), out = !recipeItem(r) || isOut(item);
    recipeBox.querySelector('.rb-fish').innerHTML =
      (photoOf(item) ? '<img src="' + esc(photoOf(item)) + '" alt="" width="90" height="60">' : '') +
      '<div><b>' + esc(pick(item.name)) + '</b><small>' + kg + ' ' + esc(tr('kg')) + ' · ' + esc(pick(CUTS[r.cut])) +
      (out || priceOf(item) == null ? '' : ' · ' + (pre() ? '' : '≈ ') + '₹' + Math.round(priceOf(item) * kg)) + '</small></div>' +
      (out ? '<p>' + esc(tr('rec_out')) + '</p>' : '<a class="btn btn-gold" data-add href="order/?recipe=' + r.id + '&amp;people=' + people + '">' + esc(tr('add_cart')) + '</a>');
    document.getElementById('rb-people').textContent = people + ' ' + tr('people');
    recipeBox.querySelector('[data-people="-1"]').disabled = people <= 1;
    recipeBox.querySelector('[data-people="1"]').disabled = people >= 12;
    recipeBox.querySelector('.rb-ing').innerHTML = rows.map(function (x) {
      return '<li><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></li>';
    }).join('');
    recipeBox.querySelector('.rb-steps').innerHTML = full.steps.map(function (st) { return '<li>' + esc(stepFor(pick(st))) + '</li>'; }).join('');
  }

  var recipeBox = document.getElementById('recipe-box');
  function openRecipe(id) {
    var full = (window.COASTAL_RECIPES || {})[id];
    var r = RECIPES.filter(function (x) { return x.id === id; })[0];
    if (!full || !r || recipeBox.open) return;
    openId = id; people = 4;
    recipeBox.innerHTML = '<button type="button" class="rb-x" data-close aria-label="' + esc(tr('rec_close')) + '">✕</button><div class="rb-scroll">' +
      '<img src="img/dishes/' + r.id + '.jpg" alt="" width="1200" height="800">' +
      '<div class="rb-body"><h2 id="rb-title">' + esc(pick(full.title)) + '</h2>' +
      '<p class="rb-min">' + r.min + ' ' + esc(tr('min')) + ' · ' + esc(kcalText(id)) + '</p><p>' + esc(pick(full.blurb)) + '</p>' +
      '<h3>' + esc(tr('rec_fish')) + '</h3><div class="rb-people">' +
      '<button type="button" data-people="-1" aria-label="' + esc(tr('people_less')) + '">−</button>' +
      '<b id="rb-people" aria-live="polite"></b>' +
      '<button type="button" data-people="1" aria-label="' + esc(tr('people_more')) + '">+</button></div>' +
      '<div class="rb-fish"></div><h3>' + esc(tr('rec_kitchen')) + '</h3>' +
      '<ul class="rb-ing"></ul><h3>' + esc(tr('rec_how')) + '</h3><ol class="rb-steps"></ol></div></div>';
    fillRecipe();
    recipeBox.showModal();
    document.documentElement.style.overflow = 'hidden';
    // The phone's Back button closes the recipe, not the website.
    try { history.pushState({ recipe: id }, ''); } catch (e) {}
  }
  document.getElementById('recipe-grid').addEventListener('click', function (e) {
    var card = e.target.closest('.recipe'); if (!card) return;
    openRecipe(card.querySelector('.recipe-open').getAttribute('data-recipe'));
  });
  recipeBox.addEventListener('click', function (e) {
    // The time of the tap: the order page adds it once, even when reloaded.
    var add = e.target.closest('[data-add]');
    if (add) { add.href = add.href.replace(/&add=.*|$/, '&add=' + Date.now()); return; }
    var p = e.target.closest('[data-people]');
    if (p) { people = Math.min(12, Math.max(1, people + Number(p.getAttribute('data-people')))); fillRecipe(); return; }
    if (e.target === recipeBox || e.target.closest('[data-close]')) recipeBox.close();
  });
  recipeBox.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    if (history.state && history.state.recipe) { goingBack = true; history.back(); }
  });
  window.addEventListener('popstate', function () {
    // Our own back() after the ✕: a recipe opened since then stays open.
    if (goingBack) { goingBack = false; return; }
    if (recipeBox.open) recipeBox.close();
  });

  // ---------- Help chat: tap a question, get its answer ----------
  function chatQuestions() {
    return Array.prototype.slice.call(document.querySelectorAll('#faq-src details:not([hidden])'));
  }
  function chatButtons(log) {
    var box = document.createElement('div');
    box.className = 'chat-qs';
    chatQuestions().forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = d.querySelector('summary').textContent;
      b.addEventListener('click', function () {
        box.remove();
        chatSay(log, 'me', b.textContent);
        var said = chatSay(log, 'bot', '');
        Array.prototype.forEach.call(d.querySelector('p').childNodes, function (n) { said.appendChild(n.cloneNode(true)); });
        chatButtons(log);
        log.scrollTop = log.children[log.children.length - 3].offsetTop - log.offsetTop - 12;
      });
      box.appendChild(b);
    });
    log.appendChild(box);
  }
  function chatSay(log, who, text) {
    var p = document.createElement('p');
    p.className = 'chat-' + who;
    p.textContent = text;
    log.appendChild(p);
    return p;
  }
  function resetChat() {
    var log = document.getElementById('chat-log');
    log.innerHTML = '';
    chatSay(log, 'bot', tr('chat_hi'));
    chatButtons(log);
  }
  function showChat(open) {
    document.getElementById('chat').hidden = !open;
    var b = document.getElementById('chat-open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    (open ? document.getElementById('chat-close') : b).focus();
  }
  document.getElementById('chat-open').addEventListener('click', function () { showChat(document.getElementById('chat').hidden); });
  document.getElementById('chat-close').addEventListener('click', function () { showChat(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !document.getElementById('chat').hidden) showChat(false);
  });

  function renderAll() {
    applyText(); renderFilters(); renderCatch(); renderCuts(); renderZones(); renderRecipes(); resetChat(); tick();
  }

  // ---------- 9 AM countdown, Bangalore time ----------
  function istNow() {
    var d = new Date();
    return new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000);
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var now = istNow();
    var cutoff = new Date(now);
    // Bangalore: today's orders close at 9 AM. Other towns: tomorrow's close at midnight.
    if (pre()) cutoff.setHours(24, 0, 0, 0); else cutoff.setHours(9, 0, 0, 0);
    var card = document.querySelector('.clock-card');
    var label = document.getElementById('clock-label');
    var time = document.getElementById('clock-time');
    var left = cutoff - now;
    if (left > 0) {
      var h = Math.floor(left / 3600000), m = Math.floor(left / 60000) % 60, s = Math.floor(left / 1000) % 60;
      card.classList.remove('closed');
      label.textContent = tr('clock_open');
      time.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
    } else {
      card.classList.add('closed');
      label.textContent = tr('clock_closed');
      time.textContent = tr('tomorrow');
    }
  }

  // ---------- Events ----------
  document.querySelectorAll('.lang').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-lang]'); if (!b) return;
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('coastal_lang', lang); } catch (err) {}
      renderAll();
    });
  });

  // Menu button: shows the section links on screens too narrow for the header nav.
  var menuBtn = document.getElementById('menu-btn'), siteNav = document.getElementById('site-nav');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('open', open);
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  siteNav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && siteNav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (siteNav.classList.contains('open') && !e.target.closest('#site-nav, #menu-btn')) setMenu(false);
  });
  document.getElementById('town-switch').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-town]'); if (!b) return;
    town = b.getAttribute('data-town');
    fitLang();
    try { localStorage.setItem('coastal_town', town); } catch (err) {}
    try { history.replaceState(null, '', '?town=' + TOWNS[town].slug + location.hash); } catch (err) {}
    filter = 'all';
    renderAll();
    loadLive(town);
  });
  document.getElementById('recipe-more').addEventListener('click', function () {
    showAllRecipes = true; renderRecipes();
  });
  document.getElementById('filters').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-filter]'); if (!b) return;
    filter = b.getAttribute('data-filter'); renderFilters(); renderCatch();
  });

  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () { header.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });

  renderAll();
  loadLive(town);
  // Coming back to the page: today's prices again.
  document.addEventListener('visibilitychange', function () { if (!document.hidden) loadLive(town); });
  setInterval(tick, 1000);

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();
