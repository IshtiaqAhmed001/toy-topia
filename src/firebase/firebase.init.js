// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKN-iRsd_o-NMrY78cuGqNahZ8llhXGZg",
  authDomain: "toy-topia-55f87.firebaseapp.com",
  projectId: "toy-topia-55f87",
  storageBucket: "toy-topia-55f87.firebasestorage.app",
  messagingSenderId: "831578916681",
  appId: "1:831578916681:web:61d940c6481093b7f47c98",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export default app;