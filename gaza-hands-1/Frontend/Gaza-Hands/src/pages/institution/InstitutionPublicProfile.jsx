import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import FundingRequestModal from "./FundingRequestModal";
import FundingRequestSuccess from "./FundingRequestSuccess";
import {
  getInstitutionProfile,
  isProfileComplete,
} from "./institutionProfileStorage";
import "./institution-public-profile.css";

const INFO_ITEMS = [
  { label: "سنة التأسيس", key: "foundationYear" },
  { label: "الموقع", key: "location" },
  { label: "رقم الترخيص الحكومي", key: "licenseNumber" },
];

const InstitutionPublicProfile = () => {
  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);
  const [showFundingSuccess, setShowFundingSuccess] = useState(false);
  const profile = getInstitutionProfile();

  if (!isProfileComplete(profile)) {
    return <Navigate to="/institution/profile" replace />;
  }

  const websiteHref = profile.website.startsWith("http")
    ? profile.website
    : `https://${profile.website}`;

  return (
    <div className="institution-public-profile-page">
      <Header />
      <main className="institution-public-profile-main">
        <div className="institution-public-profile-container">
          {showFundingSuccess ? (
            <FundingRequestSuccess />
          ) : (
          <section className="institution-profile-hero">
            <div className="institution-profile-logo-wrap">
              <img
                src={profile.profileImage}
                alt=""
                className="institution-profile-logo"
              />
            </div>

            <h1 className="institution-profile-name">{profile.organizationName}</h1>
            <p className="institution-profile-sector">{profile.reliefSectorType}</p>

            <div className="institution-profile-info-row">
              {INFO_ITEMS.map(({ label, key }) => (
                <span key={key} className="institution-profile-info-item">
                  {label}: {profile[key]}
                </span>
              ))}
            </div>

            <a
              href={websiteHref}
              className="institution-profile-website"
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.website}
            </a>

            <div className="institution-profile-actions">
              <Link
                to="/institution/profile/edit"
                className="institution-profile-edit-btn"
              >
                تعديل الملف الشخصي
              </Link>

              <button
                type="button"
                className="institution-funding-btn"
                onClick={() => setIsFundingModalOpen(true)}
              >
                تقديم طلب تمويل
              </button>
            </div>
          </section>
          )}
        </div>
      </main>
      <FundingRequestModal
        isOpen={isFundingModalOpen}
        onClose={() => setIsFundingModalOpen(false)}
        onSuccess={() => setShowFundingSuccess(true)}
      />
      <Footer />
    </div>
  );
};

export default InstitutionPublicProfile;
