const translations = {
  en: {
    nav: {home:"Home", about:"About Us", services:"Services", portfolio:"Portfolio", contact:"Contact"},
    hero: {scroll:"Scroll"},
    about: {
      eyebrow:"Welcome · WE ARE",
      caption:"Building ideas into reality",
      text:"Modon Contracting And Urban Development is a forward-thinking company specializing in construction, urban development, and architectural design. We bring together creative vision, technical expertise, and disciplined execution to create distinctive spaces built for lasting value.",
      text2:"From architectural concepts to interior and exterior design, we approach every project with attention to detail, quality, and a clear understanding of our clients' needs."
    },
    process:{title:"Our Process", one:"Idea & Start", two:"Design & Create", three:"Build & Finish"},
    services:{
      eyebrow:"02 · SERVICES",
      title:"Our Services",
      one:"Engineering Consultations & 2D & 3D Designs",
      two:"Real Estate Development & Construction",
      three:"Decorations & Finishing",
      explore:"Explore Service"
    },
    contact:{
      eyebrow:"04 · CONTACT",
      title:"Get In Touch",
      branch1:"Main Branch",
      branch2:"New October, Giza",
      branch3:"Shibin El Kom, Menoufia",
      branch4:"Sadat, Menoufia",
      map:"On the Map"
    },
    reserved:{portfolio:"Portfolio — Coming next"}
  },
  ar: {
    nav: {home:"الرئيسية", about:"من نحن", services:"خدماتنا", portfolio:"أعمالنا", contact:"تواصل معنا"},
    hero: {scroll:"انتقل"},
    about: {
      eyebrow:"مرحبًا · نحن",
      caption:"نحوّل الأفكار إلى واقع",
      text:"مدن للمقاولات والتطوير العمراني هي شركة متخصصة في أعمال الإنشاءات والتطوير العمراني والتصميم المعماري. نجمع بين الرؤية الإبداعية والخبرة الفنية والتنفيذ المنضبط لنقدم مساحات مميزة ذات قيمة مستدامة.",
      text2:"من الفكرة المعمارية وحتى التصميم الداخلي والخارجي، نتعامل مع كل مشروع باهتمام بالتفاصيل وجودة التنفيذ وفهم واضح لاحتياجات عملائنا."
    },
    process:{title:"مراحل العمل", one:"الفكرة والبداية", two:"التصميم والإبداع", three:"التنفيذ والتشطيب"},
    services:{
      eyebrow:"02 · خدماتنا",
      title:"خدماتنا",
      one:"الاستشارات الهندسية والتصاميم 2D & 3D",
      two:"التطوير العقاري والإنشاءات",
      three:"الديكورات والتشطيبات",
      explore:"اكتشف الخدمة"
    },
    contact:{
      eyebrow:"04 · تواصل معنا",
      title:"تواصل معنا",
      branch1:"الفرع الرئيسي",
      branch2:"أكتوبر الجديدة - الجيزة",
      branch3:"شبين الكوم - المنوفية",
      branch4:"السادات - المنوفية",
      map:"على الخريطة"
    },
    reserved:{portfolio:"الأعمال — لاحقًا"}
  }
};

const preloader = document.getElementById("preloader");
const navbar = document.getElementById("navbar");
const slides = [...document.querySelectorAll(".hero-slide")];
const progress = document.querySelector(".hero-progress span");
const langSwitch = document.getElementById("langSwitch");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");

let currentSlide = 0;
let language = localStorage.getItem("modon-language") || "en";

window.addEventListener("load", () => {
  setTimeout(() => preloader.classList.add("hide"), 700);
});

function startSlider(){
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
    progress.style.animation = "none";
    void progress.offsetWidth;
    progress.style.animation = "progress 2s linear infinite";
  }, 2000);
}
startSlider();

function getValue(obj, path){
  return path.split(".").reduce((acc,key) => acc?.[key], obj);
}

function applyLanguage(){
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", language === "ar");
  langSwitch.textContent = language === "ar" ? "EN" : "AR";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = getValue(translations[language], el.dataset.i18n);
    if(value) el.textContent = value;
  });
}

langSwitch.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  localStorage.setItem("modon-language", language);
  applyLanguage();
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}, {passive:true});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.14});

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

applyLanguage();


const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 500);
  }, {passive:true});

  backToTop.addEventListener("click", () => {
    window.scrollTo({top:0, behavior:"smooth"});
  });
}
