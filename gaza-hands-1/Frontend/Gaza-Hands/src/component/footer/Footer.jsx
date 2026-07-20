import React from "react";

const Footer = () => {
  return (
    <footer className="Footer_Section">
      <div className="Footer_Body">
        <div className="Footer_Container">
          <div className="Footer_Widgets_Wrapper">
            <div className="Quick_Links_Col">
              <h3 className="footer-col-title">روابط سريعة</h3>
              <ul className="Quick_Links_List">
                <li>مـــــن نحن</li>
                <li>اتصل بنــــا</li>
                <li>انضم إلينـــا</li>
              </ul>
            </div>
            <div className="Brand_Identity_Col">
              <div className="logo">
                <h3 className="logo-title">سواعد غزية </h3>
                <p className="subtitle">GAZA ARMS</p>
              </div>
              <p className="Description">
                "منصة متكاملة تربط الممولين بالموردين والعمال المهنيين لإعادة
                بناء مستقبل غزة."
              </p>
            </div>
            <div className="Contact_Social_Col">
              <div className="Contact_Details">
                <h3 className="contact-title">للتواصل</h3>
                <div className="details">
                  <p className="phone">0597045518</p>
                  <p className="phone">info@sawaed.ps</p>
                </div>
              </div>
              <div className="Social_Links">
                <h3 className="social-title">تابعنا</h3>
                <div className="Social_Icons">
                  <img
                    className="Icon"
                    src="../images/icons/Facebook.svg"
                    alt="Facebook"
                  />
                  <img
                    className="Icon"
                    src="../images/icons/Instagram.svg"
                    alt="instagram"
                  />
                  <img
                    className="Icon"
                    src="../images/icons/LinkedIn.svg"
                    alt="linkedin"
                  />
                  <img
                    className="Icon"
                    src="../images/icons/Twitter.svg"
                    alt="twitter"
                  />
                </div>
              </div>
            </div>
          </div>
          <p className="footer-copyright">
            جميع الحقوق محفوظة لمنصة سواعد غزة © 2026
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
