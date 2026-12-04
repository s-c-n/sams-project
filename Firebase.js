// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";

// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";


const firebaseConfig = {

  apiKey: "AIzaSyCl4Sy78PZBi8litPtmQyFgoQC3JaejEgM",

  authDomain: "pen-influence.firebaseapp.com",

  projectId: "pen-influence",

  storageBucket: "pen-influence.firebasestorage.app",

  messagingSenderId: "995807080468",

  appId: "1:995807080468:web:a3b1441b12a79c3c537701",

  measurementId: "G-7FLVM7DQP0"

};

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);


// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getFirestore(app);

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const rtdb = getDatabase(app);