
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-messaging-compat.js");


firebase.initializeApp({
  apiKey: "AIzaSyCHH4D6tnUkhLGzlfbK1PTLSe61NdUdtZc",
  authDomain: "task3-cloud.firebaseapp.com",
  projectId: "task3-cloud",
  storageBucket: "task3-cloud.firebasestorage.app",
  messagingSenderId: "191498454905",
  appId: "1:191498454905:web:13d230ecb2eb07f4d391a8",
  measurementId: "G-BH0TR6T77C",
});


const messaging = firebase.messaging();

//  Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log("📨 Received background message:", payload);
  const notificationTitle = payload.notification?.title || "Background Message";
  const notificationOptions = {
    body: payload.notification?.body || "You have a new message!",
    icon: "/firebase-logo.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
