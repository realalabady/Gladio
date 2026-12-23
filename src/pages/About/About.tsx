import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../store/useStore";
import { useReveal } from "../../hooks/useReveal";
import { media } from "../../config/media";
import "./About.css";

// كيف نختار الجوالات — معايير لا شعارات. بلا أيقونات (BRAND.md §5).
const CRITERIA = [
  {
    k: "الأصالة",
    v: "نبيع الأجهزة الجديدة فقط. كل جوال يصلك بختم المصنع، ورقم IMEI قابل للتحقق.",
  },
  {
    k: "الضمان",
    v: "نوضّح لك مدة الضمان وجهته قبل الشراء، لا بعد الاستلام.",
  },
  {
    k: "المواصفات",
    v: "المعالج، السعة، الشاشة والكاميرا. نكتب الأرقام كما هي من المصنّع، لا كما تقولها الإعلانات.",
  },
  {
    k: "الشريحة",
    v: "نذكر نوع الشريحة في كل جوال، عادية أو eSIM، حتى يشتغل رقمك عليه من أول يوم بلا مفاجآت.",
  },
];

const About: React.FC = () => {
  const { storeInfo } = useStore();
  const storeName = storeInfo.storeName || "Gladio";
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <div className="about-page" ref={revealRef}>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="reveal">
            <span className="meta about-eyebrow">عن {storeName}</span>
            <h1 className="display about-title">
              نبيع الجوال بمواصفاته، لا بإعلانه
            </h1>
            <p className="about-lede">
              {storeName} متجر سعودي للهواتف الذكية: آيفون من Apple، وأندرويد من
              سامسونج وجوجل وشاومي وون بلس. نختار كل جوال ونكتب مواصفاته بالأرقام،
              ثم نترك القرار لك.
            </p>
          </div>
          <figure className="about-figure reveal">
            <div className="photo-frame about-photo">
              <img
                src={media.aboutHero}
                alt="جالكسي S26 الترا من الأمام والخلف على طاولة خشبية"
                className="photo"
                width="1200"
                height="800"
              />
            </div>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="fold-rule" />
          <div className="criteria">
            <h2 className="display criteria-title">كيف نختار الجوالات</h2>
            <dl className="criteria-list">
              {CRITERIA.map((c) => (
                <div key={c.k} className="criteria-row reveal">
                  <dt className="criteria-key display">{c.k}</dt>
                  <dd className="criteria-value">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="about-band">
        <div className="photo-frame about-band-photo">
          <img
            src={media.aboutBand}
            alt="خمسة أجهزة آيفون بألوان مختلفة على حوامل عرض"
            className="photo"
            loading="lazy"
            width="2400"
            height="1030"
          />
        </div>
      </section>

      <section className="section">
        <div className="container about-close">
          <div className="reveal">
            <h2 className="display">
              الجوال تشتريه مرة، وتستعمله كل ساعة
            </h2>
            <p>
              لذلك لا نستعجل التشكيلة. ندخل الجوال إذا استحق، ونخرجه إذا ظهر
              أفضل منه بنفس السعر، ونكتب لك السبب في وصفه. إن لم تجد ما تبحث
              عنه، اسأل — غالباً نعرف أين نجده.
            </p>
            <div className="about-actions">
              <Link to="/products" className="btn btn-primary btn-lg">
                تصفّح الجوالات
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                اسألنا
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
