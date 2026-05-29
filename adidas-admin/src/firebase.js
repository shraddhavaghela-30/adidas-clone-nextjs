import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCaptu6_otJi65jH0LZi2ujquhb3EmWEWo",
  authDomain: "adidas-project-aaad0.firebaseapp.com",
  projectId: "adidas-project-aaad0",
  storageBucket: "adidas-project-aaad0.firebasestorage.app",
  messagingSenderId: "522703242130",
  appId: "1:522703242130:web:4bb325f35ef390240b774b"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)