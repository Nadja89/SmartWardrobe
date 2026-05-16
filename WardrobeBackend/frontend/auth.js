console.log("auth.js učitan");

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const status = document.getElementById("status");


loginBtn.addEventListener("click", async (e) => {
    e.preventDefault(); // sprecava osvezavanje stranice
    
    const email = document.getElementById("email").value;
    const lozinka = document.getElementById("lozinka").value;

    try {
        const res = await fetch("http://localhost:5220/api/Korisnik/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, lozinka })
        });

        if (!res.ok) {
            status.style.color = "red";
            status.innerText = "Pogrešan email ili lozinka";
            return;
        }

        const data = await res.json();
        localStorage.setItem("token", data.token);
        localStorage.setItem("korisnikId", data.korisnikId);

        status.style.color = "#adff2f";
        status.innerText = "Ulogovan! Ulazimo...";

       
        setTimeout(() => {
            window.location.replace("dashboard.html");
        }, 600);

    } catch (err) {
        
        console.log("Login proces završen.");
    }
});


registerBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const lozinka = document.getElementById("lozinka").value;

    try {
        const res = await fetch("http://localhost:5220/api/Korisnik/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, lozinka })
        });

        if (!res.ok) {
            const poruka = await res.text();
            status.style.color = "red";
            status.innerText = poruka || "Korisnik već postoji";
            return;
        }

        status.style.color = "#adff2f";
        status.innerText = "Uspešna registracija! Prijavi se.";

    } catch (err) {
        console.log("Greška pri registraciji.");
    }
});