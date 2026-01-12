import { auth, db } from "./firebase.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

document.getElementById("logoutBtn").onclick = () => signOut(auth);

onAuthStateChanged(auth, user => {
  if (!user) window.location.href = "index.html";
  loadBatches();
});

document.getElementById("addBatch").onclick = async () => {
  const station = stationInput.value;
  const type = typeSelect.value;
  const eggs = Number(eggsInput.value);
  const chicks = Number(chicksInput.value);
  const rate = eggs ? ((chicks / eggs) * 100).toFixed(2) : 0;

  await addDoc(collection(db, "batches"), { station, type, eggs, chicks, rate, date: new Date() });
  loadBatches();
};

const stationInput = document.getElementById("station");
const typeSelect = document.getElementById("type");
const eggsInput = document.getElementById("eggs");
const chicksInput = document.getElementById("chicks");

async function loadBatches() {
  const table = document.getElementById("batchTable");
  table.innerHTML = "";
  let totalEggs = 0, totalChicks = 0;

  const snap = await getDocs(collection(db, "batches"));
  snap.forEach(doc => {
    const b = doc.data();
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

  document.getElementById("totalEggs").textContent = totalEggs;
  document.getElementById("totalChicks").textContent = totalChicks;
  document.getElementById("totalRate").textContent =
    totalEggs ? ((totalChicks / totalEggs) * 100).toFixed(2) + "%" : "0%";
}
