import data from "./designs.json";

export type DesignImage = {
  src: string;
  caption: string;
  width: number;
  height: number;
};
export type Design = {
  slug: string;
  title: string;
  category: string;
  description: string;
  thumbnail: { src: string; width: number; height: number };
  images: DesignImage[];
};

export const designs: Design[] = data.map((design) => ({
  ...design,
  images: design.images.map((image, i) => ({
    ...image,
    caption: `Design view ${i + 1}`,
  })),
}));

export const designBn: Record<string, string> = {
  "agency-website-landing-page-design": "এজেন্সির প্রথম কাজ নিজেকে চেনানো। বড় বড় অক্ষর আর আলাদা ভাগে সাজানো সার্ভিস সেই কাজটাই করে।",
  "apex-footwear-ltd-landing-page-design": "জুতা মানুষ চোখে দেখেই পছন্দ করে। তাই এই ল্যান্ডিং পেজে ছবিই আগে, আর কেনার বোতামটা হাতের কাছে।",
  "apple-iphone-13-alpine-green-product-page-ui-design": "অ্যালপাইন গ্রিন রঙের iPhone 13। পেজটা সরে দাঁড়িয়েছে, যাতে ফোনটাই চোখে পড়ে।",
  "csgo-knife-marketplace-concept-design": "CS:GO-র নাইফ স্কিন কেনাবেচার বাজার কেমন হতে পারে, তার একটা রঙিন কল্পনা।",
  "finance-website-ui-design": "টাকাপয়সার ব্যাপারে মানুষ আগে ভরসা খোঁজে। তাই এই ফাইন্যান্স সাইটে হিসাব পরিষ্কার, কথাও সোজাসাপটা।",
  "headphone-product-page-ui-design": "বড় একটা ছবি আর যেটুকু না জানলেই নয়। হেডফোন কিনতে এর বেশি কথা লাগে না।",
  "honda-cbr-landing-page": "Honda CBR-এর ল্যান্ডিং পেজ। প্রথম দেখাতেই গতির টান, তারপর গুছিয়ে বলা স্পেসিফিকেশন।",
  "ios-weather-app-design": "ছাতা নেব কি নেব না? iOS-এর এই আবহাওয়া অ্যাপে এক নজরেই উত্তর মেলে।",
  "interior-design-website-landing-page": "ইন্টেরিয়র স্টুডিওর ল্যান্ডিং পেজ। পেজটা শান্ত, যাতে কথা বলে ঘরগুলো।",
  "jack-daniels-whisky-product-page": "Jack Daniel’s-এর প্রোডাক্ট পেজ। মধু-হলুদ আর গাঢ় মেরুনে বোতলটার মেজাজ ধরার চেষ্টা।",
  "mv-agusta-rush-motorcycle-product-page": "MV Agusta Rush এমনিতেই দেখার মতো বাইক। পেজের কাজ শুধু তার প্রতিটি বাঁক ঠিকমতো দেখানো।",
  "pottery-website-product-page": "হাতে গড়া মাটির জিনিসের দোকান। নরম রং আর অনেকটা ফাঁকা জায়গা, যাতে প্রতিটি জিনিস আলাদা করে দেখা যায়।",
  "prothom-alo-landing-page": "প্রথম আলোর হোমপেজ যদি নতুন করে সাজাতাম? খবর পড়ার আরামটাকে সবার আগে রেখে নিজের মতো করে ভাবা একটা কনসেপ্ট।",
  "real-estate-landing-page": "বাসা খোঁজা এমনিতেই ঝক্কির কাজ। এই ল্যান্ডিং পেজে তাই প্রপার্টির তালিকা আর খোঁজার ব্যবস্থাই সবার সামনে।",
  "unique-404-error-page-design": "ভুল ঠিকানায় এসে পড়লে বিরক্ত লাগারই কথা। এই ৪০৪ পেজ চায়, বিরক্তির বদলে একটু হাসি আসুক।",
  "veloce-bike-home-page": "Veloce সাইকেলের হোম পেজের কনসেপ্ট। পেজ খুললেই সামনে সাইকেল, বাকি সব তার পরে।",
  "web-dashboard-ui-design": "অনেক তথ্য, তবু মাথা ঘোরে না। পরিষ্কার প্যানেল আর চার্টে সাজানো একটা ওয়েব ড্যাশবোর্ড।",
  "white-slate-cube-product-page-ui-design": "White Slate Cube-এর প্রোডাক্ট পেজ। বাহুল্য বাদ দিলে যা থাকে, সেটুকুই।",
};
