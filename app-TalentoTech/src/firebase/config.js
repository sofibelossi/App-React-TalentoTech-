// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getFirestore} from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA6FBVfj8bICyI6RXjk8RZOODdJJ4gsmGc",
  authDomain: "tienda-de-libros-en-react.firebaseapp.com",
  projectId: "tienda-de-libros-en-react",
  storageBucket: "tienda-de-libros-en-react.firebasestorage.app",
  messagingSenderId: "326130488328",
  appId: "1:326130488328:web:bea032912d7d072ae96dbd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);