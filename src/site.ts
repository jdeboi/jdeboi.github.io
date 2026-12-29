export const site = {
  title: "Jenna deBoisblanc",
  description: "Jenna deBoisblanc is a net artist, creative technologist, and former computer science teacher from New Orleans.",
  // Split so the address isn't sitting in the HTML for scrapers; assembled in the browser.
  email: { user: "jdeboi", domain: "gmail.com" },
  nav: [
    { href: "/projects/", label: "Projects" },
    { href: "/teaching/", label: "Teaching" },
    { href: "/about/", label: "About" },
  ],
  social: [
    { name: "Instagram", href: "https://www.instagram.com/jdeboi/" },
    { name: "GitHub", href: "https://github.com/jdeboi" },
    { name: "YouTube", href: "https://www.youtube.com/channel/UCzaGufLNFoetara43evQhMg" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/jennadeboisblanc/" },
  ],
} as const;
