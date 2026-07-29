import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { initializeAuth, getReactNativePersistence, } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCzAPiNfCympcUqYYH8GsZBj1L6VMSRYO8",
  authDomain: "food-delivery-app-d3a1b.firebaseapp.com",
  databaseURL: "https://food-delivery-app-d3a1b-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "food-delivery-app-d3a1b",
  storageBucket: "food-delivery-app-d3a1b.appspot.com",
  messagingSenderId: "952426928149",
  appId: "1:952426928149:web:a9a777790b2a07d840161c",
  measurementId: "G-SN2NK1W19G"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const storage = getStorage(app);          // ← now points to the correct bucket
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);

export default app;