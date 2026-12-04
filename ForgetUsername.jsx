
// import { useState } from "react";
// import { Link } from "react-router-dom";

// export default function ForgetUsername() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   function handleRecovery(e) {
//     e.preventDefault();

//     setMessage(
//       "Username recovery needs to be connected to the secure email recovery service."
//     );
//   }

//   return (
//     <div className="auth-container">
//       <form className="auth-card" onSubmit={handleRecovery}>
//         <h1>Forgot Username?</h1>
//         <p>Enter the email address registered to your account.</p>

//         <input
//           type="email"
//           placeholder="Your email address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <button type="submit">Recover Username</button>

//         {message && <p>{message}</p>}

//         <Link to="/login">Back to Login</Link>
//       </form>
//     </div>
//   );
// }


// import { useState } from "react";
// import { Link } from "react-router-dom";

// export default function ForgetUsername() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   function handleRecovery(e) {
//     e.preventDefault();

//     setMessage(
//       "Username recovery needs to be connected to the secure email recovery service."
//     );
//   }

//   return (
//     <div className="auth-container">
//       <form className="auth-card" onSubmit={handleRecovery}>
//         <h1>Forgot Username?</h1>
//         <p>Enter the email address registered to your account.</p>

//         <input
//           type="email"
//           placeholder="Your email address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <button type="submit">Recover Username</button>

//         {message && <p>{message}</p>}

//         <Link to="/login">Back to Login</Link>
//       </form>
//     </div>
//   );
// }



import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgetUsername() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleRecovery(e) {
    e.preventDefault();

    setMessage(
      "Username recovery is not connected yet. Please contact PEN-INFLUENCE support for assistance."
    );
  }

  return (
    <main className="recovery-layout">
      <section className="recovery-form-side">
        <div className="recovery-form-wrapper">

          <Link to="/" className="recovery-brand">
            PEN<span>-INFLUENCE</span>
          </Link>

          <div className="recovery-heading">
            <span className="recovery-eyebrow">
              ACCOUNT RECOVERY
            </span>

            <h1>Forgot your username?</h1>

            <p>
              Having trouble remembering your username?
              Enter the email address associated with your account
              and we will help you get back into your PEN-INFLUENCE workspace.
            </p>
          </div>

          <form onSubmit={handleRecovery} className="recovery-form">

            <label htmlFor="username-email">
              Email address
            </label>

            <input
              id="username-email"
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              Recover Username
            </button>

            {message && (
              <div className="recovery-message info">
                {message}
              </div>
            )}

          </form>

          <div className="recovery-bottom">
            Remember your username?{" "}
            <Link to="/login">Back to Login</Link>
          </div>

          <p className="recovery-copyright">
            © {new Date().getFullYear()} PEN-INFLUENCE. All rights reserved.
          </p>

        </div>
      </section>

      <aside className="recovery-visual-side">
        <div className="recovery-visual-content">

          <span className="visual-label">
            YOUR CREATIVE SPACE
          </span>

          <h2>
            Every great idea
            <br />
            deserves a <span>voice.</span>
          </h2>

          <p>
            PEN-INFLUENCE brings creativity, communication and digital
            solutions together to help ideas make an impact.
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
