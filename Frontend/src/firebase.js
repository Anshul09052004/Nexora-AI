import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "nexora-ai-debfd.firebaseapp.com",
  projectId: "nexora-ai-debfd",
  storageBucket: "nexora-ai-debfd.firebasestorage.app",
  messagingSenderId: "566373154094",
  appId: "1:566373154094:web:91e2069ad5315081898ebf",
  measurementId: "G-RX8HZEXEWX"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth=getAuth(app);
export const googleProvider=new GoogleAuthProvider();