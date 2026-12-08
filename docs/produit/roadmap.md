# Roadmap — Site CLEFS

> Chaque fonctionnalité suit un **cycle de vie**. Une fonctionnalité ne passe pas en développement tant qu'elle n'est pas **Spécifiée** (fiche dans `fonctionnalites/`).
>
> Dernière mise à jour : 2026-12-07

## Cycle de vie d'une fonctionnalité

```
 Idée → Spécifiée → En cours → Livrée → Mesurée → (Améliorée | Retirée)
```

| Statut | Signification |
|---|---|
| 💡 **Idée** | Besoin identifié, pas encore décrit |
| 📝 **Spécifiée** | Fiche rédigée : problème, public, critères d'acceptation |
| 🔨 **En cours** | En développement (local) |
| ✅ **Livrée** | En production |
| 📊 **Mesurée** | On sait si elle atteint son objectif |
| 🗑️ **Retirée** | Supprimée volontairement (raison notée dans `decisions.md`) |

---

## Existant (état au 2026-12-07)

| Fonctionnalité | Statut | Remarque |
|---|---|---|
| 6 pages vitrine (Accueil, À propos, Missions, Engagements, Impact, Contact) | ✅ Livrée | Messages à aligner sur la vision (modèle mixte) |
| Navigation + menu mobile | ✅ Livrée | Dupliquée dans les 6 pages |
| Animations au défilement | ✅ Livrée | |
| FAQ en accordéon | ✅ Livrée | Contenu à revoir (mentions « bénévole », RGPD) |
| Formulaire de contact | ⚠️ **Factice** | Simule l'envoi : **aucune demande n'est reçue** |
| Bouton « Faire un don » | ⚠️ **Factice** | Renvoie vers le formulaire |
| Compteurs d'impact animés | 🗑️ Annoncés mais absents | Mentionnés dans le README, jamais codés |

---

## Priorité 1 — Rendre le site honnête et conforme

| Fonctionnalité | Statut | Pourquoi |
|---|---|---|
| Formulaire de contact réellement fonctionnel | 🔨 En cours — [fiche](fonctionnalites/formulaire-contact.md) | Les demandes sont perdues aujourd'hui |
| Mentions légales | 💡 Idée | Obligatoire en France |
| Politique de confidentialité + consentement formulaire | 💡 Idée | Obligatoire (RGPD) ; la FAQ l'affirme déjà |

## Priorité 2 — Clarifier le message (objectif : faire connaître)

| Fonctionnalité | Statut | Pourquoi |
|---|---|---|
| Réécriture des textes selon le modèle mixte | 💡 Idée | Supprimer les incohérences « démarches / dossiers » |
| Bloc « Zone d'intervention : Loire » | 💡 Idée | Le visiteur doit savoir si CLEFS vient chez lui |
| Bloc « Devis gratuit » visible | 💡 Idée | Lever le frein du prix |
| Section « Comment fonctionne le modèle solidaire » | 💡 Idée | Rendre le modèle mixte compréhensible |
| Chiffres d'impact réels | 💡 Idée | Crédibilité auprès des partenaires — dépend des données de l'association |
| Partenaires nommés | 💡 Idée | Crédibilité — dépend de l'accord des partenaires |

## Priorité 3 — Qualité et visibilité

| Fonctionnalité | Statut | Pourquoi |
|---|---|---|
| Favicon + aperçus réseaux sociaux (Open Graph) | 💡 Idée | Image professionnelle lors des partages |
| `sitemap.xml` + `robots.txt` + données structurées (association locale) | 💡 Idée | Être trouvé sur Google dans la Loire |
| Optimisation des images (WebP) | 💡 Idée | Vitesse de chargement |
| Mesure d'audience (Vercel Web Analytics) | 💡 Idée | Pouvoir mesurer les indicateurs de la vision |
| Mutualisation navigation / pied de page | 💡 Idée | Éviter 6 copies à maintenir |

## Plus tard (à confirmer)

| Fonctionnalité | Statut | Pourquoi |
|---|---|---|
| Vrai moyen de don (ex. HelloAsso) | 💡 Idée | Dépend des reçus fiscaux et du choix d'outil |
| Page « Devenir bénévole » dédiée | 💡 Idée | Objectif secondaire n°2 |
| Galerie de réalisations (avant / après) | 💡 Idée | Preuves concrètes — dépend des photos disponibles |
