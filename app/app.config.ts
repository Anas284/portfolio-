export default defineAppConfig({
  global: {
    picture: {
      dark: "/hero/anas.jpeg",
      light: "/hero/anas.jpeg",
      alt: "My profile picture",
    },
    meetingLink: "https://cal.com/",
    email: "anasdev284@gmail.com",
    available: true,
  },
  ui: {
    colors: {
      primary: "blue",
      neutral: "neutral",
    },
    pageHero: {
      slots: {
        container: "py-18 sm:py-24 lg:py-32",
        title: "mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl",
        description:
          "mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted",
      },
    },
  },
  footer: {
    credits: `Built by Anas Waheed • © ${new Date().getFullYear()}`,
    colorMode: false,
    links: [
      {
        icon: "i-simple-icons-linkedin",
        to: "https://www.linkedin.com/in/anas-waheed-ab5537347/",
        target: "_blank",
        "aria-label": "Anas Waheed on LinkedIn",
      },
      {
        icon: "i-simple-icons-whatsapp",
        to: "https://wa.me/923190287284",
        target: "_blank",
        "aria-label": "Anas Waheed on WhatsApp",
      },
      {
        icon: "i-simple-icons-github",
        to: "https://github.com/Anas284",
        target: "_blank",
        "aria-label": "Anas Waheed on GitHub",
      },
    ],
  },
});
