// Import Firebase libraries (compat versions for service workers)
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js');


// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHH4D6tnUkhLGzlfbK1PTLSe61NdUdtZc",
  authDomain: "task3-cloud.firebaseapp.com",
  projectId: "task3-cloud",
  storageBucket: "task3-cloud.firebasestorage.app",
  messagingSenderId: "191498454905",
  appId: "1:191498454905:web:13d230ecb2eb07f4d391a8",
  measurementId: "G-BH0TR6T77C"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Messaging
const messaging = firebase.messaging();
// Initialize Firestore
const db = firebase.firestore();

// Handle background messages
messaging.onBackgroundMessage(async (payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);

  // Extract notification payload
  const notificationTitle = payload.notification?.title || 'No title';
  const notificationBody = payload.notification?.body || 'No body';

  // Show notification if present
  if (payload.notification) {
    self.registration.showNotification(notificationTitle, {
      body: notificationBody,
      icon: '/firebase-logo.png'
    });
  }

  // Save to Firestore
  try {
    await db.collection('notifications').add({
      timestamp: firebase.firestore.FieldValue.serverTimestamp(),
      notificationPayload: payload.notification || {},
      dataPayload: payload.data || {},
      raw: payload
    });
    console.log('Background message saved to Firestore');
  } catch (error) {
    console.error('Error saving background message:', error);
  }
});

// Optional: Handle click event on notifications
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});
