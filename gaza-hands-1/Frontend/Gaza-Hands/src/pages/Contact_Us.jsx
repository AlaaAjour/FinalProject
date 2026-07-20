import Header from "../component/header/Header";
const Contact_Us = () => {
  return (
    <div>
      <Header />
      <section className="pt-5 bg-light min-vh-100 d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-lg-6">
              <h2 className="fw-bold text-color">اتصل بنا</h2>
              <div className="text-end d-inline-block">
                <div className="d-flex align-items-center justify-content-start gap-3 mb-4 ">
                  <img src="./images/icons/call.svg" alt="" />
                  <div>
                    <span className="fw-bold text-color">رقم الهاتف:</span>
                    <span className="text-muted">0597045518</span>
                  </div>
                </div>
                <div className="contact-info-item d-flex align-items-center justify-content-start gap-3 mb-4">
                  <img src="./images/icons/location.svg" alt="" />
                  <div>
                    <span className="fw-bold text-color">الموقع:</span>
                    <span className="text-muted">خان يونس، قطاع غزة</span>
                  </div>
                </div>
                <div className="contact-info-item d-flex align-items-center justify-content-start gap-3 mb-4">
                  <img src="./images/icons/sms.svg" alt="" />
                  <div>
                    <span className="fw-bold text-color">
                      البريد الإلكتروني الرسمي:
                    </span>
                    <span className="text-muted">info@sawaed.ps</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact_Us;
