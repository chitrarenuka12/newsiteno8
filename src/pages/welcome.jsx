import { useState } from "react";
import { useNavigate } from "react-router-dom";
import welcomeImg from "../assets/welcome.jpg";
import logoImg from "../assets/logo.png";

const welcomeTranslations = {
  login: {
    en: "Login",
    ar: "تسجيل الدخول",
    he: "התחברות"
  },
  signup: {
    en: "Sign Up",
    ar: "إنشاء حساب",
    he: "הרשמה"
  },
  email: {
    en: "Email",
    ar: "البريد الإلكتروني",
    he: "אימייל"
  },
  password: {
    en: "Password",
    ar: "كلمة المرور",
    he: "סיסמה"
  },
  forgot: {
    en: "Forgot password?",
    ar: "نسيت كلمة المرور؟",
    he: "שכחת סיסמה?"
  },
  reset: {
    en: "Reset Password",
    ar: "إعادة تعيين كلمة المرور",
    he: "איפוס סיסמה"
  },
  cancel: {
    en: "Cancel",
    ar: "إلغاء",
    he: "ביטול"
  },
  firstName: {
    en: "First Name",
    ar: "الاسم الأول",
    he: "שם פרטי"
  },
  lastName: {
    en: "Last Name",
    ar: "اسم العائلة",
    he: "שם משפחה"
  },
  phone: {
    en: "Phone Number",
    ar: "رقم الهاتف",
    he: "מספר טלפון"
  },
  confirmPassword: {
    en: "Confirm Password",
    ar: "تأكيد كلمة المرور",
    he: "אישור סיסמה"
  },
  dontHave: {
    en: "Don’t have an account?",
    ar: "ليس لديك حساب؟",
    he: "אין לך חשבון?"
  },
  alreadyHave: {
    en: "Already have an account?",
    ar: "لديك حساب بالفعل؟",
    he: "כבר יש לך חשבון?"
  },
  loginBtn: {
    en: "Login",
    ar: "تسجيل الدخول",
    he: "התחברות"
  },
  signupBtn: {
    en: "Sign Up",
    ar: "إنشاء حساب",
    he: "הרשמה"
  }
};

export default function WelcomePage() {
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotPassword, setForgotPassword] = useState("");
  const [forgotConfirm, setForgotConfirm] = useState("");

  // Handle Forgot Password
  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (forgotPassword !== forgotConfirm) {
      alert("Passwords do not match.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const idx = users.findIndex(u => u.email === forgotEmail);
    if (idx === -1) {
      alert("Email not found.");
      return;
    }
    users[idx].password = forgotPassword;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Password updated successfully!");
    setShowForgot(false);
    setForgotEmail("");
    setForgotPassword("");
    setForgotConfirm("");
  };
  const navigate = useNavigate();
  const [showSignup, setShowSignup] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });
  const [language, setLanguage] = useState('en');
  const isRTL = language === 'ar' || language === 'he';

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    // Check for admin credentials
    if (loginEmail === "admin@enkonix.in" && loginPassword === "admin123") {
      localStorage.setItem("firstname", "admin");
      localStorage.setItem("lastname", "dashboard");
      localStorage.setItem("email", loginEmail);
      navigate("/admindashboard");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === loginEmail && u.password === loginPassword);
    if (user) {
      // Store user details in localStorage for dashboard/avatar
      localStorage.setItem("firstname", user.firstName || "");
      localStorage.setItem("lastname", user.lastName || "");
      localStorage.setItem("email", user.email || "");
      navigate("/home1");
    } else {
      alert("Invalid email or password.");
    }
  };

  // Handle Signup
  const handleSignup = (e) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === signupData.email)) {
      alert("Email already registered.");
      return;
    }
    const now = new Date();
    const newUser = {
      firstName: signupData.firstName,
      lastName: signupData.lastName,
      email: signupData.email,
      phone: signupData.phone,
      password: signupData.password,
      signupTime: now.toLocaleTimeString(),
      signupDate: now.toLocaleDateString()
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful!");
    setShowSignup(false);
    setSignupData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: ""
    });
  };

  return (
    <div className="grid h-screen  md:grid-cols-2" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* LEFT SECTION */}
      <div className="bg-[#00bfff] relative w-full h-full min-h-[200px]">
        <img 
          src={welcomeImg} 
          alt="Welcome" 
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      {/* RIGHT SECTION */}
      <div className="flex items-center bg-[#00BFFF]/10 justify-center p-4 md:p-8">
        <div className="w-full max-w-md">
          <div className="mb-4 flex justify-end">
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm"
              style={{ minWidth: 120 }}
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="he">עברית</option>
            </select>
          </div>
          {!showSignup && !showForgot ? (
            /* LOGIN FORM */
            <>
              <div className="flex flex-col items-left mb-4">
                <img src={logoImg} alt="Logo" className="h-13 w-20 mb-2" />
              </div>
              <h2 className="text-2xl font-bold mb-6 text-left">{welcomeTranslations.login[language]}</h2>
              <form className="space-y-4" onSubmit={handleLogin}>
                <input 
                  type="email" 
                  placeholder={welcomeTranslations.email[language]} 
                  className="w-full border p-3 rounded-lg"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  required
                />
                <input 
                  type="password" 
                  placeholder={welcomeTranslations.password[language]} 
                  className="w-full border p-3 rounded-lg"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  required
                />
                <div className="flex justify-between items-center text-sm">
                  <button type="button" className="text-[#00BFFF] hover:underline" onClick={() => setShowForgot(true)}>{welcomeTranslations.forgot[language]}</button>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#00BFFF] text-white p-3 rounded-lg hover:bg-[#00BFFF]"
                >
                  {welcomeTranslations.loginBtn[language]}
                </button>
              </form>
              <p className="mt-4 text-sm text-gray-600">
                {welcomeTranslations.dontHave[language]}{" "}
                <button 
                  className="text-[#00BFFF] hover:underline" 
                  onClick={() => setShowSignup(true)}
                >
                  {welcomeTranslations.signupBtn[language]}
                </button>
              </p>
            </>
          ) : showForgot ? (
            /* FORGOT PASSWORD FORM */
            <>
              <div className="flex flex-col items-left mb-4">
                <img src={logoImg} alt="Logo" className="h-13 w-20 mb-2" />
              </div>
              <h2 className="text-2xl font-bold mb-6 text-left">{welcomeTranslations.reset[language]}</h2>
              <form className="space-y-4" onSubmit={handleForgotPassword}>
                <input
                  type="email"
                  placeholder={welcomeTranslations.email[language]}
                  className="w-full border p-3 rounded-lg"
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder={welcomeTranslations.password[language]}
                  className="w-full border p-3 rounded-lg"
                  value={forgotPassword}
                  onChange={e => setForgotPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder={welcomeTranslations.confirmPassword[language]}
                  className="w-full border p-3 rounded-lg"
                  value={forgotConfirm}
                  onChange={e => setForgotConfirm(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
                >
                  {welcomeTranslations.reset[language]}
                </button>
                <button
                  type="button"
                  className="w-full mt-2 bg-gray-200 text-gray-700 p-3 rounded-lg hover:bg-gray-300"
                  onClick={() => setShowForgot(false)}
                >
                  {welcomeTranslations.cancel[language]}
                </button>
              </form>
            </>
          ) : (
            /* SIGNUP FORM */
            <>
            <div className="flex flex-col items-left mb-4">
                <img src={logoImg} alt="Logo" className="h-13 w-20 mb-2" />
              </div>
              <h2 className="text-2xl font-bold mb-6">{welcomeTranslations.signup[language]}</h2>
              <form className="space-y-4" onSubmit={handleSignup}>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={welcomeTranslations.firstName[language]} 
                    className="w-1/2 border p-3 rounded-lg"
                    value={signupData.firstName}
                    onChange={e => setSignupData({ ...signupData, firstName: e.target.value })}
                    required
                  />
                  <input 
                    type="text" 
                    placeholder={welcomeTranslations.lastName[language]} 
                    className="w-1/2 border p-3 rounded-lg"
                    value={signupData.lastName}
                    onChange={e => setSignupData({ ...signupData, lastName: e.target.value })}
                    required
                  />
                </div>
                <input 
                  type="email" 
                  placeholder={welcomeTranslations.email[language]} 
                  className="w-full border p-3 rounded-lg"
                  value={signupData.email}
                  onChange={e => setSignupData({ ...signupData, email: e.target.value })}
                  required
                />
                <input 
                  type="tel" 
                  placeholder={welcomeTranslations.phone[language]} 
                  className="w-full border p-3 rounded-lg"
                  value={signupData.phone}
                  onChange={e => setSignupData({ ...signupData, phone: e.target.value })}
                  required
                />
                <input 
                  type="password" 
                  placeholder={welcomeTranslations.password[language]} 
                  className="w-full border p-3 rounded-lg"
                  value={signupData.password}
                  onChange={e => setSignupData({ ...signupData, password: e.target.value })}
                  required
                />
                <input 
                  type="password" 
                  placeholder={welcomeTranslations.confirmPassword[language]} 
                  className="w-full border p-3 rounded-lg"
                  value={signupData.confirmPassword}
                  onChange={e => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                  required
                />
                <button 
                  type="submit" 
                  className="w-full bg-[#00BFFF] text-white p-3 rounded-lg hover:bg-[#00BFFF]"
                >
                  {welcomeTranslations.signupBtn[language]}
                </button>
              </form>
              <p className="mt-4 text-sm text-gray-600">
                {welcomeTranslations.alreadyHave[language]}{" "}
                <button 
                  className="text-[#00BFFF] hover:underline" 
                  onClick={() => setShowSignup(false)}
                >
                  {welcomeTranslations.loginBtn[language]}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
