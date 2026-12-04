// import { createContext, useContext, useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "./Firebase";

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });

//     return unsubscribe;
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }


// import { createContext, useContext, useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, getDoc } from "firebase/firestore";
// import { auth, db } from "../Firebase";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     return onAuthStateChanged(auth, async (current) => {
//       setUser(current);
//       if (current) {
//         try {
//           const snap = await getDoc(doc(db, "users", current.uid));
//           setProfile(snap.exists() ? snap.data() : null);
//         } catch (e) {
//           console.error("Could not load profile", e);
//           setProfile(null);
//         }
//       } else setProfile(null);
//       setLoading(false);
//     });
//   }, []);

//   return <AuthContext.Provider value={{ user, profile, loading }}>
//     {children}
//   </AuthContext.Provider>;
// }

// export function useAuth() {
//   const value = useContext(AuthContext);
//   if (!value) throw new Error("useAuth must be used inside AuthProvider");
//   return value;
// }



// import { createContext, useContext, useState } from "react";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);

//   const value = {
//     user,
//     setUser,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error("useAuth must be used inside AuthProvider");
//   }

//   return context;
// }



import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../Firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);
    if (!currentUser) {
      setProfile(null);
      setLoading(false);
      return;
    }
    try {
      const profileSnapshot = await getDoc(doc(db, "users", currentUser.uid));
      setProfile(profileSnapshot.exists() ? profileSnapshot.data() : {
        uid: currentUser.uid,
        username: currentUser.displayName || currentUser.email,
        email: currentUser.email,
        role: "member"
      });
    } catch (error) {
      console.error("Profile loading failed:", error);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }), []);

  return <AuthContext.Provider value={{ user, profile, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
