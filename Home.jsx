// import { signOut } from "firebase/auth";
// import { auth } from "../Firebase";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   async function handleLogout() {
//     await signOut(auth);
//     navigate("/login");
//   }

//   return (
//     <div className="website-home">
//       <nav className="website-nav">
//         <h2>PEN-INFLUENCE</h2>
//         <button onClick={handleLogout}>Logout</button>
//       </nav>

//       <section className="welcome">
//         <h1>Welcome to PEN-INFLUENCE</h1>

//         <p>
//           Hello, {user?.displayName || user?.email}. Welcome to our creative
//           communications and digital solutions platform.
//         </p>
//       </section>
//     </div>
//   );
// }



import { signOut } from "firebase/auth";
import { auth } from "../Firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="website-home">
      <nav className="website-nav">
        <h2>PEN-INFLUENCE</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <section className="welcome">
        <h1>Welcome to PEN-INFLUENCE</h1>

        <p>
          Hello, {user?.displayName || user?.email}. Welcome to our creative
          communications and digital solutions platform.
        </p>
      </section>
    </div>
  );
}
