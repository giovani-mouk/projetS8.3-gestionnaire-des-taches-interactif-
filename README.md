# Gestionnaire de tâches

Tableau de bord de gestion de tâches : ajout, suppression, complétion, filtrage, et statistiques en temps réel.

## Fonctionnalités
- Ajouter une tâche (titre + priorité) via le formulaire
- Marquer une tâche comme terminée (bouton ✓)
- Supprimer une tâche (bouton trash)
- Filtrer : Toutes / En cours / Terminées
- Statistiques automatiques : total, terminées, taux de complétion (barre de progression CSS)

## Lancer le projet
Ouvrir `index.html` dans un navigateur (aucune dépendance).

## Capture du tableau de bord
_(à ajouter : capture d'écran du tableau de bord ici)_

## Fonctions JS principales
- `ajouterTache(titre, priorite)`
- `supprimerTache(id)`
- `basculerTermine(id)`
- `filtrerTaches(statut)`
- `calculerStatistiques()`
