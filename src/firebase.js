import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_vRAmWyG6VlD5ZqVt0Q-EcIGOpQ8XtpU",
  authDomain: "satwick.firebaseapp.com",
  projectId: "satwick",
  storageBucket: "satwick.firebasestorage.app",
  messagingSenderId: "341734361509",
  appId: "1:341734361509:web:37c279302770094d04804c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { db };
