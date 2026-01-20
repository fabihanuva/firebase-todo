import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "to-do-app-32aec.firebaseapp.com",
  databaseURL: "https://to-do-app-32aec-default-rtdb.firebaseio.com",
  projectId: "to-do-app-32aec",
  storageBucket: "to-do-app-32aec.appspot.com",
  messagingSenderId: "XXXXXXX",
  appId: "XXXXXXX"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
