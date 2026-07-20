import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import "./home.css";
import { ChevronDown } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    number: 1,
    title: "اختر القسم المناسب",
    description:
      "حدد هويتك سواء كنت عاملاً يبحث عن فرصة، مورداً للمواد، أو مؤسسة مانحة.",
  },
  {
    number: 2,
    title: "تواصل مباشرة",
    description:
      "تصفح القوائم المحدثة وتواصل مع الأطراف المعنية بكل سهولة وسرعة.",
  },
  {
    number: 3,
    title: "ابدأ الإعمار",
    description:
      "بالتعاون والتنسيق المشترك، نبدأ خطواتنا العملية لإعادة بناء مدينتنا.",
  },
];

const TESTIMONIALS = [
  {
    text: `" منصة سواعد غزة كانت الجسر الذي ربطنا بأفضل الكوادر المهنية في وقت قياسي. بفضلهم، استطعنا تسريع عمليات الإعمار وتوفير الجهد في البحث عن الموردين الموثوقين"`,
    name: "م. أحمد ياسين",
    role: "مدير مشروع إغاثي - خان يونس",
    avatar: "/images/Ellipse 1.png",
  },
  {
    text: `" من خلال سواعد غزة، وجدتُ فرصة العمل التي تناسب مهاراتي في مجال البناء. النظام سهل وواضح، ويضمن حقوق جميع الأطراف بكل شفافية"`,
    name: "أ. محمد العامودي",
    role: "عامل مهني - غزة",
    avatar: "/images/986971ec51e74a0d95158627e0af97f6a6057bc2.jpg",
  },
];

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <main className="home-main">
        <section className="hero-section min-vh-100 d-flex justify-content-center">
          <div>
            <div className="hero-content text-center text-white">
              <h1 className="fw-bold mb-4">سواعد غزة</h1>
              <p className="hero-subtitle">نبني الأمل من قلب الركام</p>
            </div>
            <div className="row justify-content-center cards-wrapper">
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="info-card text-center">
                  <div className="icon-box">
                    <img src="/images/icons/Workers_Icon.svg" alt="" />
                  </div>
                  <h4>العمال</h4>
                  <p>
                    تـواصل مع فرق إزالة الردم، الفنيين، والمقاوليـن للمساعدة في
                    عمليات التنظيف والترميم
                  </p>
                  <button type="button" className="btn btn-enter">
                    دخول القسم
                  </button>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="info-card text-center">
                  <div className="icon-box">
                    <img src="/images/icons/Suppliers_Icon.svg" alt="" />
                  </div>
                  <h4>الموردون</h4>
                  <p>
                    تــــوفير الخيـام، الشـوادر، الأخشاب، ومـــــــــواد البناء
                    الأساسيــــــــــــة لـــــــــــــدعم مــــــــــــراكز
                    الإيــواء
                  </p>
                  <button type="button" className="btn btn-enter">
                    دخول القسم
                  </button>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mb-4">
                <div className="info-card text-center">
                  <div className="icon-box">
                    <img src="/images/icons/Donors_Icon.svg" alt="" />
                  </div>
                  <h4>المؤسسات المانحة</h4>
                  <p>
                    مساحــــــــــة مــــــخصصة للجمعيات والمؤسسات الإغاثية
                    لتمويل مشاريع الإعمار ودعــــــــــــــــــــــــــم العمال
                  </p>
                  <button type="button" className="btn btn-enter">
                    دخول القسم
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="support_Fields_Section">
            <div className="container">
              <div className="text-center mb-5">
                <h2 className="fw-bold text-color display-6">
                  مجالات الدعم والإعمار
                </h2>
              </div>
              <div className="row g-4 justify-content-center services_Grid_Container">
                <div className="col-lg-5 col-md-6 service_Card_Tent">
                  <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex justify-content-between align-items-center">
                    <div className="rounded-circle d-flex justify-content-center align-items-center icon-fields">
                      <img src="/images/icons/Plumbing_Icon.svg" alt="" />
                    </div>
                    <div>
                      <h5 className="fw-bold text-color fw-bolder">بناء خيمة</h5>
                      <p className="text-muted small my-3">
                        تـــــأمين وتركيب خيمة إيواء مقاومــة للظروف الجوية في
                        المناطق المتضررة.
                      </p>
                      <button type="button" className="btn btn-request rounded-pill px-4 btn-sm">
                        اطلب الخدمة الآن
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5 col-md-6 service_Card_Plumbing">
                  <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex justify-content-between align-items-center">
                    <div className="bg-success-subtle rounded-circle d-flex justify-content-center align-items-center icon-fields">
                      <img src="/images/icons/Plumbing_Icon.svg" alt="" />
                    </div>
                    <div>
                      <h5 className="fw-bold text-color">سباكة وصرف صحي</h5>
                      <p className="text-muted small my-3">
                        صيانــة وتمديد شبكـــات المياه والصرف الصحي للمناطق
                        المتضررة.
                      </p>
                      <button type="button" className="btn btn-request rounded-pill px-4 btn-sm">
                        اطلب الخدمة الآن
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5 col-md-6 service_Card_Renovation">
                  <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex justify-content-between align-items-center">
                    <div className="bg-success-subtle rounded-circle d-flex justify-content-center align-items-center icon-fields">
                      <img
                        src="/images/icons/Renovation_Vector_Details.svg"
                        alt=""
                      />
                    </div>
                    <div>
                      <h5 className="fw-bold text-color">ترميم بناء</h5>
                      <p className="text-muted small my-3">
                        إعادة تأهيل وترميم البيوت المتضررة لضمان عودة آمنة
                        للعائلات.
                      </p>
                      <button type="button" className="btn btn-request rounded-pill px-4 btn-sm">
                        اطلب الخدمة الآن
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5 col-md-6 service_Card_Others">
                  <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex justify-content-between align-items-center gap-3">
                    <div className="bg-success-subtle rounded-circle d-flex justify-content-center align-items-center icon-fields">
                      <img src="/images/icons/Others_Icon.svg" alt="" />
                    </div>
                    <div>
                      <h5 className="fw-bold text-color">خدمات أخرى</h5>
                      <p className="text-muted small my-3">
                        تقديم الدعم اللوجستي وتوفير الاحتياجات الأساسية العاجلة.
                      </p>
                      <button type="button" className="btn btn-request rounded-pill px-4 btn-sm">
                        اطلب الخدمة الآن
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5 bg-light needs_Section">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-success display-6">
                احتياجات بناء المأوى
              </h2>
            </div>
            <div className="row g-4 justify-content-center products_Cards_Grid">
              <div className="col-lg-3 col-md-6 tents_Product_Card">
                <div className="card border-0 shadow-sm rounded-4 h-100">
                  <img
                    src="/images/2.jpg"
                    className="card-img-top rounded-top-4"
                    alt=""
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold text-color">خيام إيواء متكاملة</h5>
                    <p className="text-muted small">
                      خيام متينة مقاومة للعوامل الجوية، مصممة لتوفير الخصوصية
                      والأمان التام للعائلات في مختلف الظروف
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 wood_Product_Card">
                <div className="card border-0 shadow-sm rounded-4 h-100">
                  <img
                    src="/images/3.jpg"
                    className="card-img-top rounded-top-4"
                    alt=""
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold text-color">أخشاب بناء وتدعيم</h5>
                    <p className="text-muted small">
                      مرابيع وألواح خشبية منتقاة بعناية، تستخدم لتقوية
                      الهياكـــــــل وبناء القواعد المتينة للمآوي المؤقتة
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 product_Card_Item">
                <div className="card border-0 shadow-sm rounded-4 h-100">
                  <img
                    src="/images/4.jpg"
                    className="card-img-top rounded-top-4"
                    alt=""
                  />
                  <div className="card-body text-center">
                    <h5 className="fw-bold text-success">شوادر وحماية عازلة</h5>
                    <p className="text-muted small">
                      أغطية شوادر قوية مقاومـــــــــة للمياه والرطوبة، مثالية
                      لتغطية الأسقف وحماية الممتلكات من الأمطار وعوامل الطبيعة
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center home-show-more-wrap">
              <button type="button" className="home-show-more-btn">
                <span>أظهر المزيد</span>
                <ChevronDown size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
        </section>

        <section className="Workflow-Steps-Container py-5">
          <h2 className="workflow-title">كيف يعمل موقع سواعد غزة؟</h2>
          <div className="Steps_Grid_Wrapper">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.number} className="step-card">
                <div className="Step_Number_Badge">{step.number}</div>
                <div className="Step_Text_Content">
                  <h3 className="step-card-title">{step.title}</h3>
                  <p className="step-card-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="Testimonials_Grid_Wrapper pb-5">
          <h2 className="testimonials-title">ماذا يقول شركاؤنا ؟</h2>
          <div className="Feedback_Content_Wrapper">
            {TESTIMONIALS.map((item) => (
              <p key={item.name} className="feedback-text">
                {item.text}
              </p>
            ))}
          </div>
          <div className="Reviewer_Info_Container">
            <div className="Partners_Names_Photos_Group">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.name}
                  className={
                    item.name.includes("ياسين")
                      ? "Partner_Identity_Right"
                      : "Partner_Identity_Left"
                  }
                >
                  <img
                    className="Partner_Avatar"
                    src={item.avatar}
                    alt={item.name}
                  />
                  <div
                    className={
                      item.name.includes("ياسين")
                        ? "Partner_Details_Wrapper"
                        : "AlAmoudi_Info_Box"
                    }
                  >
                    <h4
                      className={
                        item.name.includes("ياسين")
                          ? "partner1-name"
                          : "partner2-name"
                      }
                    >
                      {item.name}
                    </h4>
                    <p
                      className={
                        item.name.includes("ياسين")
                          ? "partner1-role"
                          : "partner2-role"
                      }
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="Ratings_Group_Wrapper">
              <div className="Rating_Stars_Left">
                {[...Array(5)].map((_, index) => (
                  <span key={`left-${index}`} className="star-icon">
                    ★
                  </span>
                ))}
              </div>
              <div className="Rating_Stars_Right">
                {[...Array(5)].map((_, index) => (
                  <span key={`right-${index}`} className="star-icon">
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
