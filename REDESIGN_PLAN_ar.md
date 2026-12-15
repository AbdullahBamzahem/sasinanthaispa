# خطة التنفيذ المفصلة: إعادة تصميم موقع Sasinan Thai Massage & Spa (Sherwood, Brisbane)

> **توجيه للنموذج المنفّذ:**
> هذه الخطة مكتوبة للتنفيذ المباشر على المستودع الحالي (`bloom-spa` المبني بـ Next.js 16 + React 19 + Tailwind CSS v4).
> **قاعدة صارمة:** التزم حرفياً بمصادر الحقيقة الموثقة أدناه. لا تخترع أي خدمات أو أسعار أو ساعات أو جوائز أو إحصائيات أو أسماء مراجعين أو تقييمات غير موجودة في موقعهم الحالي (`https://www.sasinanthaispa.com.au/`) أو في `content/reviews.md`.

---

## 1. الأهداف والحدود غير القابلة للتفاوض

1. **إزالة أي أثر لقالب `Bloom Spa` بالكامل:** لا يجوز بقاء أي نص أو متغير بيئة أو شعار أو عملة (`RWF`) أو مدينة (`Kigali` / `Kibagabaga`) أو روابط Unsplash/Pexels أو نموذج الحجز الداخلي.
2. **الهوية البصرية الحقيقية للمكان:** بني ماهوجني/خشبي داكن + ذهبي تايلاندي دافئ + عاجي حريري دافئ + رمز شجرة البوذي/المال الذهبية (`public/images/moneytree.png`) + الصور الحقيقية للمشروع.
3. **الحجز بنقرة واحدة عبر Fresha:**
   - الرابط المعتمد (المستخرج مباشرة من `scripts/script.js` في موقعهم الحالي):
     `https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`
   - يظهر زر `Book Now` **فوراً في الصفحة الرئيسية فوق الطية (Above the fold)** بدون تمرير وبدون تأخير، وفي **الهيدر الثابت** في كل صفحة، وفي **شريط سفلي ثابت على الجوال**، وداخل كل بطاقة/صفحة خدمة.
   - **لا تبنِ نظام حجز داخلياً.**
4. **سهولة فحص ومقارنة العلاجات على الجوال:** تجميع القائمة الطويلة (25 خدمة وباقة) في تصنيفات واضحة + بحث/تصفية + مقارنة سريعة للمدد والأسعار داخل كل بطاقة وداخل جدول أسعار منظم.
5. **إصلاح كل أعطال الموقع الحالي:** تصحيح الروابط المعطوبة والخاطئة، إزالة التكرار، تصحيح الأخطاء الإملائية والترميز، وتوحيد المدد والأسعار المتناقضة.
6. **إزالة الادعاءات الصحية غير المدعومة:** تنقية نصوص `Remedial` و`Cupping` و`Head` و`Foot` و`Ear Candling` من أي ادعاء بعلاج أو شفاء أمراض طبية.
7. **إظهار السمعة عبر 4 تقييمات حقيقية من `content/reviews.md`:** عرض التقييمات الأربعة **كلمة بكلمة** بدون أي تعديل أو تأليف، مع رابط جميع التقييمات على خرائط Google.
8. **الإشعار الإلزامي:** الحفاظ بوضوح على إشعار عدم تقديم أي خدمات جنسية:
   `"Sasinan Thai Spa does NOT provide any services of a sexual nature and asks all our valued clients to respect all our staff."`
9. **SEO محلي قوي + حماية المفهوم من الفهرسة:** تجهيز كامل عناصر SEO المحلية (Sherwood, Brisbane) في الكود والبيانات المهيكلة، مع إبقاء الموقع **غير مفهرس (`noindex, nofollow` + `Disallow: /`)** وتمييزه بوسم واضح أنه **مفهوم إعادة تصميم مقترح غير رسمي**.

---

## 2. مصادر الحقيقة (البيانات المعتمدة)

### أ. بيانات العمل والاتصال (من `sasinanthaispa.com.au` و`content/reviews.md`)
- **الاسم التجاري:** `Sasinan Thai Massage & Spa` (ويُشار إليه باختصار: `Sasinan Thai Spa`)
- **العنوان:** `Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075, Australia`
- **الهاتف:** `0413 766 355` (`tel:+61413766355`)
- **البريد الإلكتروني:** `sasinanthaispa@gmail.com` (`mailto:sasinanthaispa@gmail.com`)
- **فيسبوك:** `https://www.facebook.com/sasinanthaispa`
- **الحجز الخارجي (Fresha):** `https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`
- **ساعات العمل:**
  - `Monday – Saturday`: `9:00 am – 6:00 pm` (`09:00-18:00`)
  - `Sunday`: `10:00 am – 6:00 pm` (`10:00-18:00`)
- **العملة:** `AUD` (`$` — الدولار الأسترالي)
- **الإحداثيات وخرائط Google:**
  - خط العرض/الطول: `-27.5319607`, `152.9786621`
  - رابط التضمين (`iframe` من `contact.html` الحالي):
    `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3537.983855866297!2d152.97866207597102!3d-27.531960676283557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b9151e0787ec2ad%3A0x5f05c9b40cacd81b!2sSasinan%20Thai%20Spa!5e0!3m2!1sen!2sau!4v1751254759941!5m2!1sen!2sau`
  - رابط صفحة المكان والمراجعات على Google Maps (مُنظّف من ملف `content/reviews.md`):
    `https://www.google.com/maps/place/Sasinan+Thai+Spa/@-27.5316631,152.9812627,17z/data=!3m1!4b1!4m6!3m5!1s0x6b9151e0787ec2ad:0x5f05c9b40cacd81b!8m2!3d-27.5316631!4d152.9812627!16s%2Fg%2F11cryd5qdx`
- **معلومات حقيقية موثقة إضافية (تُذكر بدون مبالغة):**
  - المعالج المتخصص في Remedial Therapy اسمه **Dean**.
  - **Private Health Fund Rebates Available** (للعلاجات المؤهلة من Remedial Therapy).
  - تقييم Google العام الموثق في `content/reviews.md`: **4.8 / 5** من **160 تقييماً** (`160 Google reviews`).

### ب. إدارة الصور والأصول الموجودة في `public/images/`
تم فحص كل ملف موجود حالياً في `public/images/` ويجب توزيعه بدقة كما يلي:

1. **الشعار والرمز الرئيسي:**
   - `public/images/moneytree.png` (1.98 MB — عالية الدقة على خلفية بيضاء).
   - **مهمة تقنية للشعار:** الخلفية حالياً بيضاء وليست شفافة. أنشئ نسخة نظيفة بخلفية شفافة (مثلاً استخراج القناة الشفافة / SVG نظيف للشجرة الذهبية مع ورقة العنوان أو معالجة الخلفية البيضاء برمجياً وحفظ `public/images/sasinan-tree.png` أو SVG) حتى يظهر الشعار الذهبي بنقاء تام فوق الخلفيات الداكنة (`#2B140F`) والفاتحة (`#FAF6EE`)، وكذلك تحديث `public/favicon.svg` ليعكس الشجرة الذهبية أو حرف `S` مع الورقة الذهبية.
2. **الصورة الرئيسية (`Hero`) والـ OG:**
   - `public/images/Hero.webp` (منشفة كتان دافئة + زهرة أوركيد + حجر بازلت + غصن أوكالبتوس، نظيفة بدون أي نصوص) ← تُستخدم في `src/components/sections/Hero.tsx` و`ogImage` الافتراضية.
3. **الصور الفوتوغرافية النظيفة من `public/images/facebook/` (خالية من نصوص البوسترات):**
   - `public/images/facebook/788438723_1599292331794635_4325161768094017562_n.png` (مساج ظهر بالزيت مع شمعة خشبية وأحجار بازلت ساخنة) ← لعلاجات المساج بالزيت والأحجار الساخنة وباقات الاسترخاء والـ Gallery.
   - `public/images/facebook/925808184_28493948533611626_7116264990117244785_n.png` (عناية وتدليك لطيف للوجه) ← لعلاج `Beautifying Facial` وباقات العناية بالبشرة/السيدات والـ Gallery.
   - `public/images/facebook/935794254_2161529394468568_3363692402008156551_n.png` (ضغط علاجي عميق على الرقبة والكتفين وأعلى الظهر) ← لـ `Neck, Back and Shoulder Massage` و`Traditional Thai Massage` و`Remedial Therapy` والـ Gallery.
4. **صور حقيقية من موقعهم الحالي (`sasinanthaispa.com.au/images/`) يُوصى بنسخها محلياً إلى `public/images/`:**
   - `https://www.sasinanthaispa.com.au/images/front.jpg` (337 KB — واجهة المحل الفعلية في `4/675 Sherwood Rd` مع اللافتة) ← لقسم `LocationCta` / صفحة `contact`.
   - `https://www.sasinanthaispa.com.au/images/welcome.jpg` (91 KB — المعالجات بزيّهن التايلاندي البنفسجي يرحبن بالضيوف عند المدخل) ← لقسم `About` أو صفحة `about` لتعزيز شعور المالكين فوراً أن الموقع يعبر عن مكانهم وفريقهم الحقيقي!
5. **صور يجب عدم استخدامها كبطاقات خام داخل `Gallery` أو `ServiceCard`:**
   - الملفات التالية في `public/images/facebook/` هي **بوسترات إعلانية تحتوي نصوصاً مطبوعة أو عروضاً موسمية** (`Father's Day`, `Christmas`, قوائم نصية، وأيقونة `Red Light Therapy` غير الموجودة على الموقع الرسمي):
     - `776935856_1382408757151387_370991864914558918_n.png`
     - `777478480_1711942383247429_1644020761166728856_n.png`
     - `788953848_1840193213814675_6960822028679505782_n.png`
     - `865464746_1647441700492119_6398219395277251459_n.png`
     - `933391524_978089671755780_3377701922345683952_n.png`
     - `936321091_29421934994082256_244978187265968040_n.png`
   - **قاعدة الاستخدام:** لا تعرضها كبطاقات بوستر مليئة بالنصوص المشوّهة. يمكن فقط (اختيارياً) قص مناطق فوتوغرافية خالية من النص (مثل جزء الاستقبال والثريا من يمين `777478480...`، أو جزء السرير التوأم وكمادة الأعشاب من `865464746...`) وحفظها كصور مقصوصة نظيفة في `public/images/` لاستخدامها في `Gallery` و`Thai Herbal Compress`، أو الاكتفاء بالصور النظيفة (`Hero.webp` + الـ 3 صور النظيفة + `front.jpg` + `welcome.jpg`).
6. **منع الصور الوهمية:** إزالة `images.unsplash.com`, `images.pexels.com`, `plus.unsplash.com` من `next.config.ts`.

---

## 3. الهوية البصرية ونظام التصميم (`src/app/globals.css`)

استبدل ألوان القالب (`forest` و`blush`) في `@theme` بباليت فاخرة مستمدة مباشرة من لافتة Sasinan Thai Spa وديكورهم الداكن والذهبي:

```css
@theme {
  --color-mahogany: #4a251d;       /* البديل لـ forest: بني تايلاندي فاخر مستوحى من اللافتة والديكور */
  --color-mahogany-dark: #26120d;  /* البديل لـ forest-dark: خلفيات Hero و Footer والبطاقات الداكنة */
  --color-teak: #5e3227;           /* اللون الأصلي لهويتهم، للعناصر المتوسطة والحواف */
  --color-teak-muted: #84594e;     /* بديل sage-light */
  --color-gold: #d4af37;           /* ذهبي تايلاندي دافئ */
  --color-gold-soft: #f5df9d;      /* ذهبي كريمي فاتح للنصوص البارزة فوق الداكن (بديل blush) */
  --color-gold-dark: #9c7420;      /* ذهبي داكن مقروء على الخلفيات الفاتحة */
  --color-plum: #4d2458;           /* لمسة ثانوية خفيفة مستوحاة من الزي التايلاندي الرسمي (اختياري للشارات) */
  --color-ivory: #faf6ee;          /* خلفية كريمية حريرية دافئة (بديل cream) */
  --color-ivory-warm: #f2ead9;     /* خلفية ثانوية دافئة (بديل cream-warm) */
  --color-ink: #241410;            /* نص أساسي داكن عالي التباين */
  --color-ink-muted: #655049;      /* نص فرعي واضح */
}
```

- **تحديث التايبوغرافي في `src/app/layout.tsx`:**
  - احتفظ بـ `Cormorant Garamond` للعناوين الفاخرة (قريب جداً من طابع `EB Garamond` على موقعهم القديم لكن بجودة طباعية أرقى) + `Inter` للنصوص والأسعار والأرقام (`tabular-nums`).
  - أزل الاعتماد المفرط على `Dancing Script` المرتبط بهوية Bloom، واستبدله بتنسيقات `italic` من `Cormorant Garamond` باللون الذهبي، مع فواصل خطية ذهبية رفيعة (`luxe-divider`) وزخارف تايلاندية هندسية هادئة غير مبالغ فيها.

---

## 4. التحويل الهيكلي حسب الملفات والمكوّنات

### أ. الإعدادات والبيئة والـ SEO الحذر (`noindex`)
1. **`next.config.ts`:**
   - إزالة `remotePatterns` لـ Unsplash/Pexels.
   - إضافة `headers()` ترسل ترويسة `X-Robots-Tag: noindex, nofollow, noarchive` على `/(.*)` لمنع فهرسة نسخة المقترح من محركات البحث تماماً.
2. **`src/app/robots.ts`:**
   - تغيير القاعدة إلى `disallow: "/"` (وعدم إعلان `sitemap` أثناء وضع المفهوم المقترح).
3. **`src/app/sitemap.ts`:**
   - تحديث قائمة المسارات والخدمات لتعكس خدمات Sasinan الحقيقية (لجاهزية البنية التقنية عند الاعتماد الرسمي مستقبلاً)، مع بقاء `robots.ts` و`noindex` مانعين للفهرسة حالياً.
4. **`src/lib/env.ts` و`.env.example`:**
   - استبدال كل القيم الافتراضية الخاصة بـ Bloom Spa بقيم **Sasinan Thai Massage & Spa** (الاسم، العنوان في Sherwood، الإحداثيات، الهاتف `+61413766355`، البريد `sasinanthaispa@gmail.com`، رابط فيسبوك، الساعات `09:00-18:00` و`10:00-18:00`، العملة `AUD`، رابط الحجز `freshaUrl`).
   - إزالة متغيرات `emailjs` و`whatsapp` و`instagram` و`notify` غير المستخدمة، وتنظيف الملفات اليتيمة `src/lib/emailjs.ts`، `src/lib/whatsapp.ts`، `src/lib/booking.ts`، `src/lib/storage.ts`.
5. **`src/lib/format.ts`:**
   - تنسيق الأسعار بالدولار الأسترالي `AUD` بصيغة واضحة: `$65`, `$149`, `$349` (باستخدام `Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 })` أو `$${amount}`).
   - `formatDuration(minutes)`: `30 min`, `45 min`, `60 min` / `1 hr`, `90 min` / `1.5 hrs`, `2h 15m`, `2h 30m`, `3 hrs`, `3h 30m` — بشكل متسق عبر الموقع كله.
6. **`src/app/layout.tsx`:**
   - ضبط `lang="en-AU"`.
   - ضبط `robots: { index: false, follow: false, nocache: true }` (مع تعليق برمجي يشرح تحويلها إلى `index: true, follow: true` عند الإطلاق الرسمي).
   - تجهيز `metadata` الكاملة لـ **Local SEO** (جاهزة للعمل فور الإطلاق):
     - `title.default`: `Sasinan Thai Massage & Spa — Luxury Thai Spa in Sherwood, Brisbane`
     - `title.template`: `%s · Sasinan Thai Massage & Spa Sherwood`
     - `description`: `"Authentic Traditional Thai massage, aromatherapy oil massage, hot stone rituals, spa packages and HICAPS-eligible remedial therapy in Sherwood, Brisbane (QLD 4075). Book online via Fresha."`
     - `keywords`: `["Thai massage Sherwood", "Thai spa Brisbane", "Remedial massage Brisbane", "Remedial massage Sherwood", "Hot stone massage Sherwood", "Thai foot massage Brisbane", "Sasinan Thai Spa"]`
     - `openGraph.locale`: `"en_AU"`, `images`: `[{ url: "/images/Hero.webp", ... }]`
7. **`src/components/seo/JsonLd.tsx`:**
   - تحديث `LocalBusinessJsonLd` بـ `@type: "HealthAndBeautyBusiness"` (أو `["DaySpa", "HealthAndBeautyBusiness"]`):
     - الاسم، العنوان الكامل (`4/675 Sherwood Rd, Sherwood, QLD 4075, AU`)، الإحداثيات `-27.5319607, 152.9786621`، الهاتف `+61413766355`، البريد، `priceRange: "$35–$349 AUD"`، الساعات الدقيقة (`Mon-Sat 09:00-18:00`, `Sun 10:00-18:00`)، `sameAs: ["https://www.facebook.com/sasinanthaispa", "https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745"]`، `areaServed`: `Sherwood`, `Graceville`, `Corinda`, `Jindalee`, `Brisbane`.
     - **انتباه:** لا تضع `aggregateRating` داخل JSON-LD بشكل مصطنع أو غير متوافق مع سياسات Google للمراجعات الذاتية؛ اعرض التقييم وعدد المراجعات في واجهة الموقع مع رابط Google Maps مباشرة.
   - تحديث `ServiceJsonLd` ليقرأ من بيانات Sasinan الجديدة (السعر الأدنى أو نطاق الأسعار `AggregateOffer` بعملة `AUD`, `areaServed: "Sherwood, Brisbane"`).

### ب. التخطيط العام والتنقل ووسم المقترح (`Header`, `Footer`, `ProposalBanner`, `MobileBookBar`)
1. **إنشاء مكوّن `src/components/layout/ProposalBanner.tsx`:**
   - شريط علوي رفيع وراقي فوق الهيدر (أو شريط/شارة ثابتة في الأعلى لا تسبب قفزاً بالتصميم):
     `"Concept Redesign Proposal — Unofficial preview prepared for Sasinan Thai Massage & Spa (Sherwood, Brisbane)"` مع زر سريع لفتح الموقع الحالي أو إغلاق الشريط محلياً مع بقاء شارة المقترح في الفوتر.
2. **`src/components/layout/LogoMark.tsx`:**
   - استبدال بتلات Bloom بشعار الشجرة الذهبية (`sasinan-tree.png` الشفاف أو SVG) بجانب النص:
     `SASINAN` (بخط `Cormorant Garamond` الفاخر) وتحته `THAI MASSAGE & SPA · SHERWOOD`.
3. **`src/components/layout/Header.tsx`:**
   - روابط التنقل: `Home` (`/`), `Treatments` (`/services`), `Remedial` (`/services?category=remedial` أو `/remedial` كمسار مخصص أو تصفية مباشرة — يفضّل إبقاء `/services` + دعم `?category=...` ورابط واضح لـ `Remedial & Cupping` + `About` (`/about`) + `Contact` (`/contact`)).
   - زر **`Book Now`** بارز باللون الذهبي (`variant="secondary"`) يربط مباشرة إلى رابط Fresha في نافذة جديدة (`target="_blank" rel="noopener noreferrer"`).
   - في قائمة الجوال: أضف زر **`Book Now on Fresha`** في الأعلى/الأسفل مع رابط الاتصال المباشر `Call 0413 766 355`.
4. **إضافة `src/components/layout/MobileBookBar.tsx` (للجوال فقط `md:hidden`):**
   - شريط سفلي أنيق ثابت أسفل الشاشة يظهر على الهواتف يحتوي على:
     - زر رئيسي بارز: **`Book Now`** (يفتح Fresha مباشرة)
     - زر ثانوي سريع: **`Call`** (`tel:+61413766355`) أو **`Menu`** (`/services`).
   - يضمن وجود الحجز والاتصال تحت الإبهام من كل صفحة على الهاتف.
5. **`src/components/layout/Footer.tsx`:**
   - الشعار + وصف موجز لـ Sasinan Thai Spa في Sherwood.
   - العنوان (`Unit 4 / 675 Sherwood Rd, Sherwood QLD 4075`)، الهاتف (`0413 766 355`)، البريد، الساعات الدقيقة، رابط فيسبوك، رابط Google Reviews، ورابط `Book via Fresha`.
   - **إبراز إشعار عدم تقديم خدمات جنسية** في صندوق/شريط واضح ومحترم داخل الفوتر:
     `"Sasinan Thai Spa does NOT provide any services of a sexual nature and asks all our valued clients to respect all our staff."`
   - إبراز شارة `Private Health Fund Rebates Available` (مع تصحيح إملاء `"Funnd"`).
   - تذييل يوضح أن النسخة **Concept Redesign Proposal (Not Indexed)**.

### ج. الصفحة الرئيسية (`src/app/page.tsx` والأقسام)
1. **`src/components/sections/Hero.tsx`:**
   - الخلفية: `public/images/Hero.webp` مع تدرج داكن دافئ (`from-mahogany-dark/75 via-mahogany-dark/45 to-mahogany-dark/95`) لضمان قراءة واضحة للنص الأبيض والذهبي.
   - **إزالة/تقليص التأخير في الأنيميشن (`delay: 1.4` - `2.4` ثانية في القالب الأصلي بطيء جداً على الجوال!)**: اجعل النص والأزرار تظهر فوراً أو بحركة سريعة (`0.15s–0.4s`) حتى لا ينتظر المالك أو العميل ثانيتين لرؤية المحتوى وزر الحجز!
   - المحتوى فوق الطية (بدون تمرير):
     - شارة موقعة: `Authentic Thai Spa · Sherwood, Brisbane`
     - `<h1>` قوي ومحلي (SEO): `Traditional Thai Massage & Luxury Spa in Sherwood.`
     - فقرة قصيرة دافئة (تحافظ على روح الترحيب التايلاندي: `"Sawasdee kha — certified Thai therapists, signature spa rituals, and HICAPS-eligible remedial therapy at 4/675 Sherwood Rd."`)
     - أزرار فورية:
       - أساسي: **`Book Now`** (يفتح رابط Fresha مباشرة)
       - ثانوي: **`Explore Treatments`** (`/services`)
     - شريط ثقة مصغر أسفل الأزرار فوق الطية: `★ 4.8 (160 Google Reviews)` · `Health Fund Rebates` · `Open 7 Days`
2. **`src/components/sections/SignatureServices.tsx`:**
   - عرض أبرز **6 علاجات وباقات مميزة** (منها الـ 4 التي كانت في الصفحة الرئيسية القديمة ولكن بروابط شغالة 100%: `Sasinan Premium Package`, `Traditional Thai Massage`, `Aromatherapy Oil Massage`, `Hot Stone Treatment`، بالإضافة إلى `Remedial Therapy` و`Flower Promotion Package`).
   - كل بطاقة تعرض المدة/نطاق الأسعار بوضوح، وتنقل لصفحة التفاصيل الصحيحة `/services/[slug]` أو تتيح الحجز الفوري.
3. **`src/components/sections/About.tsx`:**
   - استبدال نصوص Bloom وقصة كيغالي بالكامل بمحتوى **Sasinan Thai Massage & Spa (Sherwood, Brisbane)** المستند إلى الصفحة الرئيسية وصفحة `remedial.html`:
     - الترحيب التايلاندي (`Sawasdee kha`)، التركيز على جودة المنتجات والمعالجات المعتمدات من تايلاند، فلسفة تدفق الطاقة والاسترخاء، وقسم Remedial Therapy بإشراف **Dean** مع `Private Health Fund Rebates Available`.
   - **انتباه (ممنوع الاختراع):** استبدل مصفوفة `STATS` الوهمية (`24+`, `8`, `5000+`, `4.9/5`) إما بحقائق موثقة فقط:
     - `4.8 / 5` (`160 Google Reviews` من `content/reviews.md`)
     - `25` (`Treatments & Packages` مطابقة للقائمة الفعلية)
     - `7` (`Days a Week` من ساعات العمل)
     - `HICAPS` (`Health Fund Rebates` لـ Remedial Therapy)
     أو إزالة العدادات الرقمية التي قد توحي بإحصاءات غير مؤكدة والاكتفاء بالحقائق الثابتة.
   - الصورة: صورة `welcome.jpg` (المعالجات عند المدخل) أو صورة نظيفة للمكان.
4. **`src/components/sections/Gallery.tsx`:**
   - عرض الصور الفوتوغرافية الحقيقية النظيفة (`Hero.webp`، الصور الـ 3 النظيفة من `public/images/facebook/`، و`front.jpg` / `welcome.jpg` / القصّات النظيفة الخالية من النص إن وجدت). بدون أي صور Unsplash وبدون بوسترات نصية.
5. **`src/components/sections/Testimonials.tsx` — عرض 4 مراجعات حقيقية من `content/reviews.md`:**
   - **قراءة النصوص حرفياً كلمة بكلمة من `content/reviews.md` (المطلوب عرض 4 مراجعات):**
     1. `"First time trying the premium package with my sisters, had the best massage,body scrub and facial ever!!! The ladies were so sweet with wonderful hands 🙌🏼 Highly recommend!!"` — `5/5 · November 2026 · Google Review`
     2. `"Been coming here for years Authentic Thai Great staff and service Thank you Natty and Dean."` — `5/5 · October 2026 · Google Review`
     3. `"Bella did an incredible massage to loosen the knots and tight spots and I always walk away feeling so much better than walking in. Highly recommend Sasinan."` — `5/5 · December 2024 · Google Review` *(ملاحظة: في `content/reviews.md` مكتوبة تحت قسم "أفضل 4 تعليقات من خرائط جوجل" وتاريخها `2024-12-08` بدون سطر تقييم صريح، لذا لا تخترع نصوصاً أو أسماء مراجعين؛ وإذا عرضت نجوماً فاستند لقسم "أفضل 4 تعليقات" أو أعرض التاريخ والوصف كما هو في الملف)*.
     4. `"I just love Sasinan Thai Spa - I have been coming for years now and always leave feeling like I’m walking on a cloud!"` — `February 2024 · Google Review`
   - **تنبيه حاسم للمنفّذ:** ملف `content/reviews.md` لا يحتوي على أسماء المراجعين (بل يحتوي فقط على التاريخ/عنوان وصفي مثل "تجربة الباقة المميزة (نوفمبر 2026)"). **لا تخترع أسماء مراجعين أبداً.** اعرض النص الإنجليزي حرفياً مع التسمية الواقعية للمصدر والتاريخ (مثلاً: `Google Review · November 2026`)، وضع أعلى القسم شارة `4.8 ★ from 160 Google Reviews` وفي أسفله رابطاً بارزاً: **`Read all 160 reviews on Google`** يؤدي إلى رابط Google Maps المذكور في القسم 2.
   - **تصميم الجوال:** بدلاً من السلايدر الذي يخفي 3 مراجعات خلف أزرار، اعرض **الأربع بطاقات** في شبكة واضحة (`grid-cols-1 md:grid-cols-2`) أو تمرير أفقي سلس على الجوال مع مؤشرات واضحة، بحيث يرى المالكون الـ 4 مراجعات الحقيقية فوراً عند التمرير.
6. **`src/components/sections/Faq.tsx`:**
   - أسئلة حقيقية مفيدة لعملاء Sherwood / Brisbane:
     1. *Where are you located and is parking available?* (`4/675 Sherwood Rd, Sherwood QLD 4075`)
     2. *How do I book an appointment?* (عبر منصة Fresha بنقرة واحدة أو الاتصال على `0413 766 355`)
     3. *Are Private Health Fund rebates available?* (نعم، لخدمات Remedial Therapy المؤهلة مع Dean — HICAPS/Health Fund rebates)
     4. *What is the difference between Traditional Thai Massage and Oil Massage?* (بدقة بدون ادعاءات طبية)
     5. *When is Maternity Massage suitable?* (تبدأ من الأسبوع 14 من الحمل، ويرجى إبلاغنا بأسبوع الحمل عند الحجز — من `treatment.html`)
     6. *Respect & Spa Etiquette* (يتضمن بوضوح الإشعار الرسمي بعدم تقديم أي خدمات جنسية وضرورة احترام جميع الموظفين).
7. **`src/components/sections/LocationCta.tsx`:**
   - خريطة/معلومات الموقع `4/675 Sherwood Rd, Sherwood QLD 4075`، ساعات العمل (`Mon–Sat 9:00 am – 6:00 pm`, `Sun 10:00 am – 6:00 pm`)، الهاتف (`0413 766 355`)، زر `Book Now` (Fresha)، وزر `Directions on Google Maps`.

---

## 5. الكتالوج الكامل للعلاجات والأسعار (`src/data/services.ts`) وتجربة الجوال

### أ. بنية البيانات المقترحة
بدلاً من تكرار بطاقة منفصلة لكل مدة (التي ستنتج أكثر من 80 بطاقة متشابهة)، عدّل النوع `Service` في `src/data/services.ts` إلى:

```ts
export type ServiceCategory =
  | "packages"
  | "massage"
  | "specialty"
  | "body-facial"
  | "remedial";

export type ServiceVariant = {
  durationLabel: string; // مثل "60 min" أو "3 hrs 30 min" أو "+15 min add-on"
  durationMin: number;
  priceAud: number;
};

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  variants: ServiceVariant[];
  options?: { name: string; breakdown: string }[]; // لخيارات الباقات مثل Rose/Lilly/Gardenia/Orchid
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  image: string;
  featured?: boolean;
  healthFundEligible?: boolean;
  note?: string; // مثل "Available from 14 weeks of pregnancy"
};
```

### ب. تجربة التصفح والمقارنة السريعة على الجوال (`/services` و`CategoryTabs` و`PriceList`)
- **في `/services`:**
  1. شريط بحث فوري (بالاسم أو المدة أو نوع الباقة) + ألسنة التصنيف الـ 5 (`All`, `Packages`, `Thai & Oil Massage`, `Hot Stone & Herbal`, `Body & Facial`, `Remedial & Cupping`) مع دعم `?category=` في الرابط.
  2. عرض بطاقة مصممة للهاتف في `ServiceCard.tsx`:
     - اسم العلاج + الفئة + شارة السعر (`From $65` أو `$149`).
     - **شرائط مقارنة المدد/الأسعار مباشرة داخل البطاقة** (مثلاً: `30m $65 · 60m $99 · 90m $145 · 120m $189`) حتى يقارن المستخدم الأسعار دون فتح 10 صفحات!
     - زر سريع: `Details` (`/services/[slug]`) + زر مباشر `Book` (Fresha).
  3. في `PriceList.tsx`: جدول أسعار مقروء بنظرة واحدة (`Quick Price & Duration Guide`) مقسم حسب التصنيف، بصفوف واضحة على الجوال.
- **في `/services/[slug]`:**
  - `ServiceHero.tsx`: يعرض اسم العلاج، نطاق المدد والأسعار، وشارة `Health Fund Rebates` إذا كانت مؤهلة.
  - المحتوى: الوصف المنقح، خيارات الباقة (إن وجدت)، محدد تفاعلي للمدة يعرض السعر الدقيق، وزر `Book on Fresha` ثابت/ملتصق في `BookCard.tsx` مع إشعار احترام الطاقم.

### ج. القائمة الكاملة الـ 25 المعتمدة + التصحيحات الإلزامية (مصدر الحقيقة الوحيد)

> **تنبيه للمنفّذ:** هذه القائمة مستخرجة بالكامل من `treatment.html` و`remedial.html` بعد تصحيح الأخطاء المطبعية والمدد المتناقضة وإزالة الادعاءات الطبية غير المدعومة:

#### 1) الباقات (`packages` — 8 باقات)
1. **Flower Promotion Package** — `90 min · $149` *(تم تصحيح غياب علامة `$` في الموقع القديم)*
   - الخيارات الـ 4:
     - `Rose`: 60 min Body Massage + 30 min Beautifying Facial
     - `Lilly`: 60 min Body Massage + 30 min Body Scrub
     - `Gardenia`: 60 min Body Massage + 30 min Heavenly Head Massage
     - `Orchid`: 60 min Body Massage + 30 min Foot Massage
2. **Exclusive Gentleman's Treatments Package** — `120 min · $199`
   - الخيارات الـ 3:
     - `Ferrari`: 90 min Body Massage + 30 min Foot Massage
     - `Mercedes`: 60 min Body Massage + 30 min Facial Treatment + 30 min Heavenly Head Massage
     - `Lamborghini`: 60 min Body Massage + 30 min Heavenly Head Massage + 30 min Foot Massage
3. **Luxury Ladies Treatments Package** — `120 min · $199` *(إصلاح التناقض: النص القديم كان يقول 90 Minute في الوصف و120 minutes في العنوان والسعر — الصحيح **120 minutes** لتطابق كل الخيارات الـ 4)*
   - الخيارات الـ 4:
     - `Gold`: 90 min Body Massage + 30 min Beautifying Facial
     - `Diamond`: 60 min Body Massage + 60 min Body Scrub
     - `Emerald`: 60 min Body Massage + 30 min Beautifying Facial + 30 min Body Scrub
     - `Sapphire`: 60 min Body Massage + 30 min Beautifying Facial + 30 min Foot Massage
4. **Sasinan Premium Package** — `3 hrs 30 min (210 min) · $349` *(إصلاح التكرار النصي وتوحيد المدة لتشمل المكونات الـ 4 كاملة)*
   - المكونات: 60 min Body Massage (Royal Thai Oil) + 60 min Citrus Body Scrub + 60 min Facial Treatment + 30 min Foot Massage.
5. **Sasinan Touch of Paradise Package** — `3 hrs (180 min) · $299`
   - المكونات: 90 min Hot Stone Aromatherapy Massage + 60 min Beautifying Facial Treatment + 30 min Foot Massage.
6. **Sasinan Aging Radiance Package** — `3 hrs (180 min) · $299` *(إصلاح `jojo ba Scrub` -> `jojoba scrub` وترميز الفواصل)*
   - المكونات: 60 min Warm Coconut Oil Body Massage + 60 min Green Tea & Jojoba Body Scrub (or Ultra Healing Body Butter) + 45 min Beautifying Facial + 15 min Heavenly Head Massage with coconut oil.
7. **Dermal Delight Package** — `2 hrs 15 min (135 min) · $229` *(تصحيح صياغة `2.15 Hrs` المربكة إلى `2 hrs 15 min`)*
   - المكونات: 45 min Organic Sugar Body Scrub & Coconut Cream Mask + 75 min Warm Virgin Coconut Oil Body Massage + 15 min Heavenly Head Massage. *(موصى به للبشرة الجافة).*
8. **Sasinan Touch of Heaven Package** — `2 hrs 30 min (150 min) · $259`
   - المكونات: 90 min Warmed Melted Candle Oil Body Massage + 60 min Beautifying Facial & Heavenly Head Massage combination.

#### 2) جلسات المساج التايلاندي والزيتي (`massage` — 9 علاجات)
9. **Neck, Back and Shoulder Massage**
   - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
10. **Royal Thai Oil Massage**
    - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
11. **Aromatherapy Oil Massage**
    - `30 min: $70` | `45 min: $95` | `60 min: $105` | `75 min: $135` | `90 min: $155` | `120 min: $195`
12. **Traditional Thai Massage** *(oil-free, passive stretching & acupressure)*
    - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
13. **Top to Toe Massage**
    - `30 min: $70` | `45 min: $95` | `60 min: $105` | `75 min: $135` | `90 min: $155` | `120 min: $195`
14. **Relaxation Massage**
    - `30 min: $65` | `45 min: $89` | `60 min: $99` | `75 min: $125` | `90 min: $145` | `120 min: $189`
15. **Heavenly Head Massage** *(تعديل النص لإزالة الادعاء الطبي بعلاج الصداع وتقوية جذور الشعر؛ وصفه كمساج تايلاندي مريح للرأس وفروة الرأس والرقبة والكتفين لتخفيف التوتر وتعزيز الاسترخاء)*
    - `15 min: $35` | `30 min: $69`
16. **Traditional Thai Foot Massage** *(تعديل النص لإزالة الادعاء الطبي بإزالة السموم وتحفيز الأعضاء؛ وصفه بنقع القدمين وتقشيرهما ثم تدليك القدمين والساقين والضغط على نقاط الاسترخاء مع ختام بمساج للرقبة والكتفين)*
    - `15 min: $35` | `30 min: $65` | `45 min: $85` | `60 min: $99` | `75 min: $125` | `90 min: $145`
17. **Maternity Massage** *(يبدأ من الأسبوع 14 من الحمل — تصحيح وسوم `<br` والرابط المعطوب)*
    - `30 min: $79` | `45 min: $99` | `60 min: $109`

#### 3) العلاجات الحرارية والعشبية والشموع (`specialty` — 4 علاجات)
18. **Sasinan Luxury Candle Signature Treatments** *(إصلاح الخطأ النحوي في الوصف)*
    - `60 min: $109` | `75 min: $139` | `90 min: $159` | `120 min: $209`
19. **Thai Herbal Compress Ball** *(إصلاح الصياغة والترقيم)*
    - `75 min: $139` | `90 min: $159` | `120 min: $199`
20. **Hot Stone Treatment**
    - `60 min: $109` | `75 min: $139` | `90 min: $159` | `120 min: $209`
21. **Ear Candling & Head Massage** *(تنقيح حتمي: إزالة التوصية الطبية لمشاكل احتقان الأذن والجيوب الأنفية، ووصفه فقط كجلسة استرخاء تقليدية هادئة مدمجة مع مساج للرأس)*
    - `20 min: $75` | `30 min: $95`

#### 4) العناية بالجسم والوجه (`body-facial` — علاجان)
22. **Body Scrub** *(تصحيح `this body mark` -> `body mask` والفاصلة المكسورة)*
    - `60 min: $109` | `75 min: $139` | `90 min: $159`
23. **Beautifying Facial** *(تصحيح الجمل المتلاصقة و`sooth` -> `soothe`)*
    - `30 min: $70` | `45 min: $89` | `60 min: $99`

#### 5) العلاج التصحيحي والحجامة (`remedial` — علاجان)
24. **Remedial Therapy** *(مع المعالج **Dean** — Private Health Fund Rebates Available)*
    - `30 min: $75` | `45 min: $95` | `60 min: $115` | `75 min: $140` | `90 min: $160`
    - **تنقية الادعاءات الطبية (مهم جداً):** أزل قائمة الأمراض الطبية (Arthritis/ankylosing spondylitis/bursitis, Fibromyalgia, Dysmenorrhea, Carpal tunnel, Sciatica, car accident injuries, "body do its own healing"). استبدلها بوصف مهني دقيق ومسموح: علاج يدوي مخصص مع المعالج **Dean** لتقييم شد العضلات ومناطق الانزعاج العضلي وتطبيق تقنيات الأنسجة العميقة ونقاط الزناد (`Trigger Point`) والتمدد المساعد (`PNF` و`MET`) لتخفيف التوتر العضلي وتحسين الراحة والحركة، مع توفر استرجاع التأمين الصحي الخاص (`Private Health Fund Rebates Available`).
25. **Cupping Therapy (Add-on with Remedial Therapy)**
    - `+$15 per 15 min` (يُضاف لجلسة Remedial Therapy)
    - **تنقية الادعاءات الطبية (مهم جداً):** أزل الادعاءات بعلاج نزلات البرد، أمراض الجهاز التنفسي، الجهاز الهضمي، الاعتلال العصبي، ارتفاع ضغط الدم، الشقيقة، الروماتيزم، السيلوليت، و"اختراق 100 ملم". احتفظ بالشرح الواقعي البسيط للـ `static cups` والـ `walking/dynamic cupping` بالزيت لتقليل الشد العضلي، مع التوضيح أن علامات الكؤوس المؤقتة هي تغير لوني سطحي وليست كدمات.

---

## 6. التعامل مع الصفحات المتبقية (`/book`, `/about`, `/contact`)

1. **`src/app/book/page.tsx` ومجلد `src/components/booking/`:**
   - حذف نموذج الحجز الداخلي بالكامل (`BookingForm.tsx`, `BookingHero.tsx`, `DatePicker.tsx`, `TimeGrid.tsx`, `ServicePreview.tsx`) حتى لا يكون هناك نظام حجز ثانٍ في الكود.
   - في `src/app/book/page.tsx`: اجعلها تقوم بـ `redirect("https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745")` أو تعرض صفحة توجيه سريعة بـ `<meta refresh>` + زر مباشر لـ Fresha + خيار الاتصال على `0413 766 355` (لتجنب 404 إذا زار شخص `/book` مباشرة).
2. **`src/app/about/page.tsx`:**
   - تحويل القصة بالكامل لـ **Sasinan Thai Massage & Spa** في **Sherwood, Brisbane**: الترحيب التايلاندي (`Sawasdee kha`)، المعالجات المعتمدات من تايلاند، جودة المنتجات المستخدمة، وجود قسم Remedial Therapy بإشراف Dean وتوفر Health Fund Rebates، والالتزام بالاحترام المهني وعدم تقديم أي خدمات جنسية.
3. **`src/app/contact/page.tsx`:**
   - استخدام رابط `iframe` خرائط Google الدقيق من موقعهم الحالي (`contact.html`).
   - عرض العنوان، الساعات (الإثنين–السبت 9 ص – 6 م، الأحد 10 ص – 6 م)، الهاتف `0413 766 355`، البريد `sasinanthaispa@gmail.com`، رابط فيسبوك، وزر الحجز المباشر على Fresha، مع الإشعار المهني الصريح.
4. **`src/app/not-found.tsx`:**
   - التأكد من خلوه من نصوص أو ألوان Bloom، وإضافة أزرار العودة للرئيسية أو العلاجات أو الحجز عبر Fresha.

---

## 7. قائمة التحقق والاختبار بعد التنفيذ

يجب على النموذج المنفّذ التحقق من كل البنود التالية قبل التسليم:

1. **فحص الكود والبناء:**
   - `npm run typecheck` ينجح بدون أخطاء.
   - `npm run lint` ينجح بدون أخطاء.
   - `npm run build` ينجح بالكامل (Static Generation لجميع الصفحات والخدمات الـ 25).
2. **فحص خلو القالب الأصلي (Grep Audit):**
   - البحث داخل `src/` عن: `bloom`, `kigali`, `kibagabaga`, `rwanda`, `rwf`, `unsplash`, `pexels`, `emailjs`, `bloomspa` ← يجب أن تكون النتيجة **0 تطابق**.
3. **فحص الروابط والمحتوى:**
   - جميع أزرار `Book Now` تشير تحديداً إلى: `https://www.fresha.com/book-now/sasinan-thai-spa-wrm2sd9l/all-offer?share=true&pId=24745`.
   - كل بطاقات الصفحة الرئيسية تفتح العلاجات الصحيحة في `/services/[slug]`.
   - المراجعات الـ 4 في `Testimonials.tsx` مطابقة **حرفياً** للنص الإنجليزي في `content/reviews.md` مع رابط Google Reviews.
   - وجود إشعار عدم تقديم الخدمات الجنسية في الفوتر وصفحة التواصل/الأسئلة.
   - غياب أي ادعاءات طبية غير مدعومة في نصوص `Remedial` و`Cupping` و`Ear Candling` و`Head` و`Foot`.
4. **فحص الحماية من محركات البحث:**
   - تحقق من وجود `<meta name="robots" content="noindex, nofollow, nocache">` و`robots.txt` يحتوي `Disallow: /` وترويسة `X-Robots-Tag: noindex, nofollow, noarchive` + شارة `Concept Redesign Proposal`.
5. **المعاينة البصرية على الجوال (`390x844`) وسطح المكتب (`1280x800`):**
   - التحقق من ظهور زر `Book Now` في الهيدر وفي Hero **فوق الطية دون تمرير**.
   - التحقق من وضوح التباين، تناسق الشعار الذهبي على الخلفيات الداكنة والفاتحة، وسهولة تصفح ومقارنة العلاجات والأسعار على شاشة الهاتف.

---

## 8. ملخص "قبل / بعد" الجاهز للعرض على المالكين

| الجانب | قبل (الموقع الحالي) | بعد (المفهوم المقترح) |
| :--- | :--- | :--- |
| **الهوية والأجواء** | تصميم قديم من Bootstrap 3 بصور منخفضة الدقة ونصوص برتقالية صعبة القراءة لا تعكس فخامة المكان | تصميم فاخر بهويتكم الحقيقية (البني الماهوجني والذهبي التايلاندي، شعار الشجرة الذهبية، وصوركم الفعلية) متجاوب بالكامل مع الجوال |
| **الحجز الفوري عبر Fresha** | لا يوجد زر حجز في الهيدر أو الواجهة؛ يظهر زر عائم فقط بعد تأخير 3 ثوانٍ ويغطي الشاشة | زر **Book Now** واضح فوراً في أعلى الصفحة الرئيسية دون تمرير، وفي الهيدر والشريط السفلي على الجوال في كل الصفحات، مربوط مباشرة بحسابكم في Fresha |
| **قائمة العلاجات والباقات** | 23 علاجاً وباقة داخل أكورديون طويل يصعب مقارنتها على الجوال مع فصل صفحة Remedial | تصنيفات واضحة (الباقات، المساج التايلاندي، العلاجات الحرارية، البشرة، Remedial) مع بحث فوري وعرض المدد والأسعار للمقارنة السريعة من الهاتف |
| **إصلاح الأعطال والمحتوى** | روابط "More Info" تفتح علاجات خاطئة أو مكسورة (`#collapseOne`)، فقرات مكررة، أخطاء مطبعية (`Health Funnd`)، ومدد متناقضة (`90` vs `120` دقيقة) | إصلاح كل الروابط، توحيد جميع المدد والأسعار بدقة، تصحيح الأخطاء والترميز، إزالة الادعاءات الصحية غير المدعومة، والحفاظ على إشعار احترام الموظفين وعدم تقديم خدمات جنسية |
| **السمعة وتقييمات Google** | لا تظهر أي مراجعات أو تقييمات لعملائكم على الموقع | إبراز 4 من أفضل تقييمات Google الحقيقية (من أصل 160 تقييماً بتقييم عام 4.8★) على الصفحة الرئيسية مع رابط مباشر لجميع التقييمات |
| **جاهزية SEO المحلي** | صفحات بلا وصف لمحركات البحث، بدون `H1`، وبدون بيانات مهيكلة لموقعكم وخدماتكم | بنية تقنية جاهزة لمساعدة محركات البحث على فهم خدماتكم وموقعكم في Sherwood / Brisbane (مثل *"Thai massage Sherwood"* و*"Remedial massage Brisbane"*) مع منع فهرسة هذه النسخة حالياً بصفتها مقترحاً غير رسمي |
