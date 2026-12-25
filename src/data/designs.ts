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
  "agency-website-landing-page-design": "ক্রিয়েটিভ এজেন্সির ল্যান্ডিং পেজ। সাহসী টাইপোগ্রাফি, আর সার্ভিসগুলো পরিষ্কার ভাগে সাজানো।",
  "apex-footwear-ltd-landing-page-design": "জুতার ব্র্যান্ডের ল্যান্ডিং পেজ, যেখানে সামনে থাকে পণ্যের ছবি আর চোখে পড়ার মতো অ্যাকশন বোতাম।",
  "apple-iphone-13-alpine-green-product-page-ui-design": "অ্যালপাইন গ্রিন iPhone 13-এর প্রোডাক্ট পেজ। সব মনোযোগ ফোন আর তার মূল ফিচারে।",
  "csgo-knife-marketplace-concept-design": "CS:GO-র নাইফ স্কিন দেখা ও কেনার মার্কেটপ্লেস কনসেপ্ট, উজ্জ্বল নানা রঙের ব্লকে সাজানো ইন্টারফেস।",
  "finance-website-ui-design": "ফাইন্যান্স ওয়েবসাইট, যেখানে পণ্য আর হিসাব-নিকাশ দেখানো হয়েছে পরিষ্কারভাবে, ভরসা জাগানোর মতো করে।",
  "headphone-product-page-ui-design": "হেডফোনের প্রোডাক্ট পেজ। বড় ছবি, আর দরকারি তথ্যটুকুই।",
  "honda-cbr-landing-page": "Honda CBR স্পোর্টস বাইকের ল্যান্ডিং পেজ, জোরালো হিরো সেকশন আর পরিষ্কার স্পেসিফিকেশনসহ।",
  "ios-weather-app-design": "iOS-এর আবহাওয়া অ্যাপ। এখনকার আবহাওয়া আর পূর্বাভাস এক নজরে বোঝা যায়।",
  "interior-design-website-landing-page": "ইন্টেরিয়র ডিজাইন স্টুডিওর ল্যান্ডিং পেজ। শান্ত লেআউট, যাতে ঘরগুলোই নজর কাড়ে।",
  "jack-daniels-whisky-product-page": "Jack Daniel’s হুইস্কির প্রোডাক্ট পেজ, উজ্জ্বল মধু-হলুদ, গাঢ় মেরুন আর দাপুটে উপস্থাপনায়।",
  "mv-agusta-rush-motorcycle-product-page": "MV Agusta Rush মোটরসাইকেলের প্রোডাক্ট পেজ, যার পুরো আয়োজন বাইকের ডিজাইন ফুটিয়ে তোলার জন্য।",
  "pottery-website-product-page": "হাতে বানানো মাটির জিনিসের দোকানের প্রোডাক্ট পেজ। নরম রং, আর প্রতিটি জিনিসের চারপাশে যথেষ্ট ফাঁকা জায়গা।",
  "prothom-alo-landing-page": "প্রথম আলোর ল্যান্ডিং পেজ নিয়ে নতুন করে ভাবা একটা ডিজাইন প্রস্তাব, যাতে খবর পড়তে আরাম হয় আর সব গোছানো থাকে।",
  "real-estate-landing-page": "রিয়েল এস্টেটের ল্যান্ডিং পেজ, যার কেন্দ্রে প্রপার্টির তালিকা আর খোঁজার ব্যবস্থা।",
  "unique-404-error-page-design": "৪০৪ এরর পেজ, যাতে ভুল ঠিকানায় এসেও মুহূর্তটা মজার আর মনে রাখার মতো হয়।",
  "veloce-bike-home-page": "সাইকেল ব্র্যান্ড Veloce-র হোম পেজের কনসেপ্ট, হিরো সেকশনে সাইকেলটাই আসল আকর্ষণ।",
  "web-dashboard-ui-design": "ওয়েব ড্যাশবোর্ড, যেখানে তথ্য সাজানো পরিষ্কার প্যানেল আর চার্টে।",
  "white-slate-cube-product-page-ui-design": "White Slate Cube-এর প্রোডাক্ট পেজ, পরিচ্ছন্ন ও মিনিমাল ধাঁচে।",
};
