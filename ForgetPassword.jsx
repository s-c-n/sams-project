// import { useState } from "react";
// import { sendPasswordResetEmail } from "firebase/auth";
// import { auth } from "../Firebase";
// import { Link } from "react-router-dom";

// export default function ForgetPassword() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   async function handleReset(e) {
//     e.preventDefault();

//     try {
//       await sendPasswordResetEmail(auth, email);
//       setMessage("Password reset instructions have been sent to your email.");
//     } catch {
//       setMessage(
//         "Unable to send reset email. Check the address and try again.",
//       );
//     }
//   }

//   return (
//     <div className="auth-container">
//       <form className="auth-card" onSubmit={handleReset}>
//         <h1>Forgot Password?</h1>
//         <p>Enter the email associated with your account.</p>

//         <input
//           type="email"
//           placeholder="Your email address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <button type="submit">Reset Password</button>

//         {message && <p>{message}</p>}

//         <Link to="/login">Back to Login</Link>
//       </form>
//     </div>
//   );
// }


// import { useState } from "react";
// import { sendPasswordResetEmail } from "firebase/auth";
// import { auth } from "../Firebase";
// import { Link } from "react-router-dom";

// export default function ForgetPassword() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   async function handleReset(e) {
//     e.preventDefault();

//     try {
//       await sendPasswordResetEmail(auth, email);
//       setMessage("Password reset instructions have been sent to your email.");
//     } catch {
//       setMessage(
//         "Unable to send reset email. Check the address and try again.",
//       );
//     }
//   }

//   return (
//     <div className="auth-container">
//       <form className="auth-card" onSubmit={handleReset}>
//         <h1>Forgot Password?</h1>
//         <p>Enter the email associated with your account.</p>

//         <input
//           type="email"
//           placeholder="Your email address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <button type="submit">Reset Password</button>

//         {message && <p>{message}</p>}

//         <Link to="/login">Back to Login</Link>
//       </form>
//     </div>
//   );
// }



import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../Firebase";
import { Link } from "react-router-dom";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(e) {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email.trim());

      setMessage(
        "If an account is registered with this email, password reset instructions will be sent."
      );
      setMessageType("success");
    } catch (error) {
      console.error("Password reset error:", error);

      setMessage(
        "We couldn't process your request. Please check your email address and try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="recovery-layout">
      <section className="recovery-form-side">
        <div className="recovery-form-wrapper">

          <Link to="/" className="recovery-brand">
            PEN<span>-INFLUENCE</span>
          </Link>

          <div className="recovery-heading">
            <span className="recovery-eyebrow">ACCOUNT RECOVERY</span>
            <h1>Forgot your password?</h1>
            <p>
              It happens. Enter the email address associated with your
              account and we will send you instructions to reset your password.
            </p>
          </div>

          <form onSubmit={handleReset} className="recovery-form">
            <label htmlFor="reset-email">Email address</label>

            <input
              id="reset-email"
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending instructions..." : "Send Reset Instructions"}
            </button>

            {message && (
              <div className={`recovery-message ${messageType}`}>
                {message}
              </div>
            )}
          </form>

          <div className="recovery-bottom">
            Remember your password? <Link to="/login">Back to Login</Link>
          </div>

          <p className="recovery-copyright">
            © {new Date().getFullYear()} PEN-INFLUENCE. All rights reserved.
          </p>
        </div>
      </section>

      <aside className="recovery-visual-side">
        <div className="recovery-visual-content">
          <span className="visual-label">WELCOME BACK</span>

          <h2>
            Your next chapter
            <br />
            starts <span>here.</span>
          </h2>

          <p>
            Your ideas matter. Your voice matters. Get back to creating,
            connecting and growing with PEN-INFLUENCE.
          </p>

          <div className="visual-divider"></div>

          <div className="visual-tagline">
            <span>WRITE.</span>
            <span>GROW.</span>
            <span>GLOW.</span>
          </div>

          <div className="visual-decoration">P.</div>
        </div>
      </aside>
    </main>
  );
}
