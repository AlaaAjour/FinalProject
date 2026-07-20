import "./donation.css";
const DonationPage = () => {
  return (
    <section className="donation-hero">
      <div className="donation-card">
        <div className="card-header-orange">تبرع الآن</div>
        <div className="card-body-custom">
          <div className="amount-input-wrapper">
            <input type="text" className="form-control amount-input" />
            <span className="dollar-icon">
              <img src="./images/icons/dollar-square.svg" alt="" />
            </span>
          </div>
          <p className="donation-note">شكراً لمساهمتك في إعادة إعمار غزة.</p>
          <div className="d-flex justify-content-between gap-3">
            <button type="button" className="btn btn-cancel flex-grow-1">
              إلغاء
            </button>
            <button type="button" className="btn btn-confirm flex-grow-1">
              تأكيد
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationPage;
