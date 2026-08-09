/* taches.js — Gestionnaire de tâches avec tableau de bord de statistiques */

// ---------- État ----------
let taches = [
  { id: 1, titre: "Réviser map/filter/reduce", priorite: "haute", terminee: false },
  { id: 2, titre: "Finir le catalogue produits", priorite: "moyenne", terminee: true },
  { id: 3, titre: "Préparer README", priorite: "basse", terminee: false },
];
let filtreActif = "toutes";

// ---------- Générateur d'identifiant unique ----------
function genererId() {
  return taches.length > 0 ? Math.max(...taches.map((t) => t.id)) + 1 : 1;
}

// ---------- Opérations sur les tâches ----------
function ajouterTache(titre, priorite) {
  taches.push({ id: genererId(), titre, priorite, terminee: false });
  render();
}

function supprimerTache(id) {
  taches = taches.filter((t) => t.id !== id);
  render();
}

function basculerTermine(id) {
  taches = taches.map((t) => (t.id === id ? { ...t, terminee: !t.terminee } : t));
  render();
}

function filtrerTaches(statut) {
  if (statut === "en_cours") return taches.filter((t) => !t.terminee);
  if (statut === "terminees") return taches.filter((t) => t.terminee);
  return taches;
}

// ---------- Statistiques (map/filter/reduce) ----------
function calculerStatistiques() {
  const total = taches.length;
  const terminees = taches.filter((t) => t.terminee).length;
  const taux = total === 0 ? 0 : Math.round((terminees / total) * 100);
  return { total, terminees, taux };
}

// ---------- Affichage ----------
function render() {
  const liste = document.getElementById("liste-taches");
  const tachesAffichees = filtrerTaches(filtreActif);

  liste.innerHTML = tachesAffichees
    .map(
      (t) => `
      <li class="tache priorite-${t.priorite} ${t.terminee ? "terminee" : ""}">
        <span class="tache__titre">${t.titre}</span>
        <div class="tache__actions">
          <button data-action="terminer" data-id="${t.id}" title="Marquer terminé"><i class="fas fa-check-circle"></i></button>
          <button data-action="supprimer" data-id="${t.id}" title="Supprimer"><i class="fas fa-trash"></i></button>
        </div>
      </li>
    `
    )
    .join("");

  const stats = calculerStatistiques();
  document.getElementById("kpi-total").textContent = stats.total;
  document.getElementById("kpi-terminees").textContent = stats.terminees;
  document.getElementById("kpi-taux").textContent = stats.taux + "%";
  document.getElementById("barre-remplissage").style.width = stats.taux + "%";
}

// ---------- Événements ----------
document.getElementById("form-ajout").addEventListener("submit", (e) => {
  e.preventDefault();
  const titreInput = document.getElementById("titre-tache");
  const prioriteInput = document.getElementById("priorite-tache");
  if (!titreInput.value.trim()) return;
  ajouterTache(titreInput.value.trim(), prioriteInput.value);
  titreInput.value = "";
});

document.getElementById("liste-taches").addEventListener("click", (e) => {
  const bouton = e.target.closest("button");
  if (!bouton) return;
  const id = Number(bouton.dataset.id);
  if (bouton.dataset.action === "supprimer") supprimerTache(id);
  if (bouton.dataset.action === "terminer") basculerTermine(id);
});

document.querySelectorAll(".btn-filtre-tache").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-filtre-tache").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filtreActif = btn.dataset.filtre;
    render();
  });
});

// ---------- Premier affichage ----------
render();
