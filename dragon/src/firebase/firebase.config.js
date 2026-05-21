// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyB61hFMv_-bkOCrzTMySXHrkK5t4TDq2uM',
  authDomain: 'dragon-news-cc713.firebaseapp.com',
  projectId: 'dragon-news-cc713',
  storageBucket: 'dragon-news-cc713.firebasestorage.app',
  messagingSenderId: '613198326542',
  appId: '1:613198326542:web:14f8ac4d916a58e9a7455f',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;