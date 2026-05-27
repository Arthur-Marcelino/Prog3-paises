import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCa0W0TZ5IMTU37TSxP5Pn9JE4NWmwwLKY",
  authDomain: "prog3-paises.firebaseapp.com",
  projectId: "prog3-paises",
  storageBucket: "prog3-paises.firebasestorage.app",
  messagingSenderId: "940727778539",
  appId: "1:940727778539:web:a663d3a8c67874eff292ae",
  measurementId: "G-MQGHX1TBPN"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);