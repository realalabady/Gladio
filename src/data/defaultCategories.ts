import type { Category } from "../types";
import categories from "./catalog/categories.json";

/** معرّف ثابت: القسم البارز أسفل الرئيسية (سلسلة جالكسي) يربط بهذا التصنيف. */
export const SPOTLIGHT_ID = "samsung";

/**
 * نقطة بداية فقط: تُكتب في قاعدة البيانات بضغطة من صفحة التصنيفات وهي فارغة،
 * أو بسكربت store:seed الذي يقرأ الملف نفسه. بعدها يعدّلها الأدمن أو يحذفها.
 * واجهة المتجر لا تقرأ من هنا أبداً.
 */
export const DEFAULT_CATEGORIES = categories as Category[];
