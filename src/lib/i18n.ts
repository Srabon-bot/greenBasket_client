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
};

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export function bnNum(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/** Patterns that include numbers (stock counts, page counts, item counts). */
function translatePattern(trimmed: string): string | null {
  let m = /^Only (\d+) left( in stock)?$/.exec(trimmed);
  if (m) return `মাত্র ${bnNum(m[1])}টি${m[2] ? " স্টকে বাকি" : " বাকি"}`;
  m = /^(\d+) products? across (.+?) stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য, ${bnNum(m[2])}টি স্টোরে`;
  m = /^(\d+) products? across our stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য, আমাদের স্টোরগুলোতে`;
  m = /^page (\d+) of (\d+)$/.exec(trimmed);
  if (m) return `পৃষ্ঠা ${bnNum(m[1])} / ${bnNum(m[2])}`;
  m = /^(\d+) items? from (\d+) stores?$/.exec(trimmed);
  if (m) return `${bnNum(m[1])}টি পণ্য, ${bnNum(m[2])}টি স্টোর থেকে`;
  m = /^(\d+) items? in your cart now\.$/.exec(trimmed);
  if (m) return `এখন কার্টে ${bnNum(m[1])}টি পণ্য।`;
  m = /^Show slide (\d+): (.+)$/.exec(trimmed);
  if (m) return `স্লাইড ${bnNum(m[1])} দেখান: ${BN[m[2]] ?? m[2]}`;
  m = /^Quantity for (.+)$/.exec(trimmed);
  if (m) return `${m[1]}-এর পরিমাণ`;
  m = /^Decrease (.+)$/.exec(trimmed);
  if (m) return `${m[1]} কমান`;
  m = /^Increase (.+)$/.exec(trimmed);
  if (m) return `${m[1]} বাড়ান`;
  m = /^Rated ([\d.]+) out of 5$/.exec(trimmed);
  if (m) return `৫-এর মধ্যে ${bnNum(m[1])} রেটিং`;
  return null;
}

export function lookupBn(trimmed: string): string | null {
  if (BN[trimmed]) return BN[trimmed];
  return translatePattern(trimmed);
}
