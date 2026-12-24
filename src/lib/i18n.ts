export type Lang = "en" | "bn";

export const LANG_STORAGE_KEY = "gb-lang";

/**
 * Static English → Bangla dictionary for the customer-facing interface.
 * Product names / store names come from the catalogue and are left as-is.
 * The DOM translator matches trimmed text nodes and a few form attributes,
 * so server-rendered pages translate without a full i18n rewrite.
 */
export const BN: Record<string, string> = {
  // shell / navigation
  "Home": "হোম",
  "Shop": "শপ",
  "Stores": "স্টোর",
  "Recipes": "রেসিপি",
  "Dashboard": "ড্যাশবোর্ড",
  "Logout": "লগআউট",
  "Login": "লগইন",
  "Register": "রেজিস্টার",
  "Wishlist": "উইশলিস্ট",
  "Saved": "সেভড",
  "Account": "অ্যাকাউন্ট",
  "Cart": "কার্ট",
  "My cart": "আমার কার্ট",
  "My orders": "আমার অর্ডার",
  "My wishlist": "আমার উইশলিস্ট",
  "AI assistant": "এআই সহায়ক",
  "Smart Grocery Marketplace": "স্মার্ট মুদি মার্কেটপ্লেস",
  "GreenBasket home": "গ্রিনবাস্কেট হোম",
  "Search groceries": "মুদি সামগ্রী খুঁজুন",
  "Search rice, fish, mangoes…": "চাল, মাছ, আম খুঁজুন…",
  "Main": "প্রধান মেনু",
  "Mobile": "মোবাইল মেনু",
  "Account menu": "অ্যাকাউন্ট মেনু",
  "Menu": "মেনু",
  "Skip to main content": "মূল বিষয়বস্তুতে যান",

  // footer
  "All products": "সব পণ্য",
  "Special offers": "বিশেষ অফার",
  "Store directory": "স্টোর তালিকা",
  "Track order": "অর্ডার ট্র্যাক করুন",
  "Customer account": "কাস্টমার অ্যাকাউন্ট",
  "Store manager": "স্টোর ম্যানেজার",
  "Admin overview": "অ্যাডমিন ওভারভিউ",
  "Help": "সহায়তা",
  "Why GreenBasket": "কেন গ্রিনবাস্কেট",
  "Delivery areas": "ডেলিভারি এলাকা",
  "A smart grocery marketplace for Dhaka — three neighbourhood stores, one basket.":
    "ঢাকার জন্য একটি স্মার্ট মুদি মার্কেটপ্লেস — তিনটি এলাকার স্টোর, এক ঝুড়ি।",
  "© 2026 GreenBasket · Night market prices, morning delivery":
    "© ২০২৬ গ্রিনবাস্কেট · রাতের বাজার দাম, সকালে ডেলিভারি",

  // hero slider
  "From Dhaka neighbourhood stores, delivered today": "ঢাকার এলাকার স্টোর থেকে, আজই ডেলিভারি",
  "Fresh groceries,": "তাজা মুদি সামগ্রী,",
  "straight from the bazar.": "সরাসরি বাজার থেকে।",
  "Rice, fish, mangoes and daily needs from three neighbourhood stores in Dhanmondi, Uttara and Mirpur. Pay cash on delivery or online.":
    "ধানমন্ডি, উত্তরা ও মিরপুরের তিনটি এলাকার স্টোর থেকে চাল, মাছ, আম ও দৈনন্দিন প্রয়োজনীয় পণ্য। ক্যাশ অন ডেলিভারি বা অনলাইনে পেমেন্ট করুন।",
  "Shop now": "এখনই কিনুন",
  "Today's offers": "আজকের অফার",
  "Checked at dawn, weighed honestly": "ভোরে বাছাই, সৎ ওজনে",
  "Today's catch,": "আজকের তাজা মাছ,",
  "still glistening.": "এখনও ঝকঝকে।",
  "Live rui and rohu, seasonal fruit and leafy greens arrive each morning. Stock counts on every card are the real shelf counts.":
    "রুই-রোহু, মৌসুমি ফল ও শাক প্রতিদিন সকালে আসে। প্রতিটি কার্ডের স্টক সংখ্যা আসল দোকানের হিসাব।",
  "How it works": "কীভাবে কাজ করে",
  "Bazar prices, no haggling needed": "বাজারের দাম, দরদামের দরকার নেই",
  "Fair prices,": "ন্যায্য দাম,",
  "zero bargaining.": "দরদাম ছাড়াই।",
  "Discounts are shown struck-through on the card, delivery fees before you pay, and the rider takes cash at your door.":
    "ডিসকাউন্ট কার্ডে কাটা দাগে দেখা যায়, ডেলিভারি ফি পেমেন্টের আগেই জানা যায়, আর রাইডার দরজায় ক্যাশ নেন।",
  "Hero slides": "হিরো স্লাইড",

  // home sections
  "Today's board": "আজকের বোর্ড",
  "See all →": "সব দেখুন →",
  "3 stores": "৩টি স্টোর",
  "Dhanmondi · Uttara · Mirpur": "ধানমন্ডি · উত্তরা · মিরপুর",
  "Fresh daily": "প্রতিদিন তাজা",
  "stock shown live": "লাইভ স্টক",
  "Cash on delivery": "ক্যাশ অন ডেলিভারি",
  "or pay online": "বা অনলাইনে পেমেন্ট",
  "Today's special offers": "আজকের বিশেষ অফার",
  "Fresh on the board": "বোর্ডে তাজা পণ্য",
  "See all in the shop →": "শপে সব দেখুন →",
  "The catalogue is not loading right now.": "ক্যাটালগ এখন লোড হচ্ছে না।",
  "You can still": "আপনি এখনও",
  "open the shop": "শপ খুলুন",
  "and try again.": "এবং আবার চেষ্টা করুন।",
  "Live shelf counts": "লাইভ স্টক হিসাব",
  "Stock on every card is the store's real count — if it says 5 left, there are 5 left.":
    "প্রতিটি কার্ডের স্টক দোকানের আসল হিসাব — ৫টি বাকি লেখা থাকলে সত্যিই ৫টি বাকি।",
  "Honest bazar prices": "সৎ বাজারের দাম",
  "Discounts struck through, delivery fees shown before you pay, totals frozen at order.":
    "ডিসকাউন্ট কাটা দাগে, পেমেন্টের আগেই ডেলিভারি ফি, অর্ডারের সময় মোট টাকা নির্ধারিত।",
  "Same-day, your area": "একই দিনে, আপনার এলাকায়",
  "Neighbourhood stores deliver to Dhanmondi, Uttara and Mirpur the same day you order.":
    "এলাকার স্টোরগুলো ধানমন্ডি, উত্তরা ও মিরপুরে অর্ডারের দিনই ডেলিভারি দেয়।",
  "Secure payment": "নিরাপদ পেমেন্ট",
  "Pay by card through secure checkout or cash at your door — cancel free before dispatch.":
    "নিরাপদ চেকআউটে কার্ডে পেমেন্ট করুন বা দরজায় ক্যাশ দিন — পাঠানোর আগে বিনামূল্যে বাতিল।",
  "Shop your store →": "আপনার স্টোর থেকে কিনুন →",
  "Dhanmondi": "ধানমন্ডি",
  "GreenBasket Fresh Point — morning fish, rooftop herbs and daily needs.":
    "গ্রিনবাস্কেট ফ্রেশ পয়েন্ট — সকালের মাছ, ছাদে ফলানো শাক ও দৈনন্দিন পণ্য।",
  "Uttara": "উত্তরা",
  "North-end staples: rice, lentils, oil and family packs at bazar rates.":
    "উত্তর প্রান্তের রেশন: চাল, ডাল, তেল ও ফ্যামিলি প্যাক বাজারের দামে।",
  "Mirpur": "মিরপুর",
  "West-side fresh greens, fruit and evening tiffin essentials.":
    "পশ্চিম প্রান্তের তাজা শাক, ফল ও বিকেলের নাস্তার পণ্য।",
  "1 · Pick from the board": "১ · বোর্ড থেকে বেছে নিন",
  "Search, filter by store or price, and compare fresh stock across the bazar.":
    "সার্চ করুন, স্টোর বা দাম অনুযায়ী ফিল্টার করুন এবং বাজারের তাজা স্টক তুলনা করুন।",
  "2 · Fill your basket": "২ · ঝুড়ি ভরুন",
  "One basket can mix stores; delivery and totals are shown before you pay.":
    "এক ঝুড়িতে একাধিক স্টোরের পণ্য নেওয়া যায়; পেমেন্টের আগেই ডেলিভারি ও মোট দেখানো হয়।",
  "3 · Delivered today": "৩ · আজই ডেলিভারি",
  "Cash on delivery or online payment, with order tracking until it reaches you.":
    "ক্যাশ অন ডেলিভারি বা অনলাইন পেমেন্ট, পণ্য পৌঁছানো পর্যন্ত অর্ডার ট্র্যাকিং।",

  // product card / shop
  "In stock": "স্টকে আছে",
  "Out of stock": "স্টক শেষ",
  "Add": "যোগ করুন",
  "Adding…": "যোগ হচ্ছে…",
  "Add to cart": "কার্টে যোগ করুন",
  "Details": "বিস্তারিত",
  "Remove": "মুছুন",
  "Stock limit": "স্টক সীমা",
  "Fresh from the bazar board": "বাজারের বোর্ড থেকে তাজা",
  "Shop groceries": "মুদি সামগ্রী কিনুন",
  "No products match right now.": "এই মুহূর্তে কোনো পণ্য মেলেনি।",
  "No groceries match": "কোনো মুদি সামগ্রী মেলেনি",
  "Nothing on the board for that combination. Try a wider price range or another store.":
    "এই সমন্বয়ে বোর্ডে কিছু নেই। দামের সীমা বাড়ান বা অন্য স্টোর দেখুন।",
  "Clear filters": "ফিল্টার মুছুন",
  "Clear all filters": "সব ফিল্টার মুছুন",
  "Clear all": "সব মুছুন",
  "Search": "খুঁজুন",
  "Search rice, milk, dal, mango…": "চাল, দুধ, ডাল, আম খুঁজুন…",
  "Category": "ক্যাটাগরি",
  "All categories": "সব ক্যাটাগরি",
  "Store": "স্টোর",
  "All stores": "সব স্টোর",
  "Min price (৳)": "সর্বনিম্ন দাম (৳)",
  "Max price (৳)": "সর্বোচ্চ দাম (৳)",
  "Rating": "রেটিং",
  "Any rating": "যেকোনো রেটিং",
  "3★ & up": "৩★ ও বেশি",
  "4★ & up": "৪★ ও বেশি",
  "4.5★ & up": "৪.৫★ ও বেশি",
  "Sort by": "সাজান",
  "Featured": "ফিচার্ড",
  "Newest": "নতুন",
  "Price: low to high": "দাম: কম থেকে বেশি",
  "Price: high to low": "দাম: বেশি থেকে কম",
  "Top rated": "সর্বোচ্চ রেটিং",
  "In stock only": "শুধু স্টকে থাকা",
  "Apply filters": "ফিল্টার প্রয়োগ করুন",
  "The shop could not load.": "শপ লোড হয়নি।",
  "The catalogue API may be waking up.": "ক্যাটালগ এপিআই সম্ভবত চালু হচ্ছে।",
  "Try again": "আবার চেষ্টা করুন",

  // cart / checkout
  "Your cart": "আপনার কার্ট",
  "Your basket is empty": "আপনার ঝুড়ি খালি",
  "Fill it with fresh groceries from the bazar board.":
    "বাজারের বোর্ড থেকে তাজা মুদি সামগ্রী দিয়ে ভরুন।",
  "Start shopping": "কেনাকাটা শুরু করুন",
  "Summary": "সারাংশ",
  "Order summary": "অর্ডার সারাংশ",
  "Total quantity": "মোট পরিমাণ",
  "Subtotal": "সাবটোটাল",
  "Discount": "ডিসকাউন্ট",
  "Delivery": "ডেলিভারি",
  "Total": "মোট",
  "Add more items": "আরও পণ্য যোগ করুন",
  "Clear cart": "কার্ট খালি করুন",
  "Clearing…": "খালি হচ্ছে…",
  "Coupon code": "কুপন কোড",
  "Coupon code (optional)": "কুপন কোড (ঐচ্ছিক)",
  "Apply": "প্রয়োগ করুন",
  "Update": "হালনাগাদ",
  "Checking…": "যাচাই হচ্ছে…",
  "Visit store →": "স্টোর দেখুন →",
  "Price updated since you added it.": "যোগ করার পর দাম বদলেছে।",
  "Not available right now": "এখন পাওয়া যাচ্ছে না",
  "Proceed to checkout": "চেকআউটে যান",
  "Checkout": "চেকআউট",
  "Almost at your door": "প্রায় আপনার দরজায়",
  "Where should we deliver? You pay the rider when it arrives.":
    "কোথায় ডেলিভারি দেব? পৌঁছালে রাইডারকে টাকা দেবেন।",
  "Delivery address": "ডেলিভারি ঠিকানা",
  "Full name": "পুরো নাম",
  "Phone": "ফোন",
  "Full address": "সম্পূর্ণ ঠিকানা",
  "Notes (optional)": "নোট (ঐচ্ছিক)",
  "House, road, area, Dhaka…": "বাড়ি, রোড, এলাকা, ঢাকা…",
  "Delivery instructions, landmark…": "ডেলিভারি নির্দেশনা, ল্যান্ডমার্ক…",
  "Delivery slot": "ডেলিভারি সময়",
  "Delivery window (optional)": "ডেলিভারি সময়সীমা (ঐচ্ছিক)",
  "Automatic — earliest window for every store": "স্বয়ংক্রিয় — প্রতিটি স্টোরের সবচেয়ে দ্রুত সময়",
  "Payment": "পেমেন্ট",
  "Pay the rider when your groceries arrive.": "মুদি পৌঁছালে রাইডারকে টাকা দিন।",
  "Online payment": "অনলাইন পেমেন্ট",
  "Card via Stripe secure checkout. You will be redirected to pay.":
    "স্ট্রাইপ নিরাপদ চেকআউটে কার্ড। পেমেন্টের জন্য আপনাকে রিডাইরেক্ট করা হবে।",
  "Placing your order…": "অর্ডার দেওয়া হচ্ছে…",

  // auth
  "Welcome back": "আবার স্বাগতম",
  "Sign in to shop, track orders and manage your store.":
    "কেনাকাটা, অর্ডার ট্র্যাক ও স্টোর পরিচালনার জন্য সাইন ইন করুন।",
  "Google creates a customer account by default.": "গুগল দিয়ে ডিফল্টভাবে কাস্টমার অ্যাকাউন্ট তৈরি হয়।",
  "Email": "ইমেইল",
  "Password": "পাসওয়ার্ড",
  "Remember me": "আমাকে মনে রাখুন",
  "Forgot password?": "পাসওয়ার্ড ভুলে গেছেন?",
  "New to GreenBasket?": "গ্রিনবাস্কেটে নতুন?",
  "Create an account": "অ্যাকাউন্ট তৈরি করুন",
  "Create your account": "আপনার অ্যাকাউন্ট তৈরি করুন",
  "Shop as a customer, or open a storefront as a manager.":
    "কাস্টমার হিসেবে কিনুন, অথবা ম্যানেজার হিসেবে স্টোর চালু করুন।",
  "Name": "নাম",
  "Your full name": "আপনার পুরো নাম",
  "Photo URL": "ছবির লিংক",
  "(optional)": "(ঐচ্ছিক)",
  "At least 6 characters": "কমপক্ষে ৬ অক্ষর",
  "One uppercase letter (A–Z)": "একটি বড় হাতের অক্ষর (A–Z)",
  "One lowercase letter (a–z)": "একটি ছোট হাতের অক্ষর (a–z)",
  "I am registering as": "আমি নিবন্ধন করছি",
  "Already have an account?": "ইতিমধ্যে অ্যাকাউন্ট আছে?",
  "Creating account…": "অ্যাকাউন্ট তৈরি হচ্ছে…",
  "Signing in…": "সাইন ইন হচ্ছে…",
  "Loading…": "লোড হচ্ছে…",

  // orders / pages
  "Your orders": "আপনার অর্ডার",
  "Online": "অনলাইন",
  "Order pages": "অর্ডার পৃষ্ঠা",
  "Back to shop": "শপে ফিরুন",

  // product names (catalogue)
  "Alphonso Mangoes": "আলফনসো আম",
  "Aromatic Rice": "সুগন্ধি চাল",
  "Artisan Sourdough Loaf": "আর্টিজান সাওয়ার্ডো রুটি",
  "Ash Gourd": "চালকুমড়া",
  "Bay Leaves": "তেজপাতা",
  "Beef Mince Keema": "গরুর কিমা",
  "Beef Premium Cut": "প্রিমিয়াম গরুর মাংস",
  "Bitter Gourd": "করলা",
  "Black Cumin": "কালোজিরা",
  "Black Grapes": "কালো আঙুর",
  "Black Pepper": "গোলমরিচ",
  "Bottle Gourd": "লাউ",
  "Broiler Chicken": "ব্রয়লার মুরগি",
  "Brown Eggs": "ব্রাউন ডিম",
  "Butter": "মাখন",
  "Butter Catfish": "পাবদা মাছ",
  "Butter Cookies": "বাটার কুকিজ",
  "Butter Croissant": "বাটার ক্রোয়াঁ",
  "Cabbage": "বাঁধাকপি",
  "Cardamom": "এলাচ",
  "Carrot": "গাজর",
  "Cauliflower": "ফুলকপি",
  "Cheddar Cheese": "চেডার চিজ",
  "Chicken Breast": "মুরগির বুকের মাংস",
  "Chicken Meatballs": "মুরগির মিটবল",
  "Chickpeas Chola": "ছোলা",
  "Chilli Garlic Noodles": "চিলি গার্লিক নুডলস",
  "Chocolate Cake": "চকলেট কেক",
  "Chocolate Cream Biscuits": "চকলেট ক্রিম বিস্কুট",
  "Cinnamon": "দারুচিনি",
  "Climbing Perch Fish": "কৈ মাছ",
  "Coarse Rice": "মোটা চাল",
  "Cola Soft Drink": "কোলা সফট ড্রিংক",
  "Cold Brew Coffee": "কোল্ড ব্রু কফি",
  "Condensed Milk": "কনডেন্সড মিল্ক",
  "Cooking Bananas": "রান্নার কাঁচা কলা",
  "Coriander Powder": "ধনিয়া গুঁড়া",
  "Country Bread Loaf": "কান্ট্রি ব্রেড লোফ",
  "Cucumber": "শসা",
  "Cumin Powder": "জিরা গুঁড়া",
  "Dried Red Chili": "শুকনো লাল মরিচ",
  "Dry Fruit Cake": "ড্রাই ফ্রুট কেক",
  "Duck Eggs": "হাঁসের ডিম",
  "Duck Meat": "হাঁসের মাংস",
  "Farm Fresh Eggs": "ফার্ম ফ্রেশ ডিম",
  "Fine Rice": "সরু চাল",
  "Fish Fingers": "ফিশ ফিঙ্গার",
  "Flat Beans": "শিম",
  "Flattened Rice": "চিড়া",
  "Free-Range Chicken": "ফ্রি-রেঞ্জ মুরগি",
  "Fresh Oranges": "তাজা কমলা",
  "Fresh Potato": "তাজা আলু",
  "Fresh Spinach Bunch": "তাজা পালং শাকের আঁটি",
  "Fresh Tomatoes": "তাজা টমেটো",
  "Frozen Mixed Vegetables": "ফ্রোজেন মিক্সড সবজি",
  "Frozen Paratha": "ফ্রোজেন পরোটা",
  "Frozen Peas": "ফ্রোজেন মটরশুঁটি",
  "Frozen Shrimp Cleaned": "ফ্রোজেন পরিষ্কার চিংড়ি",
  "Fuji Apple": "ফুজি আপেল",
  "Full Cream Milk": "ফুল ক্রিম দুধ",
  "Garam Masala": "গরম মসলা",
  "Garlic": "রসুন",
  "Giant Freshwater Prawn": "গলদা চিংড়ি",
  "Giant Tiger Prawn": "বাগদা চিংড়ি",
  "Ginger": "আদা",
  "Glucose Biscuits": "গ্লুকোজ বিস্কুট",
  "Golden Mango": "সোনালি আম",
  "Gram Flour": "বেসন",
  "Greek Yogurt": "গ্রিক ইয়োগার্ট",
  "Green Chilies": "কাঁচা মরিচ",
  "Green Grapes": "সবুজ আঙুর",
  "Green Mango": "কাঁচা আম",
  "Green Papaya": "কাঁচা পেঁপে",
  "Guava": "পেয়ারা",
  "Instant Noodles Family Pack": "ইনস্ট্যান্ট নুডলস ফ্যামিলি প্যাক",
  "Iodised Salt": "আয়োডিনযুক্ত লবণ",
  "Jackfruit": "কাঁঠাল",
  "Katla Fish": "কাতলা মাছ",
  "Khesari Dal": "খেসারি ডাল",
  "Kulfi Ice Cream": "কুলফি আইসক্রিম",
  "Large Ripe Bananas": "বড় পাকা কলা",
  "Lemon": "লেবু",
  "Lemon Drink": "লেবুর শরবত",
  "Live Rohu Fish": "জীবন্ত রুই মাছ",
  "Long Brinjal": "লম্বা বেগুন",
  "Malta Orange": "মাল্টা",
  "Mango Ice Cream": "ম্যাংগো আইসক্রিম",
  "Mango Juice": "আমের জুস",
  "Milk Bread": "মিল্ক ব্রেড",
  "Milk Powder": "গুঁড়া দুধ",
  "Mixed Seasonal Vegetables": "মিশ্র মৌসুমি সবজি",
  "Mung Dal": "মুগ ডাল",
  "Mustard Oil": "সরিষার তেল",
  "Mutton Khashi": "খাসির মাংস",
  "Okra": "ঢেঁড়স",
  "Old Dhaka Flaky Bread": "পুরান ঢাকার বাখরখানি",
  "Orange Juice": "কমলার জুস",
  "Padma Hilsha Fish": "পদ্মার ইলিশ মাছ",
  "Paneer": "পনির",
  "Pangas Fish": "পাঙাশ মাছ",
  "Pointed Gourd": "পটল",
  "Potato Chips": "আলুর চিপস",
  "Premium Basmati Rice": "প্রিমিয়াম বাসমতি চাল",
  "Premium Pure Ghee": "প্রিমিয়াম খাঁটি ঘি",
  "Puffed Rice": "মুড়ি",
  "Radish": "মুলা",
  "Red Lentils (Masoor Dal)": "মসুর ডাল",
  "Red Onion": "লাল পেঁয়াজ",
  "Red Spinach": "লাল শাক",
  "Refined Flour": "ময়দা",
  "Ridge Gourd": "ঝিঙে",
  "Ripe Bananas": "পাকা কলা",
  "Ripe Papaya": "পাকা পেঁপে",
  "Round Brinjal": "গোল বেগুন",
  "Salted Peanuts": "লবণাক্ত চিনাবাদাম",
  "Semolina": "সুজি",
  "Silver Carp Fish": "সিলভার কার্প মাছ",
  "Small Prawns Mix": "ছোট চিংড়ির মিশ্রণ",
  "Snake Gourd": "চিচিঙ্গা",
  "Sona Masuri Rice": "সোনা মাসুরি চাল",
  "Sonali Chicken": "সোনালি মুরগি",
  "Soybean Oil": "সয়াবিন তেল",
  "Spiced Snack Mix": "ঝাল-মশলা নাস্তা মিক্স",
  "Spinach": "পালং শাক",
  "Sponge Gourd": "ধুন্দল",
  "Stinging Catfish": "শিং মাছ",
  "Sugar": "চিনি",
  "Sweet Mango": "মিষ্টি আম",
  "Sweet Pumpkin": "মিষ্টি কুমড়া",
  "Sweet Small Bananas": "মিষ্টি ছোট কলা",
  "Sweet Yogurt": "মিষ্টি দই",
  "Tea Bags": "টি ব্যাগ",
  "Tilapia Fish": "তেলাপিয়া মাছ",
  "Turmeric Powder": "হলুদ গুঁড়া",
  "Vanilla Ice Cream": "ভ্যানিলা আইসক্রিম",
  "Vermicelli": "সেমাই",
  "Watermelon (Whole)": "তরমুজ (আস্ত)",
  "Whole Wheat Atta": "হোল হুইট আটা",

  // full-site interface strings
  "Account details": "অ্যাকাউন্টের তথ্য",
  "Action": "অ্যাকশন",
  "Actions": "অ্যাকশন",
  "Active": "সক্রিয়",
  "Inactive": "নিষ্ক্রিয়",
  "Add a category": "ক্যাটাগরি যোগ করুন",
  "Add a product": "পণ্য যোগ করুন",
  "Add all to basket": "সব ঝুড়িতে যোগ করুন",
  "Add all ingredients": "সব উপাদান যোগ করুন",
  "Add usual basket": "সাধারণ ঝুড়ি যোগ করুন",
  "Address": "ঠিকানা",
  "Admin": "অ্যাডমিন",
  "Admin profile": "অ্যাডমিন প্রোফাইল",
  "All": "সব",
  "All orders": "সব অর্ডার",
  "All orders →": "সব অর্ডার →",
  "All payment statuses": "সব পেমেন্ট স্ট্যাটাস",
  "All statuses": "সব স্ট্যাটাস",
  "Amount": "পরিমাণ",
  "Amount (৳)": "পরিমাণ (৳)",
  "Answers from the live catalogue": "লাইভ ক্যাটালগ থেকে উত্তর",
  "Archived": "আর্কাইভ করা",
  "Area": "এলাকা",
  "Ask an administrator to assign you a store before you": "পণ্য বা অর্ডার পরিচালনার আগে অ্যাডমিনকে আপনার স্টোর বরাদ্দ করতে বলুন",
  "can manage products or orders.": "যাতে আপনি পণ্য বা অর্ডার পরিচালনা করতে পারেন।",
  "Ask the bazar": "বাজারে জিজ্ঞাসা করুন",
  "Assign store manager": "স্টোর ম্যানেজার নিয়োগ করুন",
  "Assistant is thinking": "সহায়ক ভাবছে",
  "Available": "উপলব্ধ",
  "Back home": "হোমে ফিরুন",
  "Back to home": "হোমে ফিরুন",
  "Back to login": "লগইনে ফিরুন",
  "Breadcrumb": "ব্রেডক্রাম্ব",
  "Buy again": "আবার কিনুন",
  "Cancel": "বাতিল",
  "Cancelled": "বাতিল হয়েছে",
  "Cart items": "কার্টের পণ্য",
  "Categories": "ক্যাটাগরি",
  "Checking the board…": "বোর্ড দেখা হচ্ছে…",
  "Checking your orders…": "আপনার অর্ডার দেখা হচ্ছে…",
  "Checkout could not load.": "চেকআউট লোড হয়নি।",
  "Choose a category": "ক্যাটাগরি বেছে নিন",
  "Choose a password you have not used before.": "আগে ব্যবহার করেননি এমন পাসওয়ার্ড বেছে নিন।",
  "Clear": "মুছুন",
  "Clear search": "সার্চ মুছুন",
  "Close chat": "চ্যাট বন্ধ করুন",
  "Code": "কোড",
  "Comment (optional)": "মন্তব্য (ঐচ্ছিক)",
  "Completed": "সম্পন্ন",
  "Completed orders": "সম্পন্ন অর্ডার",
  "Confirming with the payment gateway…": "পেমেন্ট গেটওয়ের সাথে নিশ্চিত করা হচ্ছে…",
  "Contact": "যোগাযোগ",
  "Conversation": "কথোপকথন",
  "Coupons": "কুপন",
  "Curated meals": "বাছাই করা রেসিপি",
  "Customer": "কাস্টমার",
  "Date": "তারিখ",
  "Deactivate": "নিষ্ক্রিয় করুন",
  "Delete": "মুছুন",
  "Delivered orders": "ডেলিভারি হওয়া অর্ডার",
  "Delivery fee (৳)": "ডেলিভারি ফি (৳)",
  "Description": "বর্ণনা",
  "Discount price (৳)": "ছাড়ের দাম (৳)",
  "Edit": "এডিট",
  "Ends": "শেষ",
  "Ends at": "শেষ সময়",
  "Enter your account email and we will send a link to set a new password.": "আপনার অ্যাকাউন্টের ইমেইল দিন, নতুন পাসওয়ার্ড সেট করার লিংক পাঠাব।",
  "Every order, split by the store that packed it.": "প্রতিটি অর্ডার, যে স্টোর প্যাক করেছে সেই অনুযায়ী ভাগ করা।",
  "Everything else in the shop still works.": "দোকানের বাকি সবকিছু এখনও কাজ করছে।",
  "Filter": "ফিল্টার",
  "Filter by payment status": "পেমেন্ট স্ট্যাটাস অনুযায়ী ফিল্টার",
  "Filter by status": "স্ট্যাটাস অনুযায়ী ফিল্টার",
  "Filter in shop →": "দোকানে ফিল্টার করুন →",
  "Flat amount off": "নির্দিষ্ট টাকা ছাড়",
  "Forgot your password?": "পাসওয়ার্ড ভুলে গেছেন?",
  "Free delivery over (৳)": "এই টাকার বেশি অর্ডারে ফ্রি ডেলিভারি (৳)",
  "Gateway": "গেটওয়ে",
  "Google": "গুগল",
  "GreenBasket — Smart Grocery Marketplace. Last updated: 21 December 2026.": "গ্রিনবাস্কেট — স্মার্ট মুদি মার্কেটপ্লেস। সর্বশেষ হালনাগাদ: ২১ ডিসেম্বর ২০২৬।",
  "GreenBasket dashboard": "গ্রিনবাস্কেট ড্যাশবোর্ড",
  "Grocery assistant": "মুদি সহায়ক",
  "Grocery assistant chat": "মুদি সহায়ক চ্যাট",
  "Hide assistant button": "সহায়ক বোতাম লুকান",
  "History": "ইতিহাস",
  "How was the quality and freshness?": "গুণ ও সতেজতা কেমন ছিল?",
  "Image URL": "ছবির লিংক",
  "Incoming orders": "আসা অর্ডার",
  "Items": "পণ্যসমূহ",
  "Keep me signed in": "আমাকে সাইন ইন রাখুন",
  "Keep shopping": "কেনাকাটা চালিয়ে যান",
  "Limits": "সীমা",
  "List name": "লিস্টের নাম",
  "Loading": "লোড হচ্ছে",
  "Loading GreenBasket": "গ্রিনবাস্কেট লোড হচ্ছে",
  "Loading checkout": "চেকআউট লোড হচ্ছে",
  "Loading dashboard": "ড্যাশবোর্ড লোড হচ্ছে",
  "Loading the shop": "দোকান লোড হচ্ছে",
  "Loading your cart": "আপনার কার্ট লোড হচ্ছে",
  "Loading your orders": "আপনার অর্ডার লোড হচ্ছে",
  "Low stock": "কম স্টক",
  "Low stock alert at": "কম স্টকের সতর্কতা",
  "Manage store →": "স্টোর পরিচালনা করুন →",
  "Manager": "ম্যানেজার",
  "Manager pages": "ম্যানেজার পৃষ্ঠা",
  "Manager profile": "ম্যানেজার প্রোফাইল",
  "Marketplace at a glance": "এক নজরে মার্কেটপ্লেস",
  "Max discount cap (৳)": "সর্বোচ্চ ছাড়ের সীমা (৳)",
  "Method": "পদ্ধতি",
  "Min spend": "সর্বনিম্ন খরচ",
  "Minimum spend (৳)": "সর্বনিম্ন খরচ (৳)",
  "Move to": "সরান",
  "My products": "আমার পণ্য",
  "My store": "আমার স্টোর",
  "Name or email…": "নাম বা ইমেইল…",
  "New chat": "নতুন চ্যাট",
  "New coupon": "নতুন কুপন",
  "New password": "নতুন পাসওয়ার্ড",
  "New store": "নতুন স্টোর",
  "Next →": "পরবর্তী →",
  "No coupons yet.": "এখনো কোনো কুপন নেই।",
  "No delivery details on this order.": "এই অর্ডারে ডেলিভারির তথ্য নেই।",
  "No end": "শেষ নেই",
  "No further steps": "আর কোনো ধাপ নেই",
  "No manager yet": "এখনো ম্যানেজার নেই",
  "No orders for this store yet. New orders will appear here.": "এই স্টোরে এখনো কোনো অর্ডার নেই। নতুন অর্ডার এখানে দেখা যাবে।",
  "No orders in the marketplace yet.": "মার্কেটপ্লেসে এখনো কোনো অর্ডার নেই।",
  "No orders match this filter.": "এই ফিল্টারে কোনো অর্ডার মেলেনি।",
  "No orders match. New orders from your store appear here.": "কোনো অর্ডার মেলেনি। আপনার স্টোরের নতুন অর্ডার এখানে দেখা যাবে।",
  "No orders yet": "এখনো কোনো অর্ডার নেই",
  "No orders yet.": "এখনো কোনো অর্ডার নেই।",
  "No products are listed from this store right now — check back after the morning delivery.": "এই স্টোর থেকে এই মুহূর্তে কোনো পণ্য নেই — সকালের ডেলিভারির পর আবার দেখুন।",
  "No reviews yet — buyers who order this product can be the first to rate it.": "এখনো কোনো রিভিউ নেই — এই পণ্য কেনা ক্রেতারাই প্রথম রেটিং দিতে পারবেন।",
  "No store assigned yet.": "এখনো কোনো স্টোর বরাদ্দ নেই।",
  "No store is assigned to your account yet. Ask an administrator to assign one.": "আপনার অ্যাকাউন্টে এখনো কোনো স্টোর বরাদ্দ নেই। অ্যাডমিনকে বরাদ্দ করতে বলুন।",
  "No store managers found.": "কোনো স্টোর ম্যানেজার পাওয়া যায়নি।",
  "No stores yet. Create the first one.": "এখনো কোনো স্টোর নেই। প্রথমটি তৈরি করুন।",
  "Normal User": "সাধারণ ব্যবহারকারী",
  "Nothing saved yet": "এখনো কিছু সেভ করা হয়নি",
  "Opening the bazar…": "বাজার খুলছে…",
  "Order": "অর্ডার",
  "Order number or customer…": "অর্ডার নম্বর বা কাস্টমার…",
  "Order this product first — reviews are tied to a real purchase so they stay trustworthy.": "আগে এই পণ্যটি অর্ডার করুন — রিভিউ আসল ক্রয়ের সাথে যুক্ত থাকে, তাই বিশ্বাসযোগ্য থাকে।",
  "Orders by outcome": "ফলাফল অনুযায়ী অর্ডার",
  "Our stores": "আমাদের স্টোর",
  "Paid at": "পরিশোধের সময়",
  "Payment status": "পেমেন্ট স্ট্যাটাস",
  "Payment transactions": "পেমেন্ট লেনদেন",
  "Payments": "পেমেন্ট",
  "Pending": "অপেক্ষমাণ",
  "Pending orders": "অপেক্ষমাণ অর্ডার",
  "Per-user limit": "প্রতি ব্যবহারকারীর সীমা",
  "Percent (%)": "শতাংশ (%)",
  "Percent off": "শতাংশ ছাড়",
  "Price": "দাম",
  "Price (৳)": "দাম (৳)",
  "Privacy Policy": "গোপনীয়তা নীতি",
  "Product": "পণ্য",
  "Product name": "পণ্যের নাম",
  "Product pages": "পণ্যের পৃষ্ঠা",
  "Product preview": "পণ্যের প্রিভিউ",
  "Products": "পণ্য",
  "Promise": "প্রতিশ্রুতি",
  "Recent orders": "সাম্প্রতিক অর্ডার",
  "Recommended products": "প্রস্তাবিত পণ্য",
  "Remembered it?": "মনে পড়েছে?",
  "Request a new link": "নতুন লিংক চান",
  "Retention and your choices": "তথ্য রাখা ও আপনার পছন্দ",
  "Reusable baskets for your weekly shop — rebuild any list at current prices and stock.": "সাপ্তাহিক কেনাকাটার জন্য পুনর্ব্যবহারযোগ্য ঝুড়ি — বর্তমান দাম ও স্টকে যেকোনো লিস্ট আবার তৈরি করুন।",
  "SSLCommerz": "এসএসএলকমার্স",
  "Save": "সেভ করুন",
  "Save your current basket": "আপনার বর্তমান ঝুড়ি সেভ করুন",
  "Saved bazar lists": "সেভ করা বাজার লিস্ট",
  "Search managers": "ম্যানেজার খুঁজুন",
  "Search my products": "আমার পণ্য খুঁজুন",
  "Search orders": "অর্ডার খুঁজুন",
  "Search your products…": "আপনার পণ্য খুঁজুন…",
  "See everything from this store →": "এই স্টোরের সবকিছু দেখুন →",
  "Selling now": "এখন বিক্রি হচ্ছে",
  "Set a new password": "নতুন পাসওয়ার্ড সেট করুন",
  "Shop pages": "দোকানের পৃষ্ঠা",
  "Shoppable recipes": "শপিং রেসিপি",
  "Shopping data": "কেনাকাটার তথ্য",
  "Sign in as a customer": "কাস্টমার হিসেবে সাইন ইন করুন",
  "Slug": "স্লাগ",
  "Something slipped at the bazar": "বাজারে কিছু একটা গোলমাল হয়েছে",
  "Sort order": "সাজানোর ক্রম",
  "Serves": "পরিবেশন",
  "Start with one of these, or ask your own question:": "এগুলোর একটি দিয়ে শুরু করুন, বা নিজের প্রশ্ন করুন:",
  "Starts at": "শুরু সময়",
  "Status": "স্ট্যাটাস",
  "Stock": "স্টক",
  "Stock health": "স্টকের অবস্থা",
  "Stock quantity": "স্টকের পরিমাণ",
  "Store Manager": "স্টোর ম্যানেজার",
  "Store managers": "স্টোর ম্যানেজার",
  "Store name": "স্টোরের নাম",
  "Store:": "স্টোর:",
  "Tags": "ট্যাগ",
  "Tap the heart on any product and it will wait for you here.": "যেকোনো পণ্যে হার্ট আইকনে চাপুন, সেটি এখানে আপনার জন্য অপেক্ষা করবে।",
  "Technical data": "প্রযুক্তিগত তথ্য",
  "The assistant is not configured on the server yet.": "সার্ভারে সহায়ক এখনো কনফিগার করা হয়নি।",
  "The assistant service could not be reached.": "সহায়ক সার্ভিসে পৌঁছানো যায়নি।",
  "The page you asked for is not on this shelf.": "আপনি যে পৃষ্ঠা খুঁজছেন তা এই তাকে নেই।",
  "The same window is used for every store in your basket. Full windows are hidden.": "আপনার ঝুড়ির সব স্টোরের জন্য একই সময়সীমা ব্যবহার হয়। পূর্ণ সময়সীমা লুকানো থাকে।",
  "The store directory is not loading right now.": "স্টোর তালিকা এখন লোড হচ্ছে না।",
  "This aisle is empty": "এই তাকটি খালি",
  "This section could not load.": "এই অংশটি লোড হয়নি।",
  "Three neighbourhood stores, one basket": "তিনটি এলাকার স্টোর, এক ঝুড়ি",
  "To build your basket, place orders and deliver them through the store you ordered from.": "আপনার ঝুড়ি তৈরি, অর্ডার ও ডেলিভারি যে স্টোর থেকে অর্ডার করেছেন সেটির মাধ্যমে।",
  "To create and secure your account, and show the right dashboard for your role.": "আপনার অ্যাকাউন্ট তৈরি ও সুরক্ষিত রাখা, এবং আপনার ভূমিকা অনুযায়ী সঠিক ড্যাশবোর্ড দেখানো।",
  "To record payment status for your orders and show your order history.": "আপনার অর্ডারের পেমেন্ট স্ট্যাটাস সংরক্ষণ ও অর্ডার ইতিহাস দেখানো।",
  "Total customers": "মোট কাস্টমার",
  "Total orders": "মোট অর্ডার",
  "Total products": "মোট পণ্য",
  "Total revenue": "মোট আয়",
  "Total sales": "মোট বিক্রি",
  "Total spent": "মোট খরচ",
  "Total usage limit": "মোট ব্যবহারের সীমা",
  "Transaction": "লেনদেন",
  "Transaction pages": "লেনদেনের পৃষ্ঠা",
  "Try again in a moment.": "একটু পরে আবার চেষ্টা করুন।",
  "Type": "ধরন",
  "Unassigned": "বরাদ্দ নেই",
  "Unit": "একক",
  "View basket": "ঝুড়ি দেখুন",
  "View order": "অর্ডার দেখুন",
  "View →": "দেখুন →",
  "Visit storefront →": "স্টোরফ্রন্ট দেখুন →",
  "We could not confirm the payment just now. Your order stays saved either way.": "এই মুহূর্তে পেমেন্ট নিশ্চিত করা যায়নি। যেভাবেই হোক আপনার অর্ডার সংরক্ষিত থাকবে।",
  "We couldn't load that page": "আমরা সেই পৃষ্ঠাটি লোড করতে পারিনি",
  "We do not sell your personal data.": "আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না।",
  "What we collect": "আমরা কী সংগ্রহ করি",
  "Who we share it with": "কার সাথে শেয়ার করি",
  "Why we use it": "কেন ব্যবহার করি",
  "Your account": "আপনার অ্যাকাউন্ট",
  "Your basket is empty and the": "আপনার ঝুড়ি খালি এবং",
  "store has been notified. Keep this order number for reference.": "স্টোরকে জানানো হয়েছে। রেফারেন্সের জন্য এই অর্ডার নম্বরটি রাখুন।",
  "Your first basket is one click away.": "আপনার প্রথম ঝুড়ি এক ক্লিক দূরে।",
  "Your grocery question": "আপনার মুদি সংক্রান্ত প্রশ্ন",
  "Your history": "আপনার ইতিহাস",
  "Your orders by outcome": "ফলাফল অনুযায়ী আপনার অর্ডার",
  "Your profile": "আপনার প্রোফাইল",
  "Your purchase": "আপনার ক্রয়",
  "Your rating": "আপনার রেটিং",
  "Your shopping so far": "এ পর্যন্ত আপনার কেনাকাটা",
  "Your store at a glance": "এক নজরে আপনার স্টোর",
  "Your wishlist": "আপনার উইশলিস্ট",
  "Your wishlist is empty": "আপনার উইশলিস্ট খালি",
  "browse every product": "সব পণ্য দেখুন",
  "e.g. What do I need for a week of breakfasts for two?": "যেমন: দুই জনের এক সপ্তাহের নাস্তার জন্য কী কী লাগবে?",
  "in the shop.": "দোকানে।",
  "kg, pc, 500g…": "কেজি, পিস, ৫০০গ্রাম…",
  "or": "অথবা",
  "or with email": "অথবা ইমেইল দিয়ে",
  "unlimited": "সীমাহীন",
  "who bought this to leave a review.": "যিনি এটি কিনেছেন তিনি রিভিউ দিতে পারবেন।",
  "you ordered from, so it can prepare and deliver your groceries.": "আপনি যে স্টোর থেকে অর্ডার করেছেন, যাতে সেটি আপনার মুদি প্রস্তুত ও ডেলিভারি করতে পারে।",
  "optional": "ঐচ্ছিক",
  "6 · 500g": "৬ · ৫০০গ্রাম",
  "Confirmed": "নিশ্চিত",
  "Processing": "প্রক্রিয়াধীন",
  "Ready for delivery": "ডেলিভারির জন্য প্রস্তুত",
  "Out for delivery": "ডেলিভারির পথে",
  "Delivered": "ডেলিভারি হয়েছে",
  "Paid": "পরিশোধিত",
  "Unpaid": "অপরিশোধিত",
  "Failed": "ব্যর্থ",
  "Refunded": "ফেরত দেওয়া হয়েছে",
  "Easy": "সহজ",
  "Medium": "মাঝারি",
  "Hard": "কঠিন",
  "No longer available": "আর পাওয়া যাচ্ছে না",
  "Six bazaar-style recipes from our catalogue — scale the servings and add every ingredient to your basket in one tap.": "আমাদের ক্যাটালগ থেকে ছয়টি বাজারের ধরনের রেসিপি — পরিবেশন বাড়ান-কমান এবং এক ট্যাপে সব উপাদান ঝুড়িতে যোগ করুন।",
  "Chicken Biryani": "চিকেন বিরিয়ানি",
  "Fragrant chicken layered over saffron basmati rice with onion, garlic and ginger.": "জাফরান বাসমতি চালের ওপর পেঁয়াজ, রসুন ও আদাসহ সুগন্ধি মুরগির স্তর।",
  "Fry the chicken with onion, garlic and ginger until browned.": "পেঁয়াজ, রসুন ও আদার সাথে মুরগি সোনালি হওয়া পর্যন্ত ভাজুন।",
  "Parboil the rice with salt; layer with the chicken and steam 20 minutes.": "লবণ দিয়ে চাল আধা সিদ্ধ করুন; মুরগির সাথে স্তর করে ২০ মিনিট ভাপ দিন।",
  "Garnish with the remaining green chilies and serve.": "বাকি কাঁচা মরিচ দিয়ে সাজিয়ে পরিবেশন করুন।",
  "Mutton Curry": "মাটন কারি",
  "Slow-cooked mutton with onion, garlic and ginger, served with rice.": "পেঁয়াজ, রসুন ও আদাসহ ধীরে রান্না করা খাসির মাংস, ভাতের সাথে পরিবেশন।",
  "Brown the mutton, then soften the onion, garlic and ginger.": "খাসির মাংস সোনালি করুন, তারপর পেঁয়াজ, রসুন ও আদা নরম করুন।",
  "Simmer with spices until the meat is tender.": "মসলা দিয়ে মাংস নরম হওয়া পর্যন্ত ফুটিয়ে নিন।",
  "Serve with rice.": "ভাতের সাথে পরিবেশন করুন।",
  "Hilsha & Rice": "ইলিশ ও ভাত",
  "Padma hilsha fish steamed with rice, onion and green chilies.": "পদ্মার ইলিশ মাছ ভাত, পেঁয়াজ ও কাঁচা মরিচের সাথে ভাপে রান্না।",
  "Layer the fish with rice and onion in a pot; steam until done.": "হাঁড়িতে মাছ, চাল ও পেঁয়াজের স্তর দিন; সিদ্ধ হওয়া পর্যন্ত ভাপ দিন।",
  "Rest 5 minutes, then serve hot.": "৫ মিনিট রেখে গরম পরিবেশন করুন।",
  "Lentil Soup with Bread": "রুটিসহ ডালের স্যুপ",
  "Yellow lentil soup with onion and green chilies, with bread on the side.": "পেঁয়াজ ও কাঁচা মরিচসহ হলুদ ডালের স্যুপ, সাথে রুটি।",
  "Simmer the lentils with onion until soft.": "পেঁয়াজ দিয়ে ডাল নরম হওয়া পর্যন্ত ফুটান।",
  "Season with green chilies and serve with bread.": "কাঁচা মরিচ দিয়ে স্বাদ বাড়িয়ে রুটির সাথে পরিবেশন করুন।",
  "Vegetable Rice Bowl": "সবজি ভাতের বাটি",
  "Seasonal vegetables over rice — quick, light and full of flavour.": "ভাতের ওপর মৌসুমি সবজি — দ্রুত, হালকা ও স্বাদে ভরপুর।",
  "Cook the rice; steam or stir-fry the vegetables.": "ভাত রান্না করুন; সবজি ভাপ দিন বা ভেজে নিন।",
  "Combine and season with a pinch of salt.": "একসাথে মিশিয়ে এক চিমটি লবণ দিন।",
  "Beef Curry": "বিফ কারি",
  "Tender beef with onion, garlic and ginger, with rice.": "পেঁয়াজ, রসুন ও আদাসহ নরম গরুর মাংস, ভাতের সাথে।",
  "Brown the beef, then soften the onion, garlic and ginger.": "গরুর মাংস সোনালি করুন, তারপর পেঁয়াজ, রসুন ও আদা নরম করুন।",
  "Simmer until the beef is tender.": "মাংস নরম হওয়া পর্যন্ত ফুটিয়ে নিন।",

  // categories, stores and areas
  "Fresh Vegetables": "তাজা সবজি",
  "Fruits": "ফল",
  "Fresh Fish": "তাজা মাছ",
  "Meat & Poultry": "মাংস ও মুরগি",
  "Dairy & Eggs": "দুধ ও ডিম",
  "Pantry Staples": "রান্নাঘরের নিত্যপণ্য",
  "Spices & Masala": "মসলা ও মশলা",
  "Bakery": "বেকারি",
  "Snacks & Beverages": "নাশতা ও পানীয়",
  "Frozen": "ফ্রোজেন",
  "GreenBasket Fresh Point": "গ্রিনবাস্কেট ফ্রেশ পয়েন্ট",
  "Daily Needs Store": "ডেইলি নিডস স্টোর",
  "Dhaka Grocery Hub": "ঢাকা গ্রোসারি হাব",
  "Dhaka": "ঢাকা",
  "House 12, Road 5, Dhanmondi, Dhaka 1205": "বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা ১২০৫",
  "Sector 7, Uttara, Dhaka 1230": "সেক্টর ৭, উত্তরা, ঢাকা ১২৩০",
  "Mirpur 10 Roundabout, Dhaka 1216": "মিরপুর ১০ গোলচত্বর, ঢাকা ১২১৬",

  // remaining UI + privacy page
  "Filters & sort": "ফিল্টার ও সাজান",
  "← Prev": "← পূর্ববর্তী",
  "About": "প্রায়",
  "minutes ·": "মিনিট ·",
  "Continue with Google": "গুগল দিয়ে চালিয়ে যান",
  "Your password": "আপনার পাসওয়ার্ড",
  "How GreenBasket works": "গ্রিনবাস্কেট কীভাবে কাজ করে",
  "Sign in to use the grocery assistant": "মুদি সহায়ক ব্যবহার করতে সাইন ইন করুন",
  "Save to wishlist": "উইশলিস্টে সেভ করুন",
  "Switch to morning bazar": "সকালের বাজারে যান",
  "Switch to night bazar": "রাতের বাজারে যান",
  "Switch to Bangla": "বাংলায় দেখুন",
  "Switch to English": "ইংরেজিতে দেখুন",
  "View in English": "ইংরেজিতে দেখুন",
  "Notifications alt+T": "বিজ্ঞপ্তি",
  "Delivery ৳": "ডেলিভারি ৳",
  "The": "যে",
  "store": "স্টোর",
  ", our payment gateway, to process online payments.": ", আমাদের পেমেন্ট গেটওয়ে, অনলাইন পেমেন্ট প্রসেস করতে।",
  ", when you choose Google sign-in (governed by Google's own privacy policy).": ", যখন আপনি গুগল সাইন-ইন বেছে নেন (গুগলের নিজস্ব গোপনীয়তা নীতি অনুযায়ী)।",
  "Account details you give at registration or sign-in: name, email address, password (stored only as a secure hash), optional photo URL, phone number and delivery address. Google sign-in shares your name, email and profile picture with us.": "নিবন্ধন বা সাইন-ইনের সময় আপনি দেওয়া অ্যাকাউন্টের তথ্য: নাম, ইমেইল ঠিকানা, পাসওয়ার্ড (শুধু নিরাপদ হ্যাশ হিসেবে সংরক্ষিত), ঐচ্ছিক ছবির লিংক, ফোন নম্বর ও ডেলিভারি ঠিকানা। গুগল সাইন-ইনে আপনার নাম, ইমেইল ও প্রোফাইল ছবি আমাদের সাথে শেয়ার হয়।",
  ": your cart, orders, delivery details and payment status.": ": আপনার কার্ট, অর্ডার, ডেলিভারির তথ্য ও পেমেন্ট স্ট্যাটাস।",
  ": the cookies needed to keep you signed in.": ": আপনাকে সাইন ইন রাখতে প্রয়োজনীয় কুকিজ।",
  "You can pay cash on delivery or online through SSLCommerz. Card and mobile banking details are entered on the payment gateway's secure pages — GreenBasket never receives or stores your card number.": "আপনি ক্যাশ অন ডেলিভারি বা এসএসএলকমার্সের মাধ্যমে অনলাইনে পেমেন্ট করতে পারেন। কার্ড ও মোবাইল ব্যাংকিংয়ের তথ্য পেমেন্ট গেটওয়ের নিরাপদ পৃষ্ঠায় দেওয়া হয় — গ্রিনবাস্কেট কখনো আপনার কার্ড নম্বর পায় না বা সংরক্ষণ করে না।",
  "Order records are kept for the store's accounting while the marketplace runs. You can update your profile details at any time from your dashboard. To ask for a copy or deletion of your account data, email us.": "মার্কেটপ্লেস চালু থাকাকালীন স্টোরের হিসাবরক্ষণের জন্য অর্ডারের রেকর্ড রাখা হয়। আপনি যেকোনো সময় ড্যাশবোর্ড থেকে প্রোফাইলের তথ্য হালনাগাদ করতে পারেন। আপনার অ্যাকাউন্টের তথ্যের কপি বা মুছে ফেলার অনুরোধ জানাতে আমাদের ইমেইল করুন।",
  "Questions about this policy or your data:": "এই নীতিমালা বা আপনার তথ্য সম্পর্কে প্রশ্ন থাকলে:",
  "you give at registration or sign-in: name, email address, password (stored only as a secure hash), optional photo URL, phone number and delivery address. Google sign-in shares your name, email and profile picture with us.": "নিবন্ধন বা সাইন-ইনের সময় আপনি দেওয়া তথ্য: নাম, ইমেইল ঠিকানা, পাসওয়ার্ড (শুধু নিরাপদ হ্যাশ হিসেবে সংরক্ষিত), ঐচ্ছিক ছবির লিংক, ফোন নম্বর ও ডেলিভারি ঠিকানা। গুগল সাইন-ইনে আপনার নাম, ইমেইল ও প্রোফাইল ছবি আমাদের সাথে শেয়ার হয়।",

  // toasts and status messages
  "Account created": "অ্যাকাউন্ট তৈরি হয়েছে",
  "Added to your basket": "আপনার ঝুড়িতে যোগ হয়েছে",
  "At least 6 characters, with one uppercase and one lowercase letter.": "কমপক্ষে ৬ অক্ষর, একটি বড় হাতের ও একটি ছোট হাতের অক্ষরসহ।",
  "Cart cleared": "কার্ট খালি হয়েছে",
  "Cart update failed": "কার্ট হালনাগাদ হয়নি",
  "Category added": "ক্যাটাগরি যোগ হয়েছে",
  "Category deleted": "ক্যাটাগরি মুছে ফেলা হয়েছে",
  "Category updated": "ক্যাটাগরি হালনাগাদ হয়েছে",
  "Could not add category": "ক্যাটাগরি যোগ করা যায়নি",
  "Could not add everything": "সবকিছু যোগ করা যায়নি",
  "Could not add the recipe": "রেসিপি যোগ করা যায়নি",
  "Could not add this list": "এই লিস্ট যোগ করা যায়নি",
  "Could not add to cart": "কার্টে যোগ করা যায়নি",
  "Could not add your usuals": "আপনার সাধারণ পণ্য যোগ করা যায়নি",
  "Could not cancel order": "অর্ডার বাতিল করা যায়নি",
  "Could not change status": "স্ট্যাটাস বদলানো যায়নি",
  "Could not clear the cart": "কার্ট খালি করা যায়নি",
  "Could not deactivate store": "স্টোর নিষ্ক্রিয় করা যায়নি",
  "Could not delete category": "ক্যাটাগরি মোছা যায়নি",
  "Could not delete coupon": "কুপন মোছা যায়নি",
  "Could not delete product": "পণ্য মোছা যায়নি",
  "Could not delete this list": "এই লিস্ট মোছা যায়নি",
  "Could not open the payment page": "পেমেন্ট পৃষ্ঠা খোলা যায়নি",
  "Could not post review": "রিভিউ দেওয়া যায়নি",
  "Could not rebuild this order": "এই অর্ডার আবার তৈরি করা যায়নি",
  "Could not remove coupon": "কুপন সরানো যায়নি",
  "Could not reopen the payment page": "পেমেন্ট পৃষ্ঠা আবার খোলা যায়নি",
  "Could not request a reset": "রিসেট অনুরোধ করা যায়নি",
  "Could not reset password": "পাসওয়ার্ড রিসেট করা যায়নি",
  "Could not save this list": "এই লিস্ট সেভ করা যায়নি",
  "Could not update category": "ক্যাটাগরি হালনাগাদ হয়নি",
  "Could not update profile": "প্রোফাইল হালনাগাদ হয়নি",
  "Could not update store": "স্টোর হালনাগাদ হয়নি",
  "Could not update wishlist": "উইশলিস্ট হালনাগাদ হয়নি",
  "Coupon code must be 3-32 letters, numbers, - or _": "কুপন কোড ৩–৩২ অক্ষরের হতে হবে: অক্ষর, সংখ্যা, - বা _",
  "Coupon created": "কুপন তৈরি হয়েছে",
  "Coupon deleted": "কুপন মুছে ফেলা হয়েছে",
  "Coupon not applied": "কুপন প্রয়োগ হয়নি",
  "Coupon removed": "কুপন সরানো হয়েছে",
  "Coupon updated": "কুপন হালনাগাদ হয়েছে",
  "Enter both your email and password.": "আপনার ইমেইল ও পাসওয়ার্ড দুটোই দিন।",
  "Enter the email address on your account.": "আপনার অ্যাকাউন্টের ইমেইল ঠিকানা দিন।",
  "Flat coupons need an amount.": "ফ্ল্যাট কুপনে একটি পরিমাণ প্রয়োজন।",
  "Give your list a name first.": "আগে লিস্টের একটি নাম দিন।",
  "Google sign-in failed": "গুগল সাইন-ইন ব্যর্থ হয়েছে",
  "Google sign-in unavailable": "গুগল সাইন-ইন এখন উপলব্ধ নয়",
  "Log in with your new password.": "নতুন পাসওয়ার্ড দিয়ে লগইন করুন।",
  "Name must be at least 2 characters.": "নাম কমপক্ষে ২ অক্ষরের হতে হবে।",
  "Nothing could be added": "কিছুই যোগ করা যায়নি",
  "Order cancelled": "অর্ডার বাতিল হয়েছে",
  "Order not placed": "অর্ডার দেওয়া হয়নি",
  "Order rebuilt in your basket": "আপনার ঝুড়িতে অর্ডার আবার তৈরি হয়েছে",
  "Order saved, but the gateway did not open": "অর্ডার সংরক্ষিত হয়েছে, কিন্তু গেটওয়ে খোলেনি",
  "Password does not meet the rules": "পাসওয়ার্ড নিয়ম পূরণ করে না",
  "Password does not meet the rules.": "পাসওয়ার্ড নিয়ম পূরণ করে না।",
  "Password updated": "পাসওয়ার্ড হালনাগাদ হয়েছে",
  "Percent coupons need a percentage value.": "শতাংশ কুপনে শতাংশের মান প্রয়োজন।",
  "Photo URL must start with http(s)://": "ছবির লিংক http(s):// দিয়ে শুরু হতে হবে",
  "Photo URL must start with http:// or https://": "ছবির লিংক http:// বা https:// দিয়ে শুরু হতে হবে",
  "Please log in with your new account.": "নতুন অ্যাকাউন্ট দিয়ে লগইন করুন।",
  "Product added": "পণ্য যোগ হয়েছে",
  "Product deleted": "পণ্য মুছে ফেলা হয়েছে",
  "Product updated": "পণ্য হালনাগাদ হয়েছে",
  "Profile updated": "প্রোফাইল হালনাগাদ হয়েছে",
  "Registration error": "নিবন্ধন ত্রুটি",
  "Registration failed": "নিবন্ধন ব্যর্থ হয়েছে",
  "Reset failed": "রিসেট ব্যর্থ হয়েছে",
  "Reset request failed": "রিসেট অনুরোধ ব্যর্থ হয়েছে",
  "Review posted — thank you!": "রিভিউ পোস্ট হয়েছে — ধন্যবাদ!",
  "Sign in error": "সাইন-ইন ত্রুটি",
  "Sign in failed": "সাইন-ইন ব্যর্থ হয়েছে",
  "Sign in to add items to your cart.": "কার্টে পণ্য যোগ করতে সাইন ইন করুন।",
  "Some ingredients were skipped": "কিছু উপাদান বাদ দেওয়া হয়েছে",
  "Status not updated": "স্ট্যাটাস হালনাগাদ হয়নি",
  "Store created": "স্টোর তৈরি হয়েছে",
  "Store deactivated": "স্টোর নিষ্ক্রিয় করা হয়েছে",
  "Store name must be at least 2 characters.": "স্টোরের নাম কমপক্ষে ২ অক্ষরের হতে হবে।",
  "Store updated": "স্টোর হালনাগাদ হয়েছে",
  "The assistant could not answer": "সহায়ক উত্তর দিতে পারেনি",
  "These ingredients are currently unavailable or out of stock.": "এই উপাদানগুলো এই মুহূর্তে পাওয়া যাচ্ছে না বা স্টকে নেই।",
  "These items are currently unavailable or out of stock.": "এই পণ্যগুলো এই মুহূর্তে পাওয়া যাচ্ছে না বা স্টকে নেই।",
  "This reset link is missing its token. Request a new one.": "এই রিসেট লিংকে টোকেন নেই। নতুন একটি অনুরোধ করুন।",
  "Usual basket added": "সাধারণ ঝুড়ি যোগ হয়েছে",
  "Welcome back!": "আবার স্বাগতম!",
  "Your usual items are currently unavailable or out of stock.": "আপনার সাধারণ পণ্যগুলো এই মুহূর্তে পাওয়া যাচ্ছে না বা স্টকে নেই।",
};

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export function bnNum(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

const UNIT_MAP: Record<string, string> = {
  kg: "কেজি", g: "গ্রাম", gm: "গ্রাম", gram: "গ্রাম", grams: "গ্রাম",
  ml: "মিলি", l: "লিটার", litre: "লিটার", liter: "লিটার",
  pcs: "পিস", pc: "পিস", piece: "পিস", pieces: "পিস", dozen: "ডজন",
  pack: "প্যাক", cup: "কাপ", cups: "কাপ", box: "বক্স",
  bottle: "বোতল", bottles: "বোতল", bunch: "আঁটি", loaf: "রুটি", loaves: "রুটি",
  clove: "কোয়া", cloves: "কোয়া", inch: "ইঞ্চি",
};

function translateUnit(segment: string): string | null {
  const trimmed = segment.trim();
  const lower = trimmed.toLowerCase();
  if (UNIT_MAP[lower]) return UNIT_MAP[lower];
  if (!/[a-zA-Z]/.test(trimmed)) return null;
  let mappedUnit = false;
  let out = trimmed.replace(/\b([a-zA-Z]+)\b/g, (word) => {
    const mapped = UNIT_MAP[word.toLowerCase()];
    if (mapped) {
      mappedUnit = true;
      return mapped;
    }
    return word;
  });
  if (!mappedUnit) return null;
  out = out.replace(/(\d+(?:\.\d+)?)/g, (m) => bnNum(m));
  return out;
}

/** Patterns that include numbers (stock counts, page counts, item counts, units). */
function translatePattern(trimmed: string): string | null {
  let m = /^Only (\d+) left( in stock)?$/.exec(trimmed);
  if (m) return `মাত্র ${bnNum(m[1])}টি${m[2] ? " স্টকে বাকি" : " বাকি"}`;
  m = /^(\d+) products? across (.+?) stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য, ${bnNum(m[2])}টি স্টোরে`;
  m = /^(\d+) products? across our stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য, আমাদের স্টোরগুলোতে`;
  m = /^page (\d+) of (\d+)$/.exec(trimmed);
  if (m) return `পৃষ্ঠা ${bnNum(m[1])} / ${bnNum(m[2])}`;
  m = /^· page (\d+) of (\d+)$/.exec(trimmed);
  if (m) return `· পৃষ্ঠা ${bnNum(m[1])} / ${bnNum(m[2])}`;
  m = /^(\d+) items? from (\d+) stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য, ${bnNum(m[2])}টি স্টোর থেকে`;
  m = /^(\d+) items? in your cart now\.$/.exec(trimmed);
  if (m) return `এখন কার্টে ${bnNum(m[1])}টি পণ্য।`;
  m = /^Show slide (\d+): (.+)$/.exec(trimmed);
  if (m) return `স্লাইড ${bnNum(m[1])} দেখান: ${BN[m[2]] ?? m[2]}`;
  m = /^Quantity for (.+)$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]}-এর পরিমাণ`;
  m = /^Decrease (.+)$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]} কমান`;
  m = /^Increase (.+)$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]} বাড়ান`;
  m = /^Rated ([\d.]+) out of 5$/.exec(trimmed);
  if (m) return `৫-এর মধ্যে ${bnNum(m[1])} রেটিং`;
  m = /^Serves (\d+)$/.exec(trimmed);
  if (m) return `পরিবেশন ${bnNum(m[1])}`;
  m = /^About (\d+) minutes · (.+)$/.exec(trimmed);
  if (m) return `প্রায় ${bnNum(m[1])} মিনিট · ${BN[m[2]] ?? m[2]}`;
  m = /^×(\d+(?:\.\d+)?)\s*(.+)$/.exec(trimmed);
  if (m) return `×${bnNum(m[1])} ${lookupSegment(m[2]) ?? m[2]}`;
  m = /^Your usual quantities from past orders(?: · (\d+) likely due for a restock)?\.$/.exec(trimmed);
  if (m) return `আগের অর্ডার থেকে আপনার স্বাভাবিক পরিমাণ${m[1] ? ` · ${bnNum(m[1])}টি সম্ভবত আবার দরকার` : ""}।`;
  m = /^Usually ×(\d+) · bought (\d+)×(?: · due now)?(?: · every ~(\d+) days)?$/.exec(trimmed);
  if (m) return `সাধারণত ×${bnNum(m[1])} · ${bnNum(m[2])}বার কেনা${trimmed.includes("due now") ? " · এখন দরকার" : ""}${m[3] ? ` · প্রায় প্রতি ${bnNum(m[3])} দিনে` : ""}`;
  m = /^· due now$/.exec(trimmed);
  if (m) return "· এখন দরকার";
  m = /^· every ~(\d+) days$/.exec(trimmed);
  if (m) return `· প্রায় প্রতি ${bnNum(m[1])} দিনে`;
  m = /^· (\d+) likely due for a restock$/.exec(trimmed);
  if (m) return `· ${bnNum(m[1])}টি সম্ভবত আবার দরকার`;
  m = /^(\d+) items? · saved (.+)$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য · সেভ করা ${m[2]}`;
  m = /^(\d+) items?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য`;
  m = /^(\d+) stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি স্টোর`;
  m = /^(\d+) products?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য`;
  m = /^(.+) — quality checked at (.+), sold per (.+)\.$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]} — ${BN[m[2]] ?? m[2]}-এ মান যাচাই করা, প্রতি ${translateUnit(m[3]) ?? m[3]}-এ বিক্রি।`;
  m = /^(.+) — everyday groceries sourced fresh daily in (.+), Dhaka\.$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]} — প্রতিদিন তাজা মুদি সামগ্রী, ${BN[m[2]] ?? m[2]}, ঢাকা।`;
  m = /^· free over ৳([\d০-৯]+)$/.exec(trimmed);
  if (m) return `· ৳${bnNum(m[1])}-এর বেশি অর্ডারে ফ্রি`;
  m = /^· ([\d০-৯]+) products$/.exec(trimmed);
  if (m) return `· ${bnNum(m[1])}টি পণ্য`;
  m = /^Save (.+) to wishlist$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]} উইশলিস্টে সেভ করুন`;
  m = /^· Delivery ৳([\d০-৯]+)$/.exec(trimmed);
  if (m) return `· ডেলিভারি ৳${bnNum(m[1])}`;
  m = /^\(free over ৳([\d০-৯]+)\)$/.exec(trimmed);
  if (m) return `(৳${bnNum(m[1])}-এর বেশি অর্ডারে ফ্রি)`;
  m = /^Removed (.+) from wishlist$/.exec(trimmed);
  if (m) return `${BN[m[1]] ?? m[1]} উইশলিস্ট থেকে সরানো হয়েছে`;
  m = /^Saved “(.+)”$/.exec(trimmed);
  if (m) return `“${m[1]}” সেভ হয়েছে`;
  m = /^Deleted “(.+)”$/.exec(trimmed);
  if (m) return `“${m[1]}” মুছে ফেলা হয়েছে`;
  m = /^“(.+)” added to your basket$/.exec(trimmed);
  if (m) return `“${m[1]}” আপনার ঝুড়িতে যোগ হয়েছে`;
  m = /^“(.+)” ingredients added$/.exec(trimmed);
  if (m) return `“${m[1]}” এর উপাদান যোগ হয়েছে`;
  m = /^Coupon (.+) applied$/.exec(trimmed);
  if (m) return `কুপন ${m[1]} প্রয়োগ হয়েছে`;
  m = /^(\d+) items? added to your basket$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য আপনার ঝুড়িতে যোগ হয়েছে`;
  m = /^(\d+) items? saved from your basket\.$/.exec(trimmed);
  if (m) return `আপনার ঝুড়ি থেকে ${bnNum(m[1])}টি পণ্য সেভ হয়েছে।`;
  m = /^Order (.+)$/.exec(trimmed);
  if (m) return `অর্ডার ${m[1]}`;
  m = /^(.+) → (.+)$/.exec(trimmed);
  if (m && BN[m[2]]) return `${m[1]} → ${BN[m[2]]}`;
  m = /^([\d০-৯]+) items? in cart$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য কার্টে`;
  return null;
}

function lookupSegment(segment: string): string | null {
  const trimmed = segment.trim();
  return BN[trimmed] ?? translatePattern(trimmed) ?? translateUnit(trimmed);
}

export function lookupBn(trimmed: string): string | null {
  const direct = BN[trimmed] ?? translatePattern(trimmed);
  if (direct) return direct;
  if (trimmed.includes(" · ")) {
    const parts = trimmed.split(" · ");
    let changed = false;
    const out = parts.map((part) => {
      const translated = lookupSegment(part);
      if (translated && translated !== part.trim()) changed = true;
      return translated ?? part.trim();
    });
    if (changed) return out.join(" · ");
  }
  return translateUnit(trimmed);
}
