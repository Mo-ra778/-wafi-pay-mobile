# 💳 تطبيق وافي للمدفوعات والمحفظة الإلكترونية | Wafi Pay Mobile App

<p align="center">
  <img src="./assets/logo.png" alt="Wafi Pay Logo" width="140" height="140" style="border-radius: 28px;" />
</p>

<p align="center">
  <b>تطبيق مالي رقمي متكامل وحساب مصرفي ذكي للمدفوعات الفورية والحوالات والمصارفة</b><br />
  <i>A Modern, Secure FinTech E-Wallet & Digital Banking Mobile Application</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-Expo_SDK_54-06B6D4?style=for-the-badge&logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Backend-Laravel_REST_API-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel" />
  <img src="https://img.shields.io/badge/Security-JWT_&_OTP_Redis-0D9488?style=for-the-badge&logo=auth0&logoColor=white" alt="Security" />
  <img src="https://img.shields.io/badge/Audio-Custom_FinTech_Engine-10B981?style=for-the-badge&logo=expo&logoColor=white" alt="Audio Engine" />
</p>

---

## 🌟 نظرة عامة على التطبيق (App Overview)

**وافي (Wafi Pay)** هو تطبيق محفظة إلكترونية مالية متقدمة مبني بأحدث تقنيات **React Native** و **Expo**، يقدم تجربة مصرفية رقمية استثنائية للمستخدمين من خلال معمارية سريعة، واجهات فائقة الأناقة، وأنظمة حماية مصرفية مشفرة. يتصل التطبيق بنظام خلفي (Backend) قوي مبني بـ **Laravel** مع إدارة فورية للعمليات وقواعد بيانات متينة ومعاملات مالية متوافقة مع معايير ACID.

---

## 🚀 المميزات والوظائف المصرفية الرئيسية (Key Features)

### 1️⃣ الحساب المالي والعمليات الفورية (Instant Transactions)
* **تحويل مالي مباشر بين المشتركين (P2P Transfer):** تحويل فوري ومجاني بين محافظ العملاء باستخدام رقم الهاتف، مع قيد لحظي في السجلات.
* **إصدار الحوالات النقدية الكاش (Cash Remittance):** إرسال حوالات نقدية فورية لأي شخص غير مشترك بالاسم الرباعي، مع توليد كود حوالة مميز وزر نسخ سريع للصرف لدى أي وكيل معتمد.
* **سحب نقدي ذكي بنظام الـ OTP (Cash-Out):** حماية السحب النقدي عبر كود تحقق مؤقت (OTP) مدته 5 دقائق مع عداد تنازلي حي.
* **إيداع وتغذية الرصيد (Cash-In):** تغذية الحساب مباشرة عبر شبكة الوكلاء المعتمدين وفروع الصرافة.
* **مصارفة وتبديل العملات (Live Currency Exchange):** تبديل فوري بين العملات (ريال يمني، ريال سعودي، دولار أمريكي) مع احتساب دقيق لأسعار الصرف اللحظية وبدون رسوم إضافية.

### 2️⃣ الهوية البصرية والأنميشن السينمائي (Visual & Motion Experience)
* **شعار متجهي فيكتور SVG سينمائي (`AnimatedWalletSvg`):** رسم متجهي فائق الدقة بدون أي بكسلة، مع أنميشن طفو ثلاثي الأبعاد ونبض نيون هادئ وأمواج رادار تفاعلية تظهر أثناء المعالجة والانتظار.
* **شاشات تحميل شفافة عصرية (`LoadingOverlay`):** تصميم زجاجي كريستالي بدون كتل صلبة مزعجة لتوفير تجربة مستخدم راقية (Glassmorphic UI).
* **قولبة تفصيلية دقيقة للسندات المالية (`TransactionDetailsModal`):** قوالب مخصصة ومفصلة بالكامل لكل حركة مالية (حوالة كاش، تحويل، مصارفة، إيداع، سحب) مع أزرار المشاركة الفورية عبر الواتساب.

### 3️⃣ النظام الصوتي المصرفي الفاخر (Signature FinTech Sound Engine)
* **صوت رنين النقود والكاش (`success.wav`):** رنين نقود معدنية واقعية ومبهجة مع نغمة دفع تصاعدية فور نجاح أي عملية مالية.
* **صوت الإشعارات والتنبيهات (`notification.wav`):** نقرة زجاجية رقيقة وحديثة مخصصة للبنوك الرقمية.

### 4️⃣ الأمان واستقرار الجلسات (Security & Infrastructure)
* **توثيق كامل عبر JWT Tokens:** تأمين وحماية الاتصال مع الـ API المصرفي.
* **حفظ دائم للجلسات (`AsyncStorage`):** بقاء بيانات تسجيل الدخول والتوكن بشكل دائم دون انقطاع عند إغلاق التطبيق.
* **تصاريح أمان شبكة الأندرويد (`Cleartext Traffic`):** تكوين صريح للأمان يسمح بالاتصال المباشر مع السيرفرات دون حظر من نظام الأندرويد.
* **ترشيد استهلاك البطارية والشبكة (Smart Polling):** إيقاف طلبات التحديث تلقائياً فور قفل الهاتف أو وضع التطبيق في الخلفية.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

* **إطار العمل (Frontend Framework):** React Native (Expo SDK 54)
* **لغة البرمجة (Language):** TypeScript
* **الرسومات المتجهية (Vector Graphics):** `react-native-svg`
* **المحرك الصوتي (Audio & Haptics):** `expo-av` & `expo-haptics`
* **التخزين المحلي الدائم (Storage):** `@react-native-async-storage/async-storage`
* **الخلفية البرمجية (Backend API):** Laravel 11 / PHP 8.2+
* **قاعدة البيانات والتخزين المؤقت:** PostgreSQL / MySQL & Redis (OTP Cache)

---

## 📁 هيكلية ملفات المشروع (Project Structure)

```text
wallet-app/
├── assets/                       # أصول التطبيق والصوتيات والشعارات
│   ├── logo.png                  # الشعار الرسمي
│   ├── wallet-logo.svg           # الشعار المتجهي الفيكتور
│   └── sounds/                   # النغمات المصرفية (notification.wav / success.wav)
├── src/
│   ├── components/
│   │   ├── common/               # المكونات العامة (AnimatedWalletSvg / LoadingOverlay / AlertModal)
│   │   ├── modals/               # النوافذ المنبثقة (ServerSettingsModal / OtpWithdrawalModal)
│   │   └── transactions/         # سندات وتفاصيل العمليات (TransactionDetailsModal)
│   ├── screens/                  # شاشات التطبيق الرئيسية (Auth / Home / Activity / Cards / Account)
│   ├── services/                 # خدمات الربط (api.ts / authService.ts / walletService.ts / soundService.ts / storage.ts)
│   ├── types/                    # تعريفات TypeScript والواجهات
│   └── constants/                # الألوان والثيمات والهوية
├── app.json                      # إعدادات تطبيق Expo وتصاريح البناء
├── App.tsx                       # نقطة انطلاق التطبيق الرئيسية
└── package.json                  # الاعتماديات والحزم
```

---

## 💻 التثبيت والتشغيل المحلي (Installation & Setup)

### 1. تثبيت الحزم (Install Dependencies)
```bash
pnpm install
# أو
npm install
```

### 2. تشغيل التطبيق في بيئة التطوير (Start Expo Dev Server)
```bash
npx expo start
```
* امسح رمز الاستجابة السريعة (QR Code) عبر تطبيق **Expo Go** على هاتفك لتجربة التطبيق مباشرة.

### 3. بناء ملف الـ APK المستقل (Build Android APK)
```bash
npx eas-cli build -p android --profile preview
```

---

## 🔒 إعدادات الاتصال بالسيرفر (Server Configuration)

يتضمن التطبيق أداة اختبار وإعدادات فورية للسيرفر يمكن الوصول إليها من أعلى شاشة تسجيل الدخول:
* العنوان الافتراضي المحلي: `http://192.168.0.40:8000/api`
* اضغط على **"فحص الاتصال"** للتأكد من استجابة خادم الـ API بنجاح 🟢.

---

<p align="center">
  <b>تم التطوير بأعلى معايير الإتقان والأمان المالي | Developed with Excellence & Security for Wafi Pay</b>
</p>
