const firebaseConfig = {
  apiKey: "AIzaSyAGQrPRXADJdn6oUmpfOftNfKUY1czwViQ",
  authDomain: "frescoycer.firebaseapp.com",
  projectId: "frescoycer",
  messagingSenderId: "534002020016",
  appId: "1:534002020016:web:c268e72467a2fc5d5d1575"
};

// Cloudinary (para las imágenes)
const CLOUDINARY_NOMBRE = "j9tiyqeq";
const CLOUDINARY_PRESET = "frescoycero";

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();