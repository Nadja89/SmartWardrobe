const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

async function ucitajStatistiku() {
    try {
        const res = await fetch("http://localhost:5220/api/Odeca", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const odeca = await res.json();

        if (odeca.length === 0) {
            document.getElementById("odecaChart")
                .parentElement.innerHTML = "<p>Nema podataka za statistiku.</p>";
            return;
        }

        const labels = odeca.map(o => `${o.tip} (${o.boja})`);
        const data = odeca.map(o => o.brojNosenja);

        const colors = [
            "#8b5cf6",
            "#a78bfa",
            "#c4b5fd",
            "#ddd6fe",
            "#7c3aed",
            "#6d28d9"
        ];

        new Chart(document.getElementById("odecaChart"), {
            type: "doughnut",
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: colors,
                    borderWidth: 2,
                    borderColor: "#fff",
                    hoverOffset: 12
                }]
            },
            options: {
                responsive: true,
                animation: {
                    animateRotate: true,
                    duration: 1200
                },
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: {
                            padding: 20,
                            font: {
                                size: 14,
                                family: "Poppins"
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: "#6b21a8",
                        titleColor: "#fff",
                        bodyColor: "#fff",
                        borderWidth: 1,
                        borderColor: "#ddd6fe"
                    }
                },
                cutout: "65%"
            }
        });

    } catch (err) {
        console.error(err);
        alert("Ne mogu da učitam statistiku");
    }
}

ucitajStatistiku();
