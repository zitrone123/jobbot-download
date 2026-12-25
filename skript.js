"use strict";
{
const $ = id => document.getElementById(id), win = $("win"), cards = [...$("list").children];
const wait = ms => new Promise(r => setTimeout(r, ms));
const tick = (i, on) => cards[i].classList.toggle("tick", on);

// Das Fenster oben: anhaken, Entwürfe anlegen, von vorne
let seen = true, paused = false;
new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(win);
const ready = async () => { while (!seen || paused || document.hidden) await wait(200); };
const step = async ms => { await wait(ms); await ready(); };

async function play() {
  for (;;) {
    await ready();
    win.classList.add("in1"); $("count").textContent = "3 neue Jobs"; await step(1700);
    tick(0, true); $("count").textContent = "1 ausgewählt"; await step(750);
    tick(2, true); $("count").textContent = "2 ausgewählt"; await step(1000);
    win.classList.add("press"); await wait(220); win.classList.remove("press");
    win.classList.add("sent"); await wait(650);
    win.classList.add("done"); $("count").textContent = "2 Entwürfe angelegt"; await step(4200);
    win.classList.remove("done", "sent", "in1"); tick(0, false); tick(2, false); await wait(900);
  }
}
if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
  tick(0, true); tick(2, true); win.classList.add("done"); $("count").textContent = "2 Entwürfe angelegt";
} else {
  $("pause").hidden = false;
  $("pause").onclick = () => { paused = !paused; $("pause").textContent = paused ? "Animation fortsetzen" : "Animation anhalten"; };
  play();
}

// Manuell oder Automatisch
function mode(auto) {
  $("steps-man").hidden = auto; $("steps-aut").hidden = !auto;
  $("ablauf").classList.toggle("auto", auto);
  $("man").setAttribute("aria-pressed", !auto); $("aut").setAttribute("aria-pressed", auto);
}
$("man").onclick = () => mode(false);
$("aut").onclick = () => mode(true);

// Das passende System hervorheben und seine Anleitung öffnen
const agent = navigator.userAgent;
const os = /Android/.test(agent) ? "android" : /Windows/.test(agent) ? "win" : /Macintosh/.test(agent) && !navigator.maxTouchPoints ? "mac" : "";
document.querySelectorAll(`[data-os="${os}"]`).forEach(e => { if (e.tagName === "DETAILS") e.open = true; else e.classList.add("mine"); });
}
