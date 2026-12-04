// import { Link, useNavigate } from "react-router-dom";
// import { signOut } from "firebase/auth";
// import { auth } from "../Firebase";
// import { useAuth } from "../context/AuthContext";

// export default function Header() {
//   const { user, profile } = useAuth();
//   const navigate = useNavigate();
//   async function logout() {
//     await signOut(auth);
//     navigate("/");
//   }
//   return <header className="header">
//     <Link className="brand" to="/">PEN<span>-</span>INFLUENCE<small>WRITE. GROW. GLOW.</small></Link>
//     <nav><a href="/#community">Community</a><a href="/#mentorship">Mentorship</a><a href="/#services">Services</a></nav>
//     {user ? <div className="header-actions">
//       <Link className="btn btn-light" to={profile?.role === "owner" ? "/owner" : "/workspace"}>My dashboard</Link>
//       <button className="btn btn-outline" onClick={logout}>Sign out</button>
//     </div> : <div className="header-actions"><Link className="btn btn-outline" to="/login">Log in</Link><Link className="btn btn-gold" to="/signup">Join community</Link></div>}
//   </header>;
// }

import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../Firebase";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  async function logout() { await signOut(auth); navigate("/"); }
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/">PEN<span>–</span>INFLUENCE<small>WRITE. GROW. GLOW.</small></Link>
    <nav className="site-nav" aria-label="Main navigation">
      <a href="/#community">Community</a><a href="/#mentorship">Mentorship</a><a href="/#services">Services</a>
    </nav>
    <div className="header-actions">{user ? <>
      <Link className="button button-outline" to={profile?.role === "owner" ? "/owner" : "/workspace"}>My workspace</Link>
      <button className="button button-plain" onClick={logout}>Sign out</button>
    </> : <>
      <Link className="button button-plain" to="/login">Log in</Link><Link className="button button-gold" to="/signup">Join community</Link>
    </>}</div>
  </div></header>;
}
