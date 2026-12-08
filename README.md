# Site CLEFS — v4 (refonte)

Refonte complète du site v3 (`../site-clefs_v3`, laissé intact). Toujours **100 % statique** (HTML/CSS/JS, aucune dépendance npm — décision D-005).

## Lancer en local

```bash
node build.mjs     # génère les pages HTML à la racine depuis src/
node serve.mjs     # aperçu sur http://localhost:4173
```

## Structure

```
src/partials/   head, header, footer  → écrits une seule fois (fin des 6 copies de la nav)
src/pages/      contenu de chaque page (+ métadonnées en tête de fichier)
assets/         style.css, script.js, favicon.svg
images/         logos et visuels
*.html          pages générées — ne pas modifier à la main, modifier src/ puis relancer build.mjs
sitemap.xml, robots.txt  générés par build.mjs
```

## Ce qui change par rapport à la v3

**Design**
- Palette alignée sur le **logo** (bleu clé, vert feuille, ocre entraide) au lieu du seul vert sauge.
- Typographies Bricolage Grotesque (titres) + Figtree (texte), plus chaleureuses et lisibles.
- Code couleur par service (vert débarras, ocre déménagement, bleu nettoyage, pétrole travaux).
- Barre « panneton » 4 couleurs inspirée de la clé du logo, utilisée comme signature visuelle.
- Barre d'action fixe sur mobile (Appeler / Devis gratuit), bandeau téléphone + zone en haut.

**Fond (cf. docs/produit/roadmap.md)**
- Le **modèle mixte** est expliqué en 3 étapes dès l'accueil (prestations → réinvestissement → solidarité).
- **Loire (42)** et **devis gratuit** visibles partout ; bloc « zone d'intervention » avec communes.
- Arborescence resserrée : Accueil · Nos services · L'association (histoire + modèle + valeurs + charte + réseau) · S'engager (bénévolat, dons, partenariats) · Contact.
- Textes incohérents de la v3 supprimés (« dossiers », « reprendre confiance dans le système », bouton don factice…).
- Formulaire : raccourcis « Un devis / Une aide / M'engager », pré-remplissage du service depuis chaque page (`contact.html?service=nettoyage`). Envoi Web3Forms conservé.
- Pages **Mentions légales** et **Confidentialité** créées (le lien existait déjà en v3 mais menait à une page absente).
- SEO : titres/descriptions par page, Open Graph, données structurées, sitemap, robots, favicon.
- Accessibilité : lien d'évitement, focus visibles, FAQ en `<details>` natif, `prefers-reduced-motion` respecté.

## À compléter par l'association avant mise en ligne
- Mentions légales : adresse du siège, RNA, SIRET, directeur·rice de publication (repérés en orange `à compléter`).
- Durée de conservation des données (proposée : 3 ans).
- Valider la formulation du volet solidaire (« solution adaptée à vos moyens ») et les communes citées.
- Domaine final : variable `SITE_URL` dans `build.mjs`.
