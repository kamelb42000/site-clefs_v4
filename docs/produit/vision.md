# Vision produit — Site CLEFS

> Document vivant. À relire avant chaque développement, à mettre à jour à chaque décision structurante (voir [decisions.md](decisions.md)).
>
> Dernière mise à jour : 2026-12-07

---

## 1. L'association en une phrase

**CLEFS** (Conciergerie Locale d'Entraide et de Facilitation Solidaire) est une association loi 1901 qui intervient **dans tout le département de la Loire** pour du **débarras**, de l'**aide au déménagement**, du **nettoyage / remise en état** et des **petits travaux**, en donnant une **seconde vie aux objets** (réemploi, ressourceries, dons).

## 2. Modèle : mixte

CLEFS fonctionne sur un **modèle mixte** :

| Volet | Pour qui | Comment |
|---|---|---|
| **Prestations** | Particuliers, professionnels, propriétaires/locataires, bailleurs | Interventions sur **devis gratuit**, à prix accessibles |
| **Solidarité** | Personnes en situation de fragilité | Aide facilitée, rendue possible par les prestations, les dons et les bénévoles |

Les deux volets se renforcent : **les prestations financent la solidarité**, et la solidarité donne son sens et sa différence aux prestations.

> ⚠️ Ce modèle doit être **lisible en quelques secondes** sur le site. Aujourd'hui, le site oscille entre « prestataire de services » et « accompagnement social / démarches » sans expliquer le lien entre les deux.

## 3. Rôle du site

### Objectif principal : **faire connaître l'association**
Donner une image **crédible, sérieuse et chaleureuse** de CLEFS auprès :
- des **collectivités, bailleurs sociaux, structures sociales** (prescripteurs et partenaires) ;
- des **habitants de la Loire** qui ne connaissent pas encore l'association ;
- des **partenaires du réemploi** (ressourceries, associations solidaires).

### Objectifs secondaires (dans l'ordre)
1. **Recevoir des demandes de devis** — un visiteur convaincu doit pouvoir passer à l'action en moins d'une minute.
2. **Recruter des bénévoles.**
3. **Recevoir des dons.**

### Ce que le site n'est pas (pour l'instant)
- Pas un outil de réservation en ligne ni de paiement.
- Pas un espace membre / bénévole.
- Pas une boutique de réemploi.

## 4. Publics et ce qu'ils doivent trouver

| Public | Question qu'il se pose | Ce que le site doit lui donner |
|---|---|---|
| **Partenaire institutionnel** (mairie, bailleur, CCAS) | « Cette association est-elle sérieuse et fiable ? » | Statut, ancienneté, chiffres d'impact, références, zone, contact direct |
| **Particulier / pro** | « Peuvent-ils intervenir chez moi, pour quoi, à quel prix ? » | Services clairs, zone (Loire), devis gratuit, délais, formulaire qui fonctionne |
| **Personne en difficulté** | « Puis-je être aidé même si j'ai peu de moyens ? » | Explication simple du volet solidaire, contact rassurant |
| **Futur bénévole** | « Que ferais-je, combien de temps, comment commencer ? » | Missions concrètes, engagement attendu, démarche simple |
| **Donateur** | « À quoi sert mon don ? Est-il déductible ? » | Usage des dons, moyen de donner réel, info sur le reçu fiscal |

## 5. Principes de conception

1. **Clarté avant esthétique** — le design actuel est soigné ; la priorité est désormais un **message cohérent**.
2. **Preuves plutôt que promesses** — chiffres, photos de réalisations, partenaires nommés, plutôt que des formules générales.
3. **Honnêteté** — aucune fonctionnalité factice (ex. formulaire qui simule un envoi), aucune affirmation non vérifiable (ex. conformité RGPD sans politique de confidentialité).
4. **Ancrage local visible** — « Loire » et les villes couvertes doivent apparaître clairement.
5. **Simplicité technique** — rester sur un site statique tant qu'aucun besoin ne l'impose ; tout ajout de dépendance fait l'objet d'une décision.
6. **Accessible à tous** — lisible sur mobile, contrastes suffisants, navigation clavier, animations respectueuses (`prefers-reduced-motion`).

## 6. Indicateurs de réussite

| Indicateur | Comment le mesurer | Cible initiale |
|---|---|---|
| Demandes reçues via le formulaire | Boîte mail / service de formulaire | À définir après 1 mois de mesure |
| Prises de contact partenaires | Suivi manuel par l'association | À définir |
| Visites mensuelles | Vercel Web Analytics (gratuit) | À définir |
| Candidatures bénévoles | Formulaire (objet « Devenir bénévole ») | À définir |

## 7. Questions ouvertes

À trancher avec l'association avant ou pendant les prochains développements :

- [ ] **Statut** : date de création, numéro RNA / SIRET, siège social (nécessaires pour les mentions légales).
- [ ] **Volet solidaire** : qui y a droit (critères) ? Quel avantage concret (gratuité, tarif réduit) ?
- [ ] **Dons** : l'association est-elle habilitée à délivrer des **reçus fiscaux** ? Quel outil (HelloAsso, virement…) ?
- [ ] **Chiffres d'impact** réels : interventions réalisées, tonnes/objets réemployés, bénévoles, partenaires.
- [ ] **Partenaires** : peut-on les nommer et afficher leurs logos ?
- [ ] **Photos** de réalisations disponibles et droits d'utilisation.
- [ ] **Délais d'intervention** habituels et horaires de contact.
- [ ] **Destinataire des demandes** du formulaire (adresse e-mail réelle).
