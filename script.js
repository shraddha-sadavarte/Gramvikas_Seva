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

        document.body.classList.add("admin-logged-in");
        document.getElementById("adminModal").style.display = "none";
        document.getElementById("adminBtn").style.display = "none";
        document.getElementById("logoutBtn").style.display = "inline-block";
        document.getElementById("admin-upload").style.display = "block";

        error.innerText = "";
    } else {
        error.innerText = "Invalid credentials";
    }
}

/* ================= LOGOUT ================= */

function logoutAdmin() {
    localStorage.removeItem("isAdmin");

    document.body.classList.remove("admin-logged-in");
    document.getElementById("admin-upload").style.display = "none";
    document.getElementById("logoutBtn").style.display = "none";
    document.getElementById("adminBtn").style.display = "inline-block";
}

/* ================= IMAGE UPLOAD ================= */

function uploadImage() {
    const input = document.getElementById("imageInput");
    const file = input.files[0];

    if (!file) {
        alert("Please select an image");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        let uploaded = JSON.parse(localStorage.getItem("uploadedImages")) || [];
        uploaded.push(e.target.result);
        localStorage.setItem("uploadedImages", JSON.stringify(uploaded));

        input.value = "";
        renderUploadedImages();

    };

    reader.readAsDataURL(file);
}

/* ================= RENDER UPLOADED ================= */

function renderUploadedImages() {
    const gallery = document.getElementById("galleryGrid");

    // ❗ Remove previously rendered uploaded images
    document.querySelectorAll('.gallery-item[data-id^="uploaded-"]').forEach(el => el.remove());

    const uploaded = JSON.parse(localStorage.getItem("uploadedImages")) || [];

    uploaded.forEach((img, index) => {
        const div = document.createElement("div");
        div.className = "gallery-item";
        div.setAttribute("data-id", "uploaded-" + index);

        div.innerHTML = `
            <img src="${img}">
            <span class="delete-btn" onclick="deleteImage(this)">✖</span>
        `;

        gallery.appendChild(div);
    });
}


/* ================= DELETE IMAGE ================= */

function deleteImage(btn) {
    if (!confirm("Are you sure you want to delete this image?")) return;

    const item = btn.parentElement;
    const id = item.getAttribute("data-id");

    if (id && id.startsWith("uploaded-")) {
        let index = parseInt(id.split("-")[1]);
        let uploadedImages = JSON.parse(localStorage.getItem("uploadedImages")) || [];

        uploadedImages.splice(index, 1);
        localStorage.setItem("uploadedImages", JSON.stringify(uploadedImages));
    }

    item.remove();
}

/* ================= ON LOAD ================= */

window.onload = function () {
    if (localStorage.getItem("isAdmin") === "true") {
        document.body.classList.add("admin-logged-in");
        document.getElementById("adminBtn").style.display = "none";
        document.getElementById("logoutBtn").style.display = "inline-block";
        document.getElementById("admin-upload").style.display = "block";
    }

    renderUploadedImages();
};
