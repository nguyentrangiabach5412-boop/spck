import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-app.js"
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-analytics.js"
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-auth.js"
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-firestore.js"

const firebaseConfig = {
    apiKey: "AIzaSyCOeqQgciZmAH4LbksHAqLL9kbps0HlzU0",
    authDomain: "jsa-49.firebaseapp.com",
    projectId: "jsa-49",
    storageBucket: "jsa-49.firebasestorage.app",
    messagingSenderId: "499096319882",
    appId: "1:499096319882:web:0e83b4635cd0433e99fa73",
    measurementId: "G-C5HW18JPW6"
}

export const app = initializeApp(firebaseConfig)
export const analytics = getAnalytics(app)
export const auth = getAuth(app)
export const db = getFirestore(app)

console.log("Firebase initialized:", app.name)