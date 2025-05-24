// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBLPH2qI9P65E9h-AxaOBRsASLnjR_0WOM",
  authDomain: "room-matey.firebaseapp.com",
  projectId: "room-matey",
  storageBucket: "room-matey.firebasestorage.app",
  messagingSenderId: "272424450550",
  appId: "1:272424450550:web:cf444876dcdab1a4f1efd7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);