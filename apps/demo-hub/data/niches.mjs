// 100 demo niches — source of truth. queue.mjs turns this into
// data/queue.json (work queue) and data/demos-registry.json (gallery data).
// t = tier (1 = index + sitemap, 2/3 = noindex). a = archetype.
// kw = image search keywords (English, niche-specific, royalty-free).
export const niches = [
  // ── A. E-commerce / COD ────────────────────────────────────────────────
  { s: "boutique-fashion", bn: "ফ্যাশন বুটিক", en: "Fashion Boutique", a: "A1", c: "ecommerce", t: 1, brand: "তাঁতের ছোঁয়া", city: "ঢাকা", kw: "saree boutique shop woman fashion" },
  { s: "cosmetics-skincare", bn: "কসমেটিকস ও স্কিনকেয়ার", en: "Cosmetics & Skincare", a: "A1", c: "ecommerce", t: 2, brand: "গ্লো ল্যাব", city: "ঢাকা", kw: "cosmetics skincare products flatlay" },
  { s: "baby-mother-care", bn: "বেবি ও মাদার কেয়ার", en: "Baby & Mother Care", a: "A1", c: "ecommerce", t: 2, brand: "নরম ছোঁয়া", city: "সিলেট", kw: "baby products mother care nursery" },
  { s: "home-kitchenware", bn: "হোম ও কিচেনওয়্যার", en: "Home & Kitchenware", a: "A1", c: "ecommerce", t: 3, brand: "ঘরের যত্ন", city: "চট্টগ্রাম", kw: "kitchen utensils cookware modern" },
  { s: "electronics-gadgets", bn: "ইলেকট্রনিকস গ্যাজেট", en: "Electronics & Gadgets", a: "A1", c: "ecommerce", t: 2, brand: "ভোল্ট হাউস", city: "ঢাকা", kw: "electronics gadgets headphones tech" },
  { s: "organic-health-food", bn: "অর্গানিক ও হেলথ ফুড", en: "Organic & Health Food", a: "A1", c: "ecommerce", t: 2, brand: "মাটির ইশকুল", city: "রাজশাহী", kw: "organic vegetables honey healthy food" },
  { s: "books-stationery", bn: "বই ও স্টেশনারি", en: "Books & Stationery", a: "A1", c: "ecommerce", t: 3, brand: "পাতার ঘর", city: "ঢাকা", kw: "books stationery study desk" },
  { s: "jewelry-gift", bn: "জুয়েলারি ও গিফট", en: "Jewelry & Gift", a: "A1", c: "ecommerce", t: 3, brand: "সোনালি স্মৃতি", city: "ঢাকা", kw: "gold jewelry gift box elegant" },
  { s: "sports-fitness-gear", bn: "স্পোর্টস ও ফিটনেস গিয়ার", en: "Sports & Fitness Gear", a: "A1", c: "ecommerce", t: 3, brand: "ফিটরুট", city: "সিলেট", kw: "fitness gear dumbbell sportswear" },
  { s: "mini-marketplace", bn: "মিনি মাল্টি-ভেন্ডর মার্কেটপ্লেস", en: "Mini Multi-vendor Marketplace", a: "A1", c: "ecommerce", t: 2, brand: "হাটবাজার", city: "ঢাকা", kw: "marketplace shopping bags local vendors" },

  // ── B. Local services (near-me, low competition) ───────────────────────
  { s: "dental-clinic", bn: "ডেন্টাল ক্লিনিক", en: "Dental Clinic", a: "A2", c: "local-service", t: 1, brand: "স্মাইল কেয়ার", city: "ঢাকা", kw: "modern dental clinic dentist chair" },
  { s: "diagnostic-center", bn: "ডায়াগনস্টিক সেন্টার", en: "Diagnostic Center", a: "A2", c: "local-service", t: 1, brand: "নিরোগ ল্যাব", city: "সিলেট", kw: "medical laboratory blood test equipment" },
  { s: "general-physician", bn: "জেনারেল ফিজিশিয়ান চেম্বার", en: "General Physician Chamber", a: "A2", c: "local-service", t: 2, brand: "ডা. রফিকুল ইসলাম", city: "হবিগঞ্জ", kw: "doctor consultation clinic room" },
  { s: "homeopathy-clinic", bn: "হোমিওপ্যাথি ক্লিনিক", en: "Homeopathy Clinic", a: "A2", c: "local-service", t: 2, brand: "প্রকৃতি হোমিও", city: "সিলেট", kw: "homeopathy medicine bottles natural" },
  { s: "pest-control", bn: "পেস্ট কন্ট্রোল সার্ভিস", en: "Pest Control Service", a: "A2", c: "local-service", t: 1, brand: "কীটমুক্ত", city: "ঢাকা", kw: "pest control technician spraying service" },
  { s: "water-tank-cleaning", bn: "ওয়াটার ট্যাংক ক্লিনিং", en: "Water Tank Cleaning", a: "A2", c: "local-service", t: 2, brand: "শুদ্ধ পানি", city: "ঢাকা", kw: "water tank cleaning worker service" },
  { s: "packers-movers", bn: "প্যাকার্স অ্যান্ড মুভার্স", en: "Packers & Movers", a: "A2", c: "local-service", t: 2, brand: "নিরাপদ মুভার্স", city: "চট্টগ্রাম", kw: "moving boxes truck relocation service" },
  { s: "solar-installer", bn: "সোলার প্যানেল ইনস্টলার", en: "Solar Panel Installer", a: "A2", c: "local-service", t: 1, brand: "সূর্য শক্তি", city: "রাজশাহী", kw: "solar panels rooftop installation" },
  { s: "ac-fridge-repair", bn: "এসি ও ফ্রিজ সার্ভিসিং", en: "AC & Fridge Repair", a: "A2", c: "local-service", t: 2, brand: "শীতল টেক", city: "ঢাকা", kw: "air conditioner repair technician" },
  { s: "tailor-boutique", bn: "টেইলর ও ব্লাউজ টেইলারিং", en: "Tailor & Blouse Stitching", a: "A2", c: "local-service", t: 3, brand: "মাপের ঘর", city: "সিলেট", kw: "tailor sewing machine fabric measuring" },

  // ── C. Food, hotel, travel ─────────────────────────────────────────────
  { s: "cloud-kitchen-biryani", bn: "ক্লাউড কিচেন (বিরিয়ানি)", en: "Cloud Kitchen (Biryani)", a: "A3", c: "food-travel", t: 1, brand: "ঢাকাই হাঁড়ি", city: "ঢাকা", kw: "biryani rice traditional food" },
  { s: "restaurant-dinein", bn: "রেস্টুরেন্ট (ডাইন-ইন)", en: "Restaurant Dine-in", a: "A3", c: "food-travel", t: 1, brand: "নদীর ধার", city: "সিলেট", kw: "restaurant interior dining table food" },
  { s: "cafe-brand", bn: "ক্যাফে", en: "Café", a: "A3", c: "food-travel", t: 2, brand: "কফি কোণ", city: "ঢাকা", kw: "coffee shop cafe interior latte" },
  { s: "bakery-cake", bn: "বেকারি ও কেক শপ", en: "Bakery & Cake Shop", a: "A3", c: "food-travel", t: 2, brand: "মিষ্টি মুহূর্ত", city: "ঢাকা", kw: "bakery cakes pastry display" },
  { s: "catering-service", bn: "ক্যাটারিং সার্ভিস", en: "Catering Service", a: "A3", c: "food-travel", t: 2, brand: "ভোজ বাড়ি", city: "চট্টগ্রাম", kw: "catering buffet event food service" },
  { s: "pitha-dessert", bn: "পিঠা ও ডেজার্ট ব্র্যান্ড", en: "Pitha & Dessert Brand", a: "A3", c: "food-travel", t: 3, brand: "শীতের পিঠা", city: "ঢাকা", kw: "traditional bengali dessert pitha sweets" },
  { s: "food-delivery", bn: "ফুড ডেলিভারি প্ল্যাটফর্ম", en: "Food Delivery Platform", a: "A3", c: "food-travel", t: 3, brand: "ঘরে খাবার", city: "ঢাকা", kw: "food delivery rider bag city" },
  { s: "hotel-resort", bn: "হোটেল ও রিসোর্ট", en: "Hotel & Resort", a: "A3", c: "food-travel", t: 1, brand: "সবুজ বন রিসোর্ট", city: "কক্সবাজার", kw: "resort hotel pool sea view" },
  { s: "travel-agency", bn: "ট্রাভেল এজেন্সি", en: "Travel Agency", a: "A3", c: "food-travel", t: 2, brand: "পথিক ট্রাভেলস", city: "ঢাকা", kw: "travel agency airport passport tickets" },
  { s: "tour-operator", bn: "ট্যুর অপারেটর (দেশীয়)", en: "Domestic Tour Operator", a: "A3", c: "food-travel", t: 2, brand: "পাহাড় ডাকছে", city: "সিলেট", kw: "bengali hills tea garden travel" },

  // ── D. Education ───────────────────────────────────────────────────────
  { s: "coaching-center", bn: "কোচিং সেন্টার", en: "Coaching Center", a: "A4", c: "education", t: 1, brand: "মেধা কোচিং", city: "ঢাকা", kw: "students classroom coaching study" },
  { s: "school-preschool", bn: "স্কুল ও প্রিস্কুল", en: "School & Preschool", a: "A4", c: "education", t: 2, brand: "ছোট্ট পাঠশালা", city: "সিলেট", kw: "preschool children classroom learning" },
  { s: "online-lms", bn: "অনলাইন LMS প্ল্যাটফর্ম", en: "Online LMS Platform", a: "A4", c: "education", t: 1, brand: "শিখন", city: "ঢাকা", kw: "online learning laptop course video" },
  { s: "language-school", bn: "ভাষা শিক্ষা (IELTS/Spoken)", en: "Language School IELTS", a: "A4", c: "education", t: 2, brand: "ফ্লুয়েন্ট হাউস", city: "ঢাকা", kw: "english language class students books" },
  { s: "it-training", bn: "স্কিল ও আইটি ট্রেনিং", en: "Skill & IT Training", a: "A4", c: "education", t: 2, brand: "স্কিল ব্রিজ", city: "ঢাকা", kw: "coding bootcamp computer lab training" },
  { s: "hifz-madrasa", bn: "হিফজ ও মাদরাসা", en: "Hifz & Madrasa", a: "A4", c: "education", t: 3, brand: "নূরানী হিফজখানা", city: "হবিগঞ্জ", kw: "islamic school quran study children" },
  { s: "driving-school", bn: "ড্রাইভিং স্কুল", en: "Driving School", a: "A4", c: "education", t: 3, brand: "সাবধানে ড্রাইভিং", city: "ঢাকা", kw: "driving school car training instructor" },
  { s: "music-art-school", bn: "মিউজিক ও আর্ট স্কুল", en: "Music & Art School", a: "A4", c: "education", t: 3, brand: "সুরের পাঠশালা", city: "ঢাকা", kw: "music school piano art class kids" },
  { s: "admission-consultancy", bn: "অ্যাডমিশন কনসালট্যান্সি", en: "Admission Consultancy", a: "A4", c: "education", t: 2, brand: "স্বপ্নপথ", city: "ঢাকা", kw: "university campus students admission" },
  { s: "tutor-marketplace", bn: "টিউটর মার্কেটপ্লেস", en: "Tutor Marketplace", a: "A4", c: "education", t: 3, brand: "শিক্ষক খুঁজি", city: "ঢাকা", kw: "tutor teaching student home tuition" },

  // ── E. Health ──────────────────────────────────────────────────────────
  { s: "hospital-multidept", bn: "হাসপাতাল (মাল্টি-ডিপার্টমেন্ট)", en: "Multi-department Hospital", a: "A5", c: "health", t: 1, brand: "আশ্রয় হাসপাতাল", city: "ঢাকা", kw: "hospital building medical staff corridor" },
  { s: "pharmacy-online", bn: "ফার্মেসি (অনলাইন অর্ডার)", en: "Online Pharmacy", a: "A5", c: "health", t: 2, brand: "ঔষধ ঘর", city: "ঢাকা", kw: "pharmacy shelves medicine pharmacist" },
  { s: "physiotherapy", bn: "ফিজিওথেরাপি সেন্টার", en: "Physiotherapy Center", a: "A5", c: "health", t: 2, brand: "চলার প্রত্যয়", city: "সিলেট", kw: "physiotherapy rehabilitation exercise clinic" },
  { s: "diagnostic-lab-report", bn: "ডায়াগনস্টিক ল্যাব (রিপোর্ট পোর্টাল)", en: "Diagnostic Lab Reports", a: "A5", c: "health", t: 1, brand: "পরীক্ষা ল্যাব", city: "চট্টগ্রাম", kw: "lab report microscope scientist" },
  { s: "eye-hospital", bn: "আই হসপিটাল", en: "Eye Hospital", a: "A5", c: "health", t: 3, brand: "দৃষ্টি কেয়ার", city: "ঢাকা", kw: "eye examination ophthalmology clinic" },
  { s: "medical-tourism", bn: "মেডিকেল টুরিজম", en: "Medical Tourism", a: "A5", c: "health", t: 3, brand: "সুস্থ যাত্রা", city: "ঢাকা", kw: "medical travel hospital abroad patient" },
  { s: "health-package", bn: "হেলথ প্যাকেজ ও ইনস্যুরেন্স", en: "Health Packages", a: "A5", c: "health", t: 3, brand: "সুস্থতা প্ল্যান", city: "ঢাকা", kw: "health insurance family doctor" },
  { s: "ambulance-service", bn: "অ্যাম্বুলেন্স সার্ভিস", en: "Ambulance Service", a: "A5", c: "health", t: 3, brand: "জীবন সেবা", city: "ঢাকা", kw: "ambulance emergency medical vehicle" },
  { s: "nutrition-diet", bn: "নিউট্রিশন ও ডায়েট ক্লিনিক", en: "Nutrition & Diet Clinic", a: "A5", c: "health", t: 3, brand: "সুষম", city: "ঢাকা", kw: "healthy food diet nutrition planning" },
  { s: "veterinary-clinic", bn: "ভেটেরিনারি ক্লিনিক", en: "Veterinary Clinic", a: "A5", c: "health", t: 3, brand: "পশু বন্ধু", city: "সিলেট", kw: "veterinary clinic dog pet doctor" },

  // ── F. Real estate & construction ─────────────────────────────────────
  { s: "real-estate-agency", bn: "রিয়েল এস্টেট এজেন্সি", en: "Real Estate Agency", a: "A6", c: "real-estate", t: 1, brand: "নগর বাড়ি", city: "ঢাকা", kw: "apartment building city real estate" },
  { s: "developer-project", bn: "ডেভেলপার প্রজেক্ট শোকেস", en: "Developer Project Showcase", a: "A6", c: "real-estate", t: 1, brand: "সোনার বাংলা হাউজিং", city: "ঢাকা", kw: "modern residential building architecture" },
  { s: "flat-rental", bn: "ফ্ল্যাট ও বাসা ভাড়া", en: "Flat & Home Rental", a: "A6", c: "real-estate", t: 2, brand: "ভাড়া বাজার", city: "ঢাকা", kw: "apartment interior living room rental" },
  { s: "interior-design", bn: "ইন্টেরিয়র ডিজাইন", en: "Interior Design", a: "A6", c: "real-estate", t: 1, brand: "ঘর সাজাই", city: "ঢাকা", kw: "interior design living room modern" },
  { s: "construction-contractor", bn: "কনস্ট্রাকশন কন্ট্রাক্টর", en: "Construction Contractor", a: "A6", c: "real-estate", t: 2, brand: "মজবুত নির্মাণ", city: "চট্টগ্রাম", kw: "construction site building workers crane" },
  { s: "architect-studio", bn: "আর্কিটেক্ট স্টুডিও", en: "Architect Studio", a: "A6", c: "real-estate", t: 3, brand: "রেখা স্থপতি", city: "ঢাকা", kw: "architecture model blueprint studio" },
  { s: "land-plot", bn: "প্লট ও জমি বিক্রয়", en: "Land & Plot Sales", a: "A6", c: "real-estate", t: 2, brand: "সবুজ প্লট", city: "গাজীপুর", kw: "land plot green field development" },
  { s: "mess-hostel", bn: "মেস ও হোস্টেল ম্যানেজমেন্ট", en: "Mess & Hostel Management", a: "A6", c: "real-estate", t: 3, brand: "ছাত্র নিবাস", city: "ঢাকা", kw: "hostel dormitory room students" },
  { s: "green-building", bn: "সোলার ও গ্রিন বিল্ডিং", en: "Green Building Consultancy", a: "A6", c: "real-estate", t: 3, brand: "সবুজ ছাদ", city: "ঢাকা", kw: "green building rooftop garden solar" },
  { s: "home-renovation", bn: "হোম রেনোভেশন", en: "Home Renovation", a: "A6", c: "real-estate", t: 2, brand: "নবঘর", city: "ঢাকা", kw: "home renovation interior work before after" },

  // ── G. Corporate, industry, NGO ───────────────────────────────────────
  { s: "rmg-garments", bn: "RMG ও গার্মেন্টস", en: "RMG & Garments", a: "A7", c: "corporate", t: 1, brand: "প্রান্তিক apparels", city: "গাজীপুর", kw: "garment factory sewing workers textile" },
  { s: "textile-mill", bn: "টেক্সটাইল মিল", en: "Textile Mill", a: "A7", c: "corporate", t: 2, brand: "সূতা মিলস", city: "নারায়ণগঞ্জ", kw: "textile mill fabric rolls industrial" },
  { s: "export-import", bn: "এক্সপোর্ট-ইমপোর্ট কোম্পানি", en: "Export-Import Company", a: "A7", c: "corporate", t: 2, brand: "বাণিজ্য লিংক", city: "চট্টগ্রাম", kw: "shipping container port cargo trade" },
  { s: "logistics-courier", bn: "লজিস্টিকস ও কুরিয়ার", en: "Logistics & Courier", a: "A7", c: "corporate", t: 1, brand: "দ্রুত পথ", city: "ঢাকা", kw: "logistics warehouse delivery van parcel" },
  { s: "manufacturing-power", bn: "ম্যানুফ্যাকচারিং ও পাওয়ার", en: "Manufacturing & Power", a: "A7", c: "corporate", t: 3, brand: "শক্তি উৎপাদন", city: "চট্টগ্রাম", kw: "factory machinery industrial plant" },
  { s: "law-firm", bn: "ল অ্যান্ড কনসালট্যান্সি ফার্ম", en: "Law & Consultancy Firm", a: "A7", c: "corporate", t: 2, brand: "ন্যায় চেম্বার", city: "ঢাকা", kw: "law firm office books legal" },
  { s: "ca-firm", bn: "CA ও অ্যাকাউন্টিং ফার্ম", en: "CA & Accounting Firm", a: "A7", c: "corporate", t: 2, brand: "হিসাব ঘর", city: "ঢাকা", kw: "accounting office calculator documents" },
  { s: "ngo-foundation", bn: "NGO ও ফাউন্ডেশন", en: "NGO & Foundation", a: "A7", c: "corporate", t: 1, brand: "আলো ফাউন্ডেশন", city: "ঢাকা", kw: "ngo volunteers community help charity" },
  { s: "school-board", bn: "স্কুল ও কলেজ বোর্ড", en: "School & College Board", a: "A7", c: "corporate", t: 3, brand: "শিক্ষা পরিষদ", city: "ঢাকা", kw: "school building campus students" },
  { s: "govt-service-portal", bn: "সরকারি সেবা পোর্টাল", en: "Government Service Portal", a: "A7", c: "corporate", t: 3, brand: "নাগরিক সেবা", city: "ঢাকা", kw: "government building office public service" },

  // ── H. Booking & operations systems ───────────────────────────────────
  { s: "doctor-appointment-system", bn: "ডক্টর অ্যাপয়েন্টমেন্ট সিস্টেম", en: "Doctor Appointment System", a: "A8", c: "booking-system", t: 1, brand: "সিরিয়াল বুক", city: "ঢাকা", kw: "doctor appointment schedule clinic" },
  { s: "hotel-booking-engine", bn: "হোটেল বুকিং ইঞ্জিন", en: "Hotel Booking Engine", a: "A8", c: "booking-system", t: 2, brand: "রুম বুক", city: "কক্সবাজার", kw: "hotel room booking reception" },
  { s: "event-hall-booking", bn: "ইভেন্ট ও কনফারেন্স হল", en: "Event & Conference Hall", a: "A8", c: "booking-system", t: 2, brand: "মিলনায়তন", city: "ঢাকা", kw: "conference hall event stage wedding" },
  { s: "salon-spa-booking", bn: "স্যালন ও স্পা বুকিং", en: "Salon & Spa Booking", a: "A8", c: "booking-system", t: 1, brand: "সাজ স্টুডিও", city: "ঢাকা", kw: "salon spa beauty treatment interior" },
  { s: "turf-playground", bn: "টার্ফ ও প্লে-গ্রাউন্ড", en: "Turf & Playground", a: "A8", c: "booking-system", t: 3, brand: "খেলার মাঠ", city: "ঢাকা", kw: "football turf field night lights" },
  { s: "coaching-registration", bn: "কোচিং ব্যাচ রেজিস্ট্রেশন", en: "Coaching Batch Registration", a: "A8", c: "booking-system", t: 2, brand: "ব্যাচ ভর্তি", city: "ঢাকা", kw: "classroom students registration desk" },
  { s: "garage-job-card", bn: "গ্যারেজ ও সার্ভিস জব কার্ড", en: "Garage Service Job Card", a: "A8", c: "booking-system", t: 2, brand: "মোটর কেয়ার", city: "ঢাকা", kw: "car garage mechanic workshop" },
  { s: "rent-a-car", bn: "রেন্ট-এ-কার ও ড্রাইভার", en: "Rent-a-Car & Driver", a: "A8", c: "booking-system", t: 3, brand: "পথ চালক", city: "ঢাকা", kw: "rental car driver road city" },
  { s: "bus-launch-ticketing", bn: "বাস ও লঞ্চ টিকিটিং", en: "Bus & Launch Ticketing", a: "A8", c: "booking-system", t: 3, brand: "সফর টিকিট", city: "ঢাকা", kw: "bus terminal launch river transport" },
  { s: "multi-branch-orders", bn: "মাল্টি-ব্রাঞ্চ অর্ডার ম্যানেজমেন্ট", en: "Multi-branch Order Management", a: "A8", c: "booking-system", t: 1, brand: "শাখা সেলস", city: "ঢাকা", kw: "retail store branches staff counter" },

  // ── I. Software / dashboards ──────────────────────────────────────────
  { s: "crm-lead-pipeline", bn: "CRM ও লিড পাইপলাইন", en: "CRM & Lead Pipeline", a: "A8", c: "software", t: 1, brand: "লিড বোর্ড", city: "ঢাকা", kw: "business team office laptop meeting" },
  { s: "inventory-stock", bn: "ইনভেন্টরি ও স্টক", en: "Inventory & Stock", a: "A8", c: "software", t: 1, brand: "স্টক ঘর", city: "ঢাকা", kw: "warehouse inventory boxes shelves" },
  { s: "sales-accounts-dashboard", bn: "সেলস ও অ্যাকাউন্টস ড্যাশবোর্ড", en: "Sales & Accounts Dashboard", a: "A8", c: "software", t: 2, brand: "হিসাব ড্যাশ", city: "ঢাকা", kw: "finance charts analytics desk" },
  { s: "hr-payroll", bn: "HR ও পে-রোল", en: "HR & Payroll", a: "A8", c: "software", t: 2, brand: "কর্মী সেবা", city: "ঢাকা", kw: "hr office employees payroll documents" },
  { s: "school-management", bn: "স্কুল ম্যানেজমেন্ট সিস্টেম", en: "School Management System", a: "A8", c: "software", t: 2, brand: "শিক্ষা সফট", city: "ঢাকা", kw: "school administration office students" },
  { s: "clinic-erp", bn: "ক্লিনিক ও হাসপাতাল ERP", en: "Clinic & Hospital ERP", a: "A8", c: "software", t: 3, brand: "চিকিৎসা সফট", city: "ঢাকা", kw: "hospital reception medical records" },
  { s: "invoice-vat-billing", bn: "ইনভয়েস ও VAT বিলিং", en: "Invoice & VAT Billing", a: "A8", c: "software", t: 3, brand: "বিল সহজ", city: "ঢাকা", kw: "invoice billing paperwork calculator" },
  { s: "task-project-management", bn: "টাস্ক ও প্রজেক্ট ম্যানেজমেন্ট", en: "Task & Project Management", a: "A8", c: "software", t: 3, brand: "কাজ বোর্ড", city: "ঢাকা", kw: "team planning board sticky notes" },
  { s: "saas-subscription", bn: "সাবস্ক্রিপশন SaaS", en: "Subscription SaaS", a: "A8", c: "software", t: 2, brand: "প্লান বিল", city: "ঢাকা", kw: "saas dashboard laptop analytics" },
  { s: "affiliate-tracking", bn: "অ্যাফিলিয়েট ও রেফারেল ট্র্যাকিং", en: "Affiliate & Referral Tracking", a: "A8", c: "software", t: 3, brand: "রেফার লিংক", city: "ঢাকা", kw: "affiliate marketing analytics laptop" },

  // ── J. Portfolio, content, community ─────────────────────────────────
  { s: "developer-portfolio", bn: "ডেভেলপার পোর্টফোলিও", en: "Developer Portfolio", a: "A9", c: "content", t: 1, brand: "মইন উদ্দিন", city: "হবিগঞ্জ", kw: "developer workspace code laptop" },
  { s: "photographer-portfolio", bn: "ফটোগ্রাফার পোর্টফোলিও", en: "Photographer Portfolio", a: "A9", c: "content", t: 2, brand: "আলো ছবি", city: "ঢাকা", kw: "photographer camera studio portrait" },
  { s: "designer-portfolio", bn: "গ্রাফিক ও ইন্টেরিয়র ডিজাইনার", en: "Designer Portfolio", a: "A9", c: "content", t: 2, brand: "রঙ তুলি", city: "ঢাকা", kw: "graphic designer workspace tools colors" },
  { s: "makeup-bridal", bn: "মেকআপ আর্টিস্ট ও ব্রাইডাল", en: "Makeup Artist & Bridal", a: "A9", c: "content", t: 3, brand: "বধূ সাজ", city: "ঢাকা", kw: "bridal makeup artist wedding" },
  { s: "wedding-planner", bn: "ইভেন্ট ও ওয়েডিং প্ল্যানার", en: "Wedding Planner", a: "A9", c: "content", t: 2, brand: "স্বপ্নের আয়োজন", city: "ঢাকা", kw: "wedding decoration stage event" },
  { s: "news-portal", bn: "নিউজ পোর্টাল", en: "News Portal", a: "A9", c: "content", t: 1, brand: "প্রতিদিন সংবাদ", city: "ঢাকা", kw: "newspaper newsroom journalists camera" },
  { s: "magazine-epaper", bn: "ম্যাগাজিন ও ই-পেপার", en: "Magazine & E-paper", a: "A9", c: "content", t: 2, brand: "চিত্রপট", city: "ঢাকা", kw: "magazine print design layout" },
  { s: "tech-blog", bn: "ব্লগ ও টেক রিভিউ", en: "Tech Blog & Reviews", a: "A9", c: "content", t: 3, brand: "টেক কথা", city: "ঢাকা", kw: "blog writing tech gadgets desk" },
  { s: "community-forum", bn: "কমিউনিটি ও ফোরাম", en: "Community & Forum", a: "A9", c: "content", t: 3, brand: "আড্ডা ঘর", city: "ঢাকা", kw: "people discussion community meetup" },
  { s: "charity-campaign", bn: "চ্যারিটি ও ক্যাম্পেইন", en: "Charity Campaign", a: "A9", c: "content", t: 3, brand: "পাশে আছি", city: "ঢাকা", kw: "charity donation volunteers helping hands" },
];
