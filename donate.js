function openPayment() {

    const name = document.getElementById("donorName").value;
    const email = document.getElementById("donorEmail").value;
    const amount = document.getElementById("donationAmount").value;

    // Save for receipt
    localStorage.setItem("donorName", name);
    localStorage.setItem("donorEmail", email);
    localStorage.setItem("donationAmount", amount);

    // Hide form
    document.getElementById("donationForm").style.display = "none";

    // Show payment section
    document.getElementById("paymentModal").style.display = "flex";
    document.getElementById("payAmountText").innerText = amount;

    // 🔹 YOUR REAL UPI ID
    const upiID = "shraddhasadavarte24@okicici";      
    const orgName = "Gramvikas Seva";

    const upiLink =
        `upi://pay?pa=${upiID}&pn=${encodeURIComponent(orgName)}&am=${amount}&cu=INR`;

    // Generate QR
    const qrURL =
        `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

    document.getElementById("qrImage").src = qrURL;
}


function closePayment() {
    document.getElementById("paymentModal").style.display = "none";
    document.getElementById("donationForm").style.display = "block";
}

function confirmPayment() {
    window.location.href = "payment-success.html";
}
