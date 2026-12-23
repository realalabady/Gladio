import type { Category, Platform, Product } from "../types";

/** النظامان اللذان يُقسم عليهما المتجر. */
export const PLATFORMS: { id: Platform; name: string }[] = [
  { id: "ios", name: "آيفون" },
  { id: "android", name: "أندرويد" },
];

export const platformPath = (id: Platform) => `/products?platform=${id}`;

// أين يظهر كل تصنيف ومنتج في واجهة المتجر. القرار للأدمن من لوحة التحكم، وهذه
// الدوال هي المكان الوحيد الذي يحدد القيمة عند غياب الحقل، حتى لا تختلف
// لوحة التحكم عمّا يراه الزائر.

export const isInHeader = (c: Category) => c.showInHeader ?? false;
export const isInFooter = (c: Category) => c.showInFooter ?? true;
export const isCategoryOnHome = (c: Category) => c.showOnHome ?? true;

/** المنتج المخفي يبقى في لوحة التحكم ولا يراه الزائر في أي صفحة. */
export const isProductVisible = (p: Product) => p.visible ?? true;

/** منتج محفوظ قبل إضافة الحقل: "مميز" كان يعني تقديمه في الرئيسية. */
export const isProductOnHome = (p: Product) =>
  p.showOnHome ?? Boolean(p.featured);

export const categoryPath = (c: Category) =>
  `/products?category=${encodeURIComponent(c.id)}`;
