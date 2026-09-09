/*
  Contenido de la web.
  Para agregar una nueva patología, se agrega otro objeto dentro de `pathologies`.
*/

const pathologies = [
  {
    id: "vejiga",
    name: "Vejiga",
    icon: "🚻",
    sections: [
      {
        icon: "💧",
        title: "Vejiga vacía",
        paragraphs: [
          "Orinar lo más cerca posible del momento del estudio."
        ]
      },
      {
        icon: "🚽",
        title: "Recto vacío",
        paragraphs: [
          "Defecar en algún momento del día de la tomografía, antes de realizar el estudio.",
          "No requiere enema, sólo no acumular más de un día sin evacuar heces."
        ]
      },
      {
        icon: "✂️",
        title: "Rasurado",
        paragraphs: [
          "Rasurar de mitad de la pelvis hacia arriba."
        ]
      }
    ]
  },

  {
    id: "prostata",
    name: "Próstata",
    icon: "🧔",
    sections: [
      {
        icon: "💧",
        title: "Vejiga llena",
        paragraphs: [
          "Orinar 1 hora antes del estudio.",
          "30 minutos antes del estudio, tomar medio litro de agua.",
          "No volver a orinar antes del estudio."
        ]
      },
      {
        icon: "🚽",
        title: "Recto vacío",
        paragraphs: [
          "Defecar en algún momento del día de la tomografía, antes de realizar el estudio.",
          "No requiere enema, sólo no acumular más de un día sin evacuar heces."
        ]
      },
      {
        icon: "✂️",
        title: "Rasurado",
        paragraphs: [
          "Rasurar de base de pene hacia arriba."
        ]
      }
    ]
  },

  {
    id: "recto",
    name: "Recto",
    icon: "🔵",
    sections: [
      {
        icon: "💧",
        title: "Vejiga llena",
        paragraphs: [
          "Orinar 1 hora antes del estudio.",
          "30 minutos antes del estudio, tomar medio litro de agua.",
          "No volver a orinar antes del estudio."
        ]
      },
      {
        icon: "🚽",
        title: "Recto vacío",
        paragraphs: [
          "Defecar en algún momento del día de la tomografía, antes de realizar el estudio.",
          "No requiere enema, sólo no acumular más de un día sin evacuar heces."
        ]
      },
      {
        icon: "✂️",
        title: "Rasurado",
        paragraphs: [
          "Rasurar de mitad de la pelvis hacia arriba."
        ]
      }
    ]
  },

  {
    id: "utero",
    name: "Útero",
    icon: "🩺",
    sections: [
      {
        icon: "💧",
        title: "Vejiga llena",
        paragraphs: [
          "Orinar 1 hora antes del estudio.",
          "30 minutos antes del estudio, tomar medio litro de agua.",
          "No volver a orinar antes del estudio."
        ]
      },
      {
        icon: "🚽",
        title: "Recto vacío",
        paragraphs: [
          "Defecar en algún momento del día de la tomografía, antes de realizar el estudio.",
          "No requiere enema, sólo no acumular más de un día sin evacuar heces."
        ]
      },
      {
        icon: "✂️",
        title: "Rasurado",
        paragraphs: [
          "Rasurar de mitad de la pelvis hacia arriba."
        ]
      }
    ]
  }
];

const home = document.getElementById("home");
const detail = document.getElementById("detail");
const list = document.getElementById("pathology-list");
const content = document.getElementById("detail-content");
const backButton = document.getElementById("back-button");

function renderList() {
  list.innerHTML = pathologies.map(pathology => `
    <button class="pathology-button" type="button" data-id="${pathology.id}">
      <span class="pathology-icon" aria-hidden="true">${pathology.icon}</span>
      <span class="pathology-name">${pathology.name}</span>
      <span class="arrow" aria-hidden="true">›</span>
    </button>
  `).join("");

  document.querySelectorAll(".pathology-button").forEach(button => {
    button.addEventListener("click", () => showPathology(button.dataset.id));
  });
}

function showPathology(id, updateUrl = true) {
  const pathology = pathologies.find(item => item.id === id);
  if (!pathology) return;

  content.innerHTML = `
    <h2 class="detail-title">${pathology.name}</h2>
    <p class="detail-subtitle">Preparación para la TAC</p>
    <div class="notice">
      <strong>Antes de su TAC, asegúrese de cumplir las siguientes indicaciones.</strong>
    </div>
    ${pathology.sections.map(section => `
      <article class="instruction">
        <h3><span aria-hidden="true">${section.icon}</span><span>${section.title}</span></h3>
        ${section.paragraphs.map(text => `<p>${text}</p>`).join("")}
      </article>
    `).join("")}
  `;

  home.classList.remove("active");
  detail.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (updateUrl) history.pushState({ pathology: id }, "", `#${id}`);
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
  if (id) showPathology(id, false);
  else showHome(false);
});

renderList();

const initialId = window.location.hash.slice(1);
if (initialId && pathologies.some(item => item.id === initialId)) {
  showPathology(initialId, false);
}
