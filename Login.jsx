
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { profile } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setBusy(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      navigate(
        profile?.role === "owner" ? "/owner" : "/workspace",
        { replace: true }
      );
    } catch {
      setMessage("Email or password is incorrect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-layout">

      {/* LEFT SIDE - LOGIN FORM */}

      <section className="login-form-side">

        <form className="auth-card" onSubmit={handleLogin}>

          {/* BRAND LOGO */}

          <Link className="auth-brand" to="/">
            PEN<span>–</span>INFLUENCE
            <small>WRITE. GROW. GLOW.</small>
          </Link>

          {/* WELCOME TEXT */}

          <p className="eyebrow">WELCOME BACK</p>

          <h1>Sign in</h1>

          <p className="auth-intro">
            Continue your writing and creative journey.
          </p>

          {/* EMAIL */}

          <label>
            Email address

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>

          {/* PASSWORD */}

          <label>
            Password

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </label>

          {/* FORGOT LINKS */}

          <div className="auth-help">
            <Link to="/forget-password">
              Forgot password?
            </Link>

            <Link to="/forget-username">
              Forgot username?
            </Link>
          </div>

          {/* ERROR MESSAGE */}

          {message && (
            <p className="form-error" role="alert">
              {message}
            </p>
          )}

          {/* LOGIN BUTTON */}

          <button
            className="button button-gold full"
            type="submit"
            disabled={busy}
          >
            {busy ? "Signing in..." : "Sign in"}
          </button>

          {/* SIGNUP */}

          <p className="auth-bottom">
            New to PEN-INFLUENCE?{" "}
            <Link to="/signup">
              Create an account
            </Link>
          </p>

          {/* BACK TO WEBSITE */}

          <Link className="back-home" to="/">
            ← Back to website
          </Link>

        </form>

      </section>


      {/* RIGHT SIDE - CREATIVE PANEL */}

      <section className="login-visual-side">

        {/* WELCOME CARD */}

        <div className="login-welcome-card">

          <p className="visual-label">
            WELCOME TO PEN-INFLUENCE
          </p>

          <h2>
            Write. Grow.
            <span> Glow.</span>
          </h2>

          <p className="visual-description">
            Your creative journey begins here.
            Connect, create and grow with our
            writing community.
          </p>

        </div>


        {/* CREATIVE JOURNEY CARD */}

        <div className="login-stats-card">

          <div className="stats-icon">
            ✍
          </div>

          <div>
            <h3>Your creative journey</h3>

            <p>
              Ideas become stories.
              Stories create influence.
            </p>
          </div>

        </div>


        {/* BOTTOM MESSAGE */}

        <div className="login-quote">

          <span>YOUR VOICE MATTERS</span>

          <p>
            Every great story begins with a single word.
          </p>

        </div>

      </section>

    </main>
  );
}
