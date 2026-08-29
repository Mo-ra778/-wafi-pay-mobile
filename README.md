# 💳 تطبيق وافي للمدفوعات والمحفظة الإلكترونية | Wafi Pay Mobile App

<p align="center">
  <img src="./assets/logo.png" alt="Wafi Pay Logo" width="140" height="140" style="border-radius: 28px;" />
</p>

<p align="center">
  <b>تطبيق مالي رقمي متكامل وحساب مصرفي ذكي للمدفوعات الفورية والحوالات والمصارفة</b><br />
  <i>A World-Class, High-Security FinTech E-Wallet & Digital Banking Mobile Application</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-Expo_SDK_54-06B6D4?style=for-the-badge&logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Backend-Laravel_11_REST_API-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel" />
  <img src="https://img.shields.io/badge/Security-Biometric_&_App_Lock-0D9488?style=for-the-badge&logo=auth0&logoColor=white" alt="Security" />
  <img src="https://img.shields.io/badge/Push_Notifications-Expo_Cloud-3B82F6?style=for-the-badge&logo=expo&logoColor=white" alt="Push Notifications" />
  <img src="https://img.shields.io/badge/Audio-Signature_FinTech_Engine-10B981?style=for-the-badge&logo=expo&logoColor=white" alt="Audio Engine" />
  <img src="https://img.shields.io/badge/Build-EAS_Cloud_Ready-8B5CF6?style=for-the-badge&logo=android&logoColor=white" alt="EAS Build" />
</p>

---

## 🌟 نظرة عامة على المشروع (Project Overview)

**وافي باي (Wafi Pay)** هو تطبيق محفظة إلكترونية وبنك رقمي ذكي مبني بأحدث تقنيات **React Native (Expo SDK 54)** ولغة **TypeScript** الصارمة. يقدم تجربة مصرفية متطورة تلبي أعلى معايير الأمان المالي والـ FinTech العالمية، مع دعم العمليات النقدية، الحوالات، المصارفة متعددة العملات، التحقق البيومتري ببصمة الإصبع، ونظام الإشعارات السحابية اللحظية.

يتصل التطبيق بنظام خلفي قوي (Backend API) مبني بإطار عمل **Laravel 11** مع إدارة حركات مالية متوافقة مع معايير **ACID Compliance** عبر `DB::transaction()`.

---

## 🚀 أحدث الميزات والإضافات المصرفية (Latest Implemented Features)

### 🛡️ 1. الأمان المصرفي وقفل التطبيق البيومتري (Banking Biometrics & App Lock)
* **قفل الأمان الفوري عند الفتح والاستئناف (`AppLockOverlay`):**
  - عند فتح المحفظة أو الرجوع إليها من الخلفية (`AppState: background ➔ active`)، يُقفل التطبيق فورياً وتظهر شاشة أمان بنكية فاخرة لحماية الأرصدة والبيانات.
  - مطالبة العميل بـ **بصمة الإصبع** لفتح المحفظة مع إمكانية إدخال كلمة المرور كبديل، وزر لتبديل الحساب.
* **تأكيد العمليات المالية ببصمة الإصبع (`OperationsModal`):**
  - عند النقر على (تأكيد التحويل / إرسال الحوالة الكاش / صرف العملات)، يطلب التطبيق مباشرة وضع **بصمة الإصبع** لتفويض العملية ومبلغها قبل إرسال الطلب للسيرفر.
* **توحيد المسمى والأيقونة الرسمية:**
  - اعتماد مسمى **"بصمة الإصبع (Fingerprint)"** وأيقونة `fingerprint` في جميع الشاشات والإعدادات.

---

### 🔑 2. تسجيل الدخول والتحقق المزدوج (Dual Login & Email Verification)
* **تسجيل الدخول المزدوج (Phone or Email):**
  - يدعم حقل تسجيل الدخول كتابة **رقم الهاتف** أو **البريد الإلكتروني** بمرونة تامة مع تحويل تلقائي لنوع لوحة المفاتيح والأيقونة.
* **شاشة التحقق من البريد الإلكتروني (`EmailOtpVerificationModal`):**
  - واجهة تفاعلية من 6 خانات PIN منفصلة مع انتقال تلقائي بين المربعات ودعم اللصق المباشر.
  - عداد تنازلي ذكي (60 ثانية) مع زر "إعادة إرسال رمز التحقق" (`POST /api/auth/resend-email-otp`).
  - تفعيل الحساب فورياً بعد التحقق (`POST /api/auth/verify-email-otp`) وإصدار توكن الجلسة.
* **واجهة الدخول المقيد للحسابات المعلقة (Restricted Dashboard):**
  - تمكين العميل الجديد من الدخول واستكشاف الواجهة متعددة العملات مع شريط تنبيه كهرماني أنيق (`Pending Account Status`).
  - حماية الأزرار والعمليات المالية برسالة إرشادية وتفعيلها تلقائياً فور موافقة الإدارة.

---

### 💸 3. الخدمات المالية والمدفوعات الفورية (Financial Operations)
* **التحويل المالي المباشر (P2P Transfer):** تحويل فوري بين حسابات العملاء برقم الهاتف، مع كشف فوري لاسم المستلم وقيد لحظي في الحسابات.
* **إصدار واستلام الحوالات الكاش (Cash Remittance):** إرسال حوالات نقدية بالاسم الرباعي لأي شخص غير مشترك، مع توليد كود سري وسند رقمي قابل للمشاركة.
* **السحب النقدي بكود الـ OTP المؤقت (`OtpWithdrawalModal`):**
  - سحب آمن عبر الوكيل المعتمد بخطوتين مع كود تحقق مؤقت (5 دقائق) يظهر في نافذة تفاعلية مع زر نسخ سريع وعداد تنازلي.
* **المصارفة وتبديل العملات (Multi-Currency Exchange):**
  - دعم 4 عملات رئيسية: **الريال اليمني (YER)**، **الريال السعودي (SAR)**، **الدولار الأمريكي (USD)**، و**اليورو (EUR)**.
  - احتساب لحظي ودقيق لأسعار الصرف والفوارق بدون رسوم مخفية.
* **إيداع وتغذية الرصيد (Cash-In):** شحن وتغذية الحسابات عبر شبكة الوكلاء ومراكز الصرافة.

---

### 🔔 4. منظومة الإشعارات السحابية (Push Notifications & Live Alerts)
* **مزامنة التوكن السحابي تلقائياً (`NotificationService.syncPushTokenWithBackend`):**
  - تسجيل وتحديث الـ `Expo Push Token` في الباك إند تلقائياً فور تسجيل الدخول.
  - وصول إشعارات العمليات المالية وأكواد الـ OTP وشاشة القفل حتى عند إغلاق التطبيق.
* **شريط الإشعارات العلوي العائم (`TopNotificationBanner`):**
  - إشعار منبثق فوري داخل التطبيق مع تفاصيل الحركة المالية أو كود السحب.

---

### 🌐 5. التبديل السريع بين السيرفرات (Local ⇄ Cloud Smart Switcher)
* **مفتاح التبديل المباشر داخل التطبيق (`ServerSettingsModal`):**
  - أزرار تبديل سريعة بلمسة واحدة:
    - 🌐 **السيرفر المحلي (LAN IP)** لاختبار التطبيق عبر شبكة الواي فاي.
    - ☁️ **السيرفر السحابي (Cloud Production)** للاتصال بسيرفر الإنتاج المباشر.
    - 💻 **Localhost (127.0.0.1)** لبيئة التطوير والويب.
  - أداة فحص سرعة واستجابة السيرفر المدمجة (**Ping Test**).

---

### 🎵 6. المحرك الصوتي والتجربة السينمائية (Signature Sound & Motion Engine)
* **صوت رنين النقود والكاش (`success.wav`):** صوت مصرفي واقعي عند إتمام العمليات واستلام الحوالات.
* **صوت الإشعارات والتنبيهات (`notification.wav`):** نقرة زجاجية رقيقة خاصة بالبنوك الرقمية.
* **اهتزازات فيزيائية تفاعلية (`Haptic Feedback`):** نبضات هابتك متزامنة مع كل ضغطة زر ونجاح/خطأ في العمليات.
* **شعار متجهي فيكتور SVG سينمائي (`AnimatedWalletSvg`):** رسومات فائقة النقاء مع أنميشن طفو ونبض نيون أثناء المعالجة والانتظار.

---

## 🛠️ البنية التقنية (Tech Stack)

| الطبقة | التقنيات المستخدمة |
| :--- | :--- |
| **واجهة المستخدم (Frontend)** | React Native (Expo SDK 54), TypeScript 5, React Hooks |
| **المصادقة والأمان (Security)** | Expo Local Authentication (Fingerprint), JWT Tokens, Secure Storage |
| **الإشعارات (Notifications)** | Expo Notifications (Cloud Push & Local Channels), Haptics |
| **المحرك الصوتي (Audio Engine)** | Expo Audio / Expo AV (`success.wav`, `notification.wav`) |
| **الرسومات والأنميشن (Motion)** | React Native SVG, Animated API, Glassmorphism |
| **الخلفية البرمجية (Backend API)** | Laravel 11, PHP 8.2+, Redis (OTP Cache), MySQL / PostgreSQL |
| **أدوات البناء السحابي (Cloud Build)** | EAS CLI (Expo Application Services) |

---

## 📁 هيكلية ملفات المشروع (Project Structure)

```text
wallet-app/
├── assets/                       # أصول التطبيق والصوتيات والشعارات
│   ├── logo.png                  # الشعار الرسمي للإنتاج
│   ├── wallet-logo.svg           # الشعار المتجهي الفيكتور
│   └── sounds/                   # النغمات المصرفية (notification.wav / success.wav)
├── src/
│   ├── components/
│   │   ├── common/               # المكونات المشتركة
│   │   │   ├── AppLockOverlay.tsx        # 🛡️ قفل الأمان المصرفي بالبصمة
│   │   │   ├── AnimatedWalletSvg.tsx     # الشعار السينمائي ثلاثي الأبعاد
│   │   │   ├── LoadingOverlay.tsx        # شاشة المعالجة الزجاجية
│   │   │   ├── TopNotificationBanner.tsx # شريط الإشعارات المنبثق
│   │   │   ├── BottomNavBar.tsx          # شريط التنقل السفلي الفاخر
│   │   │   └── AlertModal.tsx            # النوافذ التحذيرية التفاعلية
│   │   ├── modals/               # النوافذ المنبثقة
│   │   │   ├── EmailOtpVerificationModal.tsx # ✉️ تأكيد البريد الإلكتروني بالـ OTP
│   │   │   ├── OperationsModal.tsx       # 💳 العمليات المالية وتأكيد البصمة
│   │   │   ├── OtpWithdrawalModal.tsx    # ⏳ نافذة كود سحب الكاش
│   │   │   ├── ReceiptModal.tsx          # 🧾 السند الرقمي التفاعلي
│   │   │   └── ServerSettingsModal.tsx   # 🌐 التبديل السريع بين السيرفرات
│   │   ├── home/                 # مكونات الواجهة الرئيسية (الكاروسيل / الإجراءات السريعة)
│   │   └── transactions/         # كشوفات وتفاصيل الحركات المالية
│   ├── screens/                  # شاشات التطبيق الأساسية
│   │   ├── AuthScreen.tsx        # 🔑 تسجيل الدخول المزدوج وإنشاء الحساب
│   │   ├── HomeScreen.tsx        # 🏠 الرئيسية وشريط الحساب المعلق
│   │   ├── ActivityScreen.tsx    # 📊 كشف الحساب وسجل العمليات
│   │   ├── CardsScreen.tsx       # 💳 البطاقات الرقمية ومصارفة العملات
│   │   └── AccountScreen.tsx     # ⚙️ الملف الشخصي وإعدادات الأمان
│   ├── services/                 # خدمات الربط الخلفية
│   │   ├── api.ts                # إدارة الـ HTTP Client ونقاط الاتصال
│   │   ├── authService.ts        # خدمات التوثيق والدخول وتأكيد الإيميل
│   │   ├── walletService.ts      # خدمات العمليات المالية والأرصدة
│   │   ├── biometricService.ts   # 🖐️ خدمات مستشعر بصمة الإصبع
│   │   ├── notificationService.ts# 🔔 إدارة الإشعارات ومزامنة التوكن
│   │   ├── soundService.ts       # 🎵 المحرك الصوتي للنظام
│   │   └── storage.ts            # التخزين المحلي الآمن للجلسات
│   ├── constants/                # الألوان والسمات والهوية البصرية
│   └── types/                    # تعريفات TypeScript الشاملة
├── app.json                      # تكوين تصاريح وحزم وتطبيقات Expo
├── eas.json                      # إعدادات البناء السحابي لـ EAS Build
├── App.tsx                       # نقطة انطلاق التطبيق وإدارة الجلسات
└── package.json                  # الاعتماديات والحزم
```

---

## 💻 خطوات التثبيت والتشغيل المحلي (Installation & Setup)

### 1. تثبيت الحزم والاعتماديات
```bash
npm install
```

### 2. فحص التايب سكريبت والتحقق البرمجي
```bash
npm run check
```

### 3. تشغيل التطبيق في بيئة التطوير (Expo Development)
```bash
npx expo start
```
* امسح رمز الاستجابة السريعة (**QR Code**) عبر تطبيق **Expo Go** على هاتفك لتجربة التطبيق مباشرة.

### 4. بناء ملف تطبيق الأندرويد المستقل سحابياً (Build Android APK)
```bash
npx eas-cli build -p android --profile preview
```

---

## 🔒 تهيئة الاتصال بالسيرفر السحابي (Production API Configuration)

لربط التطبيق بالسيرفر السحابي المباشر، يمكنك ببساطة:
1. **من داخل التطبيق:** الضغط على زر الخادم في شاشة الدخول، واختيار **"السيرفر السحابي (Cloud)"** ثم الضغط على **فحص الاتصال** و**حفظ**.
2. **من الكود المصدري:** في ملف [`src/services/api.ts`](./src/services/api.ts)، ضبط `IS_PRODUCTION = true` وتحديد رابط الخادم السحابي المشفر (`https://`).

---

<p align="center">
  <b>صُمم وطُوّر بأعلى درجات الاحترافية والإتقان والأمان المالي | Crafted with Excellence for Wafi Pay</b><br />
  <sub>جميع الحقوق محفوظة © 2026</sub>
</p>
