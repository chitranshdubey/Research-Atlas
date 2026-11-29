// Research Atlas: data and behaviour.
// To add a paper, append an entry to the `papers` list below (id, title, authors, first, year, topic, level, simple, why, url).
const papers = [
  { id: "alexnet", title: "ImageNet Classification with Deep Convolutional Neural Networks", authors: "Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton", first: "Krizhevsky, Alex", year: 2012, topic: "Vision", level: "Beginner",
    simple: "A deep neural network won an image-recognition contest by a huge margin, restarting the deep learning boom.",
    why: "It showed that big networks plus lots of data and GPUs beat hand-crafted methods.",
    url: "https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html" },
  { id: "dqn", title: "Playing Atari with Deep Reinforcement Learning", authors: "Volodymyr Mnih et al.", first: "Mnih, Volodymyr", year: 2013, topic: "Learning", level: "Intermediate",
    simple: "One neural network learned to play several Atari games just from screen pixels and scores.",
    why: "It kicked off modern deep reinforcement learning.",
    url: "https://arxiv.org/abs/1312.5602" },
  { id: "gan", title: "Generative Adversarial Networks", authors: "Ian Goodfellow et al.", first: "Goodfellow, Ian", year: 2014, topic: "Vision", level: "Intermediate",
    simple: "Two networks compete: one makes fake data, the other tries to spot it, and both improve.",
    why: "It opened the door to realistic AI-generated images.",
    url: "https://arxiv.org/abs/1406.2661" },
  { id: "adam", title: "Adam: A Method for Stochastic Optimization", authors: "Diederik P. Kingma, Jimmy Ba", first: "Kingma, Diederik P.", year: 2014, topic: "Learning", level: "Intermediate",
    simple: "A training method that adapts the step size for each parameter automatically.",
    why: "It became one of the most widely used ways to train neural networks.",
    url: "https://arxiv.org/abs/1412.6980" },
  { id: "resnet", title: "Deep Residual Learning for Image Recognition", authors: "Kaiming He et al.", first: "He, Kaiming", year: 2015, topic: "Vision", level: "Beginner",
    simple: "Shortcut connections let networks become far deeper without getting harder to train.",
    why: "Residual connections now appear in almost every modern architecture.",
    url: "https://arxiv.org/abs/1512.03385" },
  { id: "debt", title: "Hidden Technical Debt in Machine Learning Systems", authors: "D. Sculley et al.", first: "Sculley, D.", year: 2015, topic: "Learning", level: "Beginner",
    simple: "Shows that the code around a model (data, pipelines, monitoring) causes most real-world problems.",
    why: "A reminder that building AI products is more than training a model.",
    url: "https://papers.nips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html" },
  { id: "transformer", title: "Attention Is All You Need", authors: "Ashish Vaswani et al.", first: "Vaswani, Ashish", year: 2017, topic: "Language", level: "Beginner",
    simple: "Introduces the Transformer, which processes a whole sentence at once using attention instead of reading word by word.",
    why: "It is the foundation of today's large language models.",
    url: "https://arxiv.org/abs/1706.03762" },
  { id: "bert", title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding", authors: "Jacob Devlin et al.", first: "Devlin, Jacob", year: 2018, topic: "Language", level: "Intermediate",
    simple: "Pre-trains a model on lots of text by hiding words and predicting them, then fine-tunes it for many tasks.",
    why: "It made pre-training the standard approach in language AI.",
    url: "https://arxiv.org/abs/1810.04805" },
  { id: "gpt3", title: "Language Models are Few-Shot Learners", authors: "Tom B. Brown et al.", first: "Brown, Tom B.", year: 2020, topic: "Language", level: "Intermediate",
    simple: "A very large language model can pick up new tasks from a few examples written in the prompt.",
    why: "It showed what scale can do and popularised prompting.",
    url: "https://arxiv.org/abs/2005.14165" },
  { id: "vit", title: "An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale", authors: "Alexey Dosovitskiy et al.", first: "Dosovitskiy, Alexey", year: 2020, topic: "Vision", level: "Advanced",
    simple: "Cuts an image into patches and feeds them to a Transformer like words in a sentence.",
    why: "It brought Transformers into computer vision.",
    url: "https://arxiv.org/abs/2010.11929" },
  { id: "clip", title: "Learning Transferable Visual Models From Natural Language Supervision", authors: "Alec Radford et al.", first: "Radford, Alec", year: 2021, topic: "Vision", level: "Advanced",
    simple: "Learns from images paired with captions so one model can recognise many concepts described in words.",
    why: "It connects vision and language and powers many image tools.",
    url: "https://arxiv.org/abs/2103.00020" },
  { id: "instructgpt", title: "Training language models to follow instructions with human feedback", authors: "Long Ouyang et al.", first: "Ouyang, Long", year: 2022, topic: "Learning", level: "Advanced",
    simple: "Uses human ratings to fine-tune a language model so it follows what users actually ask.",
    why: "This is the idea behind making chatbots helpful and safer.",
    url: "https://arxiv.org/abs/2203.02155" }
];
const PATH = ["alexnet", "resnet", "transformer", "instructgpt"];
const byId = Object.fromEntries(papers.map(p => [p.id, p]));
const TOPICS = ["All", ...new Set(papers.map(p => p.topic))];

let activeFilter = "All";
let compare = [];
let saved = new Set(load("research-atlas-saved-v2"));

function load(key) { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; } }
function store(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* storage unavailable */ } }
const $ = s => document.querySelector(s);
const grid = $("#paper-grid"), search = $("#search"), count = $("#result-count"), empty = $("#empty-state");

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}

// ---------- theme ----------
const root = document.documentElement, themeBtn = $("#theme-toggle");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "Light mode" : "Dark mode";
  try { localStorage.setItem("research-atlas-theme", t); } catch { /* ignore */ }
}
let startTheme = null;
try { startTheme = localStorage.getItem("research-atlas-theme"); } catch { /* ignore */ }
setTheme(startTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// ---------- paper cards ----------
function cardHTML(p) {
  const isSaved = saved.has(p.id), inCmp = compare.includes(p.id);
  return `<article class="paper-card" id="card-${p.id}">
    <div class="card-top">
      <div class="tags"><span class="tag">${p.topic}</span><span class="tag level">${p.level}</span></div>
      <button class="star ${isSaved ? "on" : ""}" data-action="save" data-id="${p.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove from reading list" : "Add to reading list"}">${isSaved ? "&#9733;" : "&#9734;"}</button>
    </div>
    <h3>${p.title}</h3>
    <p class="authors">${p.authors} &middot; ${p.year}</p>
    <p class="simple">${p.simple}</p>
    <p class="why"><strong>Why it matters:</strong> ${p.why}</p>
    <div class="card-actions">
      <button class="mini ${inCmp ? "on" : ""}" data-action="compare" data-id="${p.id}" aria-pressed="${inCmp}">${inCmp ? "Comparing" : "Compare"}</button>
      <button class="mini" data-action="cite" data-id="${p.id}">Cite</button>
      <a class="read" href="${p.url}" target="_blank" rel="noreferrer">Read paper &#8599;</a>
    </div>
  </article>`;
}

function render(focusSel) {
  const q = search.value.trim().toLowerCase();
  const visible = papers.filter(p => (activeFilter === "All" || p.topic === activeFilter) &&
    `${p.title} ${p.authors} ${p.topic} ${p.simple} ${p.why} ${p.year}`.toLowerCase().includes(q));
  count.textContent = `${visible.length} ${visible.length === 1 ? "paper" : "papers"}`;
  empty.hidden = visible.length > 0;
  grid.innerHTML = visible.map(cardHTML).join("");
  if (focusSel) { const el = grid.querySelector(focusSel); if (el) el.focus(); }
  renderSaved(); renderCompareBar();
}

function renderFilters() {
  $("#filters").innerHTML = TOPICS.map(t => `<button class="filter ${t === activeFilter ? "active" : ""}" data-filter="${t}" aria-pressed="${t === activeFilter}">${t}</button>`).join("");
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  activeFilter = b.dataset.filter; renderFilters(); render();
});
search.addEventListener("input", () => render());

// ---------- card actions ----------
function bibtex(p) {
  const key = p.first.split(",")[0].toLowerCase().replace(/[^a-z]/g, "") + p.year;
  return `@misc{${key},\n  title  = {${p.title}},\n  author = {${p.first} and others},\n  year   = {${p.year}},\n  url    = {${p.url}}\n}`;
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove(); return ok;
  }
}
grid.addEventListener("click", async e => {
  const btn = e.target.closest("[data-action]"); if (!btn) return;
  const id = btn.dataset.id, action = btn.dataset.action, sel = `[data-action="${action}"][data-id="${id}"]`;
  if (action === "save") {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    store("research-atlas-saved-v2", [...saved]); render(sel);
  } else if (action === "compare") {
    if (compare.includes(id)) compare = compare.filter(x => x !== id);
    else if (compare.length >= 2) { toast("Compare up to two papers at a time"); return; }
    else compare.push(id);
    render(sel);
  } else if (action === "cite") {
    toast((await copyText(bibtex(byId[id]))) ? "BibTeX copied" : "Copy failed. Please select the text manually");
  }
});

// ---------- compare ----------
function renderCompareBar() {
  const bar = $("#compare-bar");
  bar.classList.toggle("show", compare.length > 0);
  $("#compare-text").textContent = compare.length === 1 ? "1 of 2 selected. Choose one more" : `${compare.length} of 2 selected`;
  $("#compare-go").disabled = compare.length < 2;
}
$("#compare-clear").addEventListener("click", () => { compare = []; render(); });
$("#compare-go").addEventListener("click", () => {
  const [a, b] = compare.map(id => byId[id]);
  const rows = [["Year", p => p.year], ["Topic", p => p.topic], ["Level", p => p.level], ["Authors", p => p.authors],
    ["In simple words", p => p.simple], ["Why it matters", p => p.why], ["Link", p => `<a href="${p.url}" target="_blank" rel="noreferrer">Open paper</a>`]];
  $("#compare-body").innerHTML = `<table class="cmp"><thead><tr><th></th><td>${a.title}</td><td>${b.title}</td></tr></thead><tbody>${
    rows.map(([label, fn]) => `<tr><th scope="row">${label}</th><td>${fn(a)}</td><td>${fn(b)}</td></tr>`).join("")}</tbody></table>`;
  $("#compare-dialog").showModal();
});
$("#compare-close").addEventListener("click", () => $("#compare-dialog").close());

// ---------- reading list ----------
function renderSaved() {
  const list = papers.filter(p => saved.has(p.id));
  $("#saved-empty").hidden = list.length > 0;
  $("#saved-list").innerHTML = list.map(p => `<li><div><strong>${p.title}</strong><small>${p.authors} &middot; ${p.year}</small></div><a class="read" href="${p.url}" target="_blank" rel="noreferrer">Open &#8599;</a></li>`).join("");
}
$("#export-btn").addEventListener("click", () => {
  const list = papers.filter(p => saved.has(p.id));
  if (!list.length) { toast("Add a paper to your reading list first"); return; }
  const text = "AI RESEARCH READING LIST (Research Atlas)\n\n" + list.map((p, i) => `${i + 1}. ${p.title}\n   ${p.authors} (${p.year})\n   ${p.url}\n`).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = "my-reading-list.txt"; a.click(); URL.revokeObjectURL(a.href);
});
$("#clear-btn").addEventListener("click", () => { saved.clear(); store("research-atlas-saved-v2", []); render(); });

// ---------- path, surprise, timeline ----------
function showCard(id) {
  activeFilter = "All"; search.value = ""; renderFilters(); render();
  const el = document.getElementById("card-" + id); if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
}
$("#path-list").innerHTML = PATH.map(id => { const p = byId[id];
  return `<li><a href="#card-${id}" data-show="${id}"><span><strong>${p.title.split(":")[0].split(" with ")[0]}</strong><small>${p.year} &middot; ${p.simple}</small></span></a></li>`; }).join("");
$("#path-list").addEventListener("click", e => {
  const a = e.target.closest("[data-show]"); if (!a) return; e.preventDefault(); showCard(a.dataset.show);
});
$("#random-btn").addEventListener("click", () => showCard(papers[Math.floor(Math.random() * papers.length)].id));
$("#timeline-list").innerHTML = [...papers].sort((a, b) => a.year - b.year).map(p =>
  `<li><span class="yr">${p.year}</span><strong>${p.title.split(":")[0]}</strong><span class="sm">${p.why}</span></li>`).join("");

// ---------- collection stats ----------
const years = papers.map(p => p.year);
$("#stats").innerHTML = [[papers.length, "Papers"], [TOPICS.length - 1, "Research areas"], [Math.min(...years) + "-" + Math.max(...years), "Years covered"], [PATH.length, "Step beginner path"]]
  .map(([n, label]) => `<div><dt>${n}</dt><dd>${label}</dd></div>`).join("");

// ---------- keyboard + nav highlight ----------
document.addEventListener("keydown", e => {
  const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName);
  if (e.key === "/" && !typing) { e.preventDefault(); search.focus(); }
  if (e.key === "Escape" && document.activeElement === search) { search.value = ""; search.blur(); render(); }
});
const navLinks = [...document.querySelectorAll(".nav-link")];
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  navLinks.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean).forEach(s => io.observe(s));
}

renderFilters();
render();
