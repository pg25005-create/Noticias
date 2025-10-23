
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD97gnVFxPE81pr5RBhP0UNPhnVINvtER4",
  authDomain: "appnoticias-67bdb.firebaseapp.com",
  projectId: "appnoticias-67bdb",
  storageBucket: "appnoticias-67bdb.firebasestorage.app",
  messagingSenderId: "400020206199",
  appId: "1:400020206199:web:4ac51519dd1092d2418c72"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };