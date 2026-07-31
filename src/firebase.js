import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDeUETkIrKQlioEDS7_iIpYIhg_IEdw2XY",
  authDomain: "resumex-ai-a9134.firebaseapp.com",
  projectId: "resumex-ai-a9134",
  storageBucket: "resumex-ai-a9134.firebasestorage.app",
  messagingSenderId: "568736913354",
  appId: "1:568736913354:web:12b910b0d0e14dfc042133",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;