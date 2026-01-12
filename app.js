import { auth, db } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

/* ================= LOGIN ================= */
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (e) {
    document.getElementById("loginError").innerText = e.message;
  }
};

/* ================= PROTECT DASHBOARD ================= */
onAuthStateChanged(auth, user => {
  if (window.location.pathname.includes("dashboard")) {
    if (!user) window.location.href = "index.html";
  }
});

/* ================= LOGOUT ================= */
window.logout = () => {
  signOut(auth);
  window.location.href = "index.html";
};

/* ================= BATCHES ================= */
window.addBatch = async function () {
  const station = batchStation.value;
  const type = batchType.value;
  const eggs = Number(batchEggs.value);
  const chicks = Number(batchChicks.value);

  const rate = eggs > 0 ? ((chicks / eggs) * 100).toFixed(2) : 0;

  await addDoc(collection(db, "batches"), {
    station, type, eggs, chicks, rate, date: new Date()
  });

  loadBatches();
};

async function loadBatches() {
  const table = document.getElementById("batchTable");
  if (!table) return;

  table.innerHTML = "";
  let totalEggs = 0, totalChicks = 0;

  const snap = await getDocs(collection(db, "batches"));
  snap.forEach(d => {
    const b = d.data();
    totalEggs += b.eggs;
    totalChicks += b.chicks;

    table.innerHTML += `
      <tr>
        <td>${b.station}</td>
        <td>${b.type}</td>
        <td>${b.eggs}</td>
        <td>${b.chicks}</td>
        <td>${b.rate}%</td>
      </tr>
    `;
  });

  document.getElementById("totalEggs").innerText = totalEggs;
  document.getElementById("totalChicks").innerText = totalChicks;
  document.getElementById("totalRate").innerText =
    totalEggs ? ((totalChicks / totalEggs) * 100).toFixed(2) + "%" : "0%";
}

loadBatches();