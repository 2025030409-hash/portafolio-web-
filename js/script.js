'use strict';

/* ===== Textos por idioma (claves = valores de data-i18n en index.html) ===== */
const I18N = {
  es: {
    skip: 'Saltar al contenido', menu: 'Abrir o cerrar el menú', theme: 'Cambiar entre tema claro y oscuro',
    nav_label: 'Navegación principal', lang_label: 'Idioma', avatar_alt: 'Fotografía de perfil',
    nav_home: 'Inicio', nav_about: 'Sobre mí', nav_skills: 'Habilidades', nav_projects: 'Proyectos',
    nav_certs: 'Certificados', nav_contact: 'Contacto',
    hero_hi: 'Hola, soy', role: 'Desarrollador web y estudiante de Tecnologías de la Información',
    hero_p: 'Construyo interfaces claras, accesibles y adaptables a cualquier pantalla.',
    cv_view: 'Ver currículum (PDF)', cv_download: 'Descargar',
    about_title: 'Sobre mí',
    about_p: 'Soy estudiante de TI y me interesa el desarrollo de software, con énfasis en la maquetación web y la resolución de problemas técnicos.',
    edu_title: 'Formación', edu_1: 'Ingeniería en Tecnologías de la Información',
    soft_title: 'Cualidades en el trabajo',
    soft_1: 'Trabajo en equipo: coordino tareas y reviso código con mis compañeros.',
    soft_2: 'Resolución de problemas: depuro por partes hasta aislar la causa.',
    soft_3: 'Aprendizaje continuo: documento lo que aprendo en cada proyecto.',
    skills_title: 'Habilidades e idiomas', focus_title: 'Enfoque principal',
    focus_p: 'Desarrollo web front-end: HTML5 semántico, CSS moderno (Flexbox y Grid) y JavaScript.',
    langs_title: 'Idiomas', lang_1: 'Español: nativo', lang_2: 'Inglés: nivel B1', lang_3: 'Francés: nivel A1',
    projects_title: 'Proyectos',
    p1_title: 'Aplicación móvil de alumnos con códigos QR',
    p1_desc: 'Aplicación Android con navegación por pestañas, escáner QR y almacenamiento local de datos.',
    p2_title: 'Portafolio web responsivo',
    p2_desc: 'Este sitio: diseño adaptable, tres idiomas y modo claro u oscuro, sin librerías externas.',
    demo: 'Demo', repo: 'Repositorio',
    certs_title: 'Certificados y reconocimientos',
    cert1: 'Nombre del certificado 1 (institución, año)', cert1_alt: 'Imagen del certificado 1',
    cert2: 'Nombre del certificado 2 (institución, año)', cert2_alt: 'Imagen del certificado 2',
    contact_title: 'Contacto', contact_p: 'Escríbeme para colaborar o resolver dudas sobre mis proyectos.',
    email_label: 'Correo', phone_label: 'Teléfono'
  },
  en: {
    skip: 'Skip to content', menu: 'Open or close the menu', theme: 'Switch between light and dark theme',
    nav_label: 'Main navigation', lang_label: 'Language', avatar_alt: 'Profile photo',
    nav_home: 'Home', nav_about: 'About me', nav_skills: 'Skills', nav_projects: 'Projects',
    nav_certs: 'Certificates', nav_contact: 'Contact',
    hero_hi: "Hi, I'm", role: 'Web developer and Information Technology student',
    hero_p: 'I build clear, accessible interfaces that adapt to any screen.',
    cv_view: 'View résumé (PDF)', cv_download: 'Download',
    about_title: 'About me',
    about_p: 'I am an IT student interested in software development, with an emphasis on web layout and technical problem solving.',
    edu_title: 'Education', edu_1: 'Bachelor’s degree in Information Technology',
    soft_title: 'Qualities at work',
    soft_1: 'Teamwork: I coordinate tasks and review code with my teammates.',
    soft_2: 'Problem solving: I debug step by step until I isolate the cause.',
    soft_3: 'Continuous learning: I document what I learn in every project.',
    skills_title: 'Skills and languages', focus_title: 'Main focus',
    focus_p: 'Front-end web development: semantic HTML5, modern CSS (Flexbox and Grid), and JavaScript.',
    langs_title: 'Languages', lang_1: 'Spanish: native', lang_2: 'English: B1 level', lang_3: 'French: A1 level',
    projects_title: 'Projects',
    p1_title: 'Mobile app for students with QR codes',
    p1_desc: 'Android app with tab navigation, a QR scanner, and local data storage.',
    p2_title: 'Responsive web portfolio',
    p2_desc: 'This site: adaptive design, three languages, and light or dark mode, with no external libraries.',
    demo: 'Demo', repo: 'Repository',
    certs_title: 'Certificates and awards',
    cert1: 'Name of certificate 1 (institution, year)', cert1_alt: 'Image of certificate 1',
    cert2: 'Name of certificate 2 (institution, year)', cert2_alt: 'Image of certificate 2',
    contact_title: 'Contact', contact_p: 'Write to me to collaborate or ask about my projects.',
    email_label: 'Email', phone_label: 'Phone'
  },
  fr: {
    skip: 'Aller au contenu', menu: 'Ouvrir ou fermer le menu', theme: 'Basculer entre le thème clair et le thème sombre',
    nav_label: 'Navigation principale', lang_label: 'Langue', avatar_alt: 'Photo de profil',
    nav_home: 'Accueil', nav_about: 'À propos', nav_skills: 'Compétences', nav_projects: 'Projets',
    nav_certs: 'Certificats', nav_contact: 'Contact',
    hero_hi: 'Bonjour, je suis', role: 'Développeur web et étudiant en technologies de l’information',
    hero_p: 'Je crée des interfaces claires, accessibles et adaptées à tous les écrans.',
    cv_view: 'Voir le CV (PDF)', cv_download: 'Télécharger',
    about_title: 'À propos de moi',
    about_p: 'Je suis étudiant en informatique et je m’intéresse au développement logiciel, surtout à l’intégration web et à la résolution de problèmes techniques.',
    edu_title: 'Formation', edu_1: 'Ingénierie des technologies de l’information',
    soft_title: 'Qualités professionnelles',
    soft_1: 'Travail d’équipe : je répartis les tâches et je relis le code avec mes camarades.',
    soft_2: 'Résolution de problèmes : je débogue étape par étape jusqu’à isoler la cause.',
    soft_3: 'Apprentissage continu : je documente ce que j’apprends dans chaque projet.',
    skills_title: 'Compétences et langues', focus_title: 'Domaine principal',
    focus_p: 'Développement web front-end : HTML5 sémantique, CSS moderne (Flexbox et Grid) et JavaScript.',
    langs_title: 'Langues', lang_1: 'Espagnol : langue maternelle', lang_2: 'Anglais : niveau B1', lang_3: 'Français : niveau A1',
    projects_title: 'Projets',
    p1_title: 'Application mobile pour étudiants avec codes QR',
    p1_desc: 'Application Android avec navigation par onglets, lecteur de codes QR et stockage local des données.',
    p2_title: 'Portfolio web responsive',
    p2_desc: 'Ce site : conception adaptative, trois langues et mode clair ou sombre, sans bibliothèque externe.',
    demo: 'Démo', repo: 'Dépôt',
    certs_title: 'Certificats et distinctions',
    cert1: 'Nom du certificat 1 (établissement, année)', cert1_alt: 'Image du certificat 1',
    cert2: 'Nom du certificat 2 (établissement, année)', cert2_alt: 'Image du certificat 2',
    contact_title: 'Contact', contact_p: 'Écrivez-moi pour collaborer ou poser des questions sur mes projets.',
    email_label: 'E-mail', phone_label: 'Téléphone'
  }
};

const root = document.documentElement;
const $ = (s) => document.querySelector(s);
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
};

/* ===== Idioma ===== */
function setLang(lang) {
  const dict = I18N[lang] || I18N.es;
  root.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = dict[el.dataset.i18nAlt]; });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', dict[el.dataset.i18nAria]); });
  $('#lang').value = lang;
  store.set('lang', lang);
}
$('#lang').addEventListener('change', (e) => setLang(e.target.value));
const browserLang = (navigator.language || 'es').slice(0, 2);
setLang(store.get('lang') || (I18N[browserLang] ? browserLang : 'es'));

/* ===== Tema claro / oscuro ===== */
const themeBtn = $('#themeBtn');
const syncTheme = () => themeBtn.setAttribute('aria-pressed', root.dataset.theme === 'dark');
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', root.dataset.theme);
  syncTheme();
});
syncTheme();

/* ===== Menú móvil ===== */
const sidebar = $('#sidebar');
const menuBtn = $('#menuBtn');
function toggleMenu(open) {
  sidebar.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => toggleMenu(!sidebar.classList.contains('open')));
sidebar.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleMenu(false); });

/* ===== Resaltar la sección visible en el menú ===== */
const links = [...document.querySelectorAll('.menu a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

$('#year').textContent = new Date().getFullYear();
