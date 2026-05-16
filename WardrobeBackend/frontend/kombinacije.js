document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    const API = "http://localhost:5220/api";
    const form = document.getElementById("kombinacijaForm");
    const kombinacijeLista = document.getElementById("kombinacijeLista");

    console.log(" Sistem spreman. Token proveren.");

    let trenutnoVreme = null;

    function prikaziVremeNaStranici(vreme) {
        const display = document.getElementById("vreme-prikaz");
        if (!display) return;

        if (vreme && vreme.temperatura !== null) {
            display.innerHTML = `
                <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; border-left: 5px solid #2196f3; margin-bottom: 20px; color: #333;">
                    <h3 style="margin:0;">Trenutno u Nišu: <strong>${vreme.temperatura}°C</strong></h3>
                    <p style="margin:5px 0 0 0; text-transform: capitalize; color: #555;">🌤️ ${vreme.opis}</p>
                </div>
            `;
        } else {
            display.innerHTML = `<p> Vreme trenutno nije dostupno.</p>`;
        }
    }

    async function inicijalizujVreme() {
        const vreme = await ucitajVreme();
        trenutnoVreme = vreme;
        prikaziVremeNaStranici(vreme);
    }


    async function ucitajOdecu() {
        try {
            const res = await fetch(`${API}/Odeca`, {
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (!res.ok) throw new Error("Greška pri učitavanju odeće");

            const garderoba = await res.json();
            const filter = (tipovi) => garderoba.filter(o => o.tip && tipovi.includes(o.tip.toLowerCase()));

            popuniSelect(filter(["majica", "duks", "kosulja", "dzemper", "jakna", "bluza", "haljina"]), document.getElementById("gornjiSelect"));
            popuniSelect(filter(["pantalone", "suknja", "sorts", "trenerka", "farmerke"]), document.getElementById("donjiSelect"));
            popuniSelect(filter(["patike", "cipele", "cizme", "sandale", "stikle", "papuce"]), document.getElementById("obucaSelect"));
            popuniSelect(filter(["kais", "torba", "sal", "kapa", "marama"]), document.getElementById("aksesoarSelect"));
            
            dodajPreviewListenere();
        } catch (err) {
            console.error(" Greška:", err);
        }
    }

    function popuniSelect(lista, select) {
        if (!select) return;
        select.innerHTML = '<option value="" data-img="">-- izaberi --</option>';
        lista.forEach(o => {
            const opt = document.createElement("option");
            opt.value = o.id;
            opt.setAttribute("data-img", o.slikaUrl || o.SlikaUrl || "");
            opt.textContent = `${o.tip} (${o.boja})`;
            select.appendChild(opt);
        });
        
        
        if (!select.nextElementSibling || !select.nextElementSibling.classList.contains('preview-box')) {
            const previewDiv = document.createElement("div");
            previewDiv.className = "preview-box";
            previewDiv.style = "margin-top: 10px; height: 80px; display: flex; align-items: center;";
            previewDiv.innerHTML = `<img src="" style="display:none; width:80px; height:80px; object-fit:cover; border-radius:8px; border:1px solid #ddd;">`;
            select.parentNode.insertBefore(previewDiv, select.nextSibling);
        }
    }

    function dodajPreviewListenere() {
        document.querySelectorAll("select").forEach(select => {
            select.addEventListener("change", (e) => {
                const selectedOption = e.target.options[e.target.selectedIndex];
                const imgUrl = selectedOption.getAttribute("data-img");
                const previewImg = e.target.nextElementSibling.querySelector("img");

                if (imgUrl && imgUrl !== "") {
                    previewImg.src = `http://localhost:5220${imgUrl}`;
                    previewImg.style.display = "block";
                } else {
                    previewImg.style.display = "none";
                }
            });
        });
    }

    
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const vremeZaSlanje = trenutnoVreme || { temperatura: 0, opis: "nepoznato" };

            const odecaIds = [
                document.getElementById("gornjiSelect")?.value,
                document.getElementById("donjiSelect")?.value,
                document.getElementById("obucaSelect")?.value,
                document.getElementById("aksesoarSelect")?.value
            ].filter(id => id).map(id => Number(id));

            if (odecaIds.length === 0) {
                alert(" Izaberi bar jedan komad odeće");
                return;
            }

            const payload = {
                odecaIds: odecaIds,
                temperatura: vremeZaSlanje.temperatura,
                opisVremena: vremeZaSlanje.opis
            };

            try {
                const res = await fetch(`${API}/Kombinacija`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });

                if (res.ok) {
                    alert(` Kombinacija uspešno sačuvana!`);
                    form.reset();
                    
                    document.querySelectorAll(".preview-box img").forEach(img => img.style.display = "none");
                    await ucitajKombinacije();
                } else {
                    alert(" Greška pri čuvanju.");
                }
            } catch (err) {
                console.error(" Greška pri slanju:", err);
            }
        });
    }

    
    async function ucitajKombinacije() {
        try {
            const res = await fetch(`${API}/Kombinacija`, {
                headers: { 
                    "Authorization": `Bearer ${token}`,
                    "Cache-Control": "no-cache"
                }
            });

            if (res.ok) {
                const data = await res.json();
                prikaziKombinacije(data);
            }
        } catch (err) {
            console.error(" Greška pri učitavanju:", err);
        }
    }

    function prikaziKombinacije(data) {
        if (!kombinacijeLista) return;
        kombinacijeLista.innerHTML = "";

        if (!data || data.length === 0) {
            kombinacijeLista.innerHTML = "<p style='color:white;'>Još uvek nemaš sačuvanih kombinacija.</p>";
            return;
        }

        data.forEach(komb => {
            const kartica = document.createElement("div");
            kartica.style = "background: white; border-radius: 12px; padding: 15px; margin-bottom: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); color: #333; border-left: 5px solid #2196f3;";
            
            const listaOdece = komb.odeca || komb.Odeca || [];
            
            let slikeHtml = listaOdece.map(o => {
                const url = o.slikaUrl || o.SlikaUrl;
                const src = url ? `http://localhost:5220${url}` : 'img/placeholder.png';
                return `<img src="${src}" title="${o.tip}" style="width:75px; height:75px; object-fit:cover; border-radius:10px; border: 2px solid #eee; margin-right: 5px;">`;
            }).join("");

            kartica.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom: 1px solid #eee; padding-bottom: 8px;">
                    <div>
                        <h4 style="margin:0; color: #2196f3;">🌡️ ${komb.temperatura}°C - <span style="font-weight:normal; color:#555;">${komb.opisVremena}</span></h4>
                        <small style="color:#888;">📅 ${new Date(komb.datumKreiranja).toLocaleDateString('sr-RS')}</small>
                    </div>
                </div>
                <div style="display:flex; gap:5px; flex-wrap: wrap;">
                    ${slikeHtml || "<small>Nema slika odeće</small>"}
                </div>
            `;
            kombinacijeLista.appendChild(kartica);
        });
    }

    async function ucitajVreme() {
        try {
            const apiKey = "118057b7aa7e15bcd4b6ce9372a7b8ed";
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Nis,RS&units=metric&lang=sr&appid=${apiKey}`);
            const data = await res.json();
            return { temperatura: Math.round(data.main.temp), opis: data.weather[0].description };
        } catch (err) {
            return { temperatura: 0, opis: "Vreme nedostupno" };
        }
    }


    ucitajOdecu();
    ucitajKombinacije();
    inicijalizujVreme();
});