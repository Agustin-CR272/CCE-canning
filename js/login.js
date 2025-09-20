import { 
  initializeApp 
} from "https://www.gstatic.com/firebasejs/9.0.2/firebase-app.js";

import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/9.0.2/firebase-auth.js";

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

// Botón de login
const loginBtn = document.getElementById('login');

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((cred) => {
      console.log("Usuario logueado:", cred.user.email);
      alert("Usuario logueado correctamente");
    })
    .catch((error) => {
      const errorCode = error.code;

      if (errorCode === "auth/invalid-email")
        alert("El correo no es válido");
      else if (errorCode === "auth/user-disabled")
        alert("El usuario ha sido deshabilitado");
      else if (errorCode === "auth/user-not-found")
        alert("El usuario no existe");
      else if (errorCode === "auth/wrong-password")
        alert("Contraseña incorrecta");
    });
});

// Botón de cerrar sesión
const cerrarBtn = document.getElementById('cerrar');
if (cerrarBtn) {
  cerrarBtn.addEventListener("click", () => {
    signOut(auth)
      .then(() => {
        alert("Sesión cerrada");
      })
      .catch(() => {
        alert("Error al cerrar sesión");
      });
  });
}

onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Usuario activo:", user);

    if (user.emailVerified) {
      window.location.href = "../index.html";
    } else {
      alert("⚠️ Verifica tu correo antes de ingresar.");
      signOut(auth);
    }
  } else {
    console.log("Usuario inactivo");
  }
});

