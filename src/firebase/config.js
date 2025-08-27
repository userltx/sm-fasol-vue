import { initializeApp } from "firebase/app";
import {getFirestore, serverTimestamp} from 'firebase/firestore';
import {getAuth} from 'firebase/auth'
import {getStorage} from 'firebase/storage'

const firebaseConfig = {
  apiKey: FIREBASE_KEY,
  authDomain: "supermarket-57fee.firebaseapp.com",
  projectId: "supermarket-57fee",
  storageBucket: "supermarket-57fee.firebasestorage.app",
  messagingSenderId: "1031908345931",
  appId: "1:1031908345931:web:f0e1ac36b3e3c1811265ce"
};

const app = initializeApp(firebaseConfig);
const projectAuth = getAuth();
const projectFirestore = getFirestore(app);
const projectStorage = getStorage()
const timestamp = serverTimestamp();

export {
projectFirestore, projectAuth, projectStorage, timestamp
}