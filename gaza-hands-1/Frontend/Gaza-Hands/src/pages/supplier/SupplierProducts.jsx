import { Link } from "react-router-dom";
import Header from "../../component/header/Header";
import Footer from "../../component/footer/Footer";
import { SUPPLIER_PRODUCTS } from "./productsData";
import "./supplier-products.css";

const SupplierProducts = () => {
  return (
    <div className="supplier-products-page">
      <Header />
      <main className="supplier-products-main">
        <div className="supplier-products-container">
          <div className="supplier-products-content">
            <div className="supplier-products-top">
              <h1 className="supplier-products-title">منتجاتي</h1>
              <div className="supplier-products-add-row">
                <Link to="/supplier/products/new" className="supplier-products-add-btn">
                  إضافة منتج
                </Link>
              </div>
            </div>

            <div className="supplier-products-grid">
              {SUPPLIER_PRODUCTS.map((product) => (
                <article key={product.id} className="product-card">
                  <img src={product.image} alt="" className="product-card-image" />
                  <h2 className="product-card-title">{product.title}</h2>
                  <p className="product-card-desc">{product.description}</p>
                  <p className="product-card-price">{product.price}</p>
                  <div className="product-card-actions">
                    <Link
                      to={`/supplier/products/edit/${product.id}`}
                      className="product-btn product-btn--edit"
                    >
                      تعديل
                    </Link>
                    <button type="button" className="product-btn product-btn--delete">
                      حذف
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SupplierProducts;
