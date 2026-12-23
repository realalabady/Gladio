import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import { useStore } from "../../store/useStore";
import {
  isProductVisible,
  platformPath,
  PLATFORMS,
} from "../../utils/storefront";
import "./Products.css";

const Products: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { products, categories } = useStore();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const categoryParam = searchParams.get("category");
  const platform = PLATFORMS.find((p) => p.id === searchParams.get("platform"));
  const featuredParam = searchParams.get("featured");
  const searchParam = searchParams.get("search");

  // فلترة المنتجات
  let filteredProducts = products.filter(isProductVisible);

  // فلتر حسب التصنيف
  if (categoryParam) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.category === categoryParam ||
        p.category.toLowerCase() === categoryParam.toLowerCase(),
    );
  }

  // فلتر آيفون / أندرويد: النظام محفوظ على التصنيف لا على كل منتج
  if (platform) {
    const ids = new Set(
      categories.filter((c) => c.platform === platform.id).map((c) => c.id),
    );
    filteredProducts = filteredProducts.filter((p) => ids.has(p.category));
  }

  // فلتر المنتجات المختارة
  if (featuredParam === "true") {
    filteredProducts = filteredProducts.filter((p) => p.featured);
  }

  // فلتر البحث: من رابط الصفحة وحده.
  // كان يقرأ أيضاً searchQuery العام، وهو نص حقل البحث في الرأس ويبقى في
  // الذاكرة بعد إغلاق طبقة البحث. فمن بحث عن "بكسل" ثم فتح "كل الجوالات"
  // يرى جوالاً واحداً فقط وعنوان الصفحة يقول "كل الجوالات"، بلا أي إشارة
  // إلى وجود فلتر. الفلتر الخفي أسوأ من غياب الفلتر.
  const activeSearch = searchParam;
  if (activeSearch) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.includes(activeSearch) ||
        p.nameEn.toLowerCase().includes(activeSearch.toLowerCase()) ||
        p.description.includes(activeSearch),
    );
  }

  // الترتيب
  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "name":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name, "ar"));
      break;
    case "newest":
    default:
      filteredProducts.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }

  const getPageTitle = () => {
    if (featuredParam === "true") return "المختارة";
    if (platform) return `جوالات ${platform.name}`;
    if (categoryParam) {
      const cat = categories.find(
        (c) =>
          c.id === categoryParam ||
          c.nameEn.toLowerCase() === categoryParam.toLowerCase(),
      );
      return cat?.name || categoryParam;
    }
    if (activeSearch) return `نتائج البحث: ${activeSearch}`;
    return "كل الجوالات";
  };

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1>{getPageTitle()}</h1>
          <p className="meta">عدد الجوالات: {filteredProducts.length}</p>
        </div>

        {/* Toolbar */}
        <div className="products-toolbar">
          <button
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            الفلاتر
          </button>

          <div className="toolbar-right">
            {/* Sort */}
            <div className="sort-select">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">الأحدث</option>
                <option value="price-low">السعر: من الأقل للأعلى</option>
                <option value="price-high">السعر: من الأعلى للأقل</option>
                <option value="name">الاسم</option>
              </select>
            </div>

            {/* View Mode */}
            {/* العرض: كلمات لا أيقونات */}
            <div className="view-modes">
              <button
                className={viewMode === "grid" ? "active" : ""}
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
              >
                شبكة
              </button>
              <button
                className={viewMode === "list" ? "active" : ""}
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
              >
                قائمة
              </button>
            </div>
          </div>
        </div>

        {/* Filters Sidebar */}
        {showFilters && (
          <div className="filters-sidebar">
            <h3>التصنيفات</h3>
            <ul className="category-list">
              <li>
                <Link
                  to="/products"
                  className={!categoryParam && !platform ? "active" : ""}
                >
                  كل الجوالات
                </Link>
              </li>
              {PLATFORMS.map((p) => (
                <li key={p.id}>
                  <Link
                    to={platformPath(p.id)}
                    className={platform?.id === p.id ? "active" : ""}
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    className={categoryParam === cat.id ? "active" : ""}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className={`products-grid ${viewMode}`}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <p>لا توجد منتجات</p>
            {(categoryParam || platform) && (
              <Link to="/products" className="btn btn-primary">
                عرض كل الجوالات
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
