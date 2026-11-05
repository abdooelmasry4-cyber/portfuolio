/* =========================================================================
   projects.js — Single Source of Truth
   -------------------------------------------------------------------------
   لتعديل أي مشروع أو إضافة مشروع جديد، عدّل في المصفوفة التالية فقط.
   لا تلمس ملفات HTML/CSS.

   الحقول:
   - id        : معرّف داخلي فريد (يستخدم لتسمية الصورة المصغّرة المحلية إن وُجدت
                 مثال: assets/thumbnails/falcon-car.jpg)
   - title     : عنوان المشروع كما يظهر
   - subtitle  : سطر فرعي قصير أسفل العنوان (اختياري)
   - category  : واحد من: Automotive | Product | Campaign | Commercial | Brand Film
   - driveId   : Google Drive FILE_ID الرئيسي للفيديو
   - altDriveId: (اختياري) FILE_ID لنسخة ثانية من نفس المشروع، يظهر زر تبديل
                 في المودال بين الاثنين (مثلاً EN / AR)
   - altLabel  : (اختياري) اسم النسخة البديلة الظاهر على الزر
   - primaryLabel : (اختياري) اسم النسخة الأساسية الظاهر على الزر
   - desc      : وصف قصير للمشروع
   - role      : دور عبدو في المشروع
   - featured  : true إذا أردت إظهاره ضمن Selected Work بالأعلى
   ========================================================================= */

window.PROJECTS = [
  /* ---------- FEATURED / HERO PROJECTS ---------- */
  {
    id: "falcon-car",
    title: "A Falcon & a Car",
    subtitle: "Cinematic Automotive Short",
    category: "Automotive",
    driveId: "1gu6Z3XtDd8AOV1cvUq8wNFDG_Po4YX7V",
    altDriveId: "1TL8MLAxp7z96Y2qQqZFRJFB8S1YDY8VE",
    primaryLabel: "EN",
    altLabel: "AR",
    desc: "A cinematic AI-crafted short pairing a falcon's precision with the poise of a car. Built entirely with AI-generated imagery, motion, and sound design.",
    role: "Concept, Creative Direction, AI Production, Editing",
    featured: true
  },
  {
    id: "maxxol-engine-oil",
    title: "MAXXOL Engine Oil",
    subtitle: "Product Hero Film",
    category: "Product",
    driveId: "155TXsnEefRWT1aKgNU2lSmqIFftHbuVe",
    desc: "The flagship product film for MAXXOL Engine Oil. Positioning the brand as a premium performance lubricant through a fully AI-generated commercial.",
    role: "Creative Direction, AI Production, Post",
    featured: true
  },
  {
    id: "egypt-cairo-alex",
    title: "From Cairo to Alexandria",
    subtitle: "MAXXOL — Egypt",
    category: "Campaign",
    driveId: "1UhbL-XlgGCflNhdGNh0vF-ObZu2NyA9G",
    desc: "Regional campaign film for MAXXOL in Egypt. A cross-country journey narrative connecting the brand to Egyptian roads and drivers.",
    role: "Creative Direction, AI Production, Editing",
    featured: true
  },

  /* ---------- MAXXOL FAMILY ---------- */
  {
    id: "spare-parts",
    title: "Automotive Spare Parts",
    subtitle: "Brand Commercial",
    category: "Automotive",
    driveId: "1jl-4q5CGE9CKAfXoVef314qEEUVrVisr",
    desc: "AI-produced commercial for an automotive spare parts brand, emphasizing precision engineering and reliability.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "maxxol-trucks",
    title: "MAXXOL For Trucks",
    subtitle: "Heavy-Duty Product Film",
    category: "Product",
    driveId: "1HzkVdqTlj_9o9y9wh01H9Mtj9agcEA26",
    desc: "Product film for the MAXXOL heavy-duty line — built for trucks. Focus on durability, load-bearing performance, and long-haul reliability.",
    role: "Creative Direction, AI Production, Editing"
  },
  {
    id: "maxxol-5w30",
    title: "MAXXOL 5W-30",
    subtitle: "Product Launch",
    category: "Product",
    driveId: "12RszyH8YrCVBZYFLp02w8zN3Xy8B7MI3",
    desc: "Launch film for MAXXOL 5W-30 — introducing the viscosity grade through AI-generated cinematic product visuals.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "maxxol-5w30-farm",
    title: "MAXXOL 5W-30 — The Farm",
    subtitle: "Story Commercial",
    category: "Commercial",
    driveId: "1lOLzYnxhHrzF2IB-K2_5m6vQaYNTiSm5",
    desc: "A narrative commercial set in a rural farm environment, positioning MAXXOL 5W-30 as the choice for machinery that works the land.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "maxxol-5w40-truck",
    title: "MAXXOL 5W-40 — The Truck",
    subtitle: "Story Commercial",
    category: "Commercial",
    driveId: "1GU_eDpWFRckID5jEEympG5W2fIh6yC69",
    desc: "A cinematic truck-driven commercial for MAXXOL 5W-40. Highway, weight, engine — grounded in a driver's story.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "maxxol-saudi",
    title: "Saudi Arabia",
    subtitle: "MAXXOL — Regional Campaign",
    category: "Campaign",
    driveId: "1Lrpf9ADSKcYLtvAMzvts76801u5wK9sU",
    desc: "MAXXOL regional adaptation for the Saudi market — leveraging local landscape and cultural texture.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "maxxol-mountain-journey",
    title: "Majestic Mountain Journey",
    subtitle: "MAXXOL — Saudi Road Trip",
    category: "Commercial",
    driveId: "1EvOZQVY34uSaOj-52rrAPjQ8_UphQkmD",
    desc: "A cinematic MAXXOL commercial: three men in traditional Saudi attire take a black SUV through steep winding mountain passes.",
    role: "Creative Direction, AI Production, Editing"
  },
  {
    id: "maxxol-iraq",
    title: "Iraq",
    subtitle: "MAXXOL — Regional Campaign",
    category: "Campaign",
    driveId: "1_TXROqzrJ5PQJiFC0UdRV5eZlxXIgMhe",
    desc: "MAXXOL regional adaptation for the Iraqi market.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "maxxol-lebanon",
    title: "Lebanon",
    subtitle: "MAXXOL — Regional Campaign",
    category: "Campaign",
    driveId: "1tUAS7B70QnBADEgJ2K01nzO7dBsfxGlb",
    desc: "MAXXOL regional adaptation for the Lebanese market.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "maxxol-sudan",
    title: "Sudan",
    subtitle: "MAXXOL — Regional Campaign",
    category: "Campaign",
    driveId: "10ZRjpjRse8ylK120u_0KUbr3BgnAdNvp",
    desc: "MAXXOL regional adaptation for the Sudanese market.",
    role: "Creative Direction, AI Production"
  },

  /* ---------- FOOD & BEVERAGE ---------- */
  {
    id: "yemeni-coffee",
    title: "Yemeni Coffee",
    subtitle: "Product Film",
    category: "Product",
    driveId: "1f4QetUjVPWPvi6CBSbFPvYEm88Y19P0G",
    desc: "A product film celebrating Yemeni coffee — heritage, aroma, and origin, told through AI-generated cinematography.",
    role: "Creative Direction, AI Production, Editing"
  },
  {
    id: "skewer-grand-tour",
    title: "The Skewer's Grand Tour",
    subtitle: "Sekh w Regheef",
    category: "Commercial",
    driveId: "1jJlNqOZvxGm050hBuMJk79zo7iEXTdhH",
    desc: "A whimsical AI-animated journey: a cartoon boy takes a grilled meat skewer from airports and pyramids to a red carpet before serving it in a sandwich.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "qashtouta-ramadan",
    title: "Ramadan Flavors Unleashed",
    subtitle: "Qashtouta Bi Laban",
    category: "Commercial",
    driveId: "1HaiPkCCN_hraZ-ufnvB0rD9wBLboepRy",
    desc: "A historical street leading to a mosque transitions into a festive family Ramadan feast featuring traditional desserts.",
    role: "Creative Direction, AI Production, Editing"
  },
  {
    id: "raboua-alsham",
    title: "Festive Nut Celebration",
    subtitle: "Raboua Alsham",
    category: "Commercial",
    driveId: "11lqiLj2CW0awLNux4KOb956Hy58IaMJo",
    desc: "Animated nuts and coffee beans celebrate and dance inside and outside a Raboua Alsham storefront for Ramadan.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "al-mohandes-food",
    title: "Gourmet Ramadan Feast",
    subtitle: "Al Mohandes Food",
    category: "Commercial",
    driveId: "1E98-X1GUGvivHgkOMwzGXFvOf-mNCcvF",
    desc: "A chef presents various appetizers and dishes from Al Mohandes Food against a festive Ramadan backdrop.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "engineer-food",
    title: "Savory Street Feast",
    subtitle: "Engineer Food",
    category: "Commercial",
    driveId: "1-FmklxyfszoYs_QDNx1r4eq82vAr6afd",
    desc: "Animated food characters dance and sing in front of a restaurant to showcase its diverse menu items.",
    role: "Concept, Creative Direction, AI Production"
  },

  /* ---------- WAJHA / WAJHAT PLATFORM ---------- */
  {
    id: "wajha-gateway-ideas",
    title: "The Gateway of Ideas",
    subtitle: "Wajha — Brand Film",
    category: "Brand Film",
    driveId: "1JaW5Zp_Tq0rYrzjXXQNfZHK3BA5NqHEr",
    desc: "A whimsical journey: a man discovers a magical lightbulb portal that transports him into a cinematic world of gears and interactive advertisements.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "wajhat-connect",
    title: "Connect to Opportunity",
    subtitle: "Wajhat Digital Platform",
    category: "Commercial",
    driveId: "1U4DOMTrYH6BapTwRr6Hn_kKLo2ii4Dhy",
    desc: "A dynamic commercial showcasing Wajhat as the premier destination for jobs, services, and local advertising across digital platforms.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "wajha-digital-hub",
    title: "Digital Connection Hub",
    subtitle: "Wajha Platform",
    category: "Commercial",
    driveId: "1wPnTv57pZLd8HHP-8a023FYQUE74ZCNp",
    desc: "A team of professionals interact with digital screens showcasing the Wajha online magazine and local advertisements.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "wajhat-ramadan-lights",
    title: "Ramadan Lights Journey",
    subtitle: "Wajhat Ads",
    category: "Brand Film",
    driveId: "1C7i89Vwjavr-l6XkK4RoGyIV93u-jn-I",
    desc: "An animated magazine character holding a lantern walks through a narrow, festively lit historical street to celebrate Ramadan.",
    role: "Creative Direction, AI Production"
  },

  /* ---------- ELMASRY FASHION BRAND ---------- */
  {
    id: "elmasry-heritage-modernity",
    title: "Ancient Heritage, Modern Cut",
    subtitle: "ELMASRY Apparel",
    category: "Product",
    driveId: "1yJXVQhUUipMfXW1ZnfIT-L8BfQ_LLqe9",
    desc: "A minimalist showcase of ELMASRY apparel blending Egyptian hieroglyphics and the Eye of Horus with contemporary streetwear aesthetics.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "elmasry-heritage-resilience",
    title: "Heritage & Resilience",
    subtitle: "ELMASRY — Palestine Edition",
    category: "Campaign",
    driveId: "1eAiEC2Kvy5hsJTzTAe9GTWMfB8LqFihc",
    desc: "A poignant showcase of ELMASRY hoodies featuring calligraphic artwork of the Palestinian map — culturally symbolic apparel meets modern fashion.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "elmasry-urban-dragon",
    title: "Urban Dragon Essence",
    subtitle: "ELMASRY Streetwear",
    category: "Product",
    driveId: "1bXqgXg7S1ku_o7lrvnqerq5KPkIFwfRT",
    desc: "Hoodies featuring dragon and eye graphics showcased through cinematic transitions and dramatic spotlighting.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "elmasry-eagle-heart",
    title: "Eagle Heart Apparel",
    subtitle: "ELMASRY Brand",
    category: "Product",
    driveId: "1BlJcR2DE5mxRPLHeGAGRtS93aO0llypf",
    desc: "A model showcases ELMASRY hoodies featuring an eagle logo and heart motif, styled against a scenic coastal backdrop.",
    role: "Creative Direction, AI Production"
  },

  /* ---------- WELLNESS & LIFESTYLE ---------- */
  {
    id: "sobhy-zeer-dental",
    title: "Bright Ramadan Smiles",
    subtitle: "Dr. Sobhy Zeer Dental Clinic",
    category: "Commercial",
    driveId: "1SyJ8RuhxsMFrxJY6PSvRYpw-CWKcfbJj",
    desc: "A modern dental clinic transitions into an animated sequence of cheerful teeth celebrating Ramadan.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "infinity-clinic",
    title: "Radiant Ramadan Glow",
    subtitle: "Infinity Clinic",
    category: "Commercial",
    driveId: "1p724tdtOwsCdhXPYf6NFeUSGvy92N1CV",
    desc: "A festive drum-playing scene transitions into a woman presenting skincare treatments in a luxurious clinic setting.",
    role: "Creative Direction, AI Production, Editing"
  },
  {
    id: "noamany-rocket",
    title: "Illuminated Ramadan Descent",
    subtitle: "Noamany Fitness Center",
    category: "Commercial",
    driveId: "1o_Rgn5i41IXFSTAMylldIOntX0lIGSrD",
    desc: "A rocket branded with Noamany Fitness descends over an urban riverfront and explodes into glowing Ramadan lanterns.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "noamany-rhythm-strength",
    title: "Rhythm of Strength",
    subtitle: "Noamany Fitness Center",
    category: "Commercial",
    driveId: "1dOA7vOVHhPuPS6Yxe95R00iJMjuh_U_b",
    desc: "Three animated gym weights dance and interact inside a fitness center to promote a special membership offer.",
    role: "Creative Direction, AI Production"
  },

  /* ---------- FURNITURE & HERITAGE ---------- */
  {
    id: "al-hafez-furniture",
    title: "Traditional Arabic Living",
    subtitle: "Al-Hafez Furniture",
    category: "Commercial",
    driveId: "1kQRB_XVVBLfkA7md_fmb89RBBF7t1H_H",
    desc: "A vibrant commercial showcasing Al-Hafez's high-quality traditional Arabic seating, carpets, and prayer rugs.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "heritage-ramadan-tales",
    title: "Ramadan Heritage Tales",
    subtitle: "التراث العربي للأثاث",
    category: "Brand Film",
    driveId: "1zrlV_jKHmwq7nSWzxVSPG3nivlOmiDFA",
    desc: "An evocative animated cultural journey — crescent moon, night market, drummer, and a scholar reciting Quran — celebrating Ramadan traditions.",
    role: "Concept, Creative Direction, AI Production, Editing"
  },
  {
    id: "heritage-of-time",
    title: "Heritage of Time",
    subtitle: "التراث العربي للأثاث",
    category: "Commercial",
    driveId: "1SNoXKYP9I-YZusBMT7wjodDwN0qh3nxR",
    desc: "An elderly man in traditional Arabic attire walks through an ornate historical majlis while discussing signs of the end of times.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "yassin-outdoor-furniture",
    title: "Elegant Outdoor Living",
    subtitle: "Yassin Furniture",
    category: "Commercial",
    driveId: "18kyua9j5xz6X1YUrToS7EbzYV6OYEcBD",
    desc: "A presenter showcases premium metal and rattan outdoor furniture for sophisticated home and garden styling.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "eishq-table-traditions",
    title: "Whimsical Table Traditions",
    subtitle: "Eishq — Handcrafted Crochet",
    category: "Brand Film",
    driveId: "18m4uy3g8jD1lDuKl3t45IQe3iPgtgz8n",
    desc: "Animated crochet dining accessories with expressive faces come to life on a traditional dining table as a family enjoys a meal.",
    role: "Concept, Creative Direction, AI Production"
  },

  /* ---------- INDUSTRIAL & CONSTRUCTION ---------- */
  {
    id: "casio-paint",
    title: "Industrial Spirit",
    subtitle: "Casio Paint",
    category: "Commercial",
    driveId: "1HmzAhYz0_AdsAEvPp23O8MKlwlNpN0M3",
    desc: "Animated paint can and tool mascots promote a hardware and construction supplies store in a stone building.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "al-mukhtar-aluminum",
    title: "Precision Craftsmanship",
    subtitle: "Al-Mukhtar Aluminum & PVC",
    category: "Commercial",
    driveId: "1QmicI-EbuyXFr0_yDanWwJSo4RwTKvJe",
    desc: "Professional showcase of premium aluminum and PVC architectural doors and windows at a specialized workshop.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "al-hajj-rabie",
    title: "Logistics in Motion",
    subtitle: "Al-Hajj Rabie Trading",
    category: "Commercial",
    driveId: "1AfEw2q3rQZnDQlB_X8xNif0ZoDl-7meZ",
    desc: "Workers load and transport building supplies and paint across diverse landscapes to a retail storefront — a supply-chain story.",
    role: "Creative Direction, AI Production, Editing"
  },
  {
    id: "idris-industrial",
    title: "Industrial Mastery",
    subtitle: "Idris Company",
    category: "Commercial",
    driveId: "1uPoowLkGIdWFS90LezKUcMFzWwhloY0s",
    desc: "A professional storefront presentation showcasing a comprehensive range of industrial tools and high-quality spare parts.",
    role: "Creative Direction, AI Production"
  },

  /* ---------- AUTOMOTIVE — LOCAL ---------- */
  {
    id: "matrix-oil",
    title: "Engine Power Reimagined",
    subtitle: "Matrix Oil",
    category: "Commercial",
    driveId: "1zKPLvjPfvPDRYuDU2pfX4MIMBaSBmyms",
    desc: "A creative blend: two animated oil containers talk in front of an auto shop before a spokesperson presents the business.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "sifo-motor-rides",
    title: "Vibrant Motor Rides",
    subtitle: "Sifo Trading Company",
    category: "Automotive",
    driveId: "15NcjKiFzFNIlB-XOFRjW1UHYDF2EZM6h",
    desc: "Anthropomorphic motorcycles with animated faces talk to the camera outside a bike shop before a presenter introduces the dealership.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "al-qitaz-parts",
    title: "Precision Auto Trading",
    subtitle: "Al Qitaz Auto Parts",
    category: "Automotive",
    driveId: "1igud6Kx0EqTjudY5eX80G3Yf6nUIyVll",
    desc: "A presenter showcases a wide variety of original new and used Kia and Hyundai spare parts outside a specialized trading company.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "al-maaraoui-custom",
    title: "Elite Car Customs",
    subtitle: "Al Maaraoui Company",
    category: "Automotive",
    driveId: "1pT6pSc4Ps7KpF1pcc5A6M6InPPWh_IVT",
    desc: "A dynamic commercial showcasing premium automotive accessories and expert craftsmanship for luxury vehicle customization.",
    role: "Creative Direction, AI Production"
  },

  /* ---------- EVENTS & MISC ---------- */
  {
    id: "eid-hall",
    title: "Elegant Celebration Spaces",
    subtitle: "Eid Hall",
    category: "Commercial",
    driveId: "1JmKi2JZ6gx2AkNaRLWC6D9KKX9nIMkiE",
    desc: "A professional promotional spot highlighting the sophisticated design and premium amenities of a luxury event venue.",
    role: "Creative Direction, AI Production"
  },
  {
    id: "ramadan-nights",
    title: "Ramadan Nights",
    subtitle: "Cultural Commercial",
    category: "Commercial",
    driveId: "1q7jLJYp8pT-2041R1FFP-4MPttD1ob64",
    desc: "A vibrant animated commercial featuring festive Ramadan traditions in a Middle Eastern street decorated with lanterns and lights.",
    role: "Concept, Creative Direction, AI Production"
  },
  {
    id: "al-yaseen",
    title: "Al-Yaseen",
    subtitle: "Brand Film",
    category: "Brand Film",
    driveId: "1xlwQUFRpqpvtk7AsGbYjOm90nWgz46lL",
    desc: "Brand film for Al-Yaseen — an AI-produced piece exploring brand identity through mood, pace, and visual language.",
    role: "Creative Direction, AI Production, Editing"
  },

  /* ---------- UNVERIFIED (manual review needed) ---------- */
  {
    id: "unverified-work-01",
    title: "Untitled Commercial",
    subtitle: "Awaiting client naming",
    category: "Commercial",
    driveId: "1V5qwBG6I9aZhSWImhV6sHMB5L6zu-acr",
    desc: "AI-produced advertising piece. Full details available upon request.",
    role: "Creative Direction, AI Production"
  }
];
