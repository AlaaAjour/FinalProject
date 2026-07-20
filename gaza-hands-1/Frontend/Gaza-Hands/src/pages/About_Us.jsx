import Header from "../component/header/Header";

const About_Us = () => {
  return (
    <div>
      <Header />
      <section className="call-us-section py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-9">
              <h2 className="text-color fw-bold mb-5">من نحن ؟</h2>
              <p className="text-muted mb-4">
                سواعد غزة هي منصة إنسانية تقنية متكاملة، صُممت لتنظيم وتسهيل
                عمليات ترميم المنازل المتضررة في قطاع غزة.
              </p>
              <p className="text-muted mb-4">
                يعمل الموقع كحلقة وصل رقمية تجمع بين المواطنين الباحثين عن
                الدعم، والمهندسين الذين يقدمون التقارير الفنية الموثقة،
                والمؤسسات المانحة التي توفر التمويل، وصولاً إلى الموردين
                المحليين.
              </p>
              <p className="text-muted">
                هدفنا هو تحويل عملية الإغاثة إلى منظومة شفافة، سريعة، ومنظمة
                تضمن جودة الإعمار ودعم الاقتصاد المحلي.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About_Us;
