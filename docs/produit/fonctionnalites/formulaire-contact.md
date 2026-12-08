# Fonctionnalité — Formulaire de contact & demande de devis

| | |
|---|---|
| **Statut** | 🔨 En cours — code prêt en local ; manque la clé Web3Forms et la politique de confidentialité |
| **Priorité** | 1 — conformité |
| **Page** | `contact.html` |
| **Décisions liées** | D-003 (devis gratuit), D-005 (site statique) |
| **Dernière mise à jour** | 2026-12-07 |

---

## 1. Problème

Le formulaire actuel **simule** un envoi (`script.js`, `setTimeout` de 1,4 s puis message de succès). **Aucune donnée n'est transmise.** Les visiteurs pensent avoir été entendus et attendent une réponse « sous 48 h » qui ne viendra jamais.

C'est à la fois une **perte de demandes** et un **risque d'image** — contraire à l'objectif principal du site (crédibilité, D-004).

## 2. Objectif

Toute demande envoyée depuis le site **arrive réellement** dans la boîte mail de l'association, avec **les informations utiles pour établir un devis** ou orienter la personne, dans le respect du RGPD.

## 3. Publics concernés

| Public | Ce qu'il envoie |
|---|---|
| Particulier / professionnel | Demande de devis |
| Personne en difficulté | Demande d'aide (volet solidaire) |
| Futur bénévole | Candidature |
| Partenaire | Proposition de partenariat |
| Donateur | Question sur les dons |

## 4. Champs du formulaire

| Champ | Obligatoire | Nouveau ? | Raison |
|---|---|---|---|
| Prénom | ✅ | | |
| Nom | ✅ | | |
| E-mail | ✅ | | Réponse |
| Téléphone | ➖ | | Souvent indispensable pour un devis, laissé facultatif |
| **Objet** | ✅ | modifié | Voir liste ci-dessous |
| **Type de service** | Si objet = devis | 🆕 | Débarras / Déménagement / Nettoyage / Petits travaux / Plusieurs |
| **Commune** | Si objet = devis ou aide | 🆕 | Vérifier la zone Loire (D-002) et organiser l'intervention |
| Message | ✅ | | |
| **Consentement RGPD** | ✅ | 🆕 | Case à cocher + lien vers la politique de confidentialité |
| **Piège anti-spam** | — | 🆕 | Champ caché (« honeypot ») invisible pour les humains |

**Objets proposés :** Demande de devis · Demande d'aide solidaire · Devenir bénévole · Proposition de partenariat · Don & soutien · Autre.

## 5. Comportement attendu

1. **Validation** avant envoi : champs obligatoires, format e-mail ; messages d'erreur **sous le champ concerné**, lisibles par les lecteurs d'écran.
2. **Envoi réel** vers le service choisi (voir §7).
3. **Succès** : message de confirmation (seulement si le service a confirmé la réception).
4. **Échec** (réseau, service indisponible) : message clair + **alternative** (téléphone et e-mail de l'association). Le contenu saisi **n'est pas perdu**.
5. **Bouton bloqué** pendant l'envoi pour éviter les doublons.
6. **Pré-sélection de l'objet** via l'URL : les boutons « Je veux m'engager », « Faire un don », « Nous contacter » de la même page pré-remplissent l'objet correspondant.

## 6. Critères d'acceptation

- [ ] Une demande de test envoyée depuis le site **arrive dans la boîte mail** de l'association, avec tous les champs lisibles.
- [ ] Le message de succès **n'apparaît jamais** si l'envoi a échoué.
- [ ] Coupure réseau simulée → message d'erreur + coordonnées alternatives, saisie conservée.
- [ ] Envoi impossible sans la case de consentement cochée.
- [ ] Un envoi avec le champ piège rempli est rejeté silencieusement.
- [ ] Champs « Type de service » et « Commune » visibles uniquement quand ils sont utiles.
- [ ] Utilisable au clavier seul et sur mobile (375 px).
- [ ] Les liens « Je veux m'engager / Faire un don / Nous contacter » pré-sélectionnent le bon objet.
- [ ] Aucune clé secrète n'est présente dans le code source public.

## 7. Solution technique — choix à valider

Le site reste statique (D-005). Trois options gratuites :

| | **Web3Forms** ⭐ recommandé | Formspree | Fonction Vercel + Resend |
|---|---|---|---|
| Coût | Gratuit | Gratuit | Gratuit |
| Limite gratuite | ~250 envois / mois | ~50 envois / mois | ~3 000 e-mails / mois |
| Compte nécessaire | Non (clé reçue par e-mail) | Oui | Oui (Resend) |
| Code à écrire | Minimal | Minimal | Plus important (fonction serveur) |
| Conservation des messages | Non (transfert par e-mail) | Oui (tableau de bord) | Non |
| Nom de domaine requis | Non | Non | Oui, pour envoyer depuis l'adresse de l'association |
| Clé visible dans le code | Oui, conçu pour (clé publique) | Non | Non (variable Vercel) |

**Recommandation : Web3Forms.** Gratuit, sans compte, sans serveur, la limite suffit largement pour une association locale. On pourra migrer vers une fonction Vercel si le volume ou les besoins augmentent.

> Le prestataire reçoit les données des visiteurs : il doit être **cité dans la politique de confidentialité** (sous-traitant RGPD).

## 8. Dépendances / prérequis

- **Adresse e-mail de réception** de l'association (question ouverte de la vision).
- **Politique de confidentialité** (fonctionnalité séparée, priorité 1) — le lien de consentement doit pointer vers elle.
- Validation du choix technique (§7) → à consigner dans `decisions.md`.

## 9. Hors périmètre

- Envoi de pièces jointes (photos du lieu à débarrasser) — intéressant pour les devis, à envisager plus tard.
- Accusé de réception automatique envoyé au visiteur.
- Tableau de bord de suivi des demandes.

## 10. Mesure (après livraison)

- Nombre de demandes reçues par mois, par objet.
- Part des demandes hors Loire (zone mal comprise ?).
- Taux d'échec d'envoi signalé.
