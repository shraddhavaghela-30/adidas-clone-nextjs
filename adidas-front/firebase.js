import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCzMkmBvos4jyMLWSrAwUUX4HkcpsiAExk",
  authDomain: "adidas-front.firebaseapp.com",
  projectId: "adidas-front",
  storageBucket: "adidas-front.firebasestorage.app",
  messagingSenderId: "504309989575",
  appId: "1:504309989575:web:a582a27bea4df513ca7ee2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)