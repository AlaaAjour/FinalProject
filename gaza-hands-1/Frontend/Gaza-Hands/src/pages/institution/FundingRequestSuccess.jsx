import { Check } from "lucide-react";
import "./funding-request-success.css";

const FundingRequestSuccess = () => {
  return (
    <section className="funding-success-section">
      <div className="funding-success-icon-wrap">
        <Check size={48} strokeWidth={2.5} />
      </div>
      <h2 className="funding-success-title">تم إرسال الطلب بنجاح</h2>
      <p className="funding-success-subtitle">
        شكراً لمساهمتك في إعادة اعمار غزة .
      </p>
    </section>
  );
};

export default FundingRequestSuccess;
