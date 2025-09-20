import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/9.0.2/firebase-app.js";

import {
  getAuth,
  signOut,
  onAuthStateChanged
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

// Escuchar cambios en la sesión
onAuthStateChanged(auth, (user) => {
  const authButton = document.getElementById('auth-button');

  if (user) {
    // Si está logueado, mostrar botón "Cerrar sesión"
    authButton.innerHTML = `
      <button class="login-btn" id="logout-btn">
        <span class="icon"></span> Cerrar sesión
      </button>
    `;

    // Añadir evento al botón de logout
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener("click", () => {
      signOut(auth)
        .then(() => {
          alert("Sesión cerrada");
          location.reload(); // Opcional: recargar la página
        })
        .catch(() => {
          alert("Error al cerrar sesión");
        });
    });

  } else {
    // Si NO está logueado, mostrar botón "Login"
    authButton.innerHTML = `
      <button class="login-btn">
        <a href="Login/login.html"><span class="icon">🔑</span> Login</a>
      </button>
    `;
  }
});
