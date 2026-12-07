/*
  Contenido de la página de Próstata.
  Cada etapa se muestra de manera independiente al seleccionarla.
*/

const stages = [
  {
    id: "tomografia",
    name: "Indicaciones para tomografía",
    subtitle: "Preparación para el turno de tomografía",
    intro: [
      "Si usted ya tuvo la primera consulta con su médico radioterapeuta, en la que le fue explicado el tratamiento, se realizó la firma de consentimientos y evacuó sus dudas, el próximo paso es el turno para tomografía.",
      "Esta tomografía es diferente a las de diagnóstico, ya que se utiliza para planificar el tratamiento radiante. Cuando nos encontremos en la sala del tomógrafo usted verá otro tipo de camilla con dispositivos “inmovilizadores” iguales a los que posee el centro de radioterapia. Estos dispositivos se utilizan para ubicar al paciente en una posición cómoda que pueda repetirse durante todos los días de tratamiento. Le haremos preguntas sobre las posiciones en las que fijamos los elementos, y confiamos en que nos avisará si algo lo/a incomoda en esta etapa."
    ],
    preparation: [
      "<strong>VEJIGA LLENA</strong> (orinar hasta 1 hora antes, y media hora antes del estudio tomar medio litro de agua. No volver a orinar antes del estudio).",
      "<strong>RECTO VACÍO</strong> (defecar en algún momento del día de la tomografía, antes de realizar el estudio). No requiere enema, sólo no acumular más de un día sin evacuar heces.",
      "<strong>RASURADO</strong> de base de pene hacia arriba."
    ],
    closing: ["Le pediremos que repita estas indicaciones en etapas posteriores del tratamiento."]
  },
  {
    id: "simulacion",
    name: "Turno de simulación o set-up",
    subtitle: "Información y preparación para la simulación",
    intro: [
      "Luego de realizar la tomografía y una vez que su tratamiento haya sido planificado, aprobado por su médico, y se hayan fabricado las protecciones necesarias para dar inicio, será contactado desde el centro de terapia radiante para coordinar un turno de simulación o set-up.",
      "La radiación en este tipo de tratamientos se administra de manera “fraccionada”, es por esto que –en etapa de tratamiento– usted acudirá todos los días al centro de terapia radiante. Para poder entregar la dosis diaria siempre en el mismo punto del cuerpo, se realiza un trabajo meticuloso para ubicar al paciente todos los días en la misma posición.",
      "En esto consiste el turno de simulación: se lo ubicará en la misma posición que en la tomografía, se corroborarán medidas y se lo ubicará en la posición de tratamiento. Una vez que nuestro equipo confirme el posicionamiento, se le volverán a hacer 3 tatuajes puntuales.",
      "El turno de simulación suele ser un poco más extenso que los turnos de tratamiento, pero es esencial para el correcto desarrollo del mismo. En esta etapa, puede colaborar con nosotros siguiendo las indicaciones de nuestro equipo, quienes le indicarán cuándo puede descansar o cambiar de posición libremente, y cuándo es necesario mantenerla."
    ],
    preparation: [
      "<strong>VEJIGA LLENA</strong> (orinar hasta 1 hora antes, y media hora antes del turno tomar medio litro de agua. No volver a orinar antes de la simulación).",
      "<strong>RECTO VACÍO</strong> (defecar en algún momento del día de simulación, antes de acudir al turno). No requiere enema, sólo no acumular más de un día sin evacuar heces.",
      "<strong>RASURADO</strong> de base de pene hacia arriba."
    ],
    closing: ["Son las mismas indicaciones que fueron solicitadas para la tomografía."]
  },
  {
    id: "tratamiento-diario",
    name: "Tratamiento diario",
    subtitle: "Indicaciones y recordatorios durante el tratamiento",
    intro: [
      "Como usted realizará tratamiento en la región de la próstata, debe acudir todos los días al turno de tratamiento con:"
    ],
    preparation: [
      "<strong>VEJIGA LLENA</strong> (orinar hasta 1 hora antes, y media hora antes del turno tomar medio litro de agua. No volver a orinar antes del tratamiento).",
      "<strong>RECTO VACÍO</strong> (en lo posible, defecar en algún momento del día del tratamiento, antes de acudir al turno). No requiere enema, sólo no acumular más de un día sin evacuar heces."
    ],
    reminderTitle: "Información importante durante el tratamiento",
    reminderIntro: "A modo de recordatorio y para que pueda consultar cuando quiera, a continuación se resume la información brindada por nuestro equipo luego de su turno de simulación:",
    reminders: [
      "Usted ingresa a una unidad de tratamientos en la cual se encontrará con pacientes que compartirán simultáneamente una modalidad terapéutica para el tratamiento de su enfermedad.",
      "Usted y su familia fueron informados acerca del tratamiento que se recibirá, como así de los efectos secundarios surgidos del mismo que se puedan presentar. Cuando usted considere necesario realizar alguna pregunta acerca del mismo, hágalo con nuestros técnicos o con su médico oncólogo, que con placer trataremos de ayudarlo/a. No se quede con dudas que lo/a puedan perjudicar en su proceder por falta de conocimiento o información.",
      "Procure estar atento/a a que los tatuajes de referencia sigan siendo visibles, ya que ayudan al equipo técnico a posicionarlo correctamente cada día.",
      "Se aconseja beber 2 ½ litros de líquido por día. Preferentemente agua.",
      "El tratamiento puede provocar ciertos signos y/o síntomas previsibles que son transitorios, como presencia de ardor al orinar, aumento de la frecuencia de las deposiciones (pudiendo aparecer diarrea o síntomas hemorroidales) y cansancio.",
      "La aparición de diarrea (líquida) debe ser comentada para su solución.",
      "Ante la aparición de cualquier signo en la piel que le llame la atención, comunicarlo de inmediato a fin de tratarla si es necesario.",
      "En caso de fiebre, debe comunicarlo a nuestros técnicos antes de realizar el tratamiento.",
      "Recuerde secarse correctamente el cuerpo luego de higienizarse, especialmente en la región inguinal.",
      "Para evitar descomposturas, se aconseja no ingerir: fritos, picantes, embutidos, comidas ricas en grasas, alcohol y chocolates."
    ],
    contact: [
      "Ante consultas o imprevistos con su turno, en el horario de asistencia institucional (8 a 17:30 hs) puede comunicarse a los siguientes números telefónicos:",
      "(249) 4449159 / (249) 4441781 / (249) 4429013.",
      "En caso de emergencia debe acudir a la guardia de su cobertura social o llamar a los servicios de emergencias <strong class=\"emergency-number\">(SAME – Línea 107)</strong> para su asistencia o traslado al centro de salud correspondiente."
    ],
    closing: ["Le agradecemos la colaboración de su parte, a fin de poder brindarle la mejor asistencia para el tratamiento de su enfermedad."]
  }
];

const home = document.getElementById("home");
const detail = document.getElementById("detail");
const list = document.getElementById("stage-list");
const content = document.getElementById("detail-content");
const backButton = document.getElementById("back-button");

function paragraphs(items = []) {
  return items.map(item => `<p>${item}</p>`).join("");
}

function renderList() {
  list.innerHTML = stages.map(stage => `
    <button class="stage-button" type="button" data-id="${stage.id}">
      <span class="stage-name">${stage.name}</span>
      <span class="stage-action">Consultar →</span>
    </button>
  `).join("");

  document.querySelectorAll(".stage-button").forEach(button => {
    button.addEventListener("click", () => showStage(button.dataset.id));
  });
}

function showStage(id, updateUrl = true) {
  const stage = stages.find(item => item.id === id);
  if (!stage) return;

  let html = `
    <h2 class="detail-title">${stage.name}</h2>
    <p class="detail-subtitle">${stage.subtitle}</p>
  `;

  if (stage.intro?.length) {
    html += `<article class="content-block">${paragraphs(stage.intro)}</article>`;
  }

  if (stage.preparation?.length) {
    html += `
      <section class="preparation">
        <h3>Indicaciones para acudir al turno</h3>
        <ul>${stage.preparation.map(item => `<li>${item}</li>`).join("")}</ul>
      </section>
    `;
  }

  if (stage.closing?.length) {
    html += `<article class="content-block">${paragraphs(stage.closing)}</article>`;
  }

  if (stage.reminders?.length) {
    html += `
      <article class="content-block">
        <h3>${stage.reminderTitle}</h3>
        <p>${stage.reminderIntro}</p>
        <ul class="content-list">${stage.reminders.map(item => `<li>${item}</li>`).join("")}</ul>
      </article>
    `;
  }

  if (stage.contact?.length) {
    html += `
      <article class="content-block">
        <h3>Consultas, imprevistos y emergencias</h3>
        <p>${stage.contact[0]}</p>
        <p class="contact-line">${stage.contact[1]}</p>
        <p>${stage.contact[2]}</p>
      </article>
    `;
  }

  content.innerHTML = html;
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
  if (id) showStage(id, false);
  else showHome(false);
});

renderList();
const initialId = window.location.hash.slice(1);
if (initialId && stages.some(item => item.id === initialId)) showStage(initialId, false);
