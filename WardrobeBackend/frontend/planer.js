document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    const API = "http://localhost:5220/api";
    const grid = document.getElementById("weekGrid");
    const status = document.getElementById("status");
    const saveBtn = document.getElementById("saveWeek");

    const days = ["Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota", "Nedelja"];
    
    const kategorije = [
        { ključ: "gornji", naslov: " Gornji deo", tipovi: ["majica", "duks", "kosulja", "dzemper", "jakna", "bluza", "haljina"] },
        { ključ: "donji", naslov: " Donji deo", tipovi: ["pantalone", "suknja", "sorts", "trenerka","farmerke"] },
        { ključ: "obuca", naslov: " Obuća", tipovi: ["patike", "cipele", "cizme", "sandale", "stikle", "papuce"] },
        { ključ: "aksesoar", naslov: " Aksesoar", tipovi: ["kais", "torba", "sal", "kapa", "marama"] }
    ];

    let svaOdeca = [];

   
    async function ucitajSvuOdecu() {
        try {
            const res = await fetch(`${API}/Odeca`, {
                headers: { "Authorization": `Bearer ${token}` }
            });
            svaOdeca = await res.json();
            napraviPlanerPoKategorijama();
        } catch (err) {
            console.error("Greška:", err);
            status.textContent = " Greška pri učitavanju odeće.";
        }
    }

   
    function napraviPlanerPoKategorijama() {
        if (!grid) return;
        grid.innerHTML = "";
        grid.style.display = "flex";
        grid.style.flexDirection = "column";
        grid.style.gap = "20px";

        days.forEach((dan, i) => {
            const dayCard = document.createElement("div");
            dayCard.className = "day-card";
            dayCard.style = "background: white; padding: 20px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); border-left: 8px solid #2196f3;";

            let htmlContent = `<h3 style="margin-top:0; color:#333; border-bottom: 2px solid #eee; padding-bottom:10px;">${dan}</h3>`;
            htmlContent += `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin-top:15px;">`;

            kategorije.forEach(kat => {
                const filtriranaOdeca = svaOdeca.filter(o => o.tip && kat.tipovi.includes(o.tip.toLowerCase()));
                
                let options = `<option value="" data-img="">-- izaberi --</option>`;
                filtriranaOdeca.forEach(o => {
                    const imgUrl = o.slikaUrl || o.SlikaUrl || "";
                    options += `<option value="${o.id}" data-img="${imgUrl}">${o.tip} (${o.boja})</option>`;
                });

                htmlContent += `
                    <div class="kat-group">
                        <label style="display:block; font-size:12px; font-weight:bold; color:#333; margin-bottom:5px;">${kat.naslov}</label>
                        <select class="plan-select" data-day-offset="${i}" style="width:100%; padding:8px; border-radius:5px; border:1px solid #ddd; color:#333; background:white;">
                            ${options}
                        </select>
                        <div class="mini-preview" style="margin-top:8px; height:60px; display:flex; align-items:center;">
                            <img src="" style="display:none; width:60px; height:60px; object-fit:cover; border-radius:5px; border:1px solid #eee;">
                        </div>
                    </div>`;
            });

            htmlContent += `</div>`;
            dayCard.innerHTML = htmlContent;
            grid.appendChild(dayCard);
        });

        
        document.querySelectorAll(".plan-select").forEach(select => {
            select.addEventListener("change", (e) => {
                const selectedOption = e.target.options[e.target.selectedIndex];
                const imgUrl = selectedOption.getAttribute("data-img");
                const previewImg = e.target.parentElement.querySelector("img");

                if (imgUrl && imgUrl !== "") {
                    previewImg.src = `http://localhost:5220${imgUrl}`;
                    previewImg.style.display = "block";
                } else {
                    previewImg.style.display = "none";
                }
            });
        });
    }

 
    if (saveBtn) {
        saveBtn.addEventListener("click", async () => {
            status.style.color = "blue";
            status.textContent = " Čuvam tvoj nedeljni plan...";
            
            try {
                for (let i = 0; i < 7; i++) {
                    const selectsZaDan = document.querySelectorAll(`.plan-select[data-day-offset="${i}"]`);
                    const odecaIds = Array.from(selectsZaDan)
                                         .map(s => s.value)
                                         .filter(id => id !== "")
                                         .map(id => Number(id));

                    if (odecaIds.length === 0) continue;

                    
                    const datum = new Date();
                    datum.setDate(datum.getDate() + i);

                    for (let id of odecaIds) {
                        await fetch(`${API}/PlanOblacenja`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "Authorization": `Bearer ${token}`
                            },
                            body: JSON.stringify({
                                datum: datum.toISOString(),
                                odecaId: id
                            })
                        });
                    }
                }
                status.style.color = "green";
                status.textContent = " Plan je sačuvan!";
                ucitajSacuvaniPlan(); 
            } catch (err) {
                console.error(err);
                status.style.color = "red";
                status.textContent = " Greška pri čuvanju.";
            }
        });
    }

 
    async function ucitajSacuvaniPlan() {
        try {
            const response = await fetch(`${API}/PlanOblacenja`, {
                headers: { "Authorization": `Bearer ${token}` }
            });
            const planovi = await response.json();
            prikaziPlanoveNaStranici(planovi);
        } catch (error) {
            console.error("Greška pri učitavanju:", error);
        }
    }

 
    function prikaziPlanoveNaStranici(planovi) {
        const prikazDiv = document.getElementById("prikazPlana");
        if (!prikazDiv) return;
        prikazDiv.innerHTML = "";

        const grupisano = {};
        planovi.forEach(p => {
            const datum = new Date(p.datum).toLocaleDateString('sr-RS');
            if (!grupisano[datum]) grupisano[datum] = [];
            grupisano[datum].push(p);
        });

       
        const sortiraniDatumi = Object.keys(grupisano).sort((a, b) => {
            return new Date(a.split('.').reverse().join('-')) - new Date(b.split('.').reverse().join('-'));
        });

        sortiraniDatumi.forEach(datum => {
            const danDiv = document.createElement("div");
            danDiv.className = "day-card";
            danDiv.style = "background: #fff; padding: 15px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); text-align:center; margin-bottom: 15px; border-top: 4px solid #2196f3;";

            const slikeHtml = grupisano[datum].map(stavka => {
                const o = stavka.odeca || stavka.Odeca;
                const urlSlike = o ? (o.slikaUrl || o.SlikaUrl) : null;

                if (urlSlike) {
                    return `<img src="http://localhost:5220${urlSlike}" style="width:80px; height:80px; object-fit:cover; border-radius:10px; margin:5px; border:1px solid #eee; box-shadow: 2px 2px 5px rgba(0,0,0,0.05);">`;
                }
                return `<div style="width:80px; height:80px; background:#f5f5f5; display:inline-block; margin:5px; border-radius:10px; line-height:80px; color:#ccc; border:1px dashed #ddd;">🚫</div>`;
            }).join("");

            danDiv.innerHTML = `
                <h4 style="margin:0 0 10px 0; color:#333; font-weight:bold;"> ${datum}</h4>
                <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:5px;">${slikeHtml}</div>`;
            prikazDiv.appendChild(danDiv);
        });
    }

    ucitajSvuOdecu();
    ucitajSacuvaniPlan();
});