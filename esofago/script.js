const stages = [
  { id: "tomografia", name: "Indicaciones para tomografía", subtitle: "Preparación para el turno de tomografía" },
  { id: "simulacion", name: "Turno de simulación o set-up", subtitle: "Información y preparación para la simulación" },
  { id: "tratamiento-diario", name: "Tratamiento diario", subtitle: "Indicaciones y recordatorios durante el tratamiento" }
];
const home = document.getElementById("home");
const detail = document.getElementById("detail");
const list = document.getElementById("stage-list");
const content = document.getElementById("detail-content");
const backButton = document.getElementById("back-button");

function renderList() {
  list.innerHTML = stages.map(stage => `
    <button class="stage-button" type="button" data-id="${stage.id}">
      <span class="stage-name">${stage.name}</span>
      <span class="stage-action">Consultar →</span>
    </button>`).join("");
  document.querySelectorAll(".stage-button").forEach(button => {
    button.addEventListener("click", () => showStage(button.dataset.id));
  });
}
function showStage(id, updateUrl = true) {
  const stage = stages.find(item => item.id === id);
  if (!stage) return;
  content.innerHTML = `
    <h2 class="detail-title">${stage.name}</h2>
    <p class="detail-subtitle">${stage.subtitle}</p>
    <article class="content-block">
      <p>La información correspondiente a esta etapa se encuentra en preparación.</p>
      <p>Por favor, consulte con el equipo tratante del Centro Oncológico de las Sierras ante cualquier duda.</p>
    </article>`;
  home.classList.remove("active");
  detail.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (updateUrl) history.pushState({ stage: id }, "", `#${id}`);
}
function showHome(updateUrl = true) {
  detail.classList.remove("active");
  home.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (updateUrl) history.pushState({}, "", window.location.pathname + window.location.search);
}
backButton.addEventListener("click", () => showHome());
window.addEventListener("popstate", () => {
  const id = window.location.hash.slice(1);
  if (id) showStage(id, false); else showHome(false);
});
renderList();
const initialId = window.location.hash.slice(1);
if (initialId && stages.some(item => item.id === initialId)) showStage(initialId, false);
