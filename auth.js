import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const err = document.getElementById("loginError");

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (e) {
    err.textContent = "بيانات الدخول غير صحيحة";
  }
});

onAuthStateChanged(auth, user => {
  if (user && window.location.pathname.includes("index")) {
    window.location.href = "dashboard.html";
  }
});