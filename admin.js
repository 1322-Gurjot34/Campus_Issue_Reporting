// admin.js
// @ts-nocheck

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* ================================
   1️⃣ Firebase Configuration
================================ */
const firebaseConfig = {
  apiKey: "AIzaSyB7-FjwDiANU0QoCCYN4rzKxrn_oFBe2to",
  authDomain: "campus-issue-reporting-4b5a1.firebaseapp.com",
  projectId: "campus-issue-reporting-4b5a1",
  storageBucket: "campus-issue-reporting-4b5a1.appspot.com",
  messagingSenderId: "707006998714",
  appId: "1:707006998714:web:7d82825210a2f7a8607a83"
};

/* ================================
   2️⃣ Initialize Firebase
================================ */
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ================================
   3️⃣ Load Data & Draw Graph
================================ */
async function loadGraph() {

  // Reference Firestore collection
  const issuesRef = collection(db, "issues");
  const snapshot = await getDocs(issuesRef);

  // Category counter
  const categoryCount = {
    Electricity: 0,
    Water: 0,
    Internet: 0,
    Other: 0
  };

  // Count issues by category
  snapshot.forEach(doc => {
    const data = doc.data();
    if (categoryCount[data.category] !== undefined) {
      categoryCount[data.category]++;
    } else {
      categoryCount.Other++;
    }
  });

  // Chart canvas
  const ctx = document.getElementById("issueChart");

  // Draw chart
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: Object.keys(categoryCount),
      datasets: [{
        label: "Number of Complaints",
        data: Object.values(categoryCount),
        backgroundColor: [
          "#ff4d4d",
          "#4da6ff",
          "#4dff88",
          "#b3b3b3"
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      }
    }
  });
}

/* ================================
   4️⃣ Call Function
================================ */
loadGraph();


