window.addEventListener("load", () => {
    document.body.classList.add("is-ready");
});

document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
});

const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.14 }
    );

    revealItems.forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index * 80, 360)}ms`;
        revealObserver.observe(item);
    });
}

const profile = window.profileData || {
    name: "Sankalpa Ghimire",
    email: "",
    phonePrimary: "",
    phoneSecondary: "",
    social: {}
};

const socialMap = [
    { key: "facebook", label: "Facebook", badge: "Fb" },
    { key: "instagram", label: "Instagram", badge: "Ig" },
    { key: "linkedin", label: "LinkedIn", badge: "In" },
    { key: "github", label: "GitHub", badge: "Gh" },
    { key: "whatsapp", label: "WhatsApp", badge: "Wa" }
];

document.querySelectorAll("[data-profile-name]").forEach((node) => {
    node.textContent = profile.name || "";
});

document.querySelectorAll("[data-profile-email]").forEach((node) => {
    node.textContent = profile.email || "";
});

document.querySelectorAll("[data-profile-phone-primary]").forEach((node) => {
    node.textContent = profile.phonePrimary || "";
});

document.querySelectorAll("[data-profile-phone-secondary]").forEach((node) => {
    node.textContent = profile.phoneSecondary || "";
});

document.querySelectorAll("[data-social-links]").forEach((container) => {
    const items = socialMap
        .filter((item) => profile.social && profile.social[item.key])
        .map((item) => `
            <a class="social-link" href="${profile.social[item.key]}" target="_blank" rel="noreferrer">
                <span class="social-badge">${item.badge}</span>
                <span>
                    <strong>${item.label}</strong>
                    <small>Open ${item.label}</small>
                </span>
            </a>
        `)
        .join("");

    container.innerHTML = items;
});

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
    const status = contactForm.querySelector("[data-form-status]");
    const copyButton = contactForm.querySelector("[data-copy-brief]");
    const whatsappButton = contactForm.querySelector("[data-open-whatsapp]");
    const emailButton = contactForm.querySelector("[data-open-email]");

    const buildMessage = () => {
        const formData = new FormData(contactForm);
        const name = String(formData.get("name") || "").trim() || "Not provided";
        const contact = String(formData.get("contact") || "").trim() || "Not provided";
        const project = String(formData.get("project") || "").trim() || "Not provided";
        const timeline = String(formData.get("timeline") || "").trim() || "Not provided";

        return [
            `Hello Sankalpa,`,
            ``,
            `Here is my project brief:`,
            `Name: ${name}`,
            `Contact: ${contact}`,
            `Project: ${project}`,
            `Timeline: ${timeline}`
        ].join("\n");
    };

    copyButton?.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(buildMessage());
            if (status) {
                status.textContent = "Message copied. You can paste it anywhere.";
            }
        } catch (error) {
            if (status) {
                status.textContent = "Could not copy automatically, but the message format is ready.";
            }
        }
    });

    whatsappButton?.addEventListener("click", () => {
        if (!profile.social?.whatsapp) {
            return;
        }

        const separator = profile.social.whatsapp.includes("?") ? "&" : "?";
        window.open(`${profile.social.whatsapp}${separator}text=${encodeURIComponent(buildMessage())}`, "_blank");
    });

    emailButton?.addEventListener("click", () => {
        if (!profile.email) {
            return;
        }

        const subject = encodeURIComponent("Project inquiry");
        const body = encodeURIComponent(buildMessage());
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    });
}
