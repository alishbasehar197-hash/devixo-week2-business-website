document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // =========================
    // DARK AND LIGHT MODE
    // =========================

    const themeToggle = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        const isLight = theme === "light";

        document.body.classList.toggle("light-mode", isLight);

        if (themeToggle) {
            themeToggle.textContent = isLight ? "☀️" : "🌙";
            themeToggle.setAttribute(
                "aria-label",
                isLight ? "Switch to dark mode" : "Switch to light mode"
            );
        }
    }

    try {
        applyTheme(localStorage.getItem("nexora-theme") || "dark");
    } catch (error) {
        applyTheme("dark");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const theme = document.body.classList.contains("light-mode")
                ? "dark"
                : "light";

            applyTheme(theme);

            try {
                localStorage.setItem("nexora-theme", theme);
            } catch (error) {
                // Theme still works without local storage.
            }
        });
    }

    // =========================
    // HERO SLIDER
    // =========================

    const prevButton = document.getElementById("prev-slide");
    const nextButton = document.getElementById("next-slide");
    const slideNumber = document.getElementById("slide-number");

    const slideTitle = document.getElementById("slide-title");
    const slideDescription = document.getElementById("slide-description");

    const slides = document.querySelectorAll(".slide");

    const slideData = [
        {
            title: "Creative Digital Solutions",
            description:
                "We build modern websites and digital experiences to grow your business."
        },
        {
            title: "Grow Your Online Presence",
            description:
                "Reach your audience with effective digital marketing strategies."
        },
        {
            title: "Build a Strong Brand",
            description:
                "Stand out with creative branding and professional graphic design."
        }
    ];

    let currentSlide = 0;

    const totalSlides = slides.length > 0
        ? slides.length
        : slideData.length;

    function showSlide(index) {
        currentSlide = (index + totalSlides) % totalSlides;

        if (slides.length > 0) {
            slides.forEach(function (slide, i) {
                slide.style.display = i === currentSlide ? "block" : "none";
                slide.classList.toggle("active", i === currentSlide);
            });
        } else if (slideTitle && slideDescription) {
            slideTitle.textContent = slideData[currentSlide].title;
            slideDescription.textContent = slideData[currentSlide].description;
        }

        if (slideNumber) {
            slideNumber.textContent =
                (currentSlide + 1) + " / " + totalSlides;
        }
    }

    if (prevButton && nextButton) {
        showSlide(0);

        prevButton.addEventListener("click", function () {
            showSlide(currentSlide - 1);
        });

        nextButton.addEventListener("click", function () {
            showSlide(currentSlide + 1);
        });
    }

    // =========================
    // ANIMATED COUNTERS
    // =========================

    const counters = document.querySelectorAll(".counter");

    function animateCounter(counter) {
        const target = Number(
            counter.getAttribute("data-target") || counter.textContent
        );

        if (!Number.isFinite(target)) return;

        const duration = 1500;
        let startTime = null;

        function updateCounter(timestamp) {
            if (startTime === null) {
                startTime = timestamp;
            }

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            counter.textContent = Math.floor(target * progress);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    } else {
        counters.forEach(animateCounter);
    }

    // =========================
    // FAQ ACCORDION
    // =========================

    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {
        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", function () {
            const item = question.closest(".faq-item");
            const wasOpen = item.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(function (faq) {
                faq.classList.remove("active", "open");

                const button = faq.querySelector(".faq-question");

                if (button) {
                    button.setAttribute("aria-expanded", "false");
                }
            });

            if (!wasOpen) {
                item.classList.add("active");
                question.setAttribute("aria-expanded", "true");
            }
        });
    });

    // =========================
    // CONTACT FORM VALIDATION
    // =========================

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !phone || !message) {
                if (formMessage) {
                    formMessage.textContent =
                        "Please fill in all required fields.";
                }

                return;
            }

            if (formMessage) {
                formMessage.textContent =
                    "Thank you, " + name +
                    "! Your form passed validation. This is a demo form.";
            }

            contactForm.reset();
        });
    }

    // =========================
    // SCROLL TO TOP
    // =========================

    const scrollTopButton = document.getElementById("scroll-top");

    if (scrollTopButton) {
        function updateScrollButton() {
            scrollTopButton.classList.toggle(
                "show",
                window.scrollY > 300
            );
        }

        window.addEventListener("scroll", updateScrollButton);

        scrollTopButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        updateScrollButton();
    }

});