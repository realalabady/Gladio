#!/usr/bin/env node
/**
 * يملأ متجراً موجوداً بالتصنيفات والجوالات من src/data/catalog/*.json، وينسخ
 * صورها إلى حاوية التخزين تحت stores/{storeId}/{products,categories}/.
 *
 * الاستخدام:
 *   npm run store:seed -- <storeId> [plan|apply|replace]
 *
 *   plan     (الافتراضي) يعرض ما سيُكتب ولا يكتب شيئاً
 *   apply    يضيف الناقص فقط، ولا يلمس ما عدّله الأدمن
 *   replace  يعيد كتابة مستندات هذا الكتالوج بقيمه الأصلية
 *
 * الوضع كلمة لا علم (--apply) لأن npm يبتلع الأعلام. انظر SHARED-DB.md §6.
 *
 * القاعدة والحاوية من .env (VITE_FIREBASE_DATABASE_ID و
 * VITE_FIREBASE_STORAGE_BUCKET)، ويتوقف السكربت إن غابت إحداهما بدل الكتابة
 * في (default) أو في الحاوية المشتركة.
 *
 * المصادقة: GOOGLE_APPLICATION_CREDENTIALS أو
 * `gcloud auth application-default login`.
 */

const { createHash } = require("crypto");
const path = require("path");
const admin = require("firebase-admin");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");

const root = path.join(__dirname, "..", "..");
try {
  process.loadEnvFile(path.join(root, ".env"));
} catch {
  // لا يوجد .env: المتغيرات من البيئة نفسها.
}

const categories = require(path.join(root, "src/data/catalog/categories.json"));
const products = require(path.join(root, "src/data/catalog/products.json"));

const [storeId, mode = "plan"] = process.argv.slice(2);
const databaseId =
  process.env.FIRESTORE_DATABASE_ID || process.env.VITE_FIREBASE_DATABASE_ID;
const bucketName = process.env.VITE_FIREBASE_STORAGE_BUCKET;
const projectId = process.env.GCLOUD_PROJECT || process.env.VITE_FIREBASE_PROJECT_ID;

if (
  !/^[a-z0-9][a-z0-9-]{0,63}$/.test(storeId || "") ||
  !["plan", "apply", "replace"].includes(mode)
) {
  console.error("Usage: npm run store:seed -- <storeId> [plan|apply|replace]");
  process.exit(1);
}
if (!databaseId || !bucketName || !projectId) {
  console.error(
    "اضبط VITE_FIREBASE_DATABASE_ID و VITE_FIREBASE_STORAGE_BUCKET و VITE_FIREBASE_PROJECT_ID في .env",
  );
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  projectId,
  storageBucket: bucketName,
});
const db = getFirestore(admin.app(), databaseId);
const bucket = admin.storage().bucket();

/** ينسخ الصورة إلى الحاوية ويعيد رابطها. القراءة عامة بقواعد storage.rules. */
async function copyImage(source, dest) {
  const res = await fetch(source, { signal: AbortSignal.timeout(30000) });
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !type.startsWith("image/")) {
    throw new Error(`تعذّر جلب الصورة (${res.status}): ${source}`);
  }
  await bucket.file(dest).save(Buffer.from(await res.arrayBuffer()), {
    resumable: false,
    contentType: type,
    metadata: { cacheControl: "public, max-age=31536000" },
  });
  // المسار ثابت والتخزين المؤقت سنة، فبصمة المصدر تجعل الصورة المستبدلة تظهر فوراً.
  const version = createHash("sha1").update(source).digest("hex").slice(0, 8);
  return `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodeURIComponent(dest)}?alt=media&v=${version}`;
}

/** photo: معرّف Unsplash، ومعه اختيارياً ?rect= لقصّ جزء من الصورة. */
const productPhoto = (photo) => {
  const url = new URL(`https://images.unsplash.com/${photo}`);
  for (const [k, v] of Object.entries({ fm: "jpg", fit: "crop", q: 82, w: 1200, h: 1500 })) {
    url.searchParams.set(k, String(v));
  }
  return url.toString();
};

async function main() {
  const store = db.doc(`stores/${storeId}`);
  if (!(await store.get()).exists) {
    console.error(`المتجر stores/${storeId} غير موجود في ${databaseId}. أنشئه أولاً بـ store:create`);
    process.exit(1);
  }

  const jobs = [
    ...categories.map(({ id, image, ...data }) => ({
      ref: store.collection("categories").doc(id),
      build: async () => ({
        ...data,
        image: await copyImage(
          image.replace("auto=format", "fm=jpg"),
          `stores/${storeId}/categories/${id}.jpg`,
        ),
      }),
      createdAt: Timestamp.now(),
    })),
    ...products.map(({ photos, ...data }, i) => ({
      ref: store.collection("products").doc(data.slug),
      build: async () => ({
        ...data,
        images: await Promise.all(
          photos.map((p, n) =>
            copyImage(productPhoto(p), `stores/${storeId}/products/${data.slug}-${n + 1}.jpg`),
          ),
        ),
      }),
      // الواجهة ترتّب بالأحدث، فالأول في الملف يأخذ أحدث تاريخ.
      createdAt: Timestamp.fromMillis(Date.now() - i * 1000),
    })),
  ];

  const results = await Promise.all(
    jobs.map(async ({ ref, build, createdAt }) => {
      const exists = (await ref.get()).exists;
      if (exists && mode !== "replace") return `موجود، تُرك كما هو: ${ref.path}`;
      if (mode === "plan") return `سيُكتب: ${ref.path}`;
      await ref.set({ ...(await build()), createdAt, updatedAt: Timestamp.now() });
      return `كُتب: ${ref.path}`;
    }),
  );
  console.log(`[${databaseId} / ${bucketName}] الوضع: ${mode}\n${results.join("\n")}`);
}

main().catch((err) => {
  console.error("\nفشل:", err.message);
  process.exit(1);
});
