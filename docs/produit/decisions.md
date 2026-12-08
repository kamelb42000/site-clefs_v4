# Journal des décisions — Site CLEFS

> Une entrée par décision structurante : **ce qui a été décidé, pourquoi, et ce que ça implique.** Les décisions ne s'effacent pas : si l'une est remplacée, on ajoute une nouvelle entrée qui la référence.

---

## D-001 — Modèle mixte (prestations + solidarité)
**Date :** 2026-12-07 · **Statut :** Adoptée

**Décision :** CLEFS est présentée comme une association à **modèle mixte** : des prestations sur devis pour tous, qui financent une aide solidaire pour les publics fragiles.

**Pourquoi :** C'est la réalité de l'association ; le site actuel mélange les deux sans les relier, ce qui brouille le message.

**Conséquences :** Réécrire les textes qui parlent de « dossiers », « démarches », « reprendre confiance dans le système » ; ajouter une explication du lien prestations → solidarité.

---

## D-002 — Zone d'intervention : département de la Loire
**Date :** 2026-12-07 · **Statut :** Adoptée

**Décision :** La zone affichée est **le département de la Loire (42)**.

**Conséquences :** Mentionner la zone sur l'accueil, la page Missions et le formulaire ; l'utiliser dans le référencement local.

---

## D-003 — Tarification : devis gratuit sur demande
**Date :** 2026-12-07 · **Statut :** Adoptée

**Décision :** Pas de grille de prix publique ; chaque intervention fait l'objet d'un **devis gratuit**.

**Conséquences :** Le formulaire de contact devient le canal principal de demande de devis ; il doit fonctionner réellement et recueillir les informations utiles au devis.

---

## D-004 — Objectif principal du site : faire connaître l'association
**Date :** 2026-12-07 · **Statut :** Adoptée

**Décision :** La priorité du site est la **notoriété et la crédibilité** (habitants, collectivités, partenaires). Demandes de devis, bénévolat et dons sont des objectifs secondaires, dans cet ordre.

**Conséquences :** Privilégier les preuves (chiffres réels, partenaires, réalisations) et un message clair, avant d'ajouter des fonctionnalités transactionnelles.

---

## D-005 — Rester sur un site statique
**Date :** 2026-12-07 · **Statut :** Adoptée

**Décision :** Le site reste en HTML/CSS/JS sans framework tant qu'aucun besoin ne l'impose.

**Pourquoi :** Le site est simple, rapide, gratuit à héberger sur Vercel, et facile à maintenir.

**Conséquences :** Pour le formulaire, utiliser un service externe ou une fonction serverless Vercel plutôt qu'un backend complet. Toute nouvelle dépendance doit faire l'objet d'une décision ici.

---

## D-006 — Envoi du formulaire via Web3Forms
**Date :** 2026-12-07 · **Statut :** Adoptée

**Décision :** Le formulaire de contact envoie les demandes via **Web3Forms** (`api.web3forms.com`), qui les transfère par e-mail à l'association.

**Pourquoi :** Gratuit (~250 envois/mois), sans compte ni serveur, compatible avec un site statique (D-005). Alternatives écartées : Formspree (limite ~50/mois), fonction Vercel + Resend (plus de code, nom de domaine nécessaire).

**Conséquences :**
- La clé d'accès Web3Forms est **publique par conception** et figure dans `script.js`.
- Web3Forms est un **sous-traitant RGPD** : à citer dans la politique de confidentialité.
- Réversible : si le volume ou les besoins augmentent, migrer vers une fonction Vercel sans changer le HTML du formulaire.
