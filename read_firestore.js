import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC_vRAmWyG6VlD5ZqVt0Q-EcIGOpQ8XtpU",
  authDomain: "satwick.firebaseapp.com",
  projectId: "satwick",
  storageBucket: "satwick.firebasestorage.app",
  messagingSenderId: "341734361509",
  appId: "1:341734361509:web:37c279302770094d04804c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function checkData() {
  try {
    const docSnap = await getDoc(doc(db, 'shop', 'data'));
    if (docSnap.exists()) {
      console.log("Firestore Data:", JSON.stringify(docSnap.data(), null, 2));
    } else {
      console.log("No data found in Firestore 'shop/data'.");
    }
    process.exit(0);
  } catch (err) {
    console.error("Error reading Firestore:", err);
    process.exit(1);
  }
}

checkData();
