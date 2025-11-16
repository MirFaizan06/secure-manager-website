// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA6OJB8eP6X9vrunQRWNcejvp6lif-sopM",
  authDomain: "vault-keeper-b0720.firebaseapp.com",
  projectId: "vault-keeper-b0720",
  storageBucket: "vault-keeper-b0720.firebasestorage.app",
  messagingSenderId: "85976834772",
  appId: "1:85976834772:web:62440b0f9e0296f7801141",
  measurementId: "G-FWHMNCES5K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export app for use in other files
export { app, analytics };