import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDduI0mwYKxVi3eSw3d_rCYaoOISzR75fc",
  authDomain: "hatchery-pro-dfe26.firebaseapp.com",
  projectId: "hatchery-pro-dfe26",
  storageBucket: "hatchery-pro-dfe26.firebasestorage.app",
  messagingSenderId: "671046977742",
  appId: "1:671046977742:web:20fb6cb66cb289819d689f"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);