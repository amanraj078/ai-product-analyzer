// src/firebase.js
import { initializeApp } from "firebase/app";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
} from "firebase/firestore";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const analysesCollection = collection(db, "analyses");

// Add a new analysis
export const saveAnalysis = async (data) => {
    try {
        // Only keep valid Firestore values
        const sanitizedData = {};
        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && typeof value !== "function") {
                sanitizedData[key] = value;
            }
        });

        const docRef = await addDoc(analysesCollection, {
            ...sanitizedData,
            createdAt: new Date(),
        });

        return docRef.id;
    } catch (error) {
        console.error("Error saving analysis:", error);
    }
};

// Fetch all analyses (latest first)
export const fetchAnalyses = async () => {
    try {
        const q = query(analysesCollection, orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching analyses:", error);
        return [];
    }
};
