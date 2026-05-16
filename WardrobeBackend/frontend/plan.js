const API = "http://localhost:5220/api";
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const kategorijeContainer = document.getElementById("kategorijeContainer");
const form = document.getElementById("planForm");
const statusMsg = document.getElementById("status");

const kategorijeDef = [
    { ključ: "gornji", naslov: " Gornji deo", tipovi: ["majica", "duks", "kosulja", "dzemper", "jakna", "bluza", "haljina"] },
    { ključ: "donji", naslov: "Donji deo", tipovi: ["pantalone", "suknja", "sorts", "trenerka", "farmerke"] },
    { ključ: "obuca", naslov: " Obuća", tipovi: ["patike", "cipele", "cizme", "sandale", "stikle", "papuce"] },
    { ključ: "aksesoar", naslov: "Aksesoar", tipovi: ["kais", "torba", "sal", "kapa", "marama"] }
];

let svaOdeca = [];

document.getElementById("datum").valueAsDate = new Date();

async function ucitajOdecu() {
    try {
        const res = await fetch(`${API}/Odeca`, {
            headers: { "Authorization": "Bearer " + token }
        });
        svaOdeca = await res.json();
        prikaziKategorije();
    } catch (err) {
        kategorijeContainer.innerHTML = "<p>Greška pri učitavanju.</p>";
    }
}

function prikaziKategorije() {
    kategorijeContainer.innerHTML = ""; 

    kategorijeDef.forEach(kat => {
        const filtrirana = svaOdeca.filter(o => o.tip && kat.tipovi.includes(o.tip.toLowerCase()));

        const div = document.createElement("div");
        div.className = "kat-group";

        let optionsHtml = `<option value="">-- Izaberi komad --</option>`;
        filtrirana.forEach(o => {
           
            optionsHtml += `<option value="${o.id}" data-img="${o.slikaUrl || o.SlikaUrl}">${o.tip} (${o.boja})</option>`;
        });

        div.innerHTML = `
            <label>${kat.naslov}</label>
            <select class="kat-select">
                ${optionsHtml}
            </select>
            <div class="preview-kontejner">
                <img class="img-preview" src="" style="display:none;">
            </div>
        `;
        
        
        const select = div.querySelector(".kat-select");
        const previewImg = div.querySelector(".img-preview");

        select.addEventListener("change", (e) => {
            const selectedOption = e.target.options[e.target.selectedIndex];
            const imgUrl = selectedOption.getAttribute("data-img");

            if (imgUrl && imgUrl !== "null" && e.target.value !== "") {
                previewImg.src = `http://localhost:5220${imgUrl}`;
                previewImg.style.display = "block";
            } else {
                previewImg.style.display = "none";
            }
        });

        kategorijeContainer.appendChild(div);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusMsg.textContent = " Čuvam...";

    const izabraniDatum = document.getElementById("datum").value;
    const selektovaniSelecti = document.querySelectorAll(".kat-select");
    const odecaIds = Array.from(selektovaniSelecti).map(s => s.value).filter(val => val !== "");

    if (odecaIds.length === 0) {
        alert("Izaberi bar jedan komad!");
        return;
    }

    try {
        for (let id of odecaIds) {
            await fetch(`${API}/PlanOblacenja`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    datum: izabraniDatum,
                    odecaId: parseInt(id)
                })
            });
        }
        statusMsg.textContent = " Uspešno sačuvano!";
        statusMsg.className = "status-msg uspeh"; 
    } catch (err) {
        statusMsg.textContent = " Greška.";
    }
});


async function ucitajSvePlanove() {
    const prikazDiv = document.getElementById("prikazSvihPlanova");
    if (!prikazDiv) return;

    try {
        const res = await fetch(`${API}/PlanOblacenja`, {
            headers: { "Authorization": "Bearer " + token }
        });
        const planovi = await res.json();

        if (planovi.length === 0) {
            prikazDiv.innerHTML = "<p>Još uvek nemaš sačuvanih planova.</p>";
            return;
        }

        
        const grupisano = {};
        planovi.forEach(p => {
            const d = new Date(p.datum).toLocaleDateString('sr-RS');
            if (!grupisano[d]) grupisano[d] = [];
            grupisano[d].push(p);
        });

        
        prikazDiv.innerHTML = "";
        Object.keys(grupisano).sort((a, b) => new Date(a) - new Date(b)).forEach(datum => {
            const kartica = document.createElement("div");
            kartica.className = "datum-kartica";

            let slikeHtml = grupisano[datum].map(stavka => {
                const o = stavka.odeca || stavka.Odeca;
                if (o && (o.slikaUrl || o.SlikaUrl)) {
                    const url = o.slikaUrl || o.SlikaUrl;
                    return `<img src="http://localhost:5220${url}" class="plan-slika" title="${o.tip}">`;
                }
                return `<div class="prazno-slot">🚫</div>`;
            }).join("");

            kartica.innerHTML = `
                <h4 class="datum-naslov"> ${datum}</h4>
                <div class="autfit-slike">${slikeHtml}</div>
            `;
            prikazDiv.appendChild(kartica);
        });

    } catch (err) {
        console.error(err);
        prikazDiv.innerHTML = "<p>Greška pri učitavanju istorije plana.</p>";
    }
}

ucitajSvePlanove();

ucitajOdecu();