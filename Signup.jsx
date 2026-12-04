
// import { useState } from "react";
// import {
//   createUserWithEmailAndPassword,
//   deleteUser,
// } from "firebase/auth";

// import {
//   doc,
//   runTransaction,
//   serverTimestamp,
// } from "firebase/firestore";

// import { auth, db } from "../Firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] =
//     useState(false);

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Password requirements
//   const hasLength = password.length >= 12;
//   const hasUppercase = /[A-Z]/.test(password);
//   const hasLowercase = /[a-z]/.test(password);
//   const hasNumber = /[0-9]/.test(password);
//   const hasSymbol = /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);

//   async function handleSignup(e) {
//     e.preventDefault();
//     setError("");

//     const cleanUsername = username.trim().toLowerCase();

//     if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
//       setError(
//         "Username must be 3-20 characters and contain only letters, numbers, or underscores."
//       );
//       return;
//     }

//     if (
//       !hasLength ||
//       !hasUppercase ||
//       !hasLowercase ||
//       !hasNumber ||
//       !hasSymbol
//     ) {
//       setError(
//         "Your password must contain at least 12 characters, uppercase and lowercase letters, a number, and a symbol."
//       );
//       return;
//     }

//     if (password !== confirmPassword) {
//       setError("Your passwords do not match.");
//       return;
//     }

//     setLoading(true);

//     let createdUser = null;

//     try {
//       // Create the Firebase account
//       const userCredential =
//         await createUserWithEmailAndPassword(
//           auth,
//           email.trim(),
//           password
//         );

//       createdUser = userCredential.user;

//       // Reserve the username only if it is not already taken
//       const usernameRef = doc(db, "usernames", cleanUsername);

//       await runTransaction(db, async (transaction) => {
//         const usernameDoc = await transaction.get(usernameRef);

//         if (usernameDoc.exists()) {
//           throw new Error("USERNAME_TAKEN");
//         }

//         transaction.set(usernameRef, {
//           uid: createdUser.uid,
//           username: cleanUsername,
//           createdAt: serverTimestamp(),
//         });
//       });

//       // Save the user's profile
//       const profileRef = doc(db, "users", createdUser.uid);

//       await runTransaction(db, async (transaction) => {
//         transaction.set(profileRef, {
//           uid: createdUser.uid,
//           username: cleanUsername,
//           email: email.trim(),
//           createdAt: serverTimestamp(),
//         });
//       });

//       navigate("/");
//     } catch (err) {
//       if (err.message === "USERNAME_TAKEN") {
//         // Remove the account created for this failed signup
//         if (createdUser) {
//           try {
//             await deleteUser(createdUser);
//           } catch (deleteError) {
//             console.error(deleteError);
//           }
//         }

//         setError(
//           "This username has already been taken. Please choose another."
//         );
//       } else if (err.code === "auth/email-already-in-use") {
//         setError("This email address is already registered.");
//       } else if (err.code === "auth/weak-password") {
//         setError("Please choose a stronger password.");
//       } else {
//         console.error(err);
//         setError("Signup failed. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="signup-container">
//       <form className="signup-form" onSubmit={handleSignup}>
//         <h2>Create Your Account</h2>

//         <label>Username</label>
//         <input
//           type="text"
//           placeholder="Choose a username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <label>Email Address</label>
//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <label>Password</label>

//         <div className="password-wrapper">
//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Create a strong password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <button
//             type="button"
//             className="eye-button"
//             onClick={() => setShowPassword(!showPassword)}
//             aria-label={showPassword ? "Hide password" : "Show password"}
//           >
//             {showPassword ? "Hide" : "Show"}
//           </button>
//         </div>

//         <div className="password-requirements">
//           <p className={hasLength ? "valid" : ""}>
//             {hasLength ? "✓" : "○"} At least 12 characters
//           </p>

//           <p className={hasUppercase ? "valid" : ""}>
//             {hasUppercase ? "✓" : "○"} Uppercase letter (A-Z)
//           </p>

//           <p className={hasLowercase ? "valid" : ""}>
//             {hasLowercase ? "✓" : "○"} Lowercase letter (a-z)
//           </p>

//           <p className={hasNumber ? "valid" : ""}>
//             {hasNumber ? "✓" : "○"} Number (0-9)
//           </p>

//           <p className={hasSymbol ? "valid" : ""}>
//             {hasSymbol ? "✓" : "○"} Symbol (!@#$%)
//           </p>

//           <p className="password-tip">
//             16 or more characters is even better.
//           </p>
//         </div>

//         <label>Confirm Password</label>

//         <div className="password-wrapper">
//           <input
//             type={showConfirmPassword ? "text" : "password"}
//             placeholder="Confirm your password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//           />

//           <button
//             type="button"
//             className="eye-button"
//             onClick={() =>
//               setShowConfirmPassword(!showConfirmPassword)
//             }
//             aria-label={
//               showConfirmPassword
//                 ? "Hide confirm password"
//                 : "Show confirm password"
//             }
//           >
//             {showConfirmPassword ? "Hide" : "Show"}
//           </button>
//         </div>

//         {error && <p className="signup-error">{error}</p>}

//         <button
//           type="submit"
//           className="signup-button"
//           disabled={loading}
//         >
//           {loading ? "Creating account..." : "Sign Up"}
//         </button>

//         <p>
//           Already have an account? <Link to="/login">Login</Link>
//         </p>
//       </form>
//     </div>
//   );
// }

// import { useState } from "react";
// import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
// import { auth } from "../Firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     firstname: "",
//     lastname: "",
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: ""
//   });

//   const [message, setMessage] = useState("");

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   async function handleSignup(e) {
//     e.preventDefault();
//     setMessage("");

//     if (form.password !== form.confirmPassword) {
//       setMessage("Passwords do not match.");
//       return;
//     }

//     if (form.password.length < 6) {
//       setMessage("Password must contain at least 6 characters.");
//       return;
//     }

//     try {
//       const result = await createUserWithEmailAndPassword(
//         auth,
//         form.email,
//         form.password
//       );

//       await updateProfile(result.user, {
//         displayName: form.username
//       });

//       navigate("/");
//     } catch (error) {
//       setMessage(error.message);
//     }
//   }

//   return (
//     <div className="auth-container">
//       <form className="auth-card" onSubmit={handleSignup}>
//         <h1>Create Account</h1>
//         <p>Join PEN-INFLUENCE today.</p>

//         <input name="firstname" placeholder="First name"
//           value={form.firstname} onChange={handleChange} required />

//         <input name="lastname" placeholder="Last name"
//           value={form.lastname} onChange={handleChange} required />

//         <input name="username" placeholder="Create username"
//           value={form.username} onChange={handleChange} required />

//         <input name="email" type="email" placeholder="Email address"
//           value={form.email} onChange={handleChange} required />

//         <input name="password" type="password" placeholder="Create password"
//           value={form.password} onChange={handleChange} required />

//         <input name="confirmPassword" type="password"
//           placeholder="Confirm password"
//           value={form.confirmPassword}
//           onChange={handleChange} required />

//         {message && <p className="error">{message}</p>}

//         <button type="submit">Create Account</button>

//         <p>Already have an account? <Link to="/login">Login</Link></p>
//       </form>
//     </div>
//   );
// }



// import { useState } from "react";
// import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
// import { doc, setDoc, serverTimestamp } from "firebase/firestore";
// import { auth, db } from "../Firebase";
// import { Link, useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ firstName:"", lastName:"", username:"", email:"", password:"", confirmPassword:"" });
//   const [message, setMessage] = useState("");
//   const [busy, setBusy] = useState(false);
//   const change = (e) => setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

//   async function handleSignup(e) {
//     e.preventDefault(); setMessage("");
//     const username = form.username.trim().toLowerCase();
//     if (!/^[a-z0-9_]{3,20}$/.test(username)) return setMessage("Username must be 3–20 letters, numbers or underscores.");
//     if (form.password.length < 8) return setMessage("Use a password with at least 8 characters.");
//     if (form.password !== form.confirmPassword) return setMessage("Passwords do not match.");
//     setBusy(true);
//     try {
//       const credential = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
//       await updateProfile(credential.user, { displayName: username });
//       await setDoc(doc(db, "users", credential.user.uid), {
//         uid: credential.user.uid, firstName: form.firstName.trim(), lastName: form.lastName.trim(),
//         username, email: form.email.trim().toLowerCase(), role: "member",
//         createdAt: serverTimestamp(), lastLoginAt: serverTimestamp()
//       });
//       navigate("/workspace", { replace: true });
//     } catch (error) {
//       console.error(error);
//       setMessage(error.code === "auth/email-already-in-use" ? "This email is already registered." : "Could not create your account. Check your connection and Firebase setup.");
//     } finally { setBusy(false); }
//   }

//   return <main className="auth-page"><form className="auth-card" onSubmit={handleSignup}>
//     <Link className="auth-brand" to="/">PEN<span>–</span>INFLUENCE<small>WRITE. GROW. GLOW.</small></Link>
//     <p className="eyebrow">JOIN OUR COMMUNITY</p><h1>Create your account</h1>
//     <p className="auth-intro">A place for your ideas, writing and creative growth.</p>
//     <div className="form-two"><label>First name<input name="firstName" value={form.firstName} onChange={change} required autoComplete="given-name"/></label>
//     <label>Last name<input name="lastName" value={form.lastName} onChange={change} required autoComplete="family-name"/></label></div>
//     <label>Username<input name="username" value={form.username} onChange={change} required autoComplete="username"/></label>
//     <label>Email address<input type="email" name="email" value={form.email} onChange={change} required autoComplete="email"/></label>
//     <label>Password<input type="password" name="password" value={form.password} onChange={change} required autoComplete="new-password"/></label>
//     <label>Confirm password<input type="password" name="confirmPassword" value={form.confirmPassword} onChange={change} required autoComplete="new-password"/></label>
//     {message && <p className="form-error" role="alert">{message}</p>}
//     <button className="button button-gold full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
//     <p className="auth-bottom">Already a member? <Link to="/login">Log in</Link></p>
//   </form></main>;
// }




import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../Firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const change = (e) => {
    setForm((old) => ({
      ...old,
      [e.target.name]: e.target.value,
    }));
  };

  async function handleSignup(e) {
    e.preventDefault();
    setMessage("");

    const username = form.username.trim().toLowerCase();

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      setMessage(
        "Username must be 3–20 characters and contain only letters, numbers or underscores."
      );
      return;
    }

    if (form.password.length < 8) {
      setMessage("Use a password with at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        form.email.trim(),
        form.password
      );

      await updateProfile(credential.user, {
        displayName: username,
      });

      await setDoc(doc(db, "users", credential.user.uid), {
        uid: credential.user.uid,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username,
        email: form.email.trim().toLowerCase(),
        role: "member",
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
      });

      navigate("/workspace", { replace: true });
    } catch (error) {
      console.error(error);

      setMessage(
        error.code === "auth/email-already-in-use"
          ? "This email is already registered."
          : "Could not create your account. Check your connection and Firebase setup."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="signup-page">

      {/* LEFT: SIGNUP FORM */}

      <section className="signup-form-side">
        <div className="signup-form-wrapper">

          <Link to="/" className="signup-brand">
            PEN<span>-</span>INFLUENCE
            <small>WRITE. GROW. GLOW.</small>
          </Link>

          <div className="signup-heading">
            <span className="signup-eyebrow">
              JOIN OUR COMMUNITY
            </span>

            <h1>Create your account</h1>

            <p>
              A place for your ideas, writing and creative growth.
              Join PEN-INFLUENCE and start your journey.
            </p>
          </div>

          <form className="signup-form" onSubmit={handleSignup}>

            {/* FIRST AND LAST NAME */}

            <div className="signup-form-row">

              <label>
                First name
                <input
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={change}
                  autoComplete="given-name"
                  required
                />
              </label>

              <label>
                Last name
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={change}
                  autoComplete="family-name"
                  required
                />
              </label>

            </div>

            {/* USERNAME */}

            <label>
              Username
              <input
                type="text"
                name="username"
                placeholder="Choose a username"
                value={form.username}
                onChange={change}
                autoComplete="username"
                required
              />
              <span className="signup-field-hint">
                3–20 characters. Letters, numbers and underscores only.
              </span>
            </label>

            {/* EMAIL */}

            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={change}
                autoComplete="email"
                required
              />
            </label>

            {/* PASSWORD */}

            <label>
              Password

              <div className="signup-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={change}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {/* CONFIRM PASSWORD */}

            <label>
              Confirm password

              <div className="signup-password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={change}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="signup-eye-button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            {/* ERROR MESSAGE */}

            {message && (
              <p className="signup-error" role="alert">
                {message}
              </p>
            )}

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="signup-submit-button"
              disabled={busy}
            >
              {busy ? "Creating your account..." : "Create Account"}
            </button>

            <p className="signup-login-text">
              Already have an account?
              <Link to="/login"> Log in</Link>
            </p>

          </form>

          <p className="signup-copyright">
            © {new Date().getFullYear()} PEN-INFLUENCE. All rights reserved.
          </p>

        </div>
      </section>

      {/* RIGHT: BRANDING PANEL */}

      <aside className="signup-visual-side">
        <div className="signup-visual-content">

          <span className="signup-visual-label">
            WELCOME TO PEN-INFLUENCE
          </span>

          <h2>
            Your ideas deserve
            <br />
            a bigger <span>stage.</span>
          </h2>

          <p>
            Discover a space where creativity meets communication.
            Develop your voice, share your ideas and grow with a
            community that values meaningful expression.
          </p>

          <div className="signup-visual-divider"></div>

          <div className="signup-visual-tagline">
            <span>WRITE.</span>
            <span>GROW.</span>
            <span>GLOW.</span>
          </div>

          <div className="signup-decoration">P.</div>

        </div>
      </aside>

    </main>
  );
}
