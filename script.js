const I = "images/";
const d = n => `${I}design-${n}.jpg`;

/* ===== Edit your projects here ===== */
const PROJECTS = [
  { id:"ceers", cat:"branding", accent:"#e8f000",
    t:{en:"CEERS",ar:"CEERS"},
    tags:{en:"Brand identity · Logo",ar:"هوية بصرية · شعار"},
    d:{en:"Identity for a tech company that teaches children the fundamentals of technology. The name is a galaxy, a nod to its roots in physics, so the logo opens a star where the letters meet, with a tagline pointing at the future.",
       ar:"هوية شركة تقنية تعلّم الأطفال أساسيات التكنولوجيا. الاسم مأخوذ من مجرة، في إشارة لعلاقة المجال بالفيزياء، فجاء الشعار بنجمة داخل الحروف وشعار نصي يشير للمستقبل."},
    imgs:[d(21),I+"mock-ceers-1.svg",I+"mock-ceers-3.svg",I+"mock-ceers-2.svg",I+"mock-ceers-4.svg",d(20)] },
  { id:"rafiqa", cat:"social", accent:"#6fae48",
    t:{en:"Rafiqa",ar:"الرفيقة"},
    tags:{en:"Social media templates · Layout",ar:"قوالب سوشيال ميديا · تخطيط"},
    d:{en:"A calm, reusable template set for Rafiqa (همزة وصل): a soft cream base, Islamic geometric patterns and quiet Quran imagery in green, built so every post feels part of one family.",
       ar:"مجموعة قوالب هادئة قابلة لإعادة الاستخدام للرفيقة (همزة وصل): أرضية كريمية وزخارف هندسية إسلامية وصور مصحف بدرجات الأخضر، لتبدو كل المنشورات كعائلة واحدة."},
    imgs:[I+"rafiqa-01.jpg",I+"rafiqa-02.jpg",I+"rafiqa-03.jpg"] },
  { id:"gov", cat:"social", accent:"#e39a4b",
    t:{en:"At Egypt’s Governorates",ar:"بوسترات المحافظات"},
    tags:{en:"Social media · Campaign series",ar:"سوشيال ميديا · سلسلة حملة"},
    d:{en:"A teaser series announcing events across Egyptian cities. Each poster takes the colors of its city’s sky and landmarks, while the type and layout stay identical so the series reads as one.",
       ar:"سلسلة تشويقية للإعلان عن فعاليات في مدن مصرية. كل بوستر يأخذ ألوان سماء مدينته ومعالمها مع ثبات الخط والتخطيط ليظهر كسلسلة واحدة."},
    imgs:[I+"gov-alexandria.jpg",I+"gov-cairo.jpg",I+"gov-aswan.jpg"] },
  { id:"mans", cat:"print", accent:"#5f7cff",
    t:{en:"MANS’26 Graduation Tees",ar:"تيشيرتات تخرج MANS’26"},
    tags:{en:"Apparel · Illustration · Print",ar:"ملابس · رسم · طباعة"},
    d:{en:"Graduation shirts for the Materials Science class of 2026. The back plays with a music-player layout (“100% Materialist”) over periodic-table tiles, crystal lattices and a campus building line drawing; the front keeps a small chest mark.",
       ar:"تيشيرتات تخرج لدفعة علم المواد 2026. الظهر بتصميم مشغّل موسيقى (“100% Materialist”) فوق مربعات الجدول الدوري وشبكات بلورية ورسم خطي للمبنى، والأمام بشعار صغير على الصدر."},
    imgs:[I+"mans-05.jpg",I+"mans-03.jpg",I+"mans-04.jpg",I+"mans-01.jpg"] },
  { id:"forum", cat:"branding", accent:"#27b386",
    t:{en:"Media Forum",ar:"المنتدى الإعلامي"},
    tags:{en:"Logo · Social posters · Scarf",ar:"شعار · بوسترات · منديل"},
    d:{en:"Complete identity for a three-day media forum: a bold dimensional logo, deep green with gold geometric patterns, announcement and role posters, and a printed scarf. The palette and pattern carry through every piece.",
       ar:"هوية كاملة لمنتدى إعلامي لثلاثة أيام: شعار ثلاثي الأبعاد، أخضر داكن مع زخارف ذهبية، بوسترات إعلان وأدوار، ومنديل مطبوع. الألوان والنمط يتكرران في كل القطع."},
    imgs:[d(25),d(29),d(30),d(40)] },
  { id:"rahout", cat:"branding", accent:"#f5c400",
    t:{en:"Rahout Festival II",ar:"مهرجان الرهوط الثاني"},
    tags:{en:"Logo · Scarf · Social posters",ar:"شعار · منديل · بوسترات"},
    d:{en:"The second edition continues the first festival’s Pharaonic look: black hieroglyph walls, bright gold, and a hand-lettered Arabic logo that merges the numeral 2 with the festival name. Applied to a scarf mockup, a closing poster and role posters.",
       ar:"النسخة الثانية تكمل الطابع الفرعوني للأولى: جدران هيروغليفية سوداء وذهبي ساطع وشعار بخط عربي حر يدمج الرقم 2 باسم المهرجان. مطبّق على منديل وبوستر ختام وبوسترات أدوار."},
    imgs:[d(19),d(34),d(35),d(36)] },
  { id:"flex", cat:"branding", accent:"#ee2127",
    t:{en:"Flex-Link",ar:"فليكس لينك"},
    tags:{en:"Brand identity · Stationery · Signage",ar:"هوية بصرية · مطبوعات · لافتات"},
    d:{en:"Identity for an industrial services company. The gear speaks industry, and the red arc that wraps the wordmark completes the logo and adds the energy: a color chosen to catch the eye and signal speed. Shown on a business card, workshop signage and letterhead.",
       ar:"هوية شركة خدمات صناعية. الترس يعبّر عن الصناعة، والقوس الأحمر حول الاسم يكمّل الشعار ويضيف الحيوية، ولون مختار لشدّ النظر وإحساس السرعة. معروضة على كارت شخصي ولافتة ورشة وورق رسمي."},
    imgs:[I+"flex-logo.jpg",I+"mock-flex-1.svg",I+"mock-flex-2.svg",I+"mock-flex-3.svg"] }
];

const TXT = {
  en:{nWork:"Work",nAbout:"About",nContact:"Contact",role:"Graphic Designer",view:"View projects",tools:"Tools",talk:"Let’s make something together",
      lead:"Clean, purposeful, impactful visuals. I turn ideas into minimalist brand identities and engaging digital designs.",
      bio:"I’m Sohaila Elnashar, a graphic designer passionate about crafting clean, purposeful, and impactful visuals. I turn ideas into minimalist brand identities and engaging digital designs.",
      all:"All",branding:"Branding",social:"Social media",print:"Print"},
  ar:{nWork:"أعمالي",nAbout:"عني",nContact:"تواصل",role:"مصممة جرافيك",view:"شاهد المشاريع",tools:"الأدوات",talk:"خلّينا نعمل حاجة مميزة سوا",
      lead:"تصميمات نظيفة وهادفة ومؤثرة. أحوّل الأفكار لهويات بصرية مينيمال وتصميمات رقمية جذابة.",
      bio:"أنا سُهيلة النشَّار، مصممة جرافيك شغوفة بصناعة تصميمات نظيفة وهادفة ومؤثرة. أحوّل الأفكار لهويات بصرية مينيمال وتصميمات رقمية جذابة.",
      all:"الكل",branding:"هويات وشعارات",social:"سوشيال ميديا",print:"مطبوعات"}
};

let lang = "en", filter = "all", cur = {list:[],i:0};
const $ = s => document.querySelector(s);
const root = document.documentElement;

function render(){
  const T = TXT[lang];
  document.querySelectorAll("[data-i]").forEach(e => e.textContent = T[e.dataset.i]);
  $("#filters").innerHTML = ["all","branding","social","print"].map(k =>
    `<button class="${k===filter?"on":""}" data-f="${k}">${T[k]}</button>`).join("");
  $("#projects").innerHTML = PROJECTS.map((p,pi) => `
    <article class="proj rv ${filter!=="all"&&p.cat!==filter?"hide":""}" data-accent="${p.accent}" data-pi="${pi}">
      <h2>${p.t[lang]}</h2>
      <div class="meta"><p class="tags">${p.tags[lang]}</p><p>${p.d[lang]}</p></div>
      <div class="grid">${p.imgs.map((s,ii) =>
        `<figure data-p="${pi}" data-i="${ii}"><img src="${s}" alt="${p.t[lang]} ${ii+1}" loading="lazy"></figure>`).join("")}</div>
    </article>`).join("");
  observe();
}

let io, ioAccent;
function observe(){
  io && io.disconnect(); ioAccent && ioAccent.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.08});
  ioAccent = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { setTheme(e.target);
      document.body.style.background = `color-mix(in srgb, ${e.target.dataset.accent} 7%, #0c0b10)`; }
  }), {rootMargin:"-45% 0px -45% 0px"});
  document.querySelectorAll(".rv").forEach(e => { io.observe(e); ioAccent.observe(e); });
}

/* Lightbox */
function open(p,i){ cur = {list:PROJECTS[p].imgs, i, name:PROJECTS[p].t[lang]}; show(); $("#lb").hidden = false; document.body.style.overflow="hidden"; }
function show(){ $("#lbImg").src = cur.list[cur.i]; $("#lbCap").textContent = `${cur.name} — ${cur.i+1} / ${cur.list.length}`; }
function step(n){ cur.i = (cur.i+n+cur.list.length)%cur.list.length; show(); }
function close(){ $("#lb").hidden = true; document.body.style.overflow=""; }

document.addEventListener("click", e => {
  const f = e.target.closest("figure[data-p]"); if (f) return open(+f.dataset.p, +f.dataset.i);
  const b = e.target.closest("[data-f]"); if (b) { filter = b.dataset.f; render(); }
  if (e.target === $("#lb")) close();
});
$("#lbX").onclick = close; $("#lbP").onclick = () => step(-1); $("#lbN").onclick = () => step(1);
document.addEventListener("keydown", e => {
  if ($("#lb").hidden) return;
  if (e.key==="Escape") close();
  if (e.key==="ArrowRight") step(lang==="ar"?-1:1);
  if (e.key==="ArrowLeft") step(lang==="ar"?1:-1);
});

/* Language */
$("#lang").onclick = () => {
  lang = lang==="en" ? "ar" : "en";
  root.lang = lang; root.dir = lang==="ar" ? "rtl" : "ltr";
  $("#lang").textContent = lang==="en" ? "عربي" : "EN";
  render();
};

/* Cursor */
const c = $("#cur");
addEventListener("pointermove", e => { c.style.opacity=1; c.style.left=e.clientX+"px"; c.style.top=e.clientY+"px";
  c.classList.toggle("big", !!e.target.closest("figure,a,button")); });


const PAL=["#ffd400","#ff4fa3","#ff8a2b"];
function setTheme(el){const pi=+el.dataset.pi;
  root.style.setProperty("--l1",el.dataset.accent);root.style.setProperty("--l2",PAL[pi%3]);root.style.setProperty("--l3",PAL[(pi+1)%3]);root.style.setProperty("--l4",PAL[(pi+2)%3]);}
const LP=[...document.querySelectorAll("#lines path")];
function lines(){const p=scrollY/Math.max(1,document.body.scrollHeight-innerHeight);document.getElementById("lines").style.transform=`translateY(${-p*120}px)`;}
addEventListener("scroll",lines,{passive:true});
Object.assign(TXT.en,{
 lead:"Clean, purposeful, impactful visuals for brands that want to be remembered.",
 bio:"I’m Sohaila Elnashar, a graphic designer passionate about crafting clean, purposeful, and impactful visuals. I turn ideas into minimalist brand identities and engaging digital designs.",
 bio2:"I start every project by asking what the brand needs to feel like, then let that decide the color, the type and the shapes. Logos are built to work first as a simple mark, then stretched across cards, signs, packaging and social media.",
 bio3:"My work spans brand identities, campaign posters, templates and print. I enjoy Arabic and English typography, and designing systems that stay consistent from the first post to the last.",
 svT:"Services",s1:"Brand identity: logos, color and type systems, and applications on real products.",s2:"Social media design: posters, templates and campaign series that look like one family.",s3:"Print and apparel: stationery, signage and merchandise ready for production."});
Object.assign(TXT.ar,{
 lead:"تصميمات نظيفة وهادفة ومؤثرة لعلامات تريد أن تبقى في الذاكرة.",
 bio2:"أبدأ كل مشروع بسؤال: إحساس البراند لازم يبقى إيه؟ وبعدها أختار الألوان والخطوط والأشكال. الشعار لازم يشتغل كعلامة بسيطة أولًا، وبعدها يتمدّد على الكروت واللافتات والمنتجات والسوشيال ميديا.",
 bio3:"شغلي بين هويات بصرية وبوسترات حملات وقوالب ومطبوعات. بحب التايبوجرافي العربي والإنجليزي وتصميم أنظمة بصرية متناسقة من أول منشور لآخر منشور.",
 svT:"الخدمات",s1:"هوية بصرية: شعارات وألوان وخطوط وتطبيقها على منتجات حقيقية.",s2:"تصميم سوشيال ميديا: بوسترات وقوالب وسلاسل حملات بشكل موحّد.",s3:"مطبوعات وملابس: ورق رسمي ولافتات ومنتجات جاهزة للطباعة."});
/* Preloader */
render();lines();
addEventListener("load", () => setTimeout(() => $("#pre").classList.add("go"), 1300));