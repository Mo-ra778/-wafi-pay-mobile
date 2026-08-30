# 💳 الدليل الشامل والموسوعي لمنظومة وافي للمدفوعات والمحفظة الإلكترونية

# Wafi Pay E-Wallet & Digital Banking Platform — Master Documentation

<p align="center">
  <img src="./assets/logo.png" alt="Wafi Pay Logo" width="150" height="150" style="border-radius: 30px; box-shadow: 0 12px 30px rgba(13,148,136,0.3);" />
</p>

<p align="center">
  <b>منظومة مالية ومصرفية رقمية متكاملة وحساب مصرفي ذكي للمدفوعات الفورية، الحوالات، المصارفة، شبكة الوكلاء، والرقابة الإدارية</b><br />
  <i>An Enterprise-Grade, High-Security Full-Stack FinTech Ecosystem & Core Banking Platform</i>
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

## 📑 الفهرس التفصيلي الشامل (Table of Contents)

1. [نظرة عامة على المنظومة والهوية المصرفية](#1-نظرة-عامة-على-المنظومة-والهوية-المصرفية)
2. [المعمارية الهندسية الشاملة (Full-Stack Architecture)](#2-المعمارية-الهندسية-الشاملة-full-stack-architecture)
3. [أطراف النظام والصلاحيات ودورة حياة الحسابات](#3-أطراف-النظام-والصلاحيات-ودورة-حياة-الحسابات)
4. [مخطط قاعدة البيانات وميثاق دفتر الأستاذ (Database Schema &amp; Ledger)](#4-مخطط-قاعدة-البيانات-وميثاق-دفتر-الأستاذ-database-schema--ledger)
5. [الميزات والخدمات المصرفية بالتفصيل الدقيق (Feature-by-Feature Deep Dive)](#5-الميزات-والخدمات-المصرفية-بالتفصيل-الدقيق-feature-by-feature-deep-dive)
   - [5.1 الأمان المصرفي وقفل التطبيق البيومتري (Biometrics &amp; App Lock)](#51-الأمان-المصرفي-وقفل-التطبيق-البيومتري-biometrics--app-lock)
   - [5.2 التسجيل والدخول المزدوج وتأكيد البريد الإلكتروني (Dual Auth &amp; Email OTP)](#52-التسجيل-والدخول-المزدوج-وتأكيد-البريد-الإلكتروني-dual-auth--email-otp)
   - [5.3 الحسابات متعددة العملات والمصارفة الحية (Multi-Currency Vaults &amp; Exchange)](#53-الحسابات-متعددة-العملات-والمصارفة-الحية-multi-currency-vaults--exchange)
   - [5.4 التحويل الفوري المباشر بين المشتركين (P2P Instant Transfer)](#54-التحويل-الفوري-المباشر-بين-المشتركين-p2p-instant-transfer)
   - [5.5 منظومة الحوالات النقدية لغير المشتركين (Cash Remittances Engine)](#55-منظومة-الحوالات-النقدية-لغير-المشتركين-cash-remittances-engine)
   - [5.6 السحب والإيداع النقدي وشبكة الوكلاء (Cash-In &amp; Two-Step Cash-Out with OTP)](#56-السحب-والإيداع-النقدي-وشبكة-الوكلاء-cash-in--two-step-cash-out-with-otp)
   - [5.7 نافذة الـ OTP المحصنة ضد كسر الأسطر وانعكاس الـ RTL](#57-نافذة-الـ-otp-المحصنة-ضد-كسر-الأسطر-وانعكاس-الـ-rtl)
   - [5.8 دفتر الأستاذ والسندات الرقمية الرسمية (Ledger, Filters &amp; Receipt Modal)](#58-دفتر-الأستاذ-والسندات-الرقمية-الرسمية-ledger-filters--receipt-modal)
   - [5.9 منظومة الإشعارات السحابية وشريط التنبيه اللحظي (Push Alerts &amp; In-App Banner)](#59-منظومة-الإشعارات-السحابية-وشريط-التنبيه-اللحظي-push-alerts--in-app-banner)
   - [5.10 المحرك الحسي والصوتي والرسومات الفيكتور (Sound, Haptic &amp; Motion Engine)](#510-المحرك-الحسي-والصوتي-والرسومات-الفيكتور-sound-haptic--motion-engine)
   - [5.11 مفتاح التبديل الذكي بين الخوادم واختبار الاستجابة (Server Gateway Switcher &amp; Ping)](#511-مفتاح-التبديل-الذكي-بين-الخوادم-واختبار-الاستجابة-server-gateway-switcher--ping)
6. [بوابة الوكلاء المعتمدين (Agent Web Portal)](#6-بوابة-الوكلاء-المعتمدين-agent-web-portal)
7. [لوحة تحكم الإدارة والرقابة والمطابقة (Admin Control Center)](#7-لوحة-تحكم-الإدارة-والرقابة-والمطابقة-admin-control-center)
8. [مخططات التسلسل للعمليات المالية الحساسة (Financial Sequence Diagrams)](#8-مخططات-التسلسل-للعمليات-المالية-الحساسة-financial-sequence-diagrams)
9. [التوثيق المرجعي الكامل لواجهات الـ REST API](#9-التوثيق-المرجعي-الكامل-لواجهات-الـ-rest-api)
10. [الهيكلية التفصيلية للملفات والأكواد (Project Directory Anatomy)](#10-الهيكلية-التفصيلية-للملفات-والأكواد-project-directory-anatomy)
11. [دليل الإعداد والتشغيل المحلي والنشر السحابي (Full-Stack Setup &amp; Deployment Guide)](#11-دليل-الإعداد-والتشغيل-المحلي-والنشر-السحابي-full-stack-setup--deployment-guide)
12. [بيانات الحسابات التجريبية للاختبار (Test &amp; Demo Credentials)](#12-بيانات-الحسابات-التجريبية-للاختبار-test--demo-credentials)
13. [دليل حل المشاكل والأسئلة الشائعة (Troubleshooting &amp; FAQs)](#13-دليل-حل-المشاكل-والأسئلة-الشائعة-troubleshooting--faqs)
14. [المطوّر وقنوات التواصل والدعم الفني (Developer &amp; Contacts)](#14-المطوّر-وقنوات-التواصل-والدعم-الفني-developer--contacts)

---

## 🌟 1. نظرة عامة على المنظومة والهوية المصرفية

**وافي باي (Wafi Pay)** هي منظومة مصرفية رقمية شاملة من فئة **Core Banking & Digital Wallet** صُممت وفق أعلى المعايير الهندسية المصرفية. تجمع المنظومة بين:

1. **محفظة المستخدم الذكية (Mobile Banking Application):** تطبيق هاتف فائق الأمان مبني بـ React Native و TypeScript يوفر تجربة مصرفية سلسة للأفراد.
2. **بوابة الوكلاء المعتمدين (Agent Web Portal):** واجهة ويب سريعة وخفيفة مخصصة لمراكز الصرافة والوكلاء لتنفيذ عمليات الإيداع، السحب النقدي، وصرف الحوالات.
3. **لوحة الإدارة والرقابة المركزية (Admin Executive Dashboard):** لوحة تحكم متكاملة للمشرفين لمراقبة الحركات المالية، اعتماد الحسابات، ضبط هوامش الربح وأسعار الصرف، والتدخل الرقابي المباشر.
4. **محرك المعالجة الخلفي (Core Banking Engine):** نظام خلفي مبني بإطار عمل **Laravel 11**، يوفر واجهات برمجة تطبيقات مشفرة بـ **JWT**، ويدير الحركات المالية بتوافق تام مع معايير **ACID Compliance**، مع ربط دائم بقواعد بيانات سحابية متقدمة (**PostgreSQL**) وذاكرة مؤقتة فائقة السرعة (**Redis**) مخصصة لرموز الأمان المؤقتة (OTP).

---

## 🏗️ 2. المعمارية الهندسية الشاملة (Full-Stack Architecture)

تعتمد المنظومة على مبدأ الفصل المحكم للمسؤوليات (**Separation of Concerns**) مع حماية طبقات الاتصال والبيانات:

```mermaid
graph TB
    subgraph Clients["1. طبقة الواجهات والعملاء (Frontends)"]
        UserApp["📱 تطبيق وافي باي للموبايل<br/>React Native 0.81 | Expo SDK 54 | TypeScript<br/>(Biometrics, Audio, Push, LTR OTP)"]
        AgentWeb["🏪 بوابة الوكلاء المعتمدين<br/>Laravel 11 Blade + Tailwind CSS<br/>(Cash-In, Two-Step Cash-Out, Remittance Payout)"]
        AdminWeb["⚙️ لوحة الإدارة والرقابة المركزية<br/>Laravel 11 Blade + Tailwind CSS<br/>(User Approval, Adjustments, Ledger Audit)"]
    end

    subgraph SecurityGateway["2. بوابات الأمان والمصادقة (API Gateway & Guards)"]
        JwtGuard["🔑 JWT Authentication Guard<br/>Bearer Tokens for Mobile APIs"]
        StatusGuard["🚦 CheckUserStatus Middleware<br/>Blocks pending & suspended accounts"]
        WebSessionGuard["🛡️ Web Session & RoleCheck Guard<br/>Role-based routing for Agent & Admin"]
        RateLimiter["⏱️ Rate Limiting & Anti-Brute-Force"]
    end

    subgraph CoreEngine["3. نواة المنظومة والخدمات الخلفية (Laravel 11 Core Engine)"]
        AuthService["AuthController<br/>(Dual Login, Register, Email OTP)"]
        WalletEngine["WalletController & ACID Engine<br/>(DB::transaction(), DB Row Locks)"]
        FeeEngine["FeeService<br/>(Tiered Fees, Agent Commissions, Spreads)"]
        OtpEngine["OtpService<br/>(Redis 5-min TTL, Single-Use Invalidation)"]
        PushEngine["PushNotificationService<br/>(Expo Cloud Push & Local Channels)"]
        SoundEngine["Signature Audio Engine<br/>(Cash Sounds & Banking Bells)"]
    end

    subgraph DataStorage["4. طبقة قواعد البيانات والتخزين (Persistence Layer)"]
        PostgresDB[("🗄️ PostgreSQL Cloud DB (Neon / Local)<br/>UUIDs, Ledger, Users, Remittances, Rates")]
        RedisCache[("⚡ Redis / Database Cache Cluster<br/>5-Minute OTP Store, Rate Limit Keys")]
    end

    UserApp -->|REST API over HTTPS + JWT| JwtGuard
    JwtGuard --> StatusGuard
    StatusGuard --> CoreEngine

    AgentWeb -->|Session Auth over HTTPS| WebSessionGuard
    AdminWeb -->|Session Auth over HTTPS| WebSessionGuard
    WebSessionGuard --> CoreEngine

    CoreEngine --> PostgresDB
    OtpEngine --> RedisCache
    PushEngine -.->|Expo Push Protocol| UserApp
```

---

## 👥 3. أطراف النظام والصلاحيات ودورة حياة الحسابات

تنقسم الصلاحيات في المنظومة إلى 3 أطراف أساسية:

### أ. المستخدم العادي (End-User — Mobile App):

1. **دورة التسجيل والاعتماد:**
   - يسجل المستخدم باستخدام الاسم الرباعي، رقم الهاتف، والبريد الإلكتروني.
   - يتلقى رمز تحقق OTP على بريده الإلكتروني لتأكيد ملكية البريد.
   - يدخل الحساب تلقائياً في حالة **معلق (`pending`)**.
   - **الواجهة المقيدة (Restricted Dashboard):** يستطيع المستخدم استكشاف واجهة التطبيق والعملات، ولكن يظهر شريط تنبيهي كهرماني يوضح أن الحساب قيد المراجعة، ويتم تعطيل العمليات المالية برسالة إرشادية حتى موافقة الإدارة.
   - فور موافقة المشرف في لوحة التحكم، يتحول الحساب إلى **نشط (`active`)** وتُفتح كافة العمليات المالية فورياً دون الحاجة لإعادة تسجيل الدخول.
2. **العمليات المصرفية المتاحة:**
   - إدارة 4 محافظ فرعية متزامنة (YER، SAR، USD، EUR).
   - التحويل المالي الفوري برقم الهاتف (P2P).
   - إصدار الحوالات النقدية للأشخاص غير المشتركين واستردادها.
   - طلب السحب النقدي عبر الوكيل واستلام كود الـ OTP.
   - المصارفة وتبديل العملات بأسعار الصرف الحية.
   - تتبع سجل العمليات التفاعلي وتحميل ومشاركة السندات الرقمية الرسمية.

### ب. الوكيل المعتمد (Agent — Web Portal):

1. يمتلك حساباً منشأً ومعتمداً من قبل إدارة النظام برقم هاتف وكلمة مرور مشفرة.
2. يمتلك بوابة ويب خاصة به متوافقة مع أجهزة الكمبيوتر والهواتف المحمولة والأجهزة اللوحية (`/agent`).
3. **الإيداع النقدي (Cash-In):** تغذية رصيد العميل نقداً بالبحث التلقائي برقم الهاتف واختيار العملة مع كشف فوري للاسم وإصدار سند إيداع فوري.
4. **السحب النقدي (Two-Step Cash-Out with OTP):**
   - الخطوة الأولى: إدخال هاتف العميل والمبلغ المطلوب والعملة، ويقوم النظام بفحص الرصيد والرسوم وتوليد كود تحقق مؤقت (OTP) وحفظه في Redis وإرساله للعميل.
   - الخطوة الثانية: تزويد العميل للوكيل برمز التحقق، ويقوم الوكيل بإدخاله لتأكيد السحب؛ يتم الخصم من العميل وإيداع عمولة الوكيل في حسابه فورياً داخل المعاملة المالية.
5. **صرف الحوالات الكاش (Cash Remittance Payout):** استعلام وصرف الحوالات النقدية للأفراد غير المسجلين بعد مطابقة الكود السري ورقم الحوالة وهوية المستلم.
6. مراقبة كشف الحركات اليومية وإجمالي العمولات المكتسبة.

### ج. مدير النظام والمشرف (Admin — Web Console):

1. الوصول إلى لوحة القيادة الرقابية الشاملة (`/admin`).
2. **إدارة دورة حياة الحسابات:** مراجعة طلبات التسجيل المعلقة (`pending`) واعتمادها (`active`) أو رفضها (`rejected`) أو تجميد حسابات نشطة لأسباب أمنية (`suspended`).
3. **إدارة شبكة الوكلاء:** إضافة وكلاء جدد، تعيين أرصدتهم الافتتاحية، وتحديث حالتهم.
4. **التسويات والتدخل المحاسبي المباشر (`Balance Adjustment`):** تغذية رصيد (`credit`) أو خصم مباشر (`debit`) مع تدوين السبب الإلزامي وخضوع الحركة للتدقيق الرقابي.
5. **إدارة أسعار الصرف وهوامش الرسوم:** ضبط وتحديث أسعار تحويل العملات الحية وهوامش الرسوم المئوية والحدود الدنيا والقصوى.
6. **الرقابة الشاملة على الحوالات:** استعراض جميع الحوالات في المنظومة، وإلغاء أي حوالة معلقة وإعادة المبلغ لمحفظة المرسل.
7. **مركز الإشعارات:** بث إشعارات عامة لكافة المستخدمين أو إرسال إشعار موجه لعميل أو وكيل بعينه.

---

## 🗄️ 4. مخطط قاعدة البيانات وميثاق دفتر الأستاذ (Database Schema & Ledger)

تستخدم المنظومة معمارية الـ **UUIDv4** لجميع المعرفات الأساسية لضمان عدم إمكانية تخمين المعرفات المتسلسلة وحماية خصوصية المعاملات المصرفية.

```sql
-- 1. جدول المستخدمين الأساسي (Users Table)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255) NULL,
    password_hash VARCHAR(255) NOT NULL,
    balances JSONB NOT NULL DEFAULT '{"YER": 0, "SAR": 0, "USD": 0, "EUR": 0}',
    status VARCHAR(20) NOT NULL DEFAULT 'pending', -- pending, active, suspended, rejected
    push_token VARCHAR(255) NULL,
    email_verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. جدول الوكلاء المعتمدين (Agents Table)
CREATE TABLE agents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    balance JSONB NOT NULL DEFAULT '{"YER": 0, "SAR": 0, "USD": 0, "EUR": 0}',
    status VARCHAR(20) NOT NULL DEFAULT 'active', -- active, suspended
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. جدول مدراء النظام (Admins Table)
CREATE TABLE admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'admin', -- super_admin, admin
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. دفتر الأستاذ العام وسجل الحركات المالية (Transactions Ledger)
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    agent_id UUID NULL REFERENCES agents(id) ON DELETE SET NULL,
    admin_id UUID NULL REFERENCES admins(id) ON DELETE SET NULL,
    type VARCHAR(30) NOT NULL, -- deposit, withdraw, transfer, exchange, adjustment
    amount DECIMAL(18, 2) NOT NULL,
    currency VARCHAR(5) NOT NULL, -- YER, SAR, USD, EUR
    fee DECIMAL(18, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(20) NOT NULL DEFAULT 'completed', -- completed, pending, failed, reversed
    description TEXT NOT NULL,
    metadata JSONB NULL, -- Details about counterparty, rates, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. جدول الحوالات النقدية لغير المشتركين (Remittances Table)
CREATE TABLE remittances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    recipient_name VARCHAR(255) NOT NULL,
    recipient_phone VARCHAR(20) NOT NULL,
    remittance_code VARCHAR(50) UNIQUE NOT NULL, -- e.g. REM-XXXXXXXX
    pin_code VARCHAR(255) NOT NULL, -- Secret verification PIN
    amount DECIMAL(18, 2) NOT NULL,
    currency VARCHAR(5) NOT NULL,
    fee DECIMAL(18, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(20) NOT NULL DEFAULT 'pending', -- pending, paid, cancelled
    paid_at TIMESTAMP NULL,
    paid_by_agent_id UUID NULL REFERENCES agents(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. جدول الإشعارات والتنبيهات المصرفية (Notifications Table)
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipient_id UUID NOT NULL,
    recipient_type VARCHAR(20) NOT NULL DEFAULT 'user', -- user, agent
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(30) NOT NULL DEFAULT 'message', -- transaction, alert, otp, message
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. جدول أسعار صرف العملات والرسوم (Exchange Rates Table)
CREATE TABLE exchange_rates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    from_currency VARCHAR(5) NOT NULL,
    to_currency VARCHAR(5) NOT NULL,
    rate DECIMAL(18, 6) NOT NULL,
    fee_percent DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## ⚡ 5. الميزات والخدمات المصرفية بالتفصيل الدقيق (Feature-by-Feature Deep Dive)

### 5.1 الأمان المصرفي وقفل التطبيق البيومتري (Biometrics & App Lock)

* **المكون المسؤول:** [`AppLockOverlay.tsx`](file:///d:/wallet-app/src/components/common/AppLockOverlay.tsx) و [`biometricService.ts`](file:///d:/wallet-app/src/services/biometricService.ts).
* **آلية العمل الهندسية:**
  - التطبيق يستمع لحالة دورة الحياة عبر `AppState.addEventListener`.
  - بمجرد انتقال التطبيق إلى الخلفية (`background` أو `inactive`) وعودته إلى الواجهة (`active`)، يتم تفعيل `isLocked = true` فورياً.
  - تظهر شاشة أمان بنكية تغطي الشاشة بالكامل وتمنع أي تفاعل حتى إتمام التحقق.
  - يستدعي التطبيق مستشعر بصمة الإصبع عبر `expo-local-authentication`. في حال نجاح البصمة يتم فتح التطبيق فورياً.
  - يتاح للعميل خيار بديل لإدخال كلمة المرور، أو زر "تبديل الحساب" لتسجيل الخروج بأمان.
* **تفويض العمليات بالبصمة:**
  - داخل [`OperationsModal.tsx`](file:///d:/wallet-app/src/components/modals/OperationsModal.tsx)، قبل إرسال طلب التحويل أو الحوالة أو المصارفة إلى السيرفر، يتم استدعاء البصمة لتفويض المبلغ والعملة والمستلم.

---

### 5.2 التسجيل والدخول المزدوج وتأكيد البريد الإلكتروني (Dual Auth & Email OTP)

* **المكون المسؤول:** [`AuthScreen.tsx`](file:///d:/wallet-app/src/screens/AuthScreen.tsx) و [`EmailOtpVerificationModal.tsx`](file:///d:/wallet-app/src/components/modals/EmailOtpVerificationModal.tsx).
* **تسجيل الدخول المزدوج (Dual Login):**
  - يقبل حقل الإدخال **رقم الهاتف** (مثل `777123456`) أو **البريد الإلكتروني** (مثل `user@wafipay.com`).
  - يتعرف التطبيق برمجياً على المدخل؛ فإذا احتوى على `@` يحول لوحة المفاتيح إلى نمط الإيميل وأيقونة البريد، وإذا كان رقماً يحولها إلى لوحة أرقام الهاتف.
* **التحقق من البريد الإلكتروني بالـ OTP:**
  - عند إنشاء حساب جديد، يُرسل السيرفر رمز تحقق مكوناً من 6 أرقام إلى بريد المستخدم.
  - تفتح نافذة تأكيد البريد المكونة من 6 خانات PIN مستقلة تدعم اللصق المباشر والانتقال التلقائي، مع عداد تنازلي (60 ثانية) لإعادة الإرسال.

---

### 5.3 الحسابات متعددة العملات والمصارفة الحية (Multi-Currency Vaults & Exchange)

* **العملات المدعومة:**
  1. 🇾🇪 **الريال اليمني (YER)** — العملة الأساسية.
  2. 🇸🇦 **الريال السعودي (SAR)**.
  3. 🇺🇸 **الدولار الأمريكي (USD)**.
  4. 🇪🇺 **اليورو (EUR)**.
* **إدارة البطاقات والأرصدة:**
  - كاروسيل بطاقات بنكية أفقي فاخر في الشاشة الرئيسية ([`CurrencyCardsCarousel.tsx`](file:///d:/wallet-app/src/components/home/CurrencyCardsCarousel.tsx)).
  - زر إخفاء وإظهار الأرصدة (Eye Toggle) لحماية الخصوصية في الأماكن العامة.
* **محرك المصارفة الفوري:**
  - عند كتابة المبلغ وتحديد عملة المصدر والهدف، يستدعي التطبيق `/api/wallet/exchange/preview` لحساب الناتج اللحظي بدقة وفق جدول أسعار الصرف ونسبة العمولة.
  - عند التأكيد، تُنفذ المعاملة داخل `DB::transaction()`، ويتم خصم عملة البيع وإيداع عملة الشراء وإصدار سند مصارفة رسمي.

---

### 5.4 التحويل الفوري المباشر بين المشتركين (P2P Instant Transfer)

* **المسار:** `POST /api/wallet/transfer`.
* **خطوات التنفيذ:**
  1. يدخل العميل رقم هاتف المستلم والمبلغ والعملة والملاحظات.
  2. يفحص النظام وجود المستلم، ويتحقق من كفاية رصيد المرسل في تلك العملة.
  3. يتم قفل سجلي المستخدمين في قاعدة البيانات (`lockForUpdate`).
  4. يتم خصم المبلغ من المرسل وإيداعه في محفظة المستلم.
  5. يُسجل قيدين في دفتر الأستاذ، ويصل إشعار سحابي لحظي للمستلم، ويظهر سند التحويل الفوري للمرسل.

---

### 5.5 منظومة الحوالات النقدية لغير المشتركين (Cash Remittances Engine)

* **الفكرة:** تمكين المشترك من إرسال أموال لأي شخص في أي محافظة أو مدينة ليس لديه حساب أو هاتف ذكي.
* **دورة حياة الحوالة:**
  1. يدخل المرسل الاسم الرباعي ورقم هاتف المستلم والمبلغ والعملة.
  2. يخصم النظام المبلغ + رسوم الحوالة المحددة من رصيد المرسل.
  3. يُولد النظام رقم حوالة فريد (**Remittance Code**) وكود سري مشفر (**PIN Code**).
  4. يستلم المرسل سند الحوالة الإلكتروني، ويقوم بمشاركته عبر واتساب أو SMS مع المستلم.
  5. يتوجه المستلم لأي وكيل معتمد لوافي باي، ويقوم الوكيل بالتحقق من الحوالة وصرف المبلغ نقداً.
  6. **ميزة الاسترداد الفوري:** يستطيع المرسل في أي وقت (طالما أن الحوالة معلقة `pending`) الضغط على زر "إلغاء الحوالة" ليتم إرجاع المبلغ كاملاً مع الرسوم لمحفظته فورياً.

---

### 5.6 السحب والإيداع النقدي وشبكة الوكلاء (Cash-In & Two-Step Cash-Out with OTP)

* **الإيداع (Cash-In):** يدخل العميل إلى مركز الوكيل ويسلمه المبلغ نقداً، يقوم الوكيل بإدخال هاتف العميل والمبلغ في بوابته، فتصل الأموال لمحفظة العميل بلحظة واحدة مع إشعار صوتي بنكي.
* **السحب النقدي (Two-Step Cash-Out):**
  - لا يمكن للوكيل خصم أي فلس من حساب العميل بمفرده.
  - يطلب الوكيل عملية السحب فيرسل السيرفر كود OTP مكوناً من 6 أرقام لهاتف العميل ويبقى صالحاً لـ 5 دقائق فقط.
  - يدخل الوكيل كود التحقق بعد أن يستلمه من العميل شفهياً، وفور التطابق يتم الخصم من العميل وإيداع عمولة الوكيل في حسابه فورياً.

---

### 5.7 نافذة الـ OTP المحصنة ضد كسر الأسطر وانعكاس الـ RTL

* **المشكلة السابقة:** كانت أكواد الـ OTP تُعرض كنص واحد مع مسافات، مما يسبب كسر السطر في الشاشات وانقلاب الأرقام من اليمين لليسار بسبب لغة الجهاز العربية (مثل ظهور `134441` على شكل `4 4 4 3 1` ثم `1` بالسطر التالي).
* **الحل الهندسي المنفذ في [`OtpWithdrawalModal.tsx`](file:///d:/wallet-app/src/components/modals/OtpWithdrawalModal.tsx):**
  - تقسيم الكود إلى **6 بطاقات رقمية منفصلة (PIN Digit Cells)**.
  - فرض اتجاه العرض LTR بشكل صارم (`flexDirection: "row"`, `direction: "ltr"`, `writingDirection: "ltr"`).
  - لا يمكن لأي رقم أن ينفصل أو ينزل لسطر جديد مهما كان مقاس الشاشة أو لغة الجهاز.
  - إمكانية الضغط على أي خانة أو على زر "نسخ الرمز كاملاً" للنسخ بلمسة واحدة مع اهتزاز لمسي وتحول الزر للون الأخضر.

```
┌────────────────────────────────────────────────────────┐
│             🔐 رمز التحقق للسحب النقدي (OTP)          │
│                                                        │
│             رمز التحقق المعتمد (PIN):                  │
│       ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐             │
│       │ 1 │ │ 3 │ │ 4 │ │ 4 │ │ 4 │ │ 1 │             │
│       └───┘ └───┘ └───┘ └───┘ └───┘ └───┘             │
│                                                        │
│               [ 📋 نسخ الرمز كاملاً ]                  │
│                                                        │
│           ⏱️ صلاحية الرمز تنتهي خلال: 04:08            │
└────────────────────────────────────────────────────────┘
```

---

### 5.8 دفتر الأستاذ والسندات الرقمية الرسمية (Ledger, Filters & Receipt Modal)

* كشف حساب تفاعلي كامل داخل [`ActivityScreen.tsx`](file:///d:/wallet-app/src/screens/ActivityScreen.tsx).
* دعم تصفية العمليات (الكل / المقبوضات الواردة Income / المدفوعات الصادرة Expense).
* بحث فوري ذكي بالاسم أو الرقم المرجعي أو الملاحظات.
* دعم التمرير اللانهائي (Pagination) لجلب الحركات القديمة تباعاً.
* **سند رقمي تفاعلي رسمي ([`ReceiptModal.tsx`](file:///d:/wallet-app/src/components/modals/ReceiptModal.tsx)):** يتضمن الرقم المرجعي الفريد، اسم المرسل والمستلم، المبالغ، الرسوم، التاريخ والوقت، وحالة القيد، مع زر لمشاركة السند مباشرة عبر التطبيقات.

---

### 5.9 منظومة الإشعارات السحابية وشريط التنبيه اللحظي (Push Alerts & In-App Banner)

* مزامنة الـ `Expo Push Token` تلقائياً فور تسجيل الدخول وحفظه في جدول `users`.
* وصول التنبيهات حتى عند إغلاق التطبيق تماماً.
* **شريط الإشعارات العلوي المنبثق ([`TopNotificationBanner.tsx`](file:///d:/wallet-app/src/components/common/TopNotificationBanner.tsx)):** ينزلق بنعومة من أعلى الشاشة فور ورود أي حركة مالية أو كود سحب كاش، مع إمكانية النقر عليه للانتقال للعملية أو إغلاقه بالسحب.

---

### 5.10 المحرك الحسي والصوتي والرسومات الفيكتور (Sound, Haptic & Motion Engine)

* **المحرك الصوتي المصرفي ([`soundService.ts`](file:///d:/wallet-app/src/services/soundService.ts)):**
  - نغمة رنين الكاش والنقود المعدنية عند نجاح العمليات واستلام التحويلات (`assets/sounds/success.wav`).
  - نقرة التنبيه الزجاجية الخفيفة الخاصة بالتطبيقات البنكية العالمية (`assets/sounds/notification.wav`).
* **الاهتزازات الفيزيائية (Haptics):** اهتزاز خفيف مع الضغط على الأزرار والبطاقات، واهتزاز مزدوج مميز عند نجاح العمليات، واهتزاز تحذيري عند وجود أخطاء.
* **الشعار المتجهي ثلاثي الأبعاد ([`AnimatedWalletSvg.tsx`](file:///d:/wallet-app/src/components/common/AnimatedWalletSvg.tsx)):** أنميشن طفو ونبض نيون سينمائي أثناء تحميل البيانات أو معالجة المعاملات المالية.

---

### 5.11 مفتاح التبديل الذكي بين الخوادم واختبار الاستجابة (Server Gateway Switcher & Ping)

* **المكون المسؤول:** [`ServerSettingsModal.tsx`](file:///d:/wallet-app/src/components/modals/ServerSettingsModal.tsx) و [`api.ts`](file:///d:/wallet-app/src/services/api.ts).
* يتيح للمطورين والمختبرين التبديل السريع بين بيئات العمل دون تعديل سطر كود واحد:
  - 🌐 **السيرفر المحلي (LAN IP):** لاختبار التطبيق عبر شبكة الواي فاي المحلية.
  - ☁️ **السيرفر السحابي (Cloud Production):** للاتصال المباشر بسيرفر Vercel و Neon PostgreSQL.
  - 💻 **سيرفر التطوير المباشر (Localhost / 127.0.0.1):** لاختبار التطبيق على المتصفح (Web Preview).
* **أداة الفحص الحي (Ping Test):** فحص سرعة استجابة السيرفر وعرض مؤشر الاتصال بالألوان (أخضر / أحمر) قبل حفظ الإعدادات.

---

## 🏪 6. بوابة الوكلاء المعتمدين (Agent Web Portal)

* **الرابط المباشر:** `/agent/login`
* **المميزات والوظائف البرمجية:**
  1. **لوحة المعلومات (Dashboard):** عرض رصيد صندوق الوكيل، إجمالي المبالغ المودعة والمصروفة، والعمولات اليومية.
  2. **شاشة الإيداع النقدي للعملاء (`/agent/deposit`):** حقل بحث مباشر برقم الهاتف مع كشف الاسم عبر الـ AJAX، وتحديد عملة الإيداع والمبلغ والملاحظات، وطباعة السند فورياً.
  3. **شاشة السحب النقدي بنظام الخطوتين (`/agent/withdraw`):**
     - طلب السحب وإدخال البيانات ➔ توليد الـ OTP.
     - الانتقال لشاشة التأكيد (`/agent/withdraw/confirm`) لإدخال رمز العميل ومطابقته.
  4. **شاشة صرف الحوالات النقدية (`/agent/remittance-payout`):** استعلام برقم الحوالة، مطابقة الكود السري، وصرف المبلغ نقداً وتقييد عمولة الوكيل.
  5. **كشف الحركات وسجل الإشعارات:** متابعة كافة العمليات الصادرة والواردة لحظياً.

---

## ⚙️ 7. لوحة تحكم الإدارة والرقابة والمطابقة (Admin Control Center)

* **الرابط المباشر:** `/admin/login`
* **المميزات والوظائف البرمجية:**
  1. **لوحة القيادة والمؤشرات الحيوية (`/admin/dashboard`):** إجمالي المستخدمين، عدد الحسابات المعلقة، إجمالي السيولة عبر العملات الأربع، والرسوم المحصلة.
  2. **إدارة المستخدمين (`/admin/users`):** قائمة العملاء مع خيارات الفحص الكامل، الاعتماد (`approve`)، الرفض (`reject`)، أو التجميد (`suspend`).
  3. **إدارة شبكة الوكلاء (`/admin/agents`):** تسجيل وكيل جديد برقم هاتف فريد، ضبط رصيد البداية، وتفعيل أو إيقاف الوكلاء.
  4. **التسويات والتدخل المالي المباشر (`/admin/balance-adjustment`):**
     - تغذية رصيد عميل أو وكيل (+) أو خصم مباشر (-).
     - تسجيل سبب العملية الإلزامي وإصدار إشعار فوري للطرف المتأثر وتوثيق الحركة في دفتر الأستاذ للتدقيق.
  5. **إدارة ومراقبة الحوالات (`/admin/remittances`):** مراقبة كافة الحوالات، مع إمكانية إلغاء الحوالات المعلقة غير المطالب بها وإرجاعها لحساب العميل.
  6. **إدارة أسعار الصرف والرسوم (`/admin/settings`):** إضافة أزواج عملات جديدة، تحديث أسعار الصرف الحية، وتعديل نسب العمولات وهوامش الربح.
  7. **مركز الإشعارات والبث العام (`/admin/notifications`):** إرسال تنبيهات عامة أو مخصصة.

---

## 🔄 8. مخططات التسلسل للعمليات المالية الحساسة (Financial Sequence Diagrams)

### أ. دورة السحب النقدي بالـ OTP بخطوتين (Two-Step Cash-Out):

```mermaid
sequenceDiagram
    autonumber
    actor Customer as العميل (تطبيق وافي)
    actor Agent as الوكيل (بوابة الوكلاء)
    participant Backend as خادم المنظومة (Laravel 11)
    participant Redis as الذاكرة المؤقتة (Redis Cache)
    participant DB as قاعدة البيانات (PostgreSQL)

    Agent->>Backend: 1. إرسال طلب سحب (هاتف العميل + المبلغ + العملة)
    Backend->>DB: فحص حالة الحساب والرصيد الكافي (المبلغ + الرسوم)
    Backend->>Backend: احتساب الرسوم وعمولة الوكيل (FeeService)
    Backend->>Redis: حفظ كود OTP مؤقت لمدة 300 ثانية (5 دقائق)
    Backend-->>Customer: إشعار فوري + فتح نافذة الـ OTP (6 خانات LTR)
    Backend-->>Agent: عرض شاشة إدخال رمز التحقق OTP (الخطوة 2)
    Customer->>Agent: تزويد الوكيل برمز التحقق شفهياً
    Agent->>Backend: إدخال رمز الـ OTP والضغط على تأكيد السحب
    Backend->>Redis: التحقق من صحة وصلاحية الرمز
    critical تنفيذ المعاملة المالية (ACID Transaction)
        Backend->>DB: خصم (المبلغ + الرسوم) من رصيد العميل
        Backend->>DB: إضافة عمولة الوكيل لرصيد الوكيل
        Backend->>DB: تسجيل قيدين في دفتر الأستاذ العام (transactions)
        Backend->>Redis: إتلاف كود الـ OTP فورياً لمنع تكرار الاستخدام
    end
    Backend-->>Agent: نجاح العملية وعرض سند الصرف
    Backend-->>Customer: إشعار سحابي فوري وسند الصرف الرقمي
```

---

## 📡 9. التوثيق المرجعي الكامل لواجهات الـ REST API

تلتزم جميع استجابات الـ API بالصيغة الموحدة:

```json
{
  "success": true,
  "message": "تمت العملية بنجاح",
  "data": {}
}
```

### 1. المصادقة والحسابات (`/api/auth/*`):

* `POST /api/auth/register`: تسجيل حساب جديد (البيانات: `full_name`, `phone`, `email`, `password`, `password_confirmation`).
* `POST /api/auth/login`: تسجيل الدخول المزدوج (البيانات: `login`, `password`).
* `POST /api/auth/verify-email-otp`: تأكيد كود البريد (البيانات: `email`, `otp`).
* `POST /api/auth/resend-email-otp`: إعادة إرسال كود البريد (البيانات: `email`).
* `POST /api/auth/forgot-password`: طلب رمز استعادة كلمة المرور (البيانات: `email` أو `phone` أو `identifier`).
* `POST /api/auth/reset-password`: تأكيد الرمز وتعيين كلمة مرور جديدة (البيانات: `email` أو `phone` أو `identifier`, `otp`, `password`).
* `GET /api/auth/profile`: جلب الملف الشخصي والأرصدة الحالية (يتطلب Bearer JWT).
* `POST /api/auth/logout`: تسجيل الخروج وإلغاء صلاحية التوكن.

### 2. المحفظة والعمليات المالية (`/api/wallet/*`):

* `GET /api/wallet/balance`: جلب أرصدة الحسابات بالعملات الأربع وحالة الحساب.
* `POST /api/wallet/transfer`: تحويل مالي P2P (البيانات: `receiver_phone`, `amount`, `currency`, `description`).
* `GET /api/wallet/exchange-rates`: جلب أسعار الصرف الحية والرسوم.
* `POST /api/wallet/exchange/preview`: معاينة نتيجة المصارفة والرسوم قبل التنفيذ.
* `POST /api/wallet/exchange`: تنفيذ المصارفة (البيانات: `from_currency`, `to_currency`, `amount`).
* `GET /api/wallet/transactions`: كشف الحساب مع الفلاتر والصفحات (`page`, `type`, `currency`).
* `POST /api/wallet/remittance/preview`: معاينة رسوم الحوالة الكاش.
* `POST /api/wallet/remittance/send`: إصدار حوالة نقدية لغير المشتركين.
* `GET /api/wallet/remittances`: قائمة الحوالات الصادرة من العميل.
* `POST /api/wallet/remittance/{id}/cancel`: إلغاء حوالة معلقة واسترجاع المبلغ.

### 3. الإشعارات والـ Push Tokens (`/api/notifications/*`):

* `GET /api/notifications`: جلب قائمة الإشعارات الواردة.
* `GET /api/notifications/unread-count`: عدد التنبيهات غير المقروءة.
* `POST /api/notifications/register-token`: تسجيل توكن الإشعارات السحابية (`push_token`).
* `POST /api/notifications/{id}/read`: تحديد إشعار كمقروء.
* `POST /api/notifications/read-all`: تحديد كافة الإشعارات كمقروءة.

---

## 📁 10. الهيكلية التفصيلية للملفات والأكواد (Project Directory Anatomy)

```text
wallet-app/ (تطبيق الهاتف الذكي - React Native)
├── assets/
│   ├── logo.png                          # الشعار الرسمي للإنتاج
│   ├── wallet-logo.svg                   # الشعار المتجهي ثلاثي الأبعاد
│   └── sounds/                           # الأصوات المصرفية (success.wav, notification.wav)
├── src/
│   ├── components/
│   │   ├── common/                       # المكونات المشتركة
│   │   │   ├── AppLockOverlay.tsx        # 🛡️ قفل الأمان المصرفي بالبصمة
│   │   │   ├── AnimatedWalletSvg.tsx     # الشعار السينمائي ثلاثي الأبعاد
│   │   │   ├── LoadingOverlay.tsx        # شاشة المعالجة الزجاجية
│   │   │   ├── TopNotificationBanner.tsx # شريط الإشعارات المنبثق
│   │   │   ├── BottomNavBar.tsx          # شريط التنقل السفلي الفاخر
│   │   │   ├── TopProfileBar.tsx         # شريط الملف الشخصي والتوثيق
│   │   │   ├── SplashScreen.tsx          # شاشة البداية المتحركة
│   │   │   └── AlertModal.tsx            # النوافذ التنبيهية الموحدة
│   │   ├── modals/                       # النوافذ المنبثقة
│   │   │   ├── EmailOtpVerificationModal.tsx # ✉️ تأكيد البريد الإلكتروني بالـ OTP
│   │   │   ├── OperationsModal.tsx       # 💳 العمليات المالية وتفويض البصمة
│   │   │   ├── OtpWithdrawalModal.tsx    # ⏳ نافذة كود سحب الكاش (6 خانات LTR)
│   │   │   ├── ReceiptModal.tsx          # 🧾 السند الرقمي التفاعلي الرسمي
│   │   │   └── ServerSettingsModal.tsx   # 🌐 التبديل السريع بين السيرفرات
│   │   ├── home/                         # مكونات الشاشة الرئيسية
│   │   │   ├── CurrencyCard.tsx          # بطاقة العملة والفيزا المصرفية
│   │   │   ├── CurrencyCardsCarousel.tsx # كاروسيل البطاقات المصرفية
│   │   │   ├── CurrencySwitcher.tsx      # مبدل العملة
│   │   │   └── QuickActionsBar.tsx       # الإجراءات السريعة
│   │   ├── notifications/
│   │   │   └── NotificationCard.tsx      # بطاقة الإشعار مع شارة الـ OTP المحمية
│   │   └── transactions/
│   │       ├── TransactionRow.tsx        # سطر الحركة المالية
│   │       └── TransactionDetailsModal.tsx # تفاصيل وسند الحركة
│   ├── screens/                          # شاشات التطبيق
│   │   ├── AuthScreen.tsx                # 🔑 تسجيل الدخول المزدوج وإنشاء الحساب
│   │   ├── HomeScreen.tsx                # 🏠 الرئيسية وشريط الحساب المعلق
│   │   ├── ActivityScreen.tsx            # 📊 كشف الحساب وسجل العمليات
│   │   ├── NotificationsScreen.tsx       # 🔔 مركز التنبيهات
│   │   └── AccountScreen.tsx             # ⚙️ الملف الشخصي والأمان
│   ├── services/                         # خدمات الربط والشبكة
│   │   ├── api.ts                        # عميل HTTP ومفتاح التبديل السحابي/المحلي
│   │   ├── authService.ts                # خدمات التوثيق والجلسات
│   │   ├── walletService.ts              # خدمات العمليات المالية والمصارفة
│   │   ├── biometricService.ts           # 🖐️ خدمات مستشعر بصمة الإصبع
│   │   ├── notificationService.ts        # 🔔 مزامنة التوكن السحابي
│   │   ├── soundService.ts               # 🎵 المحرك الصوتي للنظام
│   │   └── storage.ts                    # التخزين المحلي الآمن
│   ├── constants/theme.ts                # الثيم والألوان والهوية البصرية
│   ├── types/index.ts                    # تعريفات TypeScript الصارمة
│   └── data.ts                           # النماذج والبيانات المرجعية
├── app.json                              # إعدادات وتصاريح Expo
├── eas.json                              # تكوين البناء السحابي EAS
├── App.tsx                               # نقطة انطلاق التطبيق
└── package.json                          # الاعتماديات والحزم
```

---

## 💻 11. دليل الإعداد والتشغيل المحلي والنشر السحابي (Full-Stack Setup & Deployment Guide)

### أولاً: تشغيل تطبيق الموبايل (Mobile App):

```bash
cd wallet-app
npm install
npm run check      # التحقق من سلامة الأكواد بالـ TypeScript
npx expo start     # تشغيل سيرفر التطوير ومسح الـ QR عبر Expo Go
```

* لبناء ملف APK أندرويد مستقل سحابياً:

```bash
npx eas-cli build -p android --profile preview
```

### ثانياً: تشغيل السيرفر الخلفي (Laravel Backend):

```bash
cd ewallet-backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --host 0.0.0.0 --port 8000
```

* **رابط التهيئة السحابية التلقائية:** `https://ewallet-core-platform.vercel.app/setup-cloud-db`

---

## 🔑 12. بيانات الحسابات التجريبية للاختبار (Test & Demo Credentials)

| نوع الحساب                           | الرابط / المنصة | بيانات الدخول الافتراضية                                               | الدور والصلاحية                                                               |
| :-------------------------------------------- | :-------------------------- | :------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **المشرف العام (Admin)**     | `/admin/login`            | **اسم المستخدم:** `admin`**كلمة المرور:** `password123` | إدارة كاملة، اعتماد المستخدمين، التسويات المالية |
| **الوكيل المعتمد (Agent)** | `/agent/login`            | **رقم الهاتف:** `777000111`**كلمة المرور:** `password123` | إيداع نقدي، سحب عبر OTP، صرف حوالات                               |
| **العميل النشط (User)**      | تطبيق الموبايل | **رقم الهاتف:** `777111222`**كلمة المرور:** `password123` | تحويل فوري، إصدار حوالات، مصارفة العملات                 |
| **العميل المعلق (Pending)** | تطبيق الموبايل | **رقم الهاتف:** `777333444`**كلمة المرور:** `password123` | استكشاف الواجهة المقيدة في انتظار اعتماد المشرف    |

---

## ❓ 13. دليل حل المشاكل والأسئلة الشائعة (Troubleshooting & FAQs)

* **س: كيف أغير عنوان السيرفر من داخل التطبيق في حال عدم توفر اتصال بالإنترنت؟**
  * **ج:** في شاشة تسجيل الدخول بالتطبيق، اضغط على زر "إعدادات الخادم" في الأعلى، واختر "السيرفر المحلي (LAN IP)"، ثم اضغط "فحص الاتصال" و"حفظ".
* **س: ماذا يحدث إذا انتهت صلاحية كود الـ OTP (5 دقائق) أثناء السحب النقدي؟**
  * **ج:** يتلف الرمز تلقائياً من الـ Cache، وتظهر رسالة تنبيه للوكيل بانتهاء الصلاحية ويطلب من العميل إعادة طلب السحب لضمان الحماية.
* **س: لماذا لا تظهر الأزرار المالية للعميل الجديد؟**
  * **ج:** لأن أي حساب جديد يكون افتراضياً بحالة `pending`. يجب على المشرف الدخول إلى لوحة التحكم (`/admin/users`) والضغط على "موافقة واعتماد" لتفعيل الحساب فورياً.

---

## 👨‍💻 14. المطوّر وقنوات التواصل والدعم الفني (Developer & Contacts)

<div align="center">

### 🌟 م. محمد رشاد أحمد محمد الإدريسي | Eng. Mohammed Rashad Al-Edrisi
**مهندس ذكاء اصطناعي، مطوّر برمجيات وتطبيقات ويب، ورائد أعمال تقني**<br />
*AI Engineer, Full-Stack FinTech Developer & Tech Entrepreneur*

<p align="center">
  <a href="https://x.com/AladreesiRashad"><img src="https://img.shields.io/badge/Twitter_/_X-@AladreesiRashad-000000?style=for-the-badge&logo=x&logoColor=white" alt="Twitter/X" /></a>
  <a href="https://www.linkedin.com/in/mohammed-al-edrisi-ba4292305"><img src="https://img.shields.io/badge/LinkedIn-Mohammed_Al--Edrisi-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/Mo-ra778"><img src="https://img.shields.io/badge/GitHub-Mo--ra778-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://wa.me/967784401779"><img src="https://img.shields.io/badge/WhatsApp-+967_784_401_779-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
  <a href="mailto:mohammedalidrisi001@gmail.com"><img src="https://img.shields.io/badge/Gmail-mohammedalidrisi001@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Gmail" /></a>
  <a href="https://mohammed-edrees.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-mohammed--edrees.vercel.app-0D9488?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
</p>

| وسيلة التواصل | المعرف / الرقم | الرابط المباشر |
| :--- | :--- | :--- |
| 𝕏 **Twitter / X** | `@AladreesiRashad` | [x.com/AladreesiRashad](https://x.com/AladreesiRashad) |
| 💼 **LinkedIn** | `mohammed-al-edrisi` | [linkedin.com/in/mohammed-al-edrisi-ba4292305](https://www.linkedin.com/in/mohammed-al-edrisi-ba4292305) |
| 🐙 **GitHub** | `Mo-ra778` | [github.com/Mo-ra778](https://github.com/Mo-ra778) |
| 📘 **Facebook** | `mohammed.aledrisi.849013` | [facebook.com/mohammed.aledrisi.849013](https://www.facebook.com/mohammed.aledrisi.849013/) |
| 📸 **Instagram** | `@m_rzi_0` | [instagram.com/m_rzi_0](https://www.instagram.com/m_rzi_0) |
| 🧵 **Threads** | `@m_rzi_0` | [threads.net/@m_rzi_0](https://www.threads.com/@m_rzi_0) |
| 🟢 **WhatsApp** | `+967 784 401 779` | [wa.me/967784401779](https://wa.me/967784401779) |
| 📞 **اتصال هاتفي** | `+967 784 401 779` | [`tel:+967784401779`](tel:+967784401779) |
| 📧 **البريد الإلكتروني** | `mohammedalidrisi001@gmail.com` | [`mailto:mohammedalidrisi001@gmail.com`](mailto:mohammedalidrisi001@gmail.com) |
| 🌍 **الموقع الشخصي** | `mohammed-edrees.vercel.app` | [mohammed-edrees.vercel.app](https://mohammed-edrees.vercel.app/) |

</div>

---

<p align="center">
  <b>صُمم وطُوّر بأعلى درجات الاحترافية والإتقان والأمان المصرفي | Crafted with Excellence for Wafi Pay</b><br />
  <sub>جميع الحقوق محفوظة © 2026</sub>
</p>
