import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


// THEME TOGGLE
const themes = ["default", "amber", "neon"];
function setTheme(theme) {
  if (theme === "default") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}
function initTheme() {
  const saved = localStorage.getItem("theme") || "default";
  setTheme(saved);
}
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = localStorage.getItem("theme") || "default";
      const next = themes[(themes.indexOf(current) + 1) % themes.length];
      setTheme(next);
    });
  }
});

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("loginUsername").value;
    const pass = document.getElementById("loginPassword").value;
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      location.href = "perfil.html";
    } catch (err) {
      document.getElementById("loginMsg").textContent = err.message;
    }
  });
}

// REGISTRO
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("regEmail").value;
    const pass = document.getElementById("regPassword").value;
    const pass2 = document.getElementById("regPassword2").value;
    if (pass !== pass2) {
      document.getElementById("registerMsg").textContent = "Las contraseñas no coinciden.";
      return;
    }
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, pass);
      await sendEmailVerification(userCred.user);
      document.getElementById("registerMsg").textContent = "Cuenta creada, revisa tu correo para verificar.";
    } catch (err) {
      document.getElementById("registerMsg").textContent = err.message;
    }
  });
}

// PERFIL
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    location.href = "index.html";
  });
}
const pUsername = document.getElementById("pUsername");
if (pUsername) {
  onAuthStateChanged(auth, user => {
    if (user) {
      document.getElementById("pEmail").textContent = user.email;
      document.getElementById("pVerified").textContent = user.emailVerified ? "Sí" : "No";
      document.getElementById("pUsername").textContent = user.email.split("@")[0];
    } else {
      location.href = "index.html";
    }
  });
}

// CHAT
const chatForm = document.getElementById("chatForm");
if (chatForm) {
  const msgRef = collection(db, "globalMessages");
  chatForm.addEventListener("submit", async e => {
    e.preventDefault();
    const text = document.getElementById("chatInput").value;
    document.getElementById("chatInput").value = "";
    await addDoc(msgRef, { text, ts: serverTimestamp() });
  });
  const q = query(msgRef, orderBy("ts"));
  onSnapshot(q, snap => {
    const box = document.getElementById("messages");
    box.innerHTML = "";
    snap.forEach(doc => {
      const d = doc.data();
      const div = document.createElement("div");
      div.textContent = d.text;
      box.appendChild(div);
    });
  });
}
