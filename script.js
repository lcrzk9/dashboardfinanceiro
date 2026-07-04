/* ==========================================================
   FINANCE PRO DASHBOARD
   SCRIPT.JS
   PARTE 1/3
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==============================
       DARK / LIGHT MODE
    ============================== */

    const body = document.body;
    const themeButton = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("finance-theme");

    if (savedTheme === "dark") {

        body.classList.remove("light");
        body.classList.add("dark");

        themeButton.innerHTML =
            '<i class="ri-sun-fill"></i>';

    }

    themeButton.addEventListener("click", () => {

        body.classList.toggle("dark");

        if (body.classList.contains("dark")) {

            localStorage.setItem(
                "finance-theme",
                "dark"
            );

            themeButton.innerHTML =
                '<i class="ri-sun-fill"></i>';

        } else {

            localStorage.setItem(
                "finance-theme",
                "light"
            );

            themeButton.innerHTML =
                '<i class="ri-moon-fill"></i>';

        }

    });

    /* ==============================
       COUNTERS
    ============================== */

    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target =
            parseFloat(counter.dataset.target);

        let current = 0;

        const speed = target / 140;

        function updateCounter() {

            current += speed;

            if (current >= target) {

                current = target;

            }

            counter.innerText =
                current.toLocaleString("pt-BR", {

                    style: "currency",

                    currency: "BRL"

                });

            if (current < target) {

                requestAnimationFrame(updateCounter);

            }

        }

        updateCounter();

    });

    /* ==============================
       SCROLL ANIMATION
    ============================== */

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("fade-in");

            }

        });

    }, {

        threshold: .15

    });

    document.querySelectorAll(

        ".card, .panel"

    ).forEach(item => {

        observer.observe(item);

    });

    /* ==============================
       GLOW EFFECT
    ============================== */

    document.querySelectorAll(".card").forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            card.style.setProperty("--x", x + "px");
            card.style.setProperty("--y", y + "px");

        });

    });

    /* ==============================
       LINE CHART
    ============================== */

    const incomeCanvas =
        document.getElementById("incomeChart");

    if (incomeCanvas) {

        const ctx =
            incomeCanvas.getContext("2d");

        const gradient =
            ctx.createLinearGradient(
                0,
                0,
                0,
                400
            );

        gradient.addColorStop(
            0,
            "rgba(99,102,241,.45)"
        );

        gradient.addColorStop(
            1,
            "rgba(99,102,241,0)"
        );

        new Chart(ctx, {

            type: "line",

            data: {

                labels: [

                    "Jan",
                    "Fev",
                    "Mar",
                    "Abr",
                    "Mai",
                    "Jun",
                    "Jul"

                ],

                datasets: [

                    {

                        label: "Saldo",

                        data: [

                            18000,
                            26000,
                            31000,
                            45000,
                            56000,
                            76000,
                            100348

                        ],

                        fill: true,

                        backgroundColor:
                            gradient,

                        borderColor:
                            "#6366f1",

                        borderWidth: 4,

                        tension: .45,

                        pointRadius: 5,

                        pointHoverRadius: 8

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {

                        display: false

                    }

                },

                interaction: {

                    intersect: false,

                    mode: "index"

                },

                scales: {

                    x: {

                        grid: {

                            display: false

                        }

                    },

                    y: {

                        beginAtZero: true,

                        grid: {

                            color: "rgba(120,120,120,.10)"

                        }

                    }

                }

            }

        });

    }
        /* ==============================
       DONUT CHART
    ============================== */

    const expenseCanvas =
        document.getElementById("expenseChart");

    if (expenseCanvas) {

        const ctxExpense =
            expenseCanvas.getContext("2d");

        new Chart(ctxExpense, {

            type: "doughnut",

            data: {

                labels: [

                    "Moradia",
                    "Alimentação",
                    "Lazer",
                    "Investimentos",
                    "Transporte"

                ],

                datasets: [

                    {

                        data: [

                            34,
                            22,
                            12,
                            20,
                            12

                        ],

                        backgroundColor: [

                            "#6366f1",
                            "#22c55e",
                            "#ef4444",
                            "#0ea5e9",
                            "#f59e0b"

                        ],

                        borderWidth: 0,

                        hoverOffset: 12

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                cutout: "70%",

                plugins: {

                    legend: {

                        position: "bottom",

                        labels: {

                            usePointStyle: true,

                            padding: 18

                        }

                    }

                }

            }

        });

    }

    /* ==============================
       PROGRESS BAR ANIMATION
    ============================== */

    const progressBars =
        document.querySelectorAll(".progress-bar");

    const progressObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const bar = entry.target;

                const width = bar.style.width;

                bar.style.width = "0%";

                requestAnimationFrame(() => {

                    bar.style.transition =
                        "width 1.8s ease";

                    bar.style.width = width;

                });

            });

        }, {

            threshold: .4

        });

    progressBars.forEach(bar => {

        progressObserver.observe(bar);

    });

    /* ==============================
       TABLE HOVER EFFECT
    ============================== */

    document.querySelectorAll("tbody tr")

        .forEach(row => {

            row.addEventListener("mouseenter", () => {

                row.style.transform =
                    "scale(1.01)";

            });

            row.addEventListener("mouseleave", () => {

                row.style.transform =
                    "scale(1)";

            });

        });

    /* ==============================
       RIPPLE BUTTON EFFECT
    ============================== */

    document.querySelectorAll("button")

        .forEach(button => {

            button.addEventListener("click", e => {

                const ripple =
                    document.createElement("span");

                ripple.className = "ripple";

                const rect =
                    button.getBoundingClientRect();

                ripple.style.left =
                    (e.clientX - rect.left) + "px";

                ripple.style.top =
                    (e.clientY - rect.top) + "px";

                button.appendChild(ripple);

                setTimeout(() => {

                    ripple.remove();

                }, 700);

            });

        });

    /* ==============================
       CARD FLOAT EFFECT
    ============================== */

    document.querySelectorAll(".card")

        .forEach(card => {

            card.addEventListener("mousemove", e => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    e.clientX - rect.left;

                const y =
                    e.clientY - rect.top;

                const rotateY =
                    ((x / rect.width) - .5) * 12;

                const rotateX =
                    ((y / rect.height) - .5) * -12;

                card.style.transform =

                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)`;

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform = "";

            });

        });

    /* ==============================
       PARALLAX BACKGROUND
    ============================== */

    const circles =
        document.querySelectorAll(".bg-circle");

    window.addEventListener("mousemove", e => {

        const x =
            e.clientX / window.innerWidth;

        const y =
            e.clientY / window.innerHeight;

        circles.forEach((circle, index) => {

            const factor =
                (index + 1) * 18;

            circle.style.transform =

                `translate(
                    ${x * factor}px,
                    ${y * factor}px
                )`;

        });

    });

    /* ==============================
       RANDOM NOTIFICATION PULSE
    ============================== */

    const notify =
        document.querySelector(".notify span");

    if (notify) {

        setInterval(() => {

            notify.animate([

                {

                    transform: "scale(1)"

                },

                {

                    transform: "scale(1.8)"

                },

                {

                    transform: "scale(1)"

                }

            ], {

                duration: 800

            });

        }, 4500);

    }

    /* ==============================
       PROFILE HOVER
    ============================== */

    const profile =
        document.querySelector(".profile");

    if (profile) {

        profile.addEventListener("mouseenter", () => {

            profile.animate([

                {

                    transform: "translateY(0)"

                },

                {

                    transform: "translateY(-5px)"

                },

                {

                    transform: "translateY(0)"

                }

            ], {

                duration: 400

            });

        });

    }
        /* ==============================
       CLOCK
    ============================== */

    function updateClock() {

        const clock =
            document.getElementById("clock");

        if (!clock) return;

        const now = new Date();

        clock.innerHTML = now.toLocaleTimeString(
            "pt-BR",
            {

                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"

            }

        );

    }

    setInterval(updateClock, 1000);

    updateClock();

    /* ==============================
       CARD ENTRANCE ANIMATION
    ============================== */

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform = "translateY(40px)";

        setTimeout(() => {

            card.style.transition =
                "all .6s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, index * 120);

    });

    /* ==============================
       PANEL ENTRANCE
    ============================== */

    const panels =
        document.querySelectorAll(".panel");

    panels.forEach((panel, index) => {

        panel.style.opacity = "0";

        panel.style.transform =
            "translateY(30px)";

        setTimeout(() => {

            panel.style.transition =
                ".6s ease";

            panel.style.opacity = "1";

            panel.style.transform =
                "translateY(0)";

        }, 250 + (index * 150));

    });

    /* ==============================
       HEADER SHADOW
    ============================== */

    window.addEventListener("scroll", () => {

        const topbar =
            document.querySelector(".topbar");

        if (!topbar) return;

        if (window.scrollY > 20) {

            topbar.style.backdropFilter =
                "blur(20px)";

            topbar.style.background =
                "rgba(255,255,255,.45)";

            topbar.style.borderRadius =
                "18px";

            topbar.style.padding =
                "20px";

        } else {

            topbar.style.background =
                "transparent";

            topbar.style.backdropFilter =
                "none";

            topbar.style.padding =
                "0";

        }

    });

    /* ==============================
       AUTO REFRESH NUMBERS
    ============================== */

    function pulseCounters() {

        document.querySelectorAll(".counter")

            .forEach(counter => {

                counter.animate(

                    [

                        {

                            transform:"scale(1)"

                        },

                        {

                            transform:"scale(1.04)"

                        },

                        {

                            transform:"scale(1)"

                        }

                    ],

                    {

                        duration:700

                    }

                );

            });

    }

    setInterval(

        pulseCounters,

        12000

    );

    /* ==============================
       CONSOLE
    ============================== */

    console.log(

        "%cFinance PRO Dashboard",

        "color:#6366f1;font-size:18px;font-weight:bold;"

    );

    console.log(

        "Dashboard carregado com sucesso."

    );

});