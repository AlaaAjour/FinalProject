import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../component/header/Header";
import { getHomeRouteByRole, login } from "../services/authService";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { user } = await login(email, password);
      navigate(getHomeRouteByRole(user.role));
    } catch (err) {
      setError(err.message || "فشل تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <main>
        <form onSubmit={handleSubmit}>
          <p className="text-color text-center title-form">تسجيل الدخول</p>
          <p className="text-center content-form">
            أهلاً بك في منصة سواعد غزيّة
          </p>

          <div className="mb-3 text-end">
            <input
              type="email"
              className="form-control text-end"
              placeholder="الإيميل: example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 text-end">
            <input
              type="password"
              className="form-control text-end"
              placeholder="كلمة المرور: ••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "جاري الدخول..." : "تسجيل الدخول"}
          </button>

          <p className="text-center text-muted small">
            <span>ليس لديك حساب؟</span>
            <Link className="account fw-bold ms-1 text-color" to="/Signup">
              إنشاء حساب
            </Link>
          </p>

          {error && <p className="text-center text-danger">{error}</p>}
        </form>
      </main>
    </div>
  );
};

export default SignIn;
