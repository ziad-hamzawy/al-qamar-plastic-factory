import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

export const firebaseConfig = {
  apiKey: "AIzaSyC5W82TwLQGb9E9iO3u5I7LP516JAqyelA",
  authDomain: "alqamar-5564b.firebaseapp.com",
  projectId: "alqamar-5564b",
  storageBucket: "alqamar-5564b.firebasestorage.app",
  messagingSenderId: "908062390970",
  appId: "1:908062390970:web:927774f3a3ae6cf4eba083",
  databaseURL: "https://alqamar-5564b-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const rtdb = getDatabase(app);
export const storage = getStorage(app);

export default app;
