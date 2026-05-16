const API = "http://localhost:5220/api/PlanOblacenja";

document.getElementById("planForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const plan = {
        datum: document.getElementById("datum").value,
        korisnikId: parseInt(document.getElementById("korisnikId").value),
        odecaId: parseInt(document.getElementById("odecaId").value)
    };

    const res = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify(plan)
    });

    if (res.ok) {
        alert("Plan dodat");
    } else {
        alert("Greška");
    }
});

async function ucitajPlanove() {
    const korisnikId = document.getElementById("korisnikId").value;

    const res = await fetch(`${API}/korisnik/${korisnikId}`, {
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    });

    const data = await res.json();
    const ul = document.getElementById("planovi");
    ul.innerHTML = "";

    data.forEach(p => {
        const li = document.createElement("li");
        li.textContent = `${p.datum} | Odeća ID: ${p.odecaId}`;
        ul.appendChild(li);
    });
}
