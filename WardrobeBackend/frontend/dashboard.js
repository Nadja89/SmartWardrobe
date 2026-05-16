const API = "http://localhost:5220/api";
const token = localStorage.getItem("token");
let svaOdeca = []; 


if (!token) {
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {
    
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("token");
            window.location.href = "login.html";
        });
    }

    
    const kategorijaSelect = document.getElementById("kategorijaSearch");
    const sInput = document.getElementById("searchInput");
    const fTip = document.getElementById("filterTip"); // Ako imaš filter po tipu
    const fBoja = document.getElementById("bojaSearch"); // Dodato za boju

    if (kategorijaSelect) kategorijaSelect.addEventListener("change", primeniFiltere);
    if (sInput) sInput.addEventListener("input", primeniFiltere);
    if (fTip) fTip.addEventListener("change", primeniFiltere);
    if (fBoja) fBoja.addEventListener("change", primeniFiltere);

    
    ucitajOdecu();
});


async function ucitajOdecu() {
    try {
        const res = await fetch(`${API}/Odeca`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!res.ok) throw new Error("Neuspešno učitavanje");

        svaOdeca = await res.json();
        prikaziOdecu(svaOdeca); 
    } catch (err) {
        console.error("❌ Greška:", err);
    }
}


function primeniFiltere() {
    const izabranaKategorija = document.getElementById("kategorijaSearch")?.value || "";
    const izabranaBoja = document.getElementById("bojaSearch")?.value || "";
    const terminPretrage = document.getElementById("searchInput")?.value.toLowerCase() || "";

    const filtrirano = svaOdeca.filter(o => {
        const poklapaSeKategorija = izabranaKategorija === "" || o.kategorija === izabranaKategorija;
        const poklapaSeBoja = izabranaBoja === "" || o.boja === izabranaBoja;
        const poklapaSeSearch = o.naziv?.toLowerCase().includes(terminPretrage) || 
                                o.tip?.toLowerCase().includes(terminPretrage);

        return poklapaSeKategorija && poklapaSeBoja && poklapaSeSearch;
    });

    prikaziOdecu(filtrirano);
}


function prikaziOdecu(lista) {
    const kontejner = document.getElementById("prikazGarderobe");
    if (!kontejner) return;

    kontejner.innerHTML = "";

    if (lista.length === 0) {
        kontejner.innerHTML = `<p style="color: gray; text-align: center; width: 100%;">Nema pronađenih komada.</p>`;
        return;
    }

    lista.forEach(o => {
        const div = document.createElement("div");
        div.className = "clothing-item-mini";
        
        
        div.innerHTML = `
            <div class="item-content">
                <span class="item-type"><b>${o.tip || "Odeća"}</b></span>
                <span class="item-category">${o.kategorija}</span>
                <div class="color-dot" style="background-color: ${prevediBoju(o.boja)}"></div>
                <span class="item-color">${o.boja}</span>
            </div>
        `;
        kontejner.appendChild(div);
    });
}


function prevediBoju(boja) {
    const boje = {
        "Crna": "black", "Bela": "white", "Crvena": "red", 
        "Plava": "blue", "Zelena": "green", "Žuta": "yellow"
    };
    return boje[boja] || "#ccc";
}