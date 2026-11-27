/* ============ EDIT HERE ============ */
const CONFIG = {
  whatsapp: "923365219377",          // main WhatsApp number, international format, digits only
  phoneDisplay: "+92 314 9290909",
  email: "younis.ai.eng1@gmail.com",
  formEndpoint: "",                  // e.g. "https://formspree.io/f/xxxxxx" — leave empty to use WhatsApp only
  social: { facebook: "", instagram: "", linkedin: "" } // paste full profile URLs
};
const SERVICES = [
  ["🌐","Website Development","Professional, responsive, and modern websites that help businesses establish their online presence.",["Business & portfolio websites","Landing pages","E-commerce websites","Personal websites","Responsive development"]],
  ["🎨","Graphic Design & Branding","Creative visual designs that help businesses build a recognizable brand.",["Flyers & banners","Business cards","Logo concepts","Marketing graphics","Brand identity materials"]],
  ["📄","CV & Resume Design","Professional resumes and CV designs that help students and professionals present their skills effectively.",["Professional CV design","ATS-friendly formatting","Resume redesign","Cover letters","LinkedIn profile assistance"]],
  ["📱","Social Media Management","Help businesses maintain a professional and consistent social media presence.",["Instagram & Facebook posts","LinkedIn content","Social media banners","Content planning","Page management"]],
  ["📊","AI & Data Services","Practical AI and data solutions that help businesses organize information, understand their data, and improve workflows.",["Python data analysis & cleaning","Excel data processing","Data visualization","ML prototypes (experimental)","Basic automation"]],
  ["🛠️","Website Management & Support","Keep your website updated, working, and secure.",["Website & content updates","Basic maintenance","Hosting assistance","Troubleshooting","Technical support"]]
];
const SERVICE_OPTIONS = ["Website Development","Graphic Design","CV & Resume","Social Media Management","AI & Data Services","Website Management","Custom Project"];
const PORTFOLIO = [ // category, title, description, gradient, image, badge — replace with real projects later
  ["Websites","Digital Agency Website Layout","Reference layout for a modern agency homepage — design inspiration, not our client work.","#35D8D0,#A78BFA","assets/images/ref-website.jpg","Reference sample"],
  ["Graphic Design","Marketing Agency Poster","Reference poster style for business promotion — not our client work.","#FF5CAA,#FFD45A","assets/images/ref-marketing-dark.jpg","Reference sample"],
  ["Social Media","Social Post Concept","Reference social media post layout for agency promotion.","#FFD45A,#35D8D0","assets/images/ref-marketing-yellow.jpg","Reference sample"],
  ["CV & Resume","Modern ATS-Friendly CV Style","Reference resume design style (Canva-type layout).","#A78BFA,#FF5CAA","assets/images/ref-cv-canva.jpg","Reference sample"],
  ["CV & Resume","AI / Python Fresher CV","Sample CV designed by our team for an AI / Python placement profile.","#35D8D0,#FF5CAA","assets/images/cv-sample.jpg","Our sample"],
  ["AI & Data Projects","AI & Data Promotion Concept","Reference creative for AI and data services — design inspiration only.","#A78BFA,#35D8D0","assets/images/ref-ai-data.jpg","Reference sample"]
];
const PRICING = [
  ["Essential","For individuals and small businesses.",["Basic project scope","One agreed service","Basic revisions","Standard delivery"]],
  ["Professional","For growing businesses.",["Multiple agreed deliverables","Professional design","Responsive implementation where applicable","Testing and revisions","Project updates"],true],
  ["Business Plus","For businesses needing customized or ongoing support.",["Custom project planning","Advanced requirements","Ongoing support options","Dedicated communication","Customized deliverables"]]
];
const WHY = [["💡","Modern Technology"],["✨","Creative Solutions"],["💰","Affordable Pricing"],["💬","Reliable Communication"],["⏱️","Timely Delivery"],["🤝","Customer-Focused Approach"],["📈","Continuous Improvement"],["🔀","Flexible Project Options"]];
const STEPS = ["Submit Your Inquiry","Discuss Your Requirements","Receive a Project Proposal","Approve the Scope and Price","Development and Design","Final Delivery and Support"];
const VALUES = ["Innovation","Creativity","Transparency","Quality","Continuous Learning","Client Satisfaction"];
const TEAM = [["Haroon Khan","Team Owner","assets/images/team-haroon.jpg"],["Hameed Ullah","Team Member","assets/images/team-hameed.jpg"],["Muhammad Younis","Team Member","assets/images/team-younis.jpg"]];
const FAQ = [
  ["What services does TechNova Digital offer?","We offer website development, graphic design and branding, CV and resume design, social media management, AI and data services, and website management and support."],
  ["How can I request a website?","Fill in the inquiry form or message us on WhatsApp with your requirements. We'll discuss the scope and send a proposal."],
  ["Do you work with international clients?","Yes. We work with clients in Pakistan and online clients abroad. Select “International / USD” in the budget field."],
  ["How much does a website cost?","It depends on pages, features, and content. Send us your requirements and we'll provide a custom quote before any work begins."],
  ["How long does a project take?","Timelines depend on scope. We agree on a delivery schedule in the proposal before starting."],
  ["Can I request custom services?","Yes. Choose “Custom Project” in the form and describe what you need."],
  ["How can I contact your team?","Use WhatsApp, email, or the inquiry form on this page. Details are in the Contact section."],
  ["Do you provide ongoing website support?","Yes. We offer updates, maintenance, hosting assistance, and troubleshooting, agreed per project."]
];
/* ============ END EDIT ============ */

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wa = (text, n = CONFIG.whatsapp) => `https://wa.me/${n}?text=${encodeURIComponent(text)}`;

// Links & static content
const hello = "Hello TechNova Digital! I visited your website and would like to discuss your services.";
const waHref = wa(hello);
$("#waLinks").innerHTML = `<a href="${waHref}" target="_blank" rel="noopener">WhatsApp ${CONFIG.whatsapp.replace(/^92/, "0")}</a>`;
$("#fWa").innerHTML = $("#waLinks").innerHTML;
$("#waFloat").href = waHref;
["mailLink","fMail"].forEach(id => { const a = $("#" + id); a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
document.querySelectorAll("[data-soc]").forEach(a => {
  const u = CONFIG.social[a.dataset.soc];
  if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; } else a.remove();
});
$("#year").textContent = new Date().getFullYear();
$("#values").innerHTML = VALUES.map(v => `<span>${esc(v)}</span>`).join("");
$("#team").innerHTML = TEAM.map(t => `<article class="card"><img class="ph" src="${t[2]}" alt="${esc(t[0])}, ${esc(t[1])}" loading="lazy"><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p></article>`).join("");
$("#serviceGrid").innerHTML = SERVICES.map((s, i) => `<article class="card"><span class="ic">${s[0]}</span><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p><ul>${s[3].map(f => `<li>${esc(f)}</li>`).join("")}</ul><a class="btn sm" href="#inquiry" data-svc="${i}">Get a Quote</a></article>`).join("");
$("#pricingGrid").innerHTML = PRICING.map(p => `<article class="card price${p[3] ? " hot" : ""}"><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p><div class="p">Get a Custom Quote</div><ul>${p[2].map(f => `<li>${esc(f)}</li>`).join("")}</ul><a class="btn sm" href="#inquiry">Request Quote</a></article>`).join("");
$("#whyGrid").innerHTML = WHY.map(w => `<article class="card"><span class="ic">${w[0]}</span><h3>${esc(w[1])}</h3></article>`).join("");
$("#steps").innerHTML = STEPS.map(s => `<li><h3>${esc(s)}</h3></li>`).join("");
$("#serviceSelect").innerHTML = `<option value="">Select…</option>` + SERVICE_OPTIONS.map(o => `<option>${esc(o)}</option>`).join("");

// Preselect service from card buttons
document.querySelectorAll("[data-svc]").forEach(a => a.addEventListener("click", () => { $("#serviceSelect").selectedIndex = +a.dataset.svc + 1; }));

// Portfolio + filters
const cats = ["All", ...new Set(PORTFOLIO.map(p => p[0]))];
$("#filters").innerHTML = cats.map((c, i) => `<button type="button" class="${i ? "" : "on"}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
$("#portfolioGrid").innerHTML = PORTFOLIO.map(p => `<article class="card" data-c="${esc(p[0])}">${p[4]?`<div class="thumb"><img src="${p[4]}" alt="${esc(p[1])} preview" loading="lazy"></div>`:`<div class="thumb" style="background:linear-gradient(135deg,${p[3]})">${esc(p[0])}</div>`}<span class="badge">${esc(p[5]||"Demo concept")}</span><h3>${esc(p[1])}</h3><p>${esc(p[0])} · ${esc(p[2])}</p><a class="btn sm" href="#inquiry">Request Similar</a></article>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll("#portfolioGrid .card").forEach(c => c.hidden = b.dataset.c !== "All" && c.dataset.c !== b.dataset.c);
});

// FAQ accordion
$("#faqList").innerHTML = FAQ.map((f, i) => `<div class="faq"><button type="button" aria-expanded="false" aria-controls="a${i}"><span>${esc(f[0])}</span><b>+</b></button><p id="a${i}" role="region">${esc(f[1])}</p></div>`).join("");
$("#faqList").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.parentElement, open = d.classList.toggle("open");
  b.setAttribute("aria-expanded", open);
});

// Mobile menu
const burger = $("#burger"), menu = $("#menu");
const setMenu = o => { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Back to top
const toTop = $("#toTop");
addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 600), { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// Inquiry form
const form = $("#form"), status = $("#formStatus");
function validate() {
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => {
    const v = f.value.trim(); let m = "";
    if (!v) m = "This field is required.";
    else if (f.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = "Enter a valid email address.";
    else if (f.name === "phone" && v.replace(/\D/g, "").length < 10) m = "Enter a valid phone number.";
    f.parentElement.classList.toggle("bad", !!m);
    f.parentElement.querySelector("small").textContent = m;
    if (m) ok = false;
  });
  return ok;
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  status.className = "";
  status.textContent = "";

  if (!validate()) {
    status.className = "err";
    status.textContent = "Please fix the highlighted fields.";
    return;
  }

  const formData = new FormData(form);
  const d = Object.fromEntries(formData);
  const message = `Hello TechNova Digital! I'd like to request a quote.\\nName: ${d.name}\\nEmail: ${d.email}\\nWhatsApp: ${d.phone}\\nService: ${d.service}\\nBudget: ${d.budget}\\nDeadline: ${d.deadline || "Flexible"}\\nProject: ${d.message}`;
  const whatsappLink = wa(message);

  // Open WhatsApp directly from the user's click so the browser does not block it.
  window.open(whatsappLink, "_blank", "noopener");

  // Submit a copy to Netlify Forms. Netlify stores submissions in the site dashboard.
  const encoded = new URLSearchParams(formData).toString();
  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encoded
    });

    if (!response.ok) throw new Error("Netlify form submission failed");

    status.className = "ok";
    status.textContent = "Your inquiry has been submitted to TechNova Digital. WhatsApp has also opened; press Send there if you want to send a WhatsApp copy.";
    form.reset();
  } catch (error) {
    status.className = "err";
    status.textContent = "WhatsApp has opened, but the online form could not be submitted. Please press Send in WhatsApp, or try the form again after the website is deployed on Netlify.";
  }
});
form.addEventListener("input", e => { if (e.target.closest(".bad")) validate(); });
