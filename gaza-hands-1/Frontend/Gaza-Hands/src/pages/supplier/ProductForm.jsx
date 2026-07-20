import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Plus } from "lucide-react";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import { getProductById } from "./productsData";
import "./product-form.css";

const EMPTY_FORM = {
  title: "",
  price: "",
  description: "",
};

const FormField = ({ label, name, value, onChange, type = "input" }) => {
  const hasValue = value.trim() !== "";

  const focusInput = (e) => {
    e.currentTarget.querySelector(".product-form-input")?.focus();
  };

  return (
    <div
      className={`product-form-field${hasValue ? " product-form-field--filled" : ""}${type === "textarea" ? " product-form-field--textarea" : ""}`}
      onClick={focusInput}
    >
      <span className="product-form-label">{label}</span>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          className="product-form-input"
          value={value}
          onChange={onChange}
          rows={8}
        />
      ) : (
        <input
          id={name}
          name={name}
          type="text"
          className="product-form-input"
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
};

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const isEditMode = Boolean(id);
  const existingProduct = isEditMode ? getProductById(id) : null;

  const [formData, setFormData] = useState(
    existingProduct
      ? {
          title: existingProduct.title,
          price: existingProduct.price,
          description: existingProduct.description,
        }
      : EMPTY_FORM
  );
  const [productImage, setProductImage] = useState(existingProduct?.image ?? null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProductImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/supplier/products");
  };

  const isFormValid =
    formData.title.trim() !== "" &&
    formData.price.trim() !== "" &&
    formData.description.trim() !== "" &&
    productImage;

  if (isEditMode && !existingProduct) {
    return (
      <div className="product-form-page">
        <Header />
        <main className="product-form-main">
          <p className="product-form-not-found">المنتج غير موجود</p>
          <Link to="/supplier/products" className="product-form-back-link">
            العودة إلى منتجاتي
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="product-form-page">
      <Header />
      <main className="product-form-main">
        <div className="product-form-container">
          <h1 className="product-form-title">
            {isEditMode ? "تعديل منتج" : "إضافة منتجات"}
          </h1>

          <form className="product-form" onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-md-6">
                <FormField
                  label="اسم المنتج:"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
                <FormField
                  label="السعر:"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                />

                <div className="product-image-section">
                  <span className="product-image-label">صورة المنتج</span>
                  <button
                    type="button"
                    className="product-image-upload"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {productImage ? (
                      <img src={productImage} alt="" className="product-image-preview" />
                    ) : (
                      <span className="product-image-placeholder">
                        <Plus size={32} strokeWidth={1.5} />
                      </span>
                    )}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="d-none"
                    onChange={handleImageChange}
                  />
                </div>
              </div>

              <div className="col-md-6">
                <FormField
                  label="مواصفات المنتج:"
                  name="description"
                  type="textarea"
                  value={formData.description}
                  onChange={handleChange}
                />

                <button
                  type="submit"
                  className="product-form-save-btn"
                  disabled={!isFormValid}
                >
                  حفظ التعديلات
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductForm;
