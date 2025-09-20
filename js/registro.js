// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.0.2/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  sendEmailVerification 
} from "https://www.gstatic.com/firebasejs/9.0.2/firebase-auth.js";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCAw4FFaO1TlMTZi5gT-nCjWAv88E-o4z0",
  authDomain: "cce-construcciones.firebaseapp.com",
  projectId: "cce-construcciones",
  storageBucket: "cce-construcciones.firebasestorage.app",
  messagingSenderId: "768916516236",
  appId: "1:768916516236:web:2c782524eb6937254cbaa9"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Evento de submit en el formulario
document.getElementById("signup-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("✅ Usuario creado correctamente");
      
      // Enviar verificación de correo
      sendEmailVerification(userCredential.user)
        .then(() => {
          alert("📧 Correo de verificación enviado");
        });
    })
    .catch((error) => {
      alert("❌ Error: " + error.message);
    });
});
