document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    console.log({ name, email, phone });
    document.getElementById("status").innerText = "Form gönderildi! Teşekkürler 😊";
});