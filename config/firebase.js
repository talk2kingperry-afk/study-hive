// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVFVGvkoq0pe8_Jp1RNA_SDYvsMg8xanU",
  authDomain: "study-hive-a50e2.firebaseapp.com",
  projectId: "study-hive-a50e2",
  storageBucket: "study-hive-a50e2.firebasestorage.app",
  messagingSenderId: "32074047651",
  appId: "1:32074047651:web:698453eb90147f05961f16"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);