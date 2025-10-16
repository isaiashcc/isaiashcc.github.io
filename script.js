// Crear partículas de fondo
function createParticles() {
    const particlesContainer = document.getElementById("particles");
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";

        const size = Math.random() * 5 + 2;
        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 15 + "s";
        particle.style.animationDuration = (Math.random() * 10 + 10) + "s";

        particlesContainer.appendChild(particle);
    }
}

// Navegación entre secciones
function nextSection(sectionNumber) {
    const currentSection = document.querySelector(".section.active, .welcome-section.active");
    const nextSection = document.getElementById("section" + sectionNumber);

    if (currentSection) {
        currentSection.classList.remove("active");
    }

    if (nextSection) {
        nextSection.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Inicializar secciones específicas
    if (sectionNumber === 2) {
        startCounter();
    } else if (sectionNumber === 3) {
        generateReasons();
    } else if (sectionNumber === 4) {
        generateMessages();
    } else if (sectionNumber === 6) {
        createFloatingHearts();
    }
}

// Contador de tiempo
// Contador de tiempo real
function startCounter() {
    // Fecha de inicio: 16 de noviembre de 2024
    const startDate = new Date("2024-11-15T00:00:00");

    function updateCounter() {
        const now = new Date();
        let diff = now - startDate; // Diferencia en milisegundos

        // Calcular tiempo transcurrido
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        // Calcular meses aproximados (promedio 30.44 días/mes)
        const months = Math.floor(days / 30.44);

        // Restos
        const remainingDays = Math.floor(days % 30.44);
        const remainingHours = hours % 24;
        const remainingMinutes = minutes % 60;
        const remainingSeconds = seconds % 60;

        // Mostrar resultados en HTML
        document.getElementById("months").textContent = months;
        document.getElementById("days").textContent = remainingDays;
        document.getElementById("hours").textContent = remainingHours;
        document.getElementById("minutes").textContent = remainingMinutes;
        document.getElementById("seconds").textContent = remainingSeconds;
    }

    // Crear elemento de segundos si no existe
    if (!document.getElementById("seconds")) {
        const counterGrid = document.querySelector(".counter-grid");
        const secondsDiv = document.createElement("div");
        secondsDiv.className = "counter-item";
        secondsDiv.innerHTML = `
            <div class="counter-number" id="seconds">0</div>
            <div class="counter-label">Segundos</div>
        `;
        counterGrid.appendChild(secondsDiv);
    }

    // Actualizar cada segundo
    updateCounter();
    setInterval(updateCounter, 1000);
}


// Generar mensajes de amor
function generateMessages() {
    const messages = [
        {
            icon: "💖",
            text: "Eres la razón por la que creo en el amor",
            author: "Para ti, mi amor"
        },
        {
            icon: "✨",
            text: "Contigo he encontrado un hogar, no un lugar, sino una persona",
            author: "Con todo mi corazón"
        },
        {
            icon: "🌹",
            text: "En un mar de personas, mis ojos siempre te buscarán a ti",
            author: "Siempre tuyo"
        },
        {
            icon: "🌟",
            text: "Eres mi persona favorita, mi lugar seguro, mi todo",
            author: "Con amor infinito"
        },
        {
            icon: "💕",
            text: "Cada momento contigo es mi momento favorito",
            author: "Para mi amor"
        },
        {
            icon: "🌈",
            text: "Tú eres la mejor parte de todos mis días",
            author: "Con cariño"
        }
    ];

    const container = document.getElementById("messagesContainer");
    container.innerHTML = "";

    messages.forEach((message, index) => {
        const card = document.createElement("div");
        card.className = "message-card";
        card.style.animationDelay = (index * 0.15) + "s";

        card.innerHTML = `
            <span class="message-icon">${message.icon}</span>
            <p class="message-text">${message.text}</p>
            <p class="message-author">- ${message.author}</p>
        `;

        container.appendChild(card);
    });
}

// Crear corazones flotantes en la sección final
function createFloatingHearts() {
    const container = document.getElementById("floatingHearts");
    container.innerHTML = "";

    setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "floating-heart";
        heart.textContent = "❤️";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 500);
}

// Reiniciar la experiencia
function restart() {
    const currentSection = document.querySelector(".section.active");
    const welcomeSection = document.getElementById("section1");

    if (currentSection) {
        currentSection.classList.remove("active");
    }

    welcomeSection.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Inicializar al cargar la página
window.addEventListener("DOMContentLoaded", () => {
    createParticles();
});

// Prevenir scroll horizontal
document.addEventListener("DOMContentLoaded", function() {
    document.body.style.overflowX = "hidden";
});
