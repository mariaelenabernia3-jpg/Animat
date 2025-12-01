/* --- MENÚ HAMBURGUESA --- */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});
navLinks.forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

/* --- SISTEMA DE LOGIN --- */
const modal = document.getElementById("authModal");
const btnLoginBtn = document.getElementById("btnLoginBtn");
const closeBtn = document.querySelector(".close-btn");
const loginFormContainer = document.getElementById("loginFormContainer");
const registerFormContainer = document.getElementById("registerFormContainer");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const userDisplay = document.getElementById("userDisplay");
const userNameDisplay = document.getElementById("userNameDisplay");
const btnLogout = document.getElementById("btnLogout");

if(btnLoginBtn) {
    btnLoginBtn.addEventListener("click", () => { modal.style.display = "flex"; });
    closeBtn.addEventListener("click", () => { modal.style.display = "none"; });
    window.addEventListener("click", (e) => { if (e.target == modal) modal.style.display = "none"; });
}

showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginFormContainer.classList.add("hidden");
    registerFormContainer.classList.remove("hidden");
});
showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerFormContainer.classList.add("hidden");
    loginFormContainer.classList.remove("hidden");
});

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("regUser").value;
    const pass = document.getElementById("regPass").value;
    if(user && pass) {
        localStorage.setItem("animatUser", user);
        localStorage.setItem("animatPass", pass);
        alert("¡Cuenta creada! Inicia sesión.");
        registerForm.reset();
        showLogin.click();
    }
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;
    const storedUser = localStorage.getItem("animatUser");
    const storedPass = localStorage.getItem("animatPass");

    if (user === storedUser && pass === storedPass) {
        alert("¡Bienvenido, " + user + "!");
        localStorage.setItem("isLoggedIn", "true");
        updateUI(true, user);
        modal.style.display = "none";
        loginForm.reset();
    } else {
        alert("Datos incorrectos.");
    }
});

btnLogout.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    updateUI(false);
    alert("Has cerrado sesión.");
});

function updateUI(isLoggedIn, user = "") {
    if (isLoggedIn) {
        btnLoginBtn.classList.add("hidden");
        userDisplay.classList.remove("hidden");
        userNameDisplay.textContent = "Hola, " + (user || localStorage.getItem("animatUser"));
    } else {
        btnLoginBtn.classList.remove("hidden");
        userDisplay.classList.add("hidden");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const isLogged = localStorage.getItem("isLoggedIn");
    if (isLogged === "true") { updateUI(true); }
});


/* --- GALERÍA MULTIUSO (Baile, Cosplay, Tienda) --- */

// 1. Definimos las listas de imágenes
const cosplayImages = [
    "disfraz.jpg", "disfraz1.jpg", "disfraz2.jpg", "disfraz3.jpg", "disfraz4.jpg"
];

const shopImages = [
    "tienda1.jpg", "tienda2.jpg", "tienda3.jpg", "tienda4.jpg", "tienda5.jpg"
];

const danceImages = [
    "baile.jpg" // Solo una, pero funciona igual
];

// 2. Variables de control
let currentGalleryList = []; // Aquí guardaremos la lista que estemos viendo
let currentImageIndex = 0;

// 3. Elementos del HTML
const galleryModal = document.getElementById("galleryModal");
const galleryImage = document.getElementById("galleryImage");
const closeGallery = document.querySelector(".close-gallery");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Botones que abren la galería
const btnCosplay = document.getElementById("btnCosplay");
const btnTienda = document.getElementById("btnTienda");
const btnBaile = document.getElementById("btnBaile");

// 4. Función para abrir la galería con una lista específica
function openGallery(imagesArray) {
    currentGalleryList = imagesArray; // Cargamos la lista (ej: fotos de tienda)
    currentImageIndex = 0; // Empezamos por la primera
    updateGalleryImage(); // Mostramos la foto
    galleryModal.classList.remove("hidden");
    galleryModal.style.display = "flex";
}

// 5. Función para actualizar la foto en pantalla
function updateGalleryImage() {
    // Protección: si el índice se sale, da la vuelta
    if (currentImageIndex < 0) {
        currentImageIndex = currentGalleryList.length - 1;
    } else if (currentImageIndex >= currentGalleryList.length) {
        currentImageIndex = 0;
    }
    
    // Cambiar el SRC de la imagen
    galleryImage.src = currentGalleryList[currentImageIndex];
}

// 6. Eventos de los botones (CLICK)
if(btnCosplay) {
    btnCosplay.addEventListener("click", () => { openGallery(cosplayImages); });
}

if(btnTienda) {
    btnTienda.addEventListener("click", () => { openGallery(shopImages); });
}

if(btnBaile) {
    btnBaile.addEventListener("click", () => { openGallery(danceImages); });
}

// 7. Controles de la galería
closeGallery.addEventListener("click", () => {
    galleryModal.classList.add("hidden");
    galleryModal.style.display = "none";
});

galleryModal.addEventListener("click", (e) => {
    if (e.target === galleryModal) {
        galleryModal.classList.add("hidden");
        galleryModal.style.display = "none";
    }
});

nextBtn.addEventListener("click", () => {
    currentImageIndex++;
    updateGalleryImage();
});

prevBtn.addEventListener("click", () => {
    currentImageIndex--;
    updateGalleryImage();
});

/* --- SCROLL SUAVE --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetElement = document.querySelector(this.getAttribute('href'));
        if(targetElement){ targetElement.scrollIntoView({ behavior: 'smooth' }); }
    });
});