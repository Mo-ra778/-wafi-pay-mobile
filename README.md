# 💳 منظومة وافي للمدفوعات والمحفظة الإلكترونية | Wafi Pay FinTech Ecosystem

<p align="center">
  <img src="./assets/logo.png" alt="Wafi Pay Logo" width="140" height="140" style="border-radius: 28px; box-shadow: 0 10px 25px rgba(13,148,136,0.25);" />
</p>

<p align="center">
  <b>منظومة مالية ومصرفية رقمية متكاملة وحساب مصرفي ذكي للمدفوعات الفورية والحوالات والمصارفة وشبكة الوكلاء</b><br />
  <i>An Enterprise-Grade, High-Security Full-Stack FinTech E-Wallet & Digital Banking Platform</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React_Native_Expo_54-06B6D4?style=for-the-badge&logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/Language-TypeScript_5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Backend-Laravel_11_REST_API-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL_Neon_Cloud-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Cache-Redis_OTP_Engine-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/Security-Biometric_&_App_Lock-0D9488?style=for-the-badge&logo=auth0&logoColor=white" alt="Security" />
  <img src="https://img.shields.io/badge/Compliance-ACID_Financial_Transactions-10B981?style=for-the-badge&logo=cashapp&logoColor=white" alt="ACID Compliance" />
  <img src="https://img.shields.io/badge/Portals-Blade_&_Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Build-EAS_Cloud_Ready-8B5CF6?style=for-the-badge&logo=android&logoColor=white" alt="EAS Build" />
</p>

---

## 📑 فهرس المحتويات (Table of Contents)

1. [نظرة عامة على المنظومة (System Overview)](#-1-نظرة-عامة-على-المنظومة-system-overview)
2. [المعمارية الهندسية والمخططات (System Architecture)](#-2-المعمارية-الهندسية-والمخططات-system-architecture)
3. [أطراف المنظومة والصلاحيات (Actors & Roles Matrix)](#-3-أطراف-المنظومة-والصلاحيات-actors--roles-matrix)
4. [مخطط قاعدة البيانات ودفتر الأستاذ (Database Schema & Ledger)](#-4-مخطط-قاعدة-البيانات-ودفتر-الأستاذ-database-schema--ledger)
5. [الميزات والخدمات المصرفية بالتفصيل (Core Features Breakdown)](#-5-الميزات-والخدمات-المصرفية-بالتفصيل-core-features-breakdown)
   - [أ. تطبيق العميل (Wafi Pay Mobile App)](#أ-تطبيق-العميل-wafi-pay-mobile-app)
   - [ب. بوابة الوكلاء المعتمدين (Agent Web Portal)](#ب-بوابة-الوكلاء-المعتمدين-agent-web-portal)
   - [ج. لوحة تحكم الإدارة والرقابة (Admin Management Console)](#ج-لوحة-تحكم-الإدارة-والرقابة-admin-management-console)
6. [دورات العمليات المالية الحساسة (Financial Sequence Flows)](#-6-دورات-العمليات-المالية-الحساسة-financial-sequence-flows)
7. [الأمان والحماية ومكافحة الاحتيال (Security & Fraud Prevention)](#-7-الأمان-والحماية-ومكافحة-الاحتيال-security--fraud-prevention)
8. [مرجع نقاط الاتصال البرمجية (REST API Endpoints Reference)](#-8-مرجع-نقاط-الاتصال-البرمجية-rest-api-endpoints-reference)
9. [هيكلية ملفات المشروع الشاملة (Project Directory Structure)](#-9-هيكلية-ملفات-المشروع-الشاملة-project-directory-structure)
10. [دليل التثبيت والتشغيل المحلي والنشر (Installation & Deployment Guide)](#-10-دليل-التثبيت-والتشغيل-المحلي-والنشر-installation--deployment-guide)

---

## 🌟 1. نظرة عامة على المنظومة (System Overview)

**وافي باي (Wafi Pay)** هو نظام مالي رقمي متكامل (**FinTech Ecosystem**) مبني وفق معمارية الخادم والعميل (**Client-Server Architecture**). تم تصميم النظام لتلبية الاحتياجات المصرفية الرقمية للأفراد وشبكات الصرافة والوكلاء الماليين، ويوفر بيئة آمنة لتداول الأموال عبر 4 عملات رئيسية مع دعم كامل لعمليات الإيداع والسحب النقدي (**Cash-In / Cash-Out**) عبر الوكلاء المعتمدين، وإصدار الحوالات الفورية لغير المشتركين، مع رقابة إدارية ومحاسبية صارمة تتوافق مع معايير **ACID Compliance**.

### أبرز الركائز الهندسية:
* **التوافق التام مع ACID Transactions:** جميع التحويلات، السحوبات، والإيداعات مغلفة بالكامل داخل `DB::transaction()` مع آليات قفل السجلات المصرفية لمنع التعارض وسرقة التزامن (**Race Conditions**).
* **الأمان البيومتري والتوثيق المزدوج:** قفل التطبيق ببصمة الإصبع عند الفتح واستئناف التطبيق من الخلفية، واشتراط البصمة لتفويض العمليات، والتحقق عبر البريد الإلكتروني (Email OTP).
* **إدارة الحسابات المشروطة (Account Lifecycle):** الحسابات الجديدة تدخل في حالة **معلق (`pending`)** افتراضياً، وتخضع لموافقة الإدارة قبل تفعيل إمكانية إجراء العمليات المالية.
* **نظام الـ OTP المزدوج والمحصن ضد أخطاء الـ RTL:** توليد رموز سحب نقدي صالحة لـ 5 دقائق مخزنة في Redis/Cache، وتُعرض للعميل في 6 خانات PIN مستقلة مصممة لمنع كسر الأسطر أو انقلاب الترتيب بالأجهزة العربية.
* **التبديل الذكي بين الخوادم:** دعم تشغيل واختبار التطبيق محلياً عبر شبكة الـ LAN، أو سحابياً عبر خوادم الإنتاج المباشرة بلمسة زر واحدة مع فحص سرعة الاستجابة (Ping Test).

---

## 🏗️ 2. المعمارية الهندسية والمخططات (System Architecture)

```mermaid
graph TD
    subgraph Clients["طبقة الواجهات والعملاء (Frontends)"]
        Mobile["📱 تطبيق الهاتف الذكي (Wafi Pay Mobile)<br/>React Native 0.81 | Expo SDK 54 | TypeScript"]
        AgentWeb["🏪 بوابة الوكلاء (Agent Web Portal)<br/>Laravel 11 Blade | Tailwind CSS | Responsive"]
        AdminWeb["⚙️ لوحة القيادة الإدارية (Admin Console)<br/>Laravel 11 Blade | Tailwind CSS | Audit Trail"]
    end

    subgraph Gateway["بوابات الاتصال والمصادقة (API & Auth Gateway)"]
        JWTAuth["🔑 JWT Auth Guard<br/>Bearer Tokens for Mobile"]
        SessionAuth["🛡️ Web Session & RoleCheck Guard<br/>Admin & Agent Portals"]
        Cors["🌐 CORS & Rate Limiting"]
    end

    subgraph BackendCore["الخلفية البرمجية والمحركات (Laravel 11 Core)"]
        AuthController["AuthController & Verification"]
        WalletEngine["WalletController & ACID Engine"]
        AgentController["AgentApiController & AgentWebController"]
        AdminController["AdminApiController & AdminWebController"]
        FeeService["FeeService (Commissions & Pricing)"]
        OtpService["OtpService (5-Min Token Generator)"]
        PushService["PushNotificationService (Expo Cloud Push)"]
        AudioEngine["Signature Audio Engine (Sounds & Haptics)"]
    end

    subgraph DataLayer["طبقة التخزين والبيانات (Persistence & Cache)"]
        Postgres["🗄️ PostgreSQL Database (Neon Cloud / Local)<br/>UUIDs, Ledger, Transactions, Users"]
        RedisStore["⚡ Redis / Database Cache<br/>Temporary OTP Storage (TTL: 300s)"]
    end

    Mobile -->|HTTPS / REST API (JWT)| JWTAuth
    AgentWeb -->|HTTPS / Session| SessionAuth
    AdminWeb -->|HTTPS / Session| SessionAuth

    JWTAuth --> BackendCore
    SessionAuth --> BackendCore

    BackendCore --> Postgres
    OtpService --> RedisStore
    PushService -->|Push Notifications| Mobile
```

---

## 👥 3. أطراف المنظومة والصلاحيات (Actors & Roles Matrix)

| الطرف (Actor) | واجهة الاستخدام | الصلاحيات والمسؤوليات المصرفية | حالة الحساب الافتراضية |
| :--- | :--- | :--- | :--- |
| **المستخدم العادي<br/>(End-User)** | تطبيق الموبايل<br/>`React Native` | • التسجيل بالهاتف والبريد مع تأكيد الـ OTP.<br/>• الاستعلام عن الأرصدة المتعددة (YER, SAR, USD, EUR).<br/>• التحويل المالي الفوري (P2P) برقم الهاتف.<br/>• إرسال الحوالات النقدية واستردادها.<br/>• السحب النقدي عبر كود الـ OTP المؤقت.<br/>• المصارفة الفورية وتبديل العملات.<br/>• كشف الحساب التفاعلي، التصفية، ومشاركة السندات. | `pending`<br/>(يتطلب موافقة الإدارة) |
| **الوكيل المعتمد<br/>(Agent)** | بوابة الويب للوكلاء<br/>`/agent` | • الإيداع المباشر في حساب العميل نقداً بالبحث برقم الهاتف.<br/>• السحب النقدي بخطوتين عبر كود OTP العميل مع احتساب عمولة الوكيل.<br/>• صرف الحوالات النقدية لغير المشتركين بعد مطابقة الرمز السري.<br/>• مراقبة الأرصدة، الصناديق النقدية، وتقارير العمولات. | `active`<br/>(ينشئه المشرف) |
| **مدير النظام<br/>(Admin)** | لوحة تحكم الإدارة<br/>`/admin` | • لوحة القيادة والمؤشرات الإحصائية العامة.<br/>• اعتماد الحسابات المعلقة (`pending ➔ active`) أو تعليقها (`suspended`).<br/>• إنشاء وإدارة شبكة الوكلاء وضبط أرصدتهم وعمولاتهم.<br/>• التسويات والتغذية المالية المباشرة (Credit/Debit) مع تدوين السبب.<br/>• إدارة أسعار صرف العملات وهوامش الرسوم.<br/>• إلغاء الحوالات المعلقة وإرجاع الأموال لأصحابها.<br/>• إرسال الإشعارات الجماعية والفردية. | `super_admin` / `admin` |

---

## 🗄️ 4. مخطط قاعدة البيانات ودفتر الأستاذ (Database Schema & Ledger)

تم بناء قاعدة البيانات بالاعتماد على **UUIDv4** لجميع المفاتيح الأساسية لتعزيز الأمان والسرية المصرفية:

```
┌──────────────────────────────────────────────────────────┐
│                          users                           │
├──────────────────────────────────────────────────────────┤
│ id: UUID (PK)                                            │
│ full_name: VARCHAR(255)                                  │
│ phone: VARCHAR(20) [UNIQUE]                              │
│ email: VARCHAR(255) [NULLABLE]                           │
│ password_hash: VARCHAR(255)                              │
│ balances: JSONB { "YER": 0, "SAR": 0, "USD": 0, "EUR": 0 }│
│ status: ENUM ('pending', 'active', 'suspended', 'rejected')│
│ push_token: VARCHAR(255) [NULLABLE]                      │
│ email_verified_at: TIMESTAMP [NULLABLE]                  │
└────────────────────────────┬─────────────────────────────┘
                             │
                             ├────────────────────────────────────────┐
                             ▼                                        ▼
┌──────────────────────────────────────────┐     ┌──────────────────────────────────────────┐
│               transactions               │     │               remittances                │
├──────────────────────────────────────────┤     ├──────────────────────────────────────────┤
│ id: UUID (PK)                            │     │ id: UUID (PK)                            │
│ user_id: UUID (FK -> users)              │     │ sender_id: UUID (FK -> users)            │
│ agent_id: UUID (FK -> agents, NULLABLE)  │     │ recipient_name: VARCHAR(255)             │
│ admin_id: UUID (FK -> admins, NULLABLE)  │     │ recipient_phone: VARCHAR(20)             │
│ type: ENUM (deposit,withdraw,transfer...)│     │ remittance_code: VARCHAR(50) [UNIQUE]    │
│ amount: DECIMAL(18, 2)                   │     │ pin_code: VARCHAR(10)                    │
│ currency: VARCHAR(5)                     │     │ amount: DECIMAL(18, 2)                   │
│ fee: DECIMAL(18, 2)                      │     │ currency: VARCHAR(5)                     │
│ status: ENUM ('completed', 'pending'...) │     │ fee: DECIMAL(18, 2)                      │
│ description: TEXT                        │     │ status: ENUM ('pending', 'paid', 'cancel')│
│ metadata: JSONB [NULLABLE]               │     │ paid_at: TIMESTAMP [NULLABLE]            │
└──────────────────────────────────────────┘     │ paid_by_agent_id: UUID (FK -> agents)    │
                                                 └──────────────────────────────────────────┘
```

### الجداول المساندة في المنظومة:
* **`agents`:** `id`, `full_name`, `phone` (unique), `password_hash`, `balance` (balances JSON), `status` (`active`, `suspended`).
* **`admins`:** `id`, `username` (unique), `password_hash`, `role` (`super_admin`, `admin`).
* **`notifications`:** `id`, `recipient_id`, `recipient_type` (`user`, `agent`), `title`, `message`, `type` (`transaction`, `alert`, `message`, `otp`), `is_read`.
* **`exchange_rates`:** `id`, `from_currency`, `to_currency`, `rate`, `fee_percent`, `is_active`.
* **`system_settings`:** `id`, `key` (unique), `value`, `description`.

---

## ⚡ 5. الميزات والخدمات المصرفية بالتفصيل (Core Features Breakdown)

### أ. تطبيق العميل (Wafi Pay Mobile App)

#### 1. الأمان المصرفي وقفل التطبيق البيومتري (Biometrics & App Lock)
* **قفل الأمان الفوري (`AppLockOverlay`):** بمجرد مغادرة التطبيق أو استئنافه من الخلفية (`background ➔ active`)، يُقفل التطبيق وتظهر شاشة أمان بنكية فاخرة لحظر الوصول لحين مطابقة **بصمة الإصبع** أو إدخال كلمة المرور.
* **تفويض العمليات بالبصمة (`OperationsModal`):** لا يتم تنفيذ أي تحويل، حوالة، أو مصارفة إلا بعد تمرير بصمة الإصبع عبر مستشعر الجهاز وتأكيد التفويض المالي.

#### 2. الدخول المزدوج وتأكيد البريد الإلكتروني (Dual Login & Email OTP)
* يدعم حقل الدخول كتابة **رقم الهاتف** أو **البريد الإلكتروني** بمرونة تامة.
* واجهة تأكيد البريد الإلكتروني مكونة من 6 خانات PIN مستقلة مع انتقال تلقائي وعداد تنازلي ذكي وإعادة إرسال.
* واجهة مقيدة للحسابات المعلقة توضح حالة المراجعة (`Pending Account Status`) وتمنع العمليات برسائل إرشادية.

#### 3. نافذة كود السحب النقدي المحصنة (`OtpWithdrawalModal`)
* عند طلب سحب كاش عبر الوكيل، تظهر نافذة منبثقة تفاعلية تعرض رمز التحقق المؤقت في **6 بطاقات رقمية منفصلة (PIN Cells)** ذات اتجاه إجباري من اليسار لليمين (`direction: "ltr"`).
* **محصنة بالكامل ضد أخطاء كسر الأسطر** أو انقلاب الترتيب بالأجهزة ذات اللغة العربية.
* عداد تنازلي دقيق لمهلة الصلاحية (5 دقائق) وزر نسخ مباشر بلمسة واحدة مع اهتزاز لمسي ورمز استجابة سريعة.

#### 4. الحسابات متعددة العملات والمصارفة اللحظية (Multi-Currency Exchange)
* دعم كامل لـ 4 عملات: **الريال اليمني (YER)**، **الريال السعودي (SAR)**، **الدولار الأمريكي (USD)**، و**اليورو (EUR)**.
* إمكانية إخفاء وإظهار الأرصدة، واحتساب لحظي ودقيق لفروق أسعار الصرف بدون رسوم خفية.

#### 5. التحويلات والحوالات النقدية لغير المشتركين (P2P & Cash Remittances)
* **التحويل P2P:** تحويل فوري برقم الهاتف مع كشف تلقائي لاسم المستلم فورياً.
* **الحوالة الكاش:** إصدار حوالة بالاسم الرباعي لأي شخص غير مشترك في المنظومة، وتوليد كود سري وسند رقمي، مع إمكانية إلغاء الحوالة واسترداد المبلغ فورياً طالما لم تُصرف.

#### 6. المحرك الحسي والصوتي والأنميشن (Sound & Motion Engine)
* رنين نقود وكاش واقعي عند نجاح العمليات واستلام الأموال (`success.wav`).
* نقرة زجاجية رقيقة خاصة بالتنبيهات المصرفية (`notification.wav`).
* نبضات هابتك تفاعلية متزامنة مع أزرار الإجراءات والشعار المتجهي الفيكتور (`AnimatedWalletSvg`).

---

### ب. بوابة الوكلاء المعتمدين (Agent Web Portal)
* **بوابة ويب مستقلة (`/agent`):** مبنية بـ Laravel Blade و Tailwind CSS بواجهة فاتحة أنيقة وسريعة.
* **الإيداع النقدي المباشر (Cash-In):** تغذية رصيد العميل نقداً بالبحث برقم الهاتف واختيار العملة مع كشف فوري للاسم وإصدار سند إيداع فوري.
* **السحب النقدي بنظام الخطوتين (Two-Step Cash-Out with OTP):**
  1. إدخال هاتف العميل والمبلغ والعملة.
  2. فحص الرصيد والرسوم وتوليد كود التحقق وإرساله لهاتف العميل.
  3. إدخال كود الـ OTP من قبل الوكيل وتأكيد الصرف مع إضافة عمولة الوكيل لمحفظته تلقائياً.
* **صرف الحوالات الكاش (Cash Remittance Payout):** صرف الحوالات للأشخاص غير المشتركين بعد مطابقة كود الحوالة والكود السري وهوية المستلم.
* **سجل الحركات والعمولات:** كشف تفصيلي بالأرباح والعمولات المكتسبة وتصدير السندات.

---

### ج. لوحة تحكم الإدارة والرقابة (Admin Management Console)
* **لوحة القيادة المركزية (`/admin`):** إحصائيات مالية حية، إجمالي السيولة عبر العملات الأربع، والطلبات المعلقة.
* **إدارة دورة حياة الحسابات:** مراجعة طلبات التسجيل واعتمادها أو تجميدها ورفضها بنقرة زر واحدة.
* **إدارة شبكة الوكلاء:** تسجيل الوكلاء وتعيين أرصدتهم الافتتاحية ومتابعة عملياتهم.
* **التسويات والتدخل المحاسبي المباشر (`Balance Adjustment`):** تغذية رصيد أو خصم مباشر مع توثيق السبب الإلزامي لضمان الامتثال والرقابة المحاسبية.
* **إدارة الصرف والرسوم:** تعديل أسعار الصرف الحية وهوامش الرسوم وتحديد العملات النشطة.
* **الرقابة الشاملة على الحوالات وإلغائها:** تتبع مسار الحوالات وإلغاء المعلق منها وإرجاع المبالغ لحسابات المرسلين.
* **مركز الإشعارات:** إرسال إشعارات جماعية لكافة المستخدمين أو إشعارات مخصصة لعميل أو وكيل بعينه.

---

## 🔄 6. دورات العمليات المالية الحساسة (Financial Sequence Flows)

### أ. دورة السحب النقدي بالـ OTP بخطوتين (Two-Step Cash-Out):
```mermaid
sequenceDiagram
    autonumber
    actor Customer as العميل (Mobile App)
    actor Agent as الوكيل (Agent Portal)
    participant Backend as السيرفر (Laravel 11)
    participant Redis as التخزين المؤقت (Redis)
    participant DB as قاعدة البيانات (PostgreSQL)

    Agent->>Backend: 1. طلب سحب نقدي (هاتف العميل + المبلغ + العملة)
    Backend->>DB: فحص حالة الحساب والرصيد الكافي (المبلغ + الرسوم)
    Backend->>Backend: احتساب الرسوم وعمولة الوكيل (FeeService)
    Backend->>Redis: توليد وحفظ كود OTP مكون من 6 أرقام (صلاحية 5 دقائق)
    Backend-->>Customer: إشعار فوري + فتح نافذة الـ OTP مع عداد 5 دقائق
    Backend-->>Agent: عرض شاشة إدخال رمز التحقق OTP (الخطوة 2)
    Customer->>Agent: تزويد الوكيل برمز التحقق شفهياً
    Agent->>Backend: إدخال رمز الـ OTP للتأكيد
    Backend->>Redis: مطابقة الرمز والتحقق من الصلاحية
    critical تنفيذ الحركة المالية (ACID Transaction)
        Backend->>DB: خصم (المبلغ + الرسوم) من رصيد العميل
        Backend->>DB: إضافة عمولة الوكيل لحساب الوكيل
        Backend->>DB: تسجيل قيدين في دفتر الأستاذ (transactions)
        Backend->>Redis: إتلاف كود الـ OTP فورياً لمنع إعادة الاستخدام
    end
    Backend-->>Agent: نجاح العملية + سند الصرف
    Backend-->>Customer: إشعار نجاح العملية وسند الصرف الرقمي
```

### ب. دورة الحوالة النقدية لغير المشتركين (Cash Remittance Flow):
```mermaid
sequenceDiagram
    autonumber
    actor Sender as المرسل (تطبيق وافي)
    participant Backend as السيرفر (Laravel 11)
    participant DB as قاعدة البيانات (PostgreSQL)
    actor Recipient as المستلم غير المشترك
    actor Agent as الوكيل المعتمد

    Sender->>Backend: إرسال حوالة (الاسم الرباعي + الهاتف + المبلغ + العملة)
    critical قيد الحوالة (ACID Transaction)
        Backend->>DB: خصم (المبلغ + الرسوم) من محفظة المرسل
        Backend->>DB: توليد كود الحوالة + الكود السري (PIN) وحفظها بحالة pending
    end
    Backend-->>Sender: سند الحوالة الرقمي القابل للمشاركة (الكود ورقم الحوالة)
    Sender->>Recipient: إرسال بيانات الحوالة والكود السري للمستلم
    Recipient->>Agent: التوجه للوكيل وتقديم الكود السري والهوية
    Agent->>Backend: إدخال كود الحوالة والكود السري في بوابة الوكلاء
    Backend->>DB: مطابقة البيانات والتحقق من أن الحوالة pending
    critical صرف الحوالة نقداً
        Backend->>DB: تحديث حالة الحوالة إلى paid
        Backend->>DB: إضافة عمولة الوكيل لحساب الوكيل
    end
    Backend-->>Agent: تأكيد العملية وصرف المبلغ نقداً للمستلم
    Backend-->>Sender: إشعار بصرف الحوالة للمستلم
```

---

## 🛡️ 7. الأمان والحماية ومكافحة الاحتيال (Security & Fraud Prevention)

1. **معيار ACID المالي الصارم:**
   * حظر استخدام الأكواد بدون معاملات. يتم تغليف جميع التحديثات للأرصدة داخل `DB::transaction()` لضمان التراجع الكامل في حال حدوث أي خطأ شبكي أو تعارض.
2. **قفل التطبيق البيومتري التلقائي (Biometric App-Lock Overlay):**
   * الاستماع لحالة التطبيق `AppState`؛ وعند الانتقال للخلفية يتم قفل الواجهة فورياً لمنع المتطفلين من الاطلاع على الرصيد أو استغلال الهاتف في حال تركه مفتوحاً.
3. **تفويض العمليات المالية الحساسة بالبصمة:**
   * تأكيد التحويل المالي أو السحب أو المصارفة يتطلب التحقق بالبصمة قبل إرسال طلب الـ API.
4. **تشفير JWT وإدارة الجلسات الآمنة:**
   * الـ APIs مؤمنة عبر JWT مع التحقق الصارم من حالة الحساب (`CheckUserStatus Middleware`) لحظر أي حساب معلق أو مجمد تلقائياً.
5. **حصانة رموز الـ OTP ضد الهندسة الاجتماعية وتكرار الصرف:**
   * مدة صلاحية دقيقة ومحددة بـ 5 دقائق.
   * إتلاف الرمز فور استخدامه أول مرة ومنع أي محاولة تخمين عبر Rate Limiting.
   * تصميم خانات الـ PIN المستقلة لمنع التباس وقراءة الأرقام المقلوبة.
6. **مفاتيح التشفير والحماية:**
   * كلمات المرور مشفرة عبر خوارزمية `Bcrypt`، مع تطبيق معايير `CORS` الصارمة على نقاط الاتصال.

---

## 📡 8. مرجع نقاط الاتصال البرمجية (REST API Endpoints Reference)

تلتزم جميع استجابات الـ API بصيغة JSON الموحدة:
```json
{
  "success": true,
  "message": "نص الرسالة التوضيحية",
  "data": {}
}
```

### 1. المصادقة والتحقق (Authentication APIs)
| الطريقة | المسار (Endpoint) | التوثيق | الوصف |
| :---: | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | عام | تسجيل حساب عميل جديد (الحالة الافتراضية: `pending`) |
| `POST` | `/api/auth/login` | عام | تسجيل الدخول المزدوج برقم الهاتف أو الإيميل مع كلمة المرور |
| `POST` | `/api/auth/verify-email-otp` | عام | التحقق من كود البريد وتفعيل الحساب وإصدار التوكن |
| `POST` | `/api/auth/resend-email-otp` | عام | إعادة إرسال كود تحقق البريد الإلكتروني |
| `GET` | `/api/auth/profile` | JWT | جلب بيانات الملف الشخصي وحالة الحساب الحالية |
| `POST` | `/api/auth/logout` | JWT | تسجيل الخروج وإلغاء صلاحية التوكن |

### 2. المحفظة والعمليات المالية (Wallet APIs)
| الطريقة | المسار (Endpoint) | التوثيق | الوصف |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/wallet/balance` | JWT + Active | جلب أرصدة الحسابات بالعملات الأربع (YER, SAR, USD, EUR) |
| `POST` | `/api/wallet/transfer` | JWT + Active | تنفيذ تحويل مالي فوري P2P برقم الهاتف |
| `GET` | `/api/wallet/exchange-rates` | JWT + Active | جلب أسعار الصرف الحية وهوامش الرسوم |
| `POST` | `/api/wallet/exchange/preview` | JWT + Active | استعراض وحساب قيمة المصارفة قبل التأكيد |
| `POST` | `/api/wallet/exchange` | JWT + Active | تنفيذ عملية مصارفة وتبديل عملة فورية |
| `GET` | `/api/wallet/transactions` | JWT + Active | كشف الحساب وسجل الحركات مع دعم الفلاتر والـ Pagination |
| `POST` | `/api/wallet/remittance/preview` | JWT + Active | استعراض رسوم الحوالة الكاش قبل الإرسال |
| `POST` | `/api/wallet/remittance/send` | JWT + Active | إصدار حوالة نقدية كاش لغير المشتركين وتوليد الكود السري |
| `GET` | `/api/wallet/remittances` | JWT + Active | جلب قائمة الحوالات الصادرة من العميل |
| `POST` | `/api/wallet/remittance/{id}/cancel` | JWT + Active | إلغاء حوالة معلقة واسترجاع المبلغ فورياً للمحفظة |

### 3. الإشعارات والـ Push Tokens
| الطريقة | المسار (Endpoint) | التوثيق | الوصف |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/notifications` | JWT | جلب الإشعارات الخاصة بالمستخدم وتنبيهات الـ OTP |
| `GET` | `/api/notifications/unread-count`| JWT | جلب عدد الإشعارات غير المقروءة |
| `POST` | `/api/notifications/register-token`| JWT | تسجيل وتحديث الـ Expo Push Token لإشعارات السحابة |
| `POST` | `/api/notifications/{id}/read` | JWT | تحديد إشعار معين كمقروء |
| `POST` | `/api/notifications/read-all` | JWT | تحديد جميع الإشعارات كمقروءة |

### 4. واجهات الوكلاء والإدارة (Agent & Admin APIs)
| الطريقة | المسار (Endpoint) | التوثيق | الوصف |
| :---: | :--- | :---: | :--- |
| `POST` | `/api/agent/login` | عام | تسجيل دخول الوكيل عبر الـ API |
| `POST` | `/api/agent/deposit` | JWT (Agent) | إيداع نقدي فوري في محفظة العميل |
| `POST` | `/api/agent/withdraw/request` | JWT (Agent) | طلب سحب نقدي وتوليد كود الـ OTP |
| `POST` | `/api/agent/withdraw/verify` | JWT (Agent) | تأكيد السحب عبر إدخال كود OTP العميل |
| `POST` | `/api/agent/remittance/search` | JWT (Agent) | البحث عن حوالة نقدية والتحقق من كودها السري |
| `POST` | `/api/agent/remittance/payout` | JWT (Agent) | صرف الحوالة النقدية للمستلم وتقييد عمولة الوكيل |
| `POST` | `/api/admin/login` | عام | تسجيل دخول المشرف |
| `GET` | `/api/admin/pending-users` | JWT (Admin) | جلب قائمة المستخدمين المعلقين في انتظار الموافقة |
| `POST` | `/api/admin/user/approve` | JWT (Admin) | الموافقة على حساب العميل وتفعيله |
| `POST` | `/api/admin/user/reject` | JWT (Admin) | رفض طلب تسجيل العميل |

---

## 📁 9. هيكلية ملفات المشروع الشاملة (Project Directory Structure)

```text
wallet-app/ (Mobile Application)
├── assets/                               # الشعار والأيقونات والنغمات المصرفية
│   ├── logo.png                          # الشعار الرسمي للإنتاج
│   ├── wallet-logo.svg                   # الشعار المتجهي ثلاثي الأبعاد
│   └── sounds/                           # الملفات الصوتية (success.wav, notification.wav)
├── src/
│   ├── components/
│   │   ├── common/                       # المكونات العامة المشتركة
│   │   │   ├── AppLockOverlay.tsx        # 🛡️ قفل الأمان المصرفي بالبصمة عند الفتح والاستئناف
│   │   │   ├── AnimatedWalletSvg.tsx     # الشعار السينمائي ثلاثي الأبعاد
│   │   │   ├── LoadingOverlay.tsx        # شاشة المعالجة والانتظار المصرفية الزجاجية
│   │   │   ├── TopNotificationBanner.tsx # شريط الإشعارات اللحظي العائم
│   │   │   ├── BottomNavBar.tsx          # شريط التنقل السفلي الفاخر
│   │   │   ├── TopProfileBar.tsx         # شريط الملف الشخصي والتوثيق العلوي
│   │   │   ├── SplashScreen.tsx          # شاشة البداية السينمائية
│   │   │   └── AlertModal.tsx            # النوافذ التنبيهية والتحذيرية الموحدة
│   │   ├── modals/                       # النوافذ المنبثقة للعمليات الحساسة
│   │   │   ├── EmailOtpVerificationModal.tsx # ✉️ نافذة تأكيد البريد الإلكتروني بالـ OTP
│   │   │   ├── OperationsModal.tsx       # 💳 العمليات المالية وتأكيد تفويض بصمة الإصبع
│   │   │   ├── OtpWithdrawalModal.tsx    # ⏳ نافذة كود سحب الكاش (6 خانات LTR ضد الانعكاس)
│   │   │   ├── ReceiptModal.tsx          # 🧾 السند الرقمي التفاعلي والمصرفي الرسمي
│   │   │   └── ServerSettingsModal.tsx   # 🌐 التبديل السريع بين السيرفرات واختبار الاتصال
│   │   ├── home/                         # مكونات الشاشة الرئيسية
│   │   │   ├── CurrencyCard.tsx          # بطاقة العملة والفيزا المصرفية
│   │   │   ├── CurrencyCardsCarousel.tsx # كاروسيل التمرير الأفقي للبطاقات
│   │   │   ├── CurrencySwitcher.tsx      # مبدل العملة النشطة
│   │   │   └── QuickActionsBar.tsx       # أزرار العمليات السريعة
│   │   ├── notifications/                # بطاقات وقوائم الإشعارات
│   │   │   └── NotificationCard.tsx      # بطاقة الإشعار مع شارة كود OTP محمية
│   │   └── transactions/                 # كشوفات وتفاصيل الحركات المالية
│   │       ├── TransactionRow.tsx        # سطر الحركة المالية
│   │       └── TransactionDetailsModal.tsx # تفاصيل وسند الحركة الكامل
│   ├── screens/                          # الشاشات الرئيسية للتطبيق
│   │   ├── AuthScreen.tsx                # 🔑 تسجيل الدخول المزدوج، إنشاء الحساب، والتحقق
│   │   ├── HomeScreen.tsx                # 🏠 الرئيسية وشريط الحساب المعلق والكاروسيل
│   │   ├── ActivityScreen.tsx            # 📊 كشف الحساب وسجل العمليات مع الفلاتر والبحث
│   │   ├── NotificationsScreen.tsx       # 🔔 مركز التنبيهات وإشعارات الـ OTP
│   │   └── AccountScreen.tsx             # ⚙️ الملف الشخصي، الأمان، والتوثيق
│   ├── services/                         # طبقة الخدمات وإدارة الاتصال
│   │   ├── api.ts                        # عميل HTTP الذكي ومفتاح التبديل السحابي/المحلي
│   │   ├── authService.ts                # خدمات التوثيق والجلسات
│   │   ├── walletService.ts              # خدمات العمليات المالية والأرصدة والمصارفة
│   │   ├── biometricService.ts           # 🖐️ خدمات مستشعر بصمة الإصبع
│   │   ├── notificationService.ts        # 🔔 مزامنة التوكن السحابي وإشعارات النظام
│   │   ├── soundService.ts               # 🎵 المحرك الصوتي للنظام
│   │   └── storage.ts                    # التخزين المحلي الآمن للبيانات والتوكن
│   ├── constants/                        # الثيم والهوية البصرية والألوان
│   │   └── theme.ts
│   ├── types/                            # تعريفات TypeScript الصارمة
│   │   └── index.ts
│   └── data.ts                           # النماذج والبيانات المرجعية
├── app.json                              # إعدادات وتصاريح وحزم Expo
├── eas.json                              # تكوين البناء السحابي لـ EAS Build
├── App.tsx                               # نقطة انطلاق التطبيق وإدارة الحالة العامة
└── package.json                          # الاعتماديات والحزم

---------------------------------------------------------------------------------------

ewallet-backend/ (Backend API & Blade Portals)
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Api/                      # وحدات تحكم الـ REST API للموبايل
│   │   │   │   ├── AuthController.php
│   │   │   │   ├── WalletController.php
│   │   │   │   ├── NotificationController.php
│   │   │   │   ├── AgentApiController.php
│   │   │   │   └── AdminApiController.php
│   │   │   └── Web/                      # وحدات تحكم واجهات الويب (Blade Portals)
│   │   │       ├── AgentWebController.php# بوابة الوكلاء المعتمدين
│   │   │       └── AdminWebController.php# لوحة تحكم المشرف العام
│   │   └── Middleware/
│   │       ├── JwtAuth.php               # حماية مسارات الـ API بالـ Bearer JWT
│   │       ├── RoleCheck.php             # فحص أدوار المشرفين والوكلاء
│   │       └── CheckUserStatus.php       # حظر العمليات للحسابات المعلقة والمجمدة
│   ├── Models/                           # نماذج Eloquent المعتمدة على الـ UUID
│   │   ├── User.php, Agent.php, Admin.php
│   │   ├── Transaction.php, Remittance.php
│   │   ├── Notification.php, ExchangeRate.php, SystemSetting.php
│   └── Services/                         # الخدمات المشتركة
│       ├── OtpService.php                # إدارة وتوليد الـ OTP المؤقت
│       ├── FeeService.php                # احتساب الرسوم وعمولات الوكلاء
│       ├── PushNotificationService.php   # إرسال الإشعارات السحابية
│       ├── EmailNotificationService.php  # إرسال رسائل التوثيق بالبريد
│       └── JwtService.php                # تشفير وفك تشفير الـ JWT
├── database/
│   └── migrations/                       # ترحيلات جداول قاعدة البيانات بالـ UUID
├── resources/views/
│   ├── agent/                            # صفحات بوابة الوكلاء (Blade + Tailwind)
│   ├── admin/                            # صفحات لوحة تحكم المشرف (Blade + Tailwind)
│   └── layouts/                          # القوالب الأساسية للواجهات
└── routes/
    ├── api.php                           # مسارات الـ REST API لتطبيق الموبايل
    └── web.php                           # مسارات بوابات الويب للإدارة والوكلاء
```

---

## 🚀 10. دليل التثبيت والتشغيل المحلي والنشر (Installation & Deployment Guide)

### 1. تشغيل تطبيق الهاتف الذكي (Mobile App Setup):

#### أ. تثبيت الحزم
```bash
cd wallet-app
npm install
```

#### ب. فحص سلامة الأكواد والتايب سكريبت (Type-Check)
```bash
npm run check
```

#### ج. تشغيل التطبيق في بيئة التطوير المحلية (Expo Dev Server)
```bash
npx expo start
```
* امسح رمز الاستجابة السريعة (**QR Code**) عبر تطبيق **Expo Go** على هاتفك (أندرويد أو آيفون) لتجربة التطبيق مباشرة.

#### د. بناء ملف تطبيق الأندرويد المستقل سحابياً (Build Standalone Android APK):
```bash
npx eas-cli build -p android --profile preview
```

---

### 2. تشغيل السيرفر والباك إند (Laravel Backend Setup):

#### أ. تثبيت اعتماديات الـ PHP
```bash
cd ewallet-backend
composer install
```

#### ب. إعداد ملف البيئة (.env)
```bash
cp .env.example .env
php artisan key:generate
```
قم بتهيئة مفاتيح الاتصال بقاعدة البيانات (PostgreSQL أو SQLite) ومفاتيح Redis في ملف `.env`.

#### ج. ترحيل جداول قاعدة البيانات والبيانات الأولية (Migrations & Seeders)
```bash
php artisan migrate:fresh --seed
```

#### د. تشغيل السيرفر المحلي
```bash
php artisan serve --host 0.0.0.0 --port 8000
```
* رابط لوحة المشرف: `http://localhost:8000/admin/login`
* رابط بوابة الوكيل: `http://localhost:8000/agent/login`
* مسار تهيئة قاعدة البيانات السحابية بلمسة واحدة: `https://ewallet-core-platform.vercel.app/setup-cloud-db`

---

<p align="center">
  <b>صُمم وطُوّر بأعلى درجات الاحترافية والإتقان والأمان المصرفي | Crafted with Excellence for Wafi Pay</b><br />
  <sub>جميع الحقوق محفوظة © 2026</sub>
</p>
