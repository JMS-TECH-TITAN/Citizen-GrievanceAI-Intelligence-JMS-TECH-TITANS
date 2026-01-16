import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBSJZ3M_vwmYE5hliE7i3XMm_u4KcZzsvo",
    authDomain: "ai-government-intelligence.firebaseapp.com",
    projectId: "ai-government-intelligence",
    storageBucket: "ai-government-intelligence.firebasestorage.app",
    messagingSenderId: "781502982852",
    appId: "1:781502982852:web:39e22da1908c8a5494b791",
    measurementId: "G-RHF46868WR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Helper function to save a grievance
export const saveGrievance = async (grievance) => {
    try {
        const docRef = await addDoc(collection(db, "grievances"), {
            ...grievance,
            timestamp: new Date()
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};

// Helper function to listen to grievances in real-time
export const subscribeToGrievances = (callback) => {
    const q = query(collection(db, "grievances"), orderBy("timestamp", "desc"));
    return onSnapshot(q, (querySnapshot) => {
        const grievances = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            // Convert Firestore Timestamp to JS Date for component compatibility
            const timestamp = data.timestamp?.toDate ? data.timestamp.toDate() : data.timestamp;
            grievances.push({
                id: doc.id,
                ...data,
                timestamp: timestamp
            });
        });
        callback(grievances);
    });
};
