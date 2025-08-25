// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';
import {getAuth} from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIbN8O0erS7ZoyjuwfrZBDn-KztPVlHfc",
  authDomain: "shopkaro-c333d.firebaseapp.com",
  projectId: "shopkaro-c333d",
  storageBucket: "shopkaro-c333d.firebasestorage.app",
  messagingSenderId: "440643532310",
  appId: "1:440643532310:web:967f8cbd33a8539628e737"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export {app as firebaseApp,db,auth};