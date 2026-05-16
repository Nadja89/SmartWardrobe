
const token = localStorage.getItem("token");
const API_URL = "http://localhost:5220/api/Odeca";
const BASE_URL = "http://localhost:5220";

const grid = document.getElementById("garderobaGrid");
const form = document.getElementById("odecaForm");
const status = document.getElementById("status");


if (!token) {
    window.location.href = "login.html";
}


async function ucitajGarderobu() {
    try {
        const res = await fetch(API_URL, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!res.ok) throw new Error("Problem sa serverom pri učitavanju.");

        let data = await res.json();
        
       
        data.reverse();

        grid.innerHTML = ""; 

        if (data.length === 0) {
            grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; color:gray; padding:20px;'>Vaš ormar je trenutno prazan.</p>";
            return;
        }

        data.forEach(o => {
            let slikaHtml = "";
            
            
            if (o.slikaUrl && o.slikaUrl.trim() !== "") {
                const puniUrlSlike = o.slikaUrl.startsWith("http") 
                                     ? o.slikaUrl 
                                     : `${BASE_URL}${o.slikaUrl}`;
                
                slikaHtml = `<img src="${puniUrlSlike}" alt="${o.tip}" onerror="prikaziPlaceholder(this)">`;
            } else {
                
                slikaHtml = `<div class="no-img-placeholder"><span>Nema slike</span></div>`;
            }

            grid.innerHTML += `
                <div class="clothing-card">
                    <div class="card-image-box">
                        ${slikaHtml}
                    </div>
                    <div class="card-info">
                        <strong>${o.tip}</strong>
                        <div class="card-tags">
                            <span class="tag">${o.boja}</span>
                            <span class="tag">${o.sezona}</span>
                        </div>
                        <small class="category-label">${o.kategorija}</small>
                    </div>
                </div>
            `;
        });
    } catch (err) {
        console.error("Greška:", err);
        if (grid) grid.innerHTML = "<p style='color:red; text-align:center;'>Greška pri povezivanju sa bazom.</p>";
    }
}


function prikaziPlaceholder(img) {
    const parent = img.parentElement;
    if (parent) {
        parent.innerHTML = '<div class="no-img-placeholder"><span>Nema slike</span></div>';
    }
}


if (form) {
    form.addEventListener("submit", async e => {
        e.preventDefault();

        const slikaInput = document.getElementById("slika");
        const formData = new FormData();
        
     
        if (slikaInput.files.length > 0) {
            formData.append("slika", slikaInput.files[0]);
        }

        formData.append("tip", document.getElementById("tip").value);
        formData.append("kategorija", document.getElementById("kategorija").value);
        formData.append("boja", document.getElementById("boja").value);
        formData.append("sezona", document.getElementById("sezona").value);

        prikaziPoruku(" Čuvanje...", "blue");

        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` },
                body: formData
            });

            if (res.ok) {
                prikaziPoruku(" Uspešno sačuvano!", "green");
                form.reset();
                ucitajGarderobu(); 
            } else {
                const greška = await res.text();
                prikaziPoruku(" Greška: " + greška, "red");
            }
        } catch (err) {
            prikaziPoruku(" Server nije dostupan.", "red");
        }
    });
}


function prikaziPoruku(tekst, boja) {
    if (status) {
        status.textContent = tekst;
        status.style.color = boja;
    }
}


document.addEventListener("DOMContentLoaded", ucitajGarderobu);