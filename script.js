
// 🔹 Import Firebase core
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";

// 🔹 Import Firestore
import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7-FjwDiANU0QoCCYN4rzKxrn_oFBe2to",
  authDomain: "campus-issue-reporting-4b5a1.firebaseapp.com",
  projectId: "campus-issue-reporting-4b5a1",
  storageBucket: "campus-issue-reporting-4b5a1.appspot.com",
  messagingSenderId: "707006998714",
  appId: "1:707006998714:web:7d82825210a2f7a8607a83"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Initialize Firestore
const db = getFirestore(app);


function detectCategory(text) {
  text = text.toLowerCase();

  if (text.includes("electric") || text.includes("power"))
    return "Electricity";

  if (text.includes("water") || text.includes("leak"))
    return "Water";

  if (text.includes("wifi") || text.includes("internet"))
    return "Internet";

  return "Other";
}

// 🔹 Submit Issue Function
window.submitIssue = async function () {
  const name = document.getElementById("studentName").value;
  const issue = document.getElementById("issueText").value;
  const category = detectCategory(issue);


  if (name === "" || issue === "") {
    alert("Please fill all fields");
    return;
  }

  try {
    await addDoc(collection(db, "issues"), {
      studentName: name,
      issueText: issue,
      category: category,
      status: "Pending",
      createdAt: new Date()
    });

    alert("✅ Issue submitted successfully!");

    // Clear form
    document.getElementById("studentName").value = "";
    document.getElementById("issueText").value = "";

  } catch (error) {
    alert("❌ Error submitting issue");
    console.error(error);
  }
};