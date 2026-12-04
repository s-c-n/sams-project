// import { onDisconnect, ref, set, serverTimestamp } from "firebase/database";
// import { doc, updateDoc, serverTimestamp as firestoreTimestamp } from "firebase/firestore";
// import { rtdb, db } from "../Firebase";


// export async function markPresence(user, profile) {
//   if (!user) return;
//   const statusRef = ref(rtdb, `presence/${user.uid}`);
//   await onDisconnect(statusRef).set({ state: "offline", lastChanged: serverTimestamp(), username: profile?.username || user.displayName || "" });
//   await set(statusRef, { state: "online", lastChanged: serverTimestamp(), username: profile?.username || user.displayName || "" });
//   try { await updateDoc(doc(db, "users", user.uid), { lastLoginAt: firestoreTimestamp() }); } catch (e) { console.warn("Activity timestamp update:", e.message); }
// }


import { onDisconnect, ref, set, serverTimestamp } from "firebase/database";
import { doc, updateDoc, serverTimestamp as firestoreTimestamp } from "firebase/firestore";
import { rtdb, db } from "../Firebase";

// RTDB presence is used because Firestore does not provide native onDisconnect.
export async function markPresence(user, profile) {
  if (!user) return;
  const statusRef = ref(rtdb, `presence/${user.uid}`);
  await onDisconnect(statusRef).set({ state: "offline", lastChanged: serverTimestamp(), username: profile?.username || user.displayName || "" });
  await set(statusRef, { state: "online", lastChanged: serverTimestamp(), username: profile?.username || user.displayName || "" });
  try { await updateDoc(doc(db, "users", user.uid), { lastLoginAt: firestoreTimestamp() }); } catch (e) { console.warn("Activity timestamp update:", e.message); }
}