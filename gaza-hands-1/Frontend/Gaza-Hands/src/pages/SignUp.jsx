import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../component/header/Header";
import { getHomeRouteByRole, register } from "../services/authService";

const ROLE_OPTIONS = [
  { value: "supplier", label: "مورد" },
  { value: "organization", label: "مؤسسة" },
  { value: "worker", label: "عامل" },
];

const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [role, setRole] = useState("supplier");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPass) {
      setError("كلمة المرور غير متطابقة");
      return;
    }

    setLoading(true);

    try {
      const { user } = await register({
        name,
        email,
        password,
        password_confirmation: confirmPass,
        role,
        phone,
      });
      navigate(getHomeRouteByRole(user.role));
    } catch (err) {
      setError(err.message || "فشل إنشاء الحساب");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <main className="py-5">
        <form className="py-5" onSubmit={handleSubmit}>
          <p className="text-color text-center title-form">إنشاء حساب جديد</p>
          <p className="text-center content-form">
            أهلاً بك في منصة سواعد غزيّة
          </p>

          <div className="mb-3 text-end">
            <input
              type="text"
              className="form-control text-end"
              placeholder="الاسم: محمد احمد"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              type="tel"
              className="form-control text-end"
              dir="rtl"
              placeholder="رقم الجوال: 059XXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="mb-3 text-end">
            <select
              className="form-control text-end"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              {ROLE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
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

          <div className="mb-3 text-end">
            <input
              type="password"
              className="form-control text-end"
              placeholder="تأكيد كلمة المرور: ••••••••••"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "جاري الإنشاء..." : "إنشاء حساب"}
          </button>

          <p className="text-center text-muted small">
            <span>لديك حساب بالفعل؟ </span>
            <Link className="account fw-bold ms-1 text-color" to="/Signin">
              تسجيل الدخول
            </Link>
          </p>

          {error && <p className="text-center text-danger">{error}</p>}
        </form>
      </main>
    </div>
  );
};

export default SignUp;
