import type { HeroSlide } from "../types";

/**
 * صور المتجر: لقطات حقيقية من Unsplash (رخصة Unsplash المجانية، استعمال تجاري
 * بلا إسناد إلزامي). تُخدم من شبكة Unsplash مع قصّ وضغط حسب المقاس.
 * صور التصنيفات في src/data/catalog/categories.json.
 */
const unsplash = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=85&w=${w}${h ? `&h=${h}` : ""}`;

const PHOTOS = {
  iphoneSilver: "photo-1762512949121-c1fc05b36e1a", // آيفون 17 برو فضي على خلفية سوداء
  galaxyViolet: "photo-1772182098948-68e2818e9293", // جالكسي S26 الترا بنفسجي في اليد
  iphoneBlue: "photo-1726732958580-fa246c9d3751", // آيفون 16 أزرق واقف على طاولة
  galaxyPair: "photo-1772182137994-4158ac33bddd", // جالكسي S26 الترا، الشاشة والظهر
  galaxyCameras: "photo-1772182129439-7ab29e9d154c", // كاميرات جالكسي S26 الترا
  iphoneStands: "photo-1758467700568-05de57ed46c4", // خمسة أجهزة آيفون بألوانها على حوامل عرض
} as const;

export const media = {
  /** صور بداية للواجهة، يستبدلها الأدمن من لوحة التحكم. */
  hero: [
    {
      id: "default-iphone-pro",
      image: unsplash(PHOTOS.iphoneSilver, 1800, 1200),
      caption: "iPhone 17 Pro",
    },
    {
      id: "default-galaxy",
      image: unsplash(PHOTOS.galaxyViolet, 1800, 1200),
      caption: "Galaxy S26 Ultra",
    },
    {
      id: "default-iphone",
      image: unsplash(PHOTOS.iphoneBlue, 1800, 1200),
      caption: "iPhone 16",
    },
  ] as HeroSlide[],
  aboutHero: unsplash(PHOTOS.galaxyPair, 1200, 800),
  aboutBand: unsplash(PHOTOS.iphoneStands, 2400, 1030),
  /** صورة القسم البارز أسفل الرئيسية (سلسلة جالكسي). */
  spotlight: unsplash(PHOTOS.galaxyCameras, 1200, 960),
};
