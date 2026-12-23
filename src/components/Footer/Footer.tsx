import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../../store/useStore";
import { categoryPath, isInFooter } from "../../utils/storefront";
import { whatsAppLink } from "../../utils/whatsapp";
import "./Footer.css";

// السجل التجاري — من businessInfo (الإعدادات)، وقيمه الافتراضية هي أرقام شهادة
// وزارة التجارة في src/config/business.ts. مصدر واحد مع الفاتورة، فلا يختلف
// التذييل عن المستند المطبوع.
const Footer: React.FC = () => {
  const { storeInfo, businessInfo, categories } = useStore();
  const storeName = storeInfo.storeName || "Gladio";
  const crNumber = businessInfo.crNumber;
  const crUnified = businessInfo.crUnifiedNumber;
  const crVerifyUrl = businessInfo.crVerifyUrl;
  const waLink = whatsAppLink(storeInfo.storePhone);

  return (
    <footer className="footer band">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section footer-brand">
              <h3 className="footer-wordmark display">{storeName}</h3>
              <p className="footer-about">
                متجر سعودي للهواتف الذكية، آيفون وأندرويد. نكتب مواصفات كل
                جوال كاملة قبل أن تشتريه.
              </p>
              {waLink && (
                <div className="footer-social">
                  <a href={waLink} target="_blank" rel="noreferrer">
                    واتساب
                  </a>
                </div>
              )}
            </div>

            <div className="footer-section">
              <h4 className="footer-title meta">الجوالات</h4>
              <ul className="footer-links">
                {categories.filter(isInFooter).map((c) => (
                  <li key={c.id}>
                    <Link to={categoryPath(c)}>{c.name}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/products">كل الجوالات</Link>
                </li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title meta">المتجر</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/about">عن Gladio</Link>
                </li>
                <li>
                  <Link to="/contact">تواصل</Link>
                </li>
                <li>
                  <Link to="/faq">أسئلة متكررة</Link>
                </li>
                <li>
                  <Link to="/shipping">الشحن</Link>
                </li>
                <li>
                  <Link to="/returns">الاسترجاع</Link>
                </li>
                <li>
                  <Link to="/privacy">الخصوصية</Link>
                </li>
              </ul>
            </div>

            <div className="footer-section footer-reach">
              <h4 className="footer-title meta">تواصل</h4>
              <ul className="footer-contact">
                <li>
                  <span>
                    {storeInfo.storeAddress || "المملكة العربية السعودية"}
                  </span>
                </li>
                {storeInfo.storePhone && (
                  <li>
                    <a
                      href={`tel:${storeInfo.storePhone.replace(/\s+/g, "")}`}
                      dir="ltr"
                    >
                      <bdi dir="ltr">{storeInfo.storePhone}</bdi>
                    </a>
                  </li>
                )}
                {storeInfo.storeEmail && (
                  <li>
                    <a href={`mailto:${storeInfo.storeEmail}`}>
                      {storeInfo.storeEmail}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* شريط واحد: السجل التجاري (إن ضُبط أحد الرقمين في الإعدادات)، ثم شعارات
          الدفع، ثم الحقوق */}
      <div className="footer-legal">
        <div className="container footer-legal-inner">
          {(crNumber || crUnified) && (
            <div className="footer-cr">
              <img
                className="footer-cr-logo"
                src="/images/sbc-logo.svg"
                alt="المركز السعودي للتنافسية والأعمال"
                width={247}
                height={48}
              />
              <dl className="footer-cr-nums">
                {crNumber && (
                  <div>
                    <dt>السجل التجاري</dt>
                    <dd>{crNumber}</dd>
                  </div>
                )}
                {crUnified && (
                  <div>
                    <dt>الرقم الوطني الموحد</dt>
                    <dd>{crUnified}</dd>
                  </div>
                )}
              </dl>
              {crVerifyUrl && (
                <a
                  className="footer-cr-verify"
                  href={crVerifyUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  تحقّق من السجل لدى المركز السعودي للأعمال
                </a>
              )}
            </div>
          )}

          <div className="footer-copy">
            <p className="meta">
              © {new Date().getFullYear()} {storeName} · جميع الحقوق محفوظة
            </p>
            <p className="meta footer-line">آيفون وأندرويد في مكان واحد</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
