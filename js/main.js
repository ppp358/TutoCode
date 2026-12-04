
const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

const heroSection = document.querySelector(".hero");
const particleCanvas = heroSection ? heroSection.querySelector(".hero-particles") : null;
const particleContext = particleCanvas ? particleCanvas.getContext("2d") : null;

if (heroSection && particleCanvas && particleContext) {

    const particles = [];
    const particleColors = ["#B5DF75", "#82B7FF", "#C4A2FF", "#F2A7A7"];
    const codingSymbols = ["</>", "#", "{}", ";", ".", "JS", "=>", "[]", "<div>", "HTML"];
    const pointer = { x: 0, y: 0, active: false };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const animateOnThisDevice = supportsHover && !prefersReducedMotion;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let heroIsVisible = true;
    let animationFrame = null;
    let resizeFrame = null;

    const resizeCanvas = function () {

        const bounds = heroSection.getBoundingClientRect();

        canvasWidth = bounds.width;
        canvasHeight = bounds.height;

        if (!canvasWidth || !canvasHeight) {
            return;
        }

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        particleCanvas.width = Math.round(canvasWidth * pixelRatio);
        particleCanvas.height = Math.round(canvasHeight * pixelRatio);
        particleContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const particleCount = Math.min(
            animateOnThisDevice ? 120 : 36,
            Math.max(animateOnThisDevice ? 42 : 18, Math.round(canvasWidth * canvasHeight / 9000))
        );

        particles.length = 0;

        for (let index = 0; index < particleCount; index++) {
            const velocityX = (Math.random() - 0.5) * 0.24;
            const velocityY = (Math.random() - 0.5) * 0.24;
            const symbol = codingSymbols[Math.floor(Math.random() * codingSymbols.length)];
            const fontSize = 7 + Math.random() * 3;
            const rotation = (Math.random() - 0.5) * 0.7;

            particleContext.font = "500 " + fontSize + 'px "JetBrains Mono", monospace';

            const textWidth = particleContext.measureText(symbol).width;
            const halfWidth = (textWidth * Math.abs(Math.cos(rotation)) + fontSize * Math.abs(Math.sin(rotation))) / 2;
            const halfHeight = (textWidth * Math.abs(Math.sin(rotation)) + fontSize * Math.abs(Math.cos(rotation))) / 2;

            particles.push({
                x: halfWidth + Math.random() * Math.max(0, canvasWidth - halfWidth * 2),
                y: halfHeight + Math.random() * Math.max(0, canvasHeight - halfHeight * 2),
                velocityX: velocityX,
                velocityY: velocityY,
                driftX: velocityX,
                driftY: velocityY,
                symbol: symbol,
                fontSize: fontSize,
                rotation: rotation,
                halfWidth: halfWidth,
                halfHeight: halfHeight,
                opacity: 0.22 + Math.random() * 0.35,
                color: particleColors[Math.floor(Math.random() * particleColors.length)]
            });
        }

    };

    const drawParticles = function () {

        particleContext.clearRect(0, 0, canvasWidth, canvasHeight);
        particleContext.textAlign = "center";
        particleContext.textBaseline = "middle";

        particles.forEach(function (particle) {

            particleContext.save();
            particleContext.globalAlpha = particle.opacity;
            particleContext.fillStyle = particle.color;
            particleContext.font = "500 " + particle.fontSize + 'px "JetBrains Mono", monospace';
            particleContext.translate(particle.x, particle.y);
            particleContext.rotate(particle.rotation);
            particleContext.fillText(particle.symbol, 0, 0);
            particleContext.restore();

        });

        particleContext.globalAlpha = 1;

    };

    const animateParticles = function () {
        animationFrame = null;

        particles.forEach(function (particle) {

            particle.velocityX += (particle.driftX - particle.velocityX) * 0.015;
            particle.velocityY += (particle.driftY - particle.velocityY) * 0.015;

            if (pointer.active) {
                const distanceX = particle.x - pointer.x;
                const distanceY = particle.y - pointer.y;
                const distance = Math.hypot(distanceX, distanceY);

                if (distance > 0 && distance < 150) {
                    const force = (1 - distance / 150) * 0.08;

                    particle.velocityX += distanceX / distance * force;
                    particle.velocityY += distanceY / distance * force;
                }
            }

            const speed = Math.hypot(particle.velocityX, particle.velocityY);

            if (speed > 0.8) {
                particle.velocityX = particle.velocityX / speed * 0.8;
                particle.velocityY = particle.velocityY / speed * 0.8;
            }

            particle.x += particle.velocityX;
            particle.y += particle.velocityY;

            if (particle.x + particle.halfWidth < 0) {
                particle.x = canvasWidth + particle.halfWidth;
            } else if (particle.x - particle.halfWidth > canvasWidth) {
                particle.x = -particle.halfWidth;
            }

            if (particle.y + particle.halfHeight < 0) {
                particle.y = canvasHeight + particle.halfHeight;
            } else if (particle.y - particle.halfHeight > canvasHeight) {
                particle.y = -particle.halfHeight;
            }

        });

        drawParticles();
        scheduleAnimation();

    };

    const scheduleAnimation = function () {
        if (animateOnThisDevice && heroIsVisible && !document.hidden && animationFrame === null) {
            animationFrame = window.requestAnimationFrame(animateParticles);
        }
    };

    const stopAnimation = function () {
        if (animationFrame !== null) {
            window.cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    };

    const syncAnimation = function () {
        if (animateOnThisDevice && heroIsVisible && !document.hidden) {
            scheduleAnimation();
        } else {
            stopAnimation();
        }
    };

    if (animateOnThisDevice) {
        heroSection.addEventListener("pointermove", function (event) {

            if (event.pointerType !== "mouse") {
                return;
            }

            const bounds = heroSection.getBoundingClientRect();

            pointer.x = event.clientX - bounds.left;
            pointer.y = event.clientY - bounds.top;
            pointer.active = true;

        });

        heroSection.addEventListener("pointerleave", function () {
            pointer.active = false;
        });
    }

    window.addEventListener("resize", function () {
        if (resizeFrame !== null) {
            window.cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = window.requestAnimationFrame(function () {
            resizeFrame = null;
            resizeCanvas();
            drawParticles();
        });
    });

    resizeCanvas();
    drawParticles();

    if ("IntersectionObserver" in window) {
        const heroObserver = new IntersectionObserver(function (entries) {
            heroIsVisible = entries.some(function (entry) {
                return entry.isIntersecting;
            });
            syncAnimation();
        });
        heroObserver.observe(heroSection);
    }

    document.addEventListener("visibilitychange", syncAnimation);
    syncAnimation();

}

const revealTargets = document.querySelectorAll(
    ".hero-content, .hero-visual, .search-box, .learning-stats, .section-heading, .course-card, .cta-content, " +
    ".curriculum-hero, .curriculum-section-heading, .curriculum-module, .curriculum-references"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach(function (element, index) {
        element.setAttribute("data-reveal", "");

        if (element.matches(".course-card")) {
            element.style.setProperty("--reveal-delay", (index % 4) * 70 + "ms");
        }
    });

    document.body.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px"
    });

    revealTargets.forEach(function (element) {
        revealObserver.observe(element);
    });
}

const canUseCardMotion = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canUseCardMotion) {
    document.querySelectorAll(".course-card").forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;

            card.style.setProperty("--card-x", (x * 5).toFixed(2) + "deg");
            card.style.setProperty("--card-y", (y * -5).toFixed(2) + "deg");
            card.style.transform = "perspective(900px) rotateX(" + card.style.getPropertyValue("--card-y") + ") rotateY(" + card.style.getPropertyValue("--card-x") + ") translateY(-7px)";
        });

        card.addEventListener("pointerleave", function () {
            card.style.transform = "";
        });
    });
}
