import { useRef, useState } from "react";
import { X, Plus, FileText } from "lucide-react";
import "./funding-request-modal.css";

const FundingField = ({ label, name, value, onChange, type = "input" }) => {
  const hasValue = value.trim() !== "";

  const focusInput = (e) => {
    e.currentTarget.querySelector(".funding-input")?.focus();
  };

  return (
    <div
      className={`funding-input-group${type === "textarea" ? " funding-input-group--textarea" : ""}${hasValue ? " funding-input-group--filled" : ""}`}
      onClick={focusInput}
    >
      <span className="funding-inline-label">{label}</span>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          className="funding-input"
          value={value}
          onChange={onChange}
          rows={4}
        />
      ) : (
        <input
          id={name}
          name={name}
          type="text"
          className="funding-input"
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
};

const FundingRequestModal = ({ isOpen, onClose, onSuccess }) => {
  const [caseName, setCaseName] = useState("");
  const [notes, setNotes] = useState("");
  const [reportFile, setReportFile] = useState(null);
  const [isFileModalOpen, setIsFileModalOpen] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setCaseName("");
    setNotes("");
    setReportFile(null);
    setIsFileModalOpen(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReportFile(file);
    setIsFileModalOpen(false);
    e.target.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    resetForm();
    onClose();
    onSuccess?.();
  };

  const isFormValid = caseName.trim() !== "" && Boolean(reportFile);

  return (
    <>
      <div className="funding-request-overlay" onClick={handleClose}>
        <div
          className="funding-request-modal"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="funding-request-modal-title"
        >
          <button
            type="button"
            className="funding-request-close"
            onClick={handleClose}
            aria-label="إغلاق"
          >
            <X size={20} strokeWidth={2} />
          </button>

          <h2 id="funding-request-modal-title" className="funding-request-title">
            طلب تمويل جديد
          </h2>

          <form className="funding-request-form" onSubmit={handleSubmit}>
            <FundingField
              label="الحالة التي ترغب بطلب التمويل لها:"
              name="caseName"
              value={caseName}
              onChange={(e) => setCaseName(e.target.value)}
            />

            <div
              className={`funding-report-section${reportFile ? " funding-report-section--filled" : ""}`}
            >
              <span className="funding-report-label">إرفاق التقرير الفني:</span>
              <button
                type="button"
                className={`funding-report-upload${reportFile ? " funding-report-upload--filled" : ""}`}
                onClick={() => setIsFileModalOpen(true)}
              >
                {reportFile ? (
                  <span className="funding-report-file">
                    <FileText size={22} strokeWidth={1.75} className="funding-report-file-icon" />
                    <span className="funding-report-filename">{reportFile.name}</span>
                  </span>
                ) : (
                  <span className="funding-report-placeholder">
                    <Plus size={32} strokeWidth={1.5} />
                  </span>
                )}
              </button>
            </div>

            <FundingField
              label="ملاحظات:"
              name="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              type="textarea"
            />

            <button
              type="submit"
              className="funding-submit-btn"
              disabled={!isFormValid}
            >
              تأكيد وإرسال الطلب
            </button>
          </form>
        </div>
      </div>

      {isFileModalOpen && (
        <div
          className="funding-file-overlay"
          onClick={() => setIsFileModalOpen(false)}
        >
          <div
            className="funding-file-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="funding-file-modal-title"
          >
            <div className="funding-file-modal-card">
              <p id="funding-file-modal-title" className="funding-file-modal-title">
                إرفاق ملفات الحالة
              </p>
              <button
                type="button"
                className="funding-file-option"
                onClick={() => fileInputRef.current?.click()}
              >
                <FileText size={22} strokeWidth={1.75} className="funding-file-option-icon" />
                <span>اختيار ملف PDF (التقرير الفني)</span>
              </button>
            </div>
            <button
              type="button"
              className="funding-file-cancel"
              onClick={() => setIsFileModalOpen(false)}
            >
              إلغاء
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="funding-hidden-input"
              onChange={handleFileChange}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default FundingRequestModal;
