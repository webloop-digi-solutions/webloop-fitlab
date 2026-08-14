/* =========================================================
   WEBLOOP FITLAB
   MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       PRELOADER
    ===================================================== */

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (preloader) {
                preloader.classList.add("hide");
            }
        }, 1500);
    });


    /* =====================================================
       NAVBAR — SCROLL EFFECT
    ===================================================== */

    const navbar = document.querySelector(".navbar");

    const handleNavbar = () => {
        if (!navbar) return;

        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleNavbar);
    handleNavbar();


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector(".mobile-nav");
    const mobileClose = document.querySelector(".mobile-nav-top button");
    const mobileLinks = document.querySelectorAll(".mobile-links a");

    const openMenu = () => {
        if (!mobileNav) return;

        mobileNav.classList.add("active");
        document.body.classList.add("modal-open");
    };

    const closeMenu = () => {
        if (!mobileNav) return;

        mobileNav.classList.remove("active");
        document.body.classList.remove("modal-open");
    };

    menuToggle?.addEventListener("click", openMenu);
    mobileClose?.addEventListener("click", closeMenu);

    mobileLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });


    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            closeMenu();
            closeAllModals();
        }

    });


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            const navHeight = navbar
                ? navbar.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       REVEAL ANIMATIONS
    ===================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("visible");

                            observer.unobserve(entry.target);
                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================================
       NUMBER COUNTERS
    ===================================================== */

    const counters =
        document.querySelectorAll("[data-counter]");

    const animateCounter = (element) => {

        const target =
            parseInt(element.dataset.counter, 10);

        if (isNaN(target)) return;

        const duration = 1400;
        const startTime = performance.now();

        const update = (currentTime) => {

            const progress =
                Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

            const eased =
                1 - Math.pow(1 - progress, 3);

            element.textContent =
                Math.floor(target * eased);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }

        };

        requestAnimationFrame(update);
    };


    if ("IntersectionObserver" in window) {

        const counterObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            animateCounter(entry.target);

                            observer.unobserve(entry.target);
                        }

                    });

                },
                {
                    threshold: 0.5
                }
            );

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(counter => {
            counter.textContent =
                counter.dataset.counter;
        });

    }


    /* =====================================================
       BMI CALCULATOR
    ===================================================== */

    const heightInput =
        document.querySelector("#height");

    const weightInput =
        document.querySelector("#weight");

    const bmiButton =
        document.querySelector("#calculateBMI");

    const bmiValue =
        document.querySelector("#bmiValue");

    const bmiCategory =
        document.querySelector("#bmiCategory");

    const calculateBMI = () => {

        if (!heightInput || !weightInput) return;

        const height =
            parseFloat(heightInput.value);

        const weight =
            parseFloat(weightInput.value);

        if (
            isNaN(height) ||
            isNaN(weight) ||
            height <= 0 ||
            weight <= 0
        ) {

            if (bmiValue) {
                bmiValue.textContent = "--";
            }

            if (bmiCategory) {
                bmiCategory.textContent =
                    "Enter valid height and weight.";
            }

            return;
        }

        const heightInMeters =
            height / 100;

        const bmi =
            weight /
            (heightInMeters * heightInMeters);

        const roundedBMI =
            bmi.toFixed(1);

        let category = "";

        if (bmi < 18.5) {

            category = "Underweight";

        } else if (bmi < 25) {

            category = "Healthy range";

        } else if (bmi < 30) {

            category = "Overweight";

        } else {

            category = "Obesity range";

        }

        if (bmiValue) {
            bmiValue.textContent =
                roundedBMI;
        }

        if (bmiCategory) {
            bmiCategory.textContent =
                category;
        }

    };

    bmiButton?.addEventListener(
        "click",
        calculateBMI
    );

    [heightInput, weightInput].forEach(input => {

        input?.addEventListener(
            "keydown",
            (e) => {

                if (e.key === "Enter") {
                    calculateBMI();
                }

            }
        );

    });


    /* =====================================================
       MEMBERSHIP / JOIN MODAL
    ===================================================== */

    const modal =
        document.querySelector(".modal");

    const modalBackdrop =
        document.querySelector(".modal-backdrop");

    const modalClose =
        document.querySelector(".modal-close");

    const joinButtons =
        document.querySelectorAll(
            '[data-open-modal="join"]'
        );

    const openModal = () => {

        if (!modal) return;

        modal.classList.add("active");

        document.body.classList.add("modal-open");

        setTimeout(() => {

            const firstInput =
                modal.querySelector("input");

            firstInput?.focus();

        }, 300);

    };

    const closeModal = () => {

        if (!modal) return;

        modal.classList.remove("active");

        document.body.classList.remove("modal-open");

    };

    const closeAllModals = () => {
        closeModal();
    };

    joinButtons.forEach(button => {
        button.addEventListener(
            "click",
            openModal
        );
    });

    modalClose?.addEventListener(
        "click",
        closeModal
    );

    modalBackdrop?.addEventListener(
        "click",
        closeModal
    );


    /* =====================================================
       PLAN SELECTION
    ===================================================== */

    const priceButtons =
        document.querySelectorAll(
            ".price-button"
        );

    const planSelect =
        document.querySelector("#plan");

    priceButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const selectedPlan =
                    button.dataset.plan;

                openModal();

                if (
                    selectedPlan &&
                    planSelect
                ) {

                    planSelect.value =
                        selectedPlan;

                }

            }
        );

    });


    /* =====================================================
       JOIN FORM
    ===================================================== */

    const joinForm =
        document.querySelector("#joinForm");

    const successMessage =
        document.querySelector(".success-message");

    joinForm?.addEventListener(
        "submit",
        (e) => {

            e.preventDefault();

            const formData =
                new FormData(joinForm);

            const name =
                formData.get("name");

            const phone =
                formData.get("phone");

            const plan =
                formData.get("plan");

            if (!name || !phone || !plan) {

                alert(
                    "Please fill all required fields."
                );

                return;
            }

            /*
                IMPORTANT:
                Replace this number with the gym's
                actual WhatsApp number.

                Format:
                91XXXXXXXXXX

                WITHOUT +
                WITHOUT spaces
            */

            const gymWhatsApp =
                "919999999999";

            const message =
                `Hello WebLoop FitLab!%0A%0A` +
                `I want to join the gym.%0A%0A` +
                `Name: ${encodeURIComponent(name)}%0A` +
                `Phone: ${encodeURIComponent(phone)}%0A` +
                `Plan: ${encodeURIComponent(plan)}%0A`;

            const whatsappURL =
                `https://wa.me/${gymWhatsApp}?text=${message}`;

            if (successMessage) {
                successMessage.classList.add("show");
            }

            /*
                Open WhatsApp after
                a short delay.
            */

            setTimeout(() => {

                window.open(
                    whatsappURL,
                    "_blank"
                );

            }, 700);

            joinForm.reset();

        }
    );


    /* =====================================================
       PHONE NUMBER VALIDATION
    ===================================================== */

    const phoneInputs =
        document.querySelectorAll(
            'input[type="tel"]'
        );

    phoneInputs.forEach(input => {

        input.addEventListener(
            "input",
            () => {

                input.value =
                    input.value.replace(
                        /[^0-9]/g,
                        ""
                    ).slice(0, 10);

            }
        );

    });


    /* =====================================================
       PARALLAX HERO IMAGE
    ===================================================== */

    const heroImage =
        document.querySelector(
            ".hero-image-wrap"
        );

    let ticking = false;

    const heroParallax = () => {

        if (!heroImage) return;

        if (window.innerWidth <= 760) {
            heroImage.style.transform =
                "rotate(4deg)";
            return;
        }

        const scroll =
            window.scrollY;

        const movement =
            Math.min(scroll * 0.035, 18);

        heroImage.style.transform =
            `translateY(${movement}px) rotate(4deg)`;

        ticking = false;
    };

    window.addEventListener(
        "scroll",
        () => {

            if (!ticking) {

                requestAnimationFrame(
                    heroParallax
                );

                ticking = true;

            }

        }
    );


    /* =====================================================
       CURSOR EFFECT — DESKTOP ONLY
    ===================================================== */

    const cursor =
        document.querySelector(
            ".custom-cursor"
        );

    if (
        cursor &&
        window.matchMedia(
            "(pointer: fine)"
        ).matches
    ) {

        document.addEventListener(
            "mousemove",
            (e) => {

                cursor.style.left =
                    `${e.clientX}px`;

                cursor.style.top =
                    `${e.clientY}px`;

            }
        );

        const interactiveElements =
            document.querySelectorAll(
                "a, button"
            );

        interactiveElements.forEach(element => {

            element.addEventListener(
                "mouseenter",
                () => {
                    cursor.classList.add(
                        "cursor-large"
                    );
                }
            );

            element.addEventListener(
                "mouseleave",
                () => {
                    cursor.classList.remove(
                        "cursor-large"
                    );
                }
            );

        });

    }


    /* =====================================================
       IMAGE LAZY LOADING
    ===================================================== */

    const images =
        document.querySelectorAll(
            "img[data-src]"
        );

    if ("IntersectionObserver" in window) {

        const imageObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            const image =
                                entry.target;

                            image.src =
                                image.dataset.src;

                            image.removeAttribute(
                                "data-src"
                            );

                            observer.unobserve(
                                image
                            );

                        }

                    });

                }
            );

        images.forEach(image => {
            imageObserver.observe(image);
        });

    }


    /* =====================================================
       ACTIVE NAV LINK
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".desktop-nav a"
        );

    const updateActiveNav =
        () => {

            let currentSection = "";

            sections.forEach(section => {

                const sectionTop =
                    section.offsetTop - 150;

                const sectionHeight =
                    section.offsetHeight;

                if (
                    window.scrollY >= sectionTop &&
                    window.scrollY <
                    sectionTop + sectionHeight
                ) {

                    currentSection =
                        section.getAttribute("id");

                }

            });

            navLinks.forEach(link => {

                link.classList.remove(
                    "active"
                );

                const href =
                    link.getAttribute("href");

                if (
                    href ===
                    `#${currentSection}`
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

        };

    window.addEventListener(
        "scroll",
        updateActiveNav
    );

    updateActiveNav();


    /* =====================================================
       DISABLE IMAGE DRAGGING
    ===================================================== */

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener(
            "dragstart",
            (e) => {
                e.preventDefault();
            }
        );

    });


    /* =====================================================
       PREVENT FORM ENTER ACCIDENTALLY
    ===================================================== */

    document.querySelectorAll(
        "form input"
    ).forEach(input => {

        input.addEventListener(
            "keydown",
            (e) => {

                if (
                    e.key === "Enter" &&
                    input.type !== "submit"
                ) {

                    const form =
                        input.closest("form");

                    if (form) {
                        e.preventDefault();
                    }

                }

            }
        );

    });


    /* =====================================================
       CONSOLE BRANDING
    ===================================================== */

    console.log(
        "%c WEBLOOP FITLAB ",
        "background:#c8ff32;color:#0b0c0b;font-size:20px;font-weight:bold;padding:8px;"
    );

    console.log(
        "%c Built for performance. Designed to move.",
        "color:#c8ff32;font-size:12px;"
    );

});