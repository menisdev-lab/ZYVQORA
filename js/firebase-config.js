/**
 * ============================================================
 * iHub — Firebase Configuration & Initialization Module
 * ES Module Pattern — Firebase JS SDK v10 via CDN
 * ============================================================
 *
 * Project: zyvqora-cf33c
 * Services: Auth, Firestore, Storage, Analytics
 *
 * ============================================================
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// ============================================================
// Firebase Project Configuration
// ============================================================
const firebaseConfig = {
  apiKey:            "AIzaSyBKXP2EEDWnzzRYQyRXbLdvb5u8FdPNTro",
  authDomain:        "zyvqora-cf33c.firebaseapp.com",
  projectId:         "zyvqora-cf33c",
  storageBucket:     "zyvqora-cf33c.firebasestorage.app",
  messagingSenderId: "95494254561",
  appId:             "1:95494254561:web:1f7761db7850dc4a0faca0",
  measurementId:     "G-YBQC49Y27T",
};

// ============================================================
// Initialize Firebase Services
// ============================================================
const app       = initializeApp(firebaseConfig);
const auth      = getAuth(app);
const db        = getFirestore(app);
const storage   = getStorage(app);
const analytics = getAnalytics(app);
const googleProvider = new GoogleAuthProvider();

// ============================================================
// Firestore Collection References (Centralized)
// ============================================================
const COLLECTIONS = {
  USERS:              'users',
  PRODUCTS:           'products',
  ORDERS:             'orders',
  CART:               'cart',
  VENDOR_APPLICATIONS:'vendor_applications',
  VENDORS:            'vendors',
  REPAIR_REQUESTS:    'repair_requests',
  CUSTOM_COVERS:      'custom_covers',
  SECURITY_LOGS:      'security_logs',
  NOTIFICATIONS:      'notifications',
  CHAT_MESSAGES:      'chat_messages',
};

// ============================================================
// Admin Email Whitelist (Hardcoded Security Clearance)
// ============================================================
const ADMIN_EMAILS = [
  'umarmuhmmadali90@gmail.com',   // Admin 1: Muhammad Umar
  'syedfaaizali333@gmail.com',    // Admin 2: Syed Faaiz Bin Shan e Ali
];

// ============================================================
// Helper: Check if an email belongs to an Admin
// ============================================================
function isAdminEmail(email) {
  return ADMIN_EMAILS.includes(email?.toLowerCase().trim());
}

// ============================================================
// Helper: Log Unauthorized Admin Access Attempts
// ============================================================
async function logSecurityEvent(eventType, email, details = {}) {
  try {
    await addDoc(collection(db, COLLECTIONS.SECURITY_LOGS), {
      eventType,
      email: email || 'unknown',
      details,
      timestamp: serverTimestamp(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    });
    console.warn(`[iHub Security] ${eventType}:`, email, details);
  } catch (err) {
    console.error('[iHub Security] Failed to log event:', err);
  }
}

// ============================================================
// Auth Helpers
// ============================================================
async function registerUser(email, password, userData = {}) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;

  // Create user document in Firestore
  await setDoc(doc(db, COLLECTIONS.USERS, user.uid), {
    uid: user.uid,
    email: user.email,
    displayName: userData.displayName || '',
    role: 'buyer',
    createdAt: serverTimestamp(),
    ...userData,
  });

  return user;
}

async function loginUser(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;

  // Check if user document exists; create if not
  const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, user.uid));
  if (!userDoc.exists()) {
    await setDoc(doc(db, COLLECTIONS.USERS, user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || '',
      photoURL: user.photoURL || '',
      role: 'buyer',
      createdAt: serverTimestamp(),
    });
  }

  return user;
}

async function logoutUser() {
  await signOut(auth);
}

// ============================================================
// Export All Services & Helpers
// ============================================================
export {
  // Firebase instances
  app,
  auth,
  db,
  storage,
  analytics,
  googleProvider,

  // Analytics
  logEvent,

  // Firestore operations
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,

  // Storage operations
  storageRef,
  uploadBytes,
  getDownloadURL,

  // Auth operations
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  signInWithPopup,

  // iHub helpers
  registerUser,
  loginUser,
  loginWithGoogle,
  logoutUser,
  isAdminEmail,
  logSecurityEvent,

  // Constants
  COLLECTIONS,
  ADMIN_EMAILS,
};
