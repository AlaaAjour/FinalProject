import { Navigate } from "react-router-dom";
import { Wallet } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import { getSupplierProfile, isProfileComplete } from "./supplierProfileStorage";
import "./supplier-wallet.css";

const SupplierWallet = () => {
  const profile = getSupplierProfile();

  if (!isProfileComplete(profile)) {
    return <Navigate to="/supplier/profile" replace />;
  }

  return (
    <div className="supplier-wallet-page">
      <Header />
      <main className="supplier-wallet-main">
        <div className="supplier-wallet-container">
          <h1 className="supplier-wallet-title">محفظتي</h1>

          <div className="wallet-card">
            <div className="wallet-card-inner-border" aria-hidden="true" />
            <div className="wallet-card-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <svg
              className="wallet-card-wave"
              viewBox="0 0 408 32"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 20 C68 32 136 8 204 20 C272 32 340 8 408 20 V32 H0 Z"
                fill="#FFFFFF"
                fillOpacity="0.12"
              />
            </svg>

            <div className="wallet-card-content">
              <p className="wallet-balance-label">الرصيد المتوفر</p>
              <p className="wallet-balance-amount">$500</p>
              <button type="button" className="wallet-withdraw-btn">
                <Wallet size={20} strokeWidth={2} />
                <span>سحب الرصيد المتوفر</span>
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SupplierWallet;
