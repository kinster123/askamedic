import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
export * from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
export * from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore, doc } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyBFlBLMtwP7lr8yN5jcuXEedDWuE16kAEQ",
  authDomain: "askamedic-38011.firebaseapp.com",
  projectId: "askamedic-38011",
  appId: "1:761144889994:web:62bd58a2baee7b6a631373"
});
export const auth = getAuth(app);
export const db = getFirestore(app);
export const video = link => doc(db, "videos", encodeURIComponent(link));