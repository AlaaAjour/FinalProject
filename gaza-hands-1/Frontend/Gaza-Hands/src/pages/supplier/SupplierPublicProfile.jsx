import { Link, Navigate } from "react-router-dom";
import { Package, MapPin, Truck } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import { getSupplierProfile, isProfileComplete } from "./supplierProfileStorage";
import { SUPPLIER_PRODUCTS } from "./productsData";
import "./supplier-public-profile.css";

const INFO_ITEMS = [
  { label: "التوفر", value: "كميات ضخمة جاهزة", Icon: Package },
  { label: "الموقع", key: "location", Icon: MapPin },
  { label: "التوصيل", value: "متاح لكافة المناطق", Icon: Truck },
];

const SupplierPublicProfile = () => {
  const profile = getSupplierProfile();

  if (!isProfileComplete(profile)) {
    return <Navigate to="/supplier/profile" replace />;
  }

  const aboutTitle = profile.companyName.startsWith("شركة")
    ? `عن ${profile.companyName}`
    : `عن شركة ${profile.companyName}`;

  return (
    <div className="supplier-public-profile-page">
      <Header />
      <main className="supplier-public-profile-main">
        <div className="supplier-public-profile-container">
          <section className="public-profile-hero">
            <div className="public-profile-brand-row">
              <div className="public-profile-logo-wrap">
                <img
                  src={profile.profileImage}
                  alt=""
                  className="public-profile-logo"
                />
              </div>
              <div className="public-profile-brand-text">
                <div className="public-profile-name-row">
                  <h1 className="public-profile-company-name">{profile.companyName}</h1>
                  <span className="public-profile-hours-badge">
                    ساعات العمل: {profile.workingHours}
                  </span>
                </div>
                <p className="public-profile-tagline">{profile.supplyType}</p>
              </div>
            </div>

            <div className="public-profile-info-bar">
              {INFO_ITEMS.map(({ label, key, value, Icon }) => (
                <div key={label} className="public-profile-info-item">
                  <Icon size={18} strokeWidth={2} />
                  <span>
                    {label}: {value ?? profile[key]}
                  </span>
                </div>
              ))}
            </div>

            <Link to="/supplier/profile/edit" className="public-profile-edit-btn">
              تعديل الملف الشخصي
            </Link>
          </section>

          <section className="public-profile-about">
            <h2 className="public-profile-section-title">{aboutTitle}</h2>
            <p className="public-profile-about-text">{profile.bio}</p>
          </section>

          <section className="public-profile-products">
            <h2 className="public-profile-products-title">مواد البناء المتوفرة</h2>
            <div className="public-profile-products-grid">
              {SUPPLIER_PRODUCTS.map((product) => (
                <article key={product.id} className="public-product-card">
                  <img src={product.image} alt="" className="public-product-card-image" />
                  <h3 className="public-product-card-title">{product.title}</h3>
                  <p className="public-product-card-desc">{product.description}</p>
                  <p className="public-product-card-price">{product.price}</p>
                  <button type="button" className="public-product-order-btn">
                    اطلب الآن
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SupplierPublicProfile;
