/* ═══════════════════════════════════════════════
   CLEFS v4 — script.js partagé
   ═══════════════════════════════════════════════ */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navigation : ombre au défilement ─────── */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Menu mobile ──────────────────────────── */
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  if (burger && mobileNav) {
    const setOpen = open => {
      mobileNav.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  /* ── Apparition au défilement ─────────────── */
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('in'));
  }

  /* ── Formulaire ───────────────────────────── */
  const form = document.getElementById('contactForm');
  if (form) initContactForm(form);
});

/* ═══════════════════════════════════════════════
   Formulaire de contact — envoi via Web3Forms
   (voir docs/produit/decisions.md D-006)
   ═══════════════════════════════════════════════ */
const WEB3FORMS_ACCESS_KEY = '97523f00-359d-4dd6-9881-4a51d9b8eec4';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const OBJET_LABELS = {
  devis: 'Demande de devis',
  aide: "Demande d'aide solidaire",
  benevole: 'Devenir bénévole',
  partenariat: 'Proposition de partenariat',
  don: 'Don & soutien',
  autre: 'Autre',
};

const SERVICE_PRESETS = {
  debarras: 'Débarras', demenagement: 'Déménagement', nettoyage: 'Nettoyage', travaux: 'Petits travaux',
};

function initContactForm(form) {
  const subject = form.querySelector('#subject');
  const service = form.querySelector('#service');
  const btn = form.querySelector('.form-submit');
  const btnHTML = btn.innerHTML;
  const errorBox = document.getElementById('formError');
  const success = document.getElementById('formSuccess');
  const conditional = form.querySelectorAll('[data-show-for]');
  const intents = document.querySelectorAll('.intent [data-objet]');

  const sync = () => {
    conditional.forEach(group => {
      const show = group.dataset.showFor.split(' ').includes(subject.value);
      group.hidden = !show;
      group.querySelectorAll('input, select').forEach(f => { f.required = show; if (!show) clearFieldError(f); });
    });
    intents.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.objet === subject.value)));
  };
  subject.addEventListener('change', sync);
  intents.forEach(b => b.addEventListener('click', () => { subject.value = b.dataset.objet; clearFieldError(subject); sync(); }));

  /* Pré-remplissage via l'URL : contact.html?objet=devis&service=nettoyage */
  const params = new URLSearchParams(location.search);
  const preset = params.get('objet');
  if (preset && OBJET_LABELS[preset]) subject.value = preset;
  const svc = SERVICE_PRESETS[params.get('service')];
  if (svc && service) { subject.value = subject.value || 'devis'; service.value = svc; }
  sync();

  form.addEventListener('input', e => clearFieldError(e.target));
  form.addEventListener('change', e => clearFieldError(e.target));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    errorBox.hidden = true;
    if (!validateForm(form)) return;

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) { showSuccess(); return; }   // piège anti-spam
    delete data.botcheck;

    const objet = OBJET_LABELS[data.objet] || data.objet;
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `[Site CLEFS] ${objet} — ${data.firstName} ${data.lastName}`,
      from_name: 'Site CLEFS',
      replyto: data.email,
      'Prénom': data.firstName,
      'Nom': data.lastName,
      'E-mail': data.email,
      'Téléphone': data.phone || '—',
      'Objet': objet,
      ...(data.service && { 'Type de service': data.service }),
      ...(data.commune && { 'Commune': data.commune }),
      'Message': data.message,
      'Consentement RGPD': 'Oui',
    };

    setSending(true);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`);
      showSuccess();
    } catch (err) {
      console.error('Envoi du formulaire impossible :', err);
      setSending(false);
      errorBox.hidden = false;
      errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  function setSending(sending) {
    btn.disabled = sending;
    btn.style.opacity = sending ? '.75' : '';
    btn.innerHTML = sending ? 'Envoi en cours…' : btnHTML;
  }
  function showSuccess() {
    form.hidden = true;
    document.querySelector('.intent')?.setAttribute('hidden', '');
    success.style.display = 'block';
    success.setAttribute('tabindex', '-1');
    success.focus();
  }
}

function validateForm(form) {
  let firstInvalid = null;
  form.querySelectorAll('input, select, textarea').forEach(field => {
    if (field.name === 'botcheck' || field.closest('[hidden]')) return;
    clearFieldError(field);
    const msg = fieldErrorMessage(field);
    if (msg) { setFieldError(field, msg); if (!firstInvalid) firstInvalid = field; }
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

function fieldErrorMessage(field) {
  const v = field.type === 'checkbox' ? field.checked : field.value.trim();
  if (field.required && !v) {
    if (field.type === 'checkbox') return 'Merci de cocher cette case pour pouvoir envoyer votre message.';
    if (field.tagName === 'SELECT') return 'Merci de faire un choix.';
    return 'Ce champ est obligatoire.';
  }
  if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Adresse e-mail invalide (exemple : nom@domaine.fr).';
  return '';
}

function setFieldError(field, msg) {
  const id = `${field.id}-error`;
  const p = document.createElement('p');
  p.className = 'field-error'; p.id = id; p.textContent = msg;
  field.closest('.form-group').appendChild(p);
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', id);
}

function clearFieldError(field) {
  if (!field || !field.id) return;
  document.getElementById(`${field.id}-error`)?.remove();
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
}
