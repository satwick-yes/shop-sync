import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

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

async function writeData() {
  try {
    await setDoc(doc(db, 'shop', 'data'), {
      inventory: [
        { id: 'test-1', name: 'Test Item From NodeJS', retailPrice: 10, wholesalePrice: 5, stock: 100 }
      ],
      dailyIncome: { date: '5/21/2026', amount: 50 },
      recentSales: [],
      incomeHistory: []
    }, { merge: true });
    console.log("Successfully wrote to Firestore");
    process.exit(0);
  } catch (err) {
    console.error("Error writing to Firestore:", err);
    process.exit(1);
  }
}

writeData();
