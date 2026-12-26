const EMAIL = "palandehrituja405@gmail.com"; // ← EDIT: change your email here
// ← EDIT: add your events here.
const EVENTS = [
  {
    type: "Hackathons",
    focus: "Teamwork · Problem solving",
    name: "CodeBits 4.0",
    details:
      "Participated at Gharda Institute of Technology & Management · March 2026",
  },
  {
    type: "Technical Events",
    focus: "Practical learning · Creativity",
    name: "HuntX",
    details:
      "Participated at Gharda Institute of Technology & Management · August 2026",
  },
];
const $ = (s) => document.querySelector(s),
  mail = $("#mail");
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
};
EVENTS.forEach((ev, i) => {
  const row = el("article", "ev rv"),
    info = el("div");
  info.append(
    el("p", "label", ev.focus),
    el("h3", "", ev.type),
    el(
      "p",
      ev.name ? "ename" : "ename empty",
      ev.name || "Event name — to be added",
    ),
    el(
      "p",
      ev.details ? "" : "empty",
      ev.details ||
        "Participation details: your role, your team, what you built or learned.",
    ),
  );
  row.append(info);
  $("#events").append(row);
});
mail.querySelector("b").textContent = EMAIL;
mail.href = "mailto:" + EMAIL;

document.querySelectorAll('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelector(a.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  }),
);

const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("see");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".rv").forEach((el) => io.observe(el));

const fig = $("#fig"),
  ghost = $("#ghost"),
  hero = $("#hero"),
  about = $("#about"),
  links = [...document.querySelectorAll("nav a:not(.logo)")];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v) => Math.min(1, Math.max(0, v)),
  ease = (t) => t * t * (3 - 2 * t),
  mix = (a, b, t) => a + (b - a) * t;
let cur = scrollY;
function frame() {
  cur = calm ? scrollY : mix(cur, scrollY, 0.11);
  const vw = document.documentElement.clientWidth,
    vh = innerHeight,
    small = vw <= 860,
    w = fig.offsetWidth;
  // 0 = hero, 1 = About in view; the portrait travels and grows in between
  const p = ease(clamp(cur / (about.offsetTop || vh)));
  let x, y, s;
  if (small) {
    x = mix(-w / 2, -w / 2, p);
    y = mix(-vh * 0.24, -vh * 0.08, p);
    s = mix(1, 1.14, p);
  } else {
    const start = Math.min(vw * 0.73, vw - w / 2) - vw / 2 - w / 2,
      end = vw * 0.27 - vw / 2 - w / 2;
    x = mix(start, end, p);
    y = mix(0, vh * 0.03, p);
    s = mix(1, 1.13, p);
  }
  fig.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
  ghost.style.transform = `translate3d(${-cur * 0.25}px,0,0)`;
  hero.style.opacity = 1 - clamp((cur - vh * 0.15) / (vh * 0.55));
  hero.style.transform = `translateY(${-cur * 0.12}px)`;

  const max = document.documentElement.scrollHeight - vh;
  $("#bar").style.transform = `scaleX(${clamp(scrollY / max)})`;
  const r = $("#time").getBoundingClientRect();
  $("#fill").style.transform =
    `scaleY(${clamp((vh * 0.65 - r.top) / r.height)})`;
  let on = null;
  links.forEach((a) => {
    if ($(a.getAttribute("href")).getBoundingClientRect().top < vh * 0.5)
      on = a;
  });
  links.forEach((a) => a.classList.toggle("on", a === on));
  requestAnimationFrame(frame);
}
frame();
