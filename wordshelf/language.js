// Select a supported base language in the order requested by the browser.
const languageKey = "wordshelf.language";
function preferredLanguage() {
  for (const tag of [...(navigator.languages || []), navigator.language || ""]) {
    const base = tag.toLowerCase().split(/[-_]/)[0];
    if (Object.hasOwn(translations, base)) return base;
  }
  return "en";
}

function savedLanguage() {
  try {
    const value = localStorage.getItem(languageKey);
    if (Object.hasOwn(translations, value)) return value;
  } catch { /* Automatic selection still works without storage. */ }
  return "";
}
const preference = savedLanguage();
const language = preference || preferredLanguage();
const messages = translations[language];
document.documentElement.lang = language;

function addLanguageMenu() {
  const select = document.createElement("select");
  select.className = "language";
  select.setAttribute("aria-label", messages.language);
  const options = {"": messages.auto, ja:"日本語", en:"English", ko:"한국어", es:"Español"};
  for (const [code, label] of Object.entries(options)) {
    const option = new Option(label, code);
    option.lang = code || language;
    select.add(option);
  }
  select.value = preference;
  // Hide a persistence-dependent control when the browser blocks storage.
  try { localStorage.getItem(languageKey); } catch { return; }
  select.addEventListener("change", () => {
    try {
      if (select.value) localStorage.setItem(languageKey, select.value);
      else localStorage.removeItem(languageKey);
    } catch {
      // A blocked preference must not cause a reload loop.
      select.value = preference;
      return;
    }
    location.reload();
  });
  document.querySelector(".masthead .wrap").append(select);
  function refresh() {
    if ((savedLanguage() || preferredLanguage()) !== language) location.reload();
    else select.value = savedLanguage();
  }
  window.addEventListener("pageshow", refresh);
  window.addEventListener("languagechange", refresh);
  window.addEventListener("storage", event => {
    if (event.key === languageKey || event.key === null) refresh();
  });
}

function localizeHome(copy) {
  const get = selector => document.querySelector(selector);
  get(".intro .label").textContent = copy.label;
  const strokes = [...document.querySelectorAll(".intro h1 svg")];
  let index = 0;
  // Headline text and HTML come only from our own static translations.
  get(".intro h1").innerHTML = copy.headline.replace(/\*([^*]+)\*/g,
    (_, text) => "<span>" + text + strokes[index++].outerHTML + "</span>");
  const [lang, front, back] = messages.example;
  get(".front .word").lang = lang;
  get(".front .word").textContent = front;
  get(".back .word").textContent = back;
  get(".hint span").textContent = messages.flip;
  get("#word").textContent = messages.front;
  get(".description p").textContent = copy.intro;
  document.querySelectorAll(".actions a").forEach((link,i) => link.firstChild.data = copy.actions[i]);
  get(".guide-title .label").textContent = copy.guide;
  get("#how-title").textContent = copy.heading;
  document.querySelectorAll(".screen img").forEach((img,i) => {
    img.alt = copy.alt[i];
    img.width = 1320;
    img.height = 2868;
    img.src = "images/" + language + "/" + img.id + ".png";
  });
  document.querySelectorAll(".steps li").forEach((item,i) => {
    const [title, body] = copy.steps[i];
    item.querySelector("button").lastChild.data = title;
    item.querySelector("p").textContent = body;
  });
  get(".conditions h2").textContent = copy.requirements;
  get(".conditions p").firstChild.data = copy.devices + " ";
  get(".conditions a").textContent = copy.more;
}

function localizeSupport(copy) {
  document.querySelector(".doc-title p:last-child").innerHTML = copy.intro;
  document.querySelector("#faq").textContent = copy.faq;
  document.querySelectorAll("details").forEach((item, i) => {
    const [title, ...paragraphs] = copy.items[i];
    item.querySelector("summary span:last-child").textContent = title;
    item.querySelectorAll("p").forEach((p,j) => p.innerHTML = paragraphs[j]);
  });
  document.querySelector(".contact h2").textContent = messages.contact;
  document.querySelector(".contact div div p").textContent = copy.help;
  document.querySelector(".contact div div p + p").textContent = copy.ads;
  document.querySelector(".address").firstChild.data = copy.operator;
}

function localizePrivacy(copy) {
  document.querySelector(".date").textContent = copy.date;
  document.querySelector(".reading nav").setAttribute("aria-label", copy.contents);
  document.querySelector(".reading nav h2").textContent = copy.contents;
  document.querySelector(".policy > p").textContent = copy.intro;
  const apple = {en:"", ko:"kr/", es:"es/"}[language];
  const links = {
    photos: ["https://www.apple.com/" + apple + "legal/privacy/"],
    ads: ["https://policies.google.com/privacy?hl=" + language,
      "https://policies.google.com/technologies/partner-sites?hl=" + language],
    website: ["https://docs.github.com/" + language + "/site-policy/privacy-policies/github-general-privacy-statement"]
  };
  for (const [id, [heading,...paragraphs]] of Object.entries(copy.sections)) {
    const section = document.getElementById(id);
    document.querySelector('.reading a[href="#' + id + '"]').textContent = heading;
    section.querySelector("h2").lastChild.data = " " + heading;
    let linkIndex = 0;
    section.querySelectorAll("p").forEach((p,i) => {
      const email = p.querySelector('a[href^="mailto:"]');
      p.innerHTML = paragraphs[i].replace(/\[([^\]]+)\]/g,
        (_,label) => '<a href="' + links[id][linkIndex++] + '">' + label + '</a>');
      if (email) p.append(email);
    });
  }
}

function localizePage() {
  const page = document.querySelector(".hero") ? "home" :
    document.querySelector(".support") ? "support" : "privacy";
  const copy = messages[page];
  const title = {home:copy.title, support:messages.nav[1], privacy:messages.policy}[page];
  document.title = title + " | " + messages.brand;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelector(".brand").lastChild.data = messages.brand;
  document.querySelector(".masthead nav").setAttribute("aria-label", messages.main);
  document.querySelectorAll(".masthead nav a").forEach((a,i) => a.textContent = messages.nav[i]);
  document.querySelector(".foot a").textContent = messages.contact;
  document.querySelector(".foot a + a").textContent = messages.policy;
  if (page !== "home") {
    document.querySelector(".doc-title .label").textContent = messages.brand;
    document.querySelector("h1").textContent = title;
  }
  ({home:localizeHome, support:localizeSupport, privacy:localizePrivacy})[page](copy);
}
if (language !== "ja") localizePage();
addLanguageMenu();
