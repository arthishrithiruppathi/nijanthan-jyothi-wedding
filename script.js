const events = {
  engagement: {
    title: "Engagement of Nijanthan Panner Selvam & Jyothi Thirupathi",
    start: "20270205T070000",
    end: "20270205T100000",
    location: "Sandosh Mahal, Vigneswarar Puram, Manjakkudi, Aranthangi, Tamil Nadu 614616"
  },
  wedding: {
    title: "Wedding of Nijanthan Panner Selvam & Jyothi Thirupathi",
    start: "20270211T103000",
    end: "20270211T113000",
    location: "Mehaa Mahall, Kalappakadu Main Rd, Aranthangi, Tamil Nadu 614616"
  }
};

// Event times are interpreted as India Standard Time (UTC+05:30).
function countdown(target, elementId) {
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  const el = document.getElementById(elementId);
  if (diff <= 0) {
    el.textContent = "Today";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  el.textContent = `${days}d ${hours}h ${minutes}m`;
}
function updateCountdowns() {
  countdown(new Date("2027-02-05T07:00:00+05:30"), "engCountdown");
  countdown(new Date("2027-02-11T10:30:00+05:30"), "wedCountdown");
}
updateCountdowns();
setInterval(updateCountdowns, 60000);

document.getElementById("openInvite").addEventListener("click", () => {
  document.getElementById("opening").classList.add("hide");
  document.body.style.overflow = "auto";
});
document.body.style.overflow = "hidden";

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

function createQr(id, text) {
  const target = document.getElementById(id);
  if (window.QRCode) {
    new QRCode(target, { text, width: 136, height: 136, colorDark: "#260309", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.H });
  } else {
    target.textContent = "QR unavailable";
  }
}
createQr("engQr", "https://www.google.com/maps/search/?api=1&query=Sandosh+Mahal%2C+Vigneswarar+Puram%2C+Manjakkudi%2C+Aranthangi%2C+Tamil+Nadu+614616");
createQr("wedQr", "https://www.google.com/maps/search/?api=1&query=Mehaa+Mahall%2C+Kalappakadu+Main+Rd%2C+Aranthangi%2C+Tamil+Nadu+614616");

function downloadCalendar(key) {
  const event = events[key];
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Nijanthan and Jyothi//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${key}-nijanthan-jyothi-2027@example.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART;TZID=Asia/Kolkata:${event.start}`,
    `DTEND;TZID=Asia/Kolkata:${event.end}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.location}`,
    "DESCRIPTION:We look forward to celebrating with you!",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${key}-nijanthan-jyothi-2027.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
document.querySelectorAll(".calendar-button").forEach(button => {
  button.addEventListener("click", () => downloadCalendar(button.dataset.event));
});

const shareText = "With the blessings of our families, please join us for the engagement and wedding celebrations of Nijanthan Panner Selvam & Jyothi Thirupathi on 5 and 11 February 2027.";
function shareInvitation() {
  const url = window.location.href;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText + " " + url)}`;
  window.open(shareUrl, "_blank", "noopener");
}
document.getElementById("shareTop").addEventListener("click", e => { e.preventDefault(); shareInvitation(); });
document.getElementById("shareBottom").addEventListener("click", shareInvitation);
