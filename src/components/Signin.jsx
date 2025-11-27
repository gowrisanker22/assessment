import { useState } from "react";
import "./../assets/styles/App.css";
import leftImage from "./../assets/images/bg_image.jpg";
import googleIcon from "./../assets/images/google_icon.svg";
import eyeShow from "./../assets/images/eye_show.svg";
import eyeHide from "./../assets/images/eye_hide.svg";
import logo from "./../assets/images/logo.jpg";

function Signin() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Validation
  const validate = () => {
    let newErrors = {};

    if (!form.email) newErrors.email = "Email is required";
    else if (!/^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(form.email))
      newErrors.email = "Enter a valid email";

    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    return newErrors;
  };

  // Change Handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });

    setErrors({ ...errors, [name]: "" });
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMessage("");
      return;
    }

    setMessage("Login successful! (sample)");
  };

  return (
    <div className="App" style={{ backgroundImage: `url(${leftImage})` }}>
      <div className="container">
        {/* ---------------- LEFT SIDE ---------------- */}
        <div className="left-box">
          <img src={leftImage} alt="" className="leftyImage" />

          <div className="text-overlay">
            <div className="topText">
              <p>A WISE QUOTE</p>
              <div className="line"></div>
            </div>

            <div className="leftText">
              <h2>Get</h2>
              <h2>Everything</h2>
              <h2 style={{ marginBottom: "14px" }}>You Want</h2>

              <p className="quote-desc" style={{ marginBottom: "6px" }}>
                You can get everything you want if you work hard,
              </p>
              <p className="quote-desc">
                trust the process, and stick to the plan.
              </p>
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT SIDE ---------------- */}
        <div className="right-box">
          <div className="logo">
            <img src={logo} alt="" height={25} />
            <p className="icon">Cogie</p>
          </div>

          <div style={{ textAlign: "center" }}>
            <p className="welcomeText">Welcome Back</p>
            <p className="tagText">
              Enter your email and password to access your account
            </p>
          </div>

          <form className="loginForm" onSubmit={handleSubmit}>
            {/* EMAIL */}
            <label htmlFor="email">Email</label>
            <input
              type="text"
              name="email"
              id="email"
              autoComplete="off"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}

            {/* PASSWORD */}
            <label htmlFor="password" style={{ marginTop: "18px" }}>
              Password
            </label>

            <div className="password-wrapper">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                id="password"
                autoComplete="off"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
              />

              <img
                src={showPass ? eyeHide : eyeShow}
                alt="toggle visibility"
                className="eyeIconImg"
                onClick={() => setShowPass(!showPass)}
              />
            </div>

            {errors.password && <p className="error-text">{errors.password}</p>}

            {/* REMEMBER + FORGOT */}
            <div className="rowAlign">
              <div>
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  checked={form.remember}
                  onChange={handleChange}
                />
                <label htmlFor="remember" style={{ marginLeft: "6px" }}>
                  Remember me
                </label>
              </div>

              <a href="#" className="forgotLink">
                Forgot password
              </a>
            </div>

            {/* SUBMIT */}
            <button className="siginBtn">Sign In</button>

            {/* GOOGLE SIGN-IN */}
            <a href="#" className="googleLink">
              <img src={googleIcon} alt="" height={16} />
              <p>Sign In with Google</p>
            </a>
          </form>

          {/* SUCCESS MESSAGE */}
          {message && <p className="success-text">{message}</p>}

          {/* BOTTOM TEXT */}
          <p className="bottomText">
            Don't have an account?{" "}
            <a href="#" className="signUpBtn">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signin;
