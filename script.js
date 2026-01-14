/* ================= SLIDER (SAFE) ================= */

let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        if (dots[i]) dots[i].classList.remove("active");
    }

    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;

    slides[slideIndex - 1].style.display = "block";
    if (dots[slideIndex - 1]) dots[slideIndex - 1].classList.add("active");

    setTimeout(showSlides, 3000);
}

showSlides();

let isAdmin = localStorage.getItem("isAdmin") === "true";

//intial gallary data for gallary.html
let galleryData = JSON.parse(localStorage.getItem("galleryData")) || [
    { id: "g1", src: "images/g1.jfif" },
    { id: "g2", src: "images/g2.jfif" },
    { id: "g3", src: "images/g3.jfif" },
    { id: "g4", src: "images/g4.jfif" },
    { id: "g5", src: "images/g5.jfif" }
];

function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    grid.innerHTML = "";

    galleryData.forEach(img => {
        const div = document.createElement("div");
        div.className = "gallery-item";

        div.innerHTML = `
            <img src="${img.src}">
            ${isAdmin ? `<span class="delete-btn" onclick="deleteImage('${img.id}')">✖</span>` : ""}
        `;

        grid.appendChild(div);
    });
}
renderGallery();


/* ================= ADMIN CONFIG ================= */

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "1234";

/* ================= ADMIN MODAL ================= */

function openAdminLogin() {
    document.getElementById("adminModal").style.display = "flex";
}

function closeAdminLogin() {
    document.getElementById("adminModal").style.display = "none";
}

/* ================= ADMIN LOGIN ================= */

function adminLogin() {
    const user = document.getElementById("adminUser").value;
    const pass = document.getElementById("adminPass").value;
    const error = document.getElementById("adminError");

    if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
        localStorage.setItem("isAdmin", "true");
        isAdmin = true;

        document.body.classList.add("admin-logged-in");
        document.getElementById("adminModal").style.display = "none";
        document.getElementById("adminBtn").style.display = "none";
        document.getElementById("logoutBtn").style.display = "inline-block";
        document.getElementById("admin-upload").style.display = "block";

        renderGallery();

        error.innerText = "";
    } else {
        error.innerText = "Invalid credentials";
    }
}

/* ================= LOGOUT ================= */

function logoutAdmin() {
    localStorage.removeItem("isAdmin");
    isAdmin

    document.body.classList.remove("admin-logged-in");
    document.getElementById("admin-upload").style.display = "none";
    document.getElementById("logoutBtn").style.display = "none";
    document.getElementById("adminBtn").style.display = "inline-block";

    renderGallery();
}

/* ================= IMAGE UPLOAD ================= */

function uploadImage() {
    const input = document.getElementById("imageInput");
    if (!input.files[0]) return alert("Select image");

    const reader = new FileReader();
    reader.onload = function (e) {
        galleryData.push({
            id: "img_" + Date.now(),
            src: e.target.result
        });

        localStorage.setItem("galleryData", JSON.stringify(galleryData));
        renderGallery();
    };
    reader.readAsDataURL(input.files[0]);
}

/* ================= DELETE IMAGE ================= */

function deleteImage(id) {
    if (!confirm("Are you sure you want to delete this image?")) return;

    galleryData = galleryData.filter(img => img.id !== id);
    localStorage.setItem("galleryData", JSON.stringify(galleryData));
    renderGallery();
}

/* ================= ON LOAD ================= */

window.onload = function () {
    if (localStorage.getItem("isAdmin") === "true") {
        document.body.classList.add("admin-logged-in");
        document.getElementById("adminBtn").style.display = "none";
        document.getElementById("logoutBtn").style.display = "inline-block";
        document.getElementById("admin-upload").style.display = "block";
    }

    renderGallery();
};
