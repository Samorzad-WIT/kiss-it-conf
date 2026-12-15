import type { FooterData } from "./types";

export const footerData: FooterData = {
    contacts: [
        {
            name: "Amelia Sroczyńska",
            role: "Koordynatorka Główna KISS IT PWr",
            email: "kiss-it@pwr.edu.pl",
            photoUrl: "/people/amelia.png",
            linkedinUrl: "https://www.linkedin.com/in/amelia-sroczynska",
        },
        {
            name: "Bartosz Grabiński",
            role: "Koordynator sekcji Partnerskiej KISS IT PWr",
            email: "bartosz.grabinski@samorzad.pwr.edu.pl",
            photoUrl: "/people/bartek.png",
            linkedinUrl: "https://www.linkedin.com/in/bartosz-grabinski",
        },
    ],
    // Ikona bez adresu (pusty href) nie jest wyświetlana.
    socials: [
        { name: "linkedin", href: "https://www.linkedin.com/events/7535785375785639936" },
        { name: "instagram", href: "https://www.instagram.com/team_W4N/" },
        { name: "facebook", href: "https://www.facebook.com/events/s/kiss-it-pwr/4618465685062773" },
    ],
    regulaminUrl:
        "https://drive.google.com/file/d/11ShZk2KtLL_9rfIMzlHTtOwsGKagOuHh/view",
    copyright: "KISS IT PWr | © 2027",
};
