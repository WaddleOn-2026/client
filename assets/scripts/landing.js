// TODO: in the future, we definitely ought to tie the data to some API.

const announcements = [
    {
        text: "Waddle around and meet new friends!",
        href: "/play",
    },
    {
        text: "Join the official Club Penguin Infinite Discord!",
        href: "https://discord.gg/ACbbctwvrh",
    },
    {
        text: "Alpha Testing Underway...",
        href: "#"
    }
];

const header = document.querySelector("#section-header");
const announcementElem = header.querySelector(".nav-and-announce > .announcement > a");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 25);
});

let lastAnnouncement = 0;
function bump() {
    announcementElem.style.opacity = 0;

    setTimeout(() => {
        const a = announcements[lastAnnouncement % announcements.length];
        announcementElem.innerText = a.text;
        announcementElem.href = a.href;
        announcementElem.style.opacity = 1;
        lastAnnouncement++;
    }, 500);
}

bump();

setInterval(bump, 5000);