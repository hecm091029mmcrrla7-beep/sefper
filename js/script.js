const paginaActual = window.location.pathname;


let nivelActual = 0;
let nivel1Aprobado = false;
let nivel2Aprobado = false;


// ================== VOZ ==================
function hablar(texto, idioma = "es-ES") {
  speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(texto);
  msg.lang = idioma;
  msg.rate = 0.9;
  speechSynthesis.speak(msg);
}


// ================== DATOS ==================
const niveles = {
  1: [
    {
      es: "¿Cómo se dice hola formal en inglés?",
      en: "How do you say a formal greeting?",
      opciones: ["Hi", "Hello", "Hey"],
      correcta: "Hello"
    },
    {
      es: "¿Cómo se dice uno en inglés?",
      en: "How do you say one?",
      opciones: ["Two", "One", "Three"],
      correcta: "One"
    },
    {
      es: "¿Cómo se dice lunes?",
      en: "How do you say Monday?",
      opciones: ["Sunday", "Monday", "Friday"],
      correcta: "Monday"
    },
    {
      es: "¿Cómo se dice gracias?",
      en: "How do you say thank you?",
      opciones: ["Please", "Sorry", "Thank you"],
      correcta: "Thank you"
    },
    {
      es: "¿Cómo se dice enero?",
      en: "How do you say January?",
      opciones: ["June", "January", "March"],
      correcta: "January"
    },
    {
      es: "¿Cómo se dice adiós?",
      en: "How do you say goodbye?",
      opciones: ["Goodbye", "Hello", "Welcome"],
      correcta: "Goodbye"
    },
    {
      es: "¿Cómo se dice dos?",
      en: "How do you say two?",
      opciones: ["Two", "Ten", "Four"],
      correcta: "Two"
    },
    {
      es: "¿Cómo se dice viernes?",
      en: "How do you say Friday?",
      opciones: ["Monday", "Saturday", "Friday"],
      correcta: "Friday"
    },
    {
      es: "¿Cómo se dice hola informal?",
      en: "How do you say an informal greeting?",
      opciones: ["Hello", "Good evening", "Hi"],
      correcta: "Hi"
    },
    {
      es: "¿Cómo se dice febrero?",
      en: "How do you say February?",
      opciones: ["February", "April", "August"],
      correcta: "February"
    }
  ],

  2: [
    {
      es: "Yo soy estudiante",
      en: "I am a student",
      opciones: ["I is student", "I am a student", "I are student"],
      correcta: "I am a student"
    },
    {
      es: "Ella es amable",
      en: "She is kind",
      opciones: ["She are kind", "She is kind", "She am kind"],
      correcta: "She is kind"
    },
    {
      es: "Nosotros somos amigos",
      en: "We are friends",
      opciones: ["We is friends", "We are friends", "We am friends"],
      correcta: "We are friends"
    },
    {
      es: "Él es alto",
      en: "He is tall",
      opciones: ["He are tall", "He is tall", "He am tall"],
      correcta: "He is tall"
    },
    {
      es: "Ellos son estudiantes",
      en: "They are students",
      opciones: ["They are students", "They is students", "They am students"],
      correcta: "They are students"
    },
    {
      es: "Casa grande",
      en: "Big house",
      opciones: ["House big", "Big house", "Big houses"],
      correcta: "Big house"
    },
    {
      es: "Libro rojo",
      en: "Red book",
      opciones: ["Book red", "Red book", "Reds book"],
      correcta: "Red book"
    },
    {
      es: "Perro pequeño",
      en: "Small dog",
      opciones: ["Dog small", "Small dog", "Smalls dog"],
      correcta: "Small dog"
    },
    {
      es: "Auto nuevo",
      en: "New car",
      opciones: ["Car new", "New car", "News car"],
      correcta: "New car"
    },
    {
      es: "Niña inteligente",
      en: "Smart girl",
      opciones: ["Girl smart", "Smart girl", "Smarts girl"],
      correcta: "Smart girl"
    }
  ],

  3: [
    {
      es: "Ella es alta y delgada",
      en: "She is tall and thin",
      opciones: ["She tall thin", "She is tall and thin", "She are tall"],
      correcta: "She is tall and thin"
    },
    {
      es: "Mi amigo es alto",
      en: "My friend is tall",
      opciones: ["My friend tall", "My friend is tall", "My tall friend"],
      correcta: "My friend is tall"
    },
    {
      es: "Tengo ojos cafés",
      en: "I have brown eyes",
      opciones: ["I has brown eyes", "I have brown eyes", "I am brown eyes"],
      correcta: "I have brown eyes"
    },
    {
      es: "La casa tiene cocina",
      en: "The house has a kitchen",
      opciones: ["House kitchen", "The house has a kitchen", "House has kitchen"],
      correcta: "The house has a kitchen"
    },
    {
      es: "La escuela tiene aulas",
      en: "The school has classrooms",
      opciones: ["School classrooms", "The school has classrooms", "School has class"],
      correcta: "The school has classrooms"
    },
    {
      es: "El salón es grande",
      en: "The classroom is big",
      opciones: ["The classroom big", "The classroom is big", "Classroom are big"],
      correcta: "The classroom is big"
    },
    {
      es: "Mi casa es bonita",
      en: "My house is beautiful",
      opciones: ["My house beautiful", "My house is beautiful", "My beautiful house is"],
      correcta: "My house is beautiful"
    },
    {
      es: "Soy estudiante",
      en: "I am a student",
      opciones: ["I student", "I am a student", "I are student"],
      correcta: "I am a student"
    },
    {
      es: "Ella es amable",
      en: "She is kind",
      opciones: ["She kind", "She is kind", "She are kind"],
      correcta: "She is kind"
    },
    {
      es: "La escuela es grande",
      en: "The school is big",
      opciones: ["The school big", "The school is big", "School is bigness"],
      correcta: "The school is big"
    }
  ]
};
// ================== CURSO NIVEL 1 ==================
const cursoBasico = {
  saludosFormales: [
    "Hello",
    "Good morning",
    "Good afternoon",
    "Good evening",
    "How are you?"
  ],
  saludosInformales: [
    "Hi",
    "Hey",
    "What's up?",
    "How's it going?"
  ],
  dias: [
    "Monday","Tuesday","Wednesday","Thursday",
    "Friday","Saturday","Sunday"
  ],
  meses: [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ],
  numeros: [
    "One","Two","Three","Four","Five",
    "Six","Seven","Eight","Nine","Ten"
  ],
  letras: [
    "A","B","C","D","E","F","G","H","I","J",
    "K","L","M","N","O","P","Q","R","S","T",
    "U","V","W","X","Y","Z"
  ]
};
function mostrarCursoNivel1() {
  const contenedor = document.getElementById("actividades");

  contenedor.innerHTML = `
    <h2 tabindex="0">Curso Nivel Básico</h2>

    <h3>Saludos formales</h3>
    <button onclick="hablar(cursoBasico.saludosFormales.join(', '), 'en-US')">
      🔊 Escuchar saludos formales
    </button>

    <h3>Saludos informales</h3>
    <button onclick="hablar(cursoBasico.saludosInformales.join(', '), 'en-US')">
      🔊 Escuchar saludos informales
    </button>

    <h3>Días</h3>
    <button onclick="hablar(cursoBasico.dias.join(', '), 'en-US')">
      🔊 Escuchar días
    </button>

    <h3>Meses</h3>
    <button onclick="hablar(cursoBasico.meses.join(', '), 'en-US')">
      🔊 Escuchar meses
    </button>

    <h3>Números</h3>
    <button onclick="hablar(cursoBasico.numeros.join(', '), 'en-US')">
      🔊 Escuchar números
    </button>

    <h3>Letras</h3>
    <button onclick="hablar(cursoBasico.letras.join(', '), 'en-US')">
      🔊 Escuchar letras
    </button>

    <br><br>
    <button onclick="iniciarEvaluacionNivel1()">
      ▶️ Comenzar evaluación
    </button>
  `;
}
function iniciarEvaluacionNivel1() {
  nivelActual = 1;
  preguntaActual = 0;
  puntaje = 0;
  mostrarPregunta();
}


// ================== LÓGICA ==================

function iniciarAudio() {
  const intro =
    "Bienvenido a English for Kids. Esta sección es para discapacidad visual. " +
    "Antes de cada evaluación tendras un breve curso que podrás análizar para poder avanzar." +
    "   " +
    "Despues del curso se mostrata la evaluación respondela conforme a lo que aprendiste." +
     "   " +
    "Primero escucharás la pregunta en español y después en inglés. " +
     "   " +
    "Responde tocando las opciones.";

  hablar(intro, "es-ES");
}

function cargarNivel(nivel) {

  if (nivel === 2 && !nivel1Aprobado) {
    hablar("Debes aprobar el nivel básico antes de continuar.", "es-ES");
    return;
  }

  if (nivel === 3 && !nivel2Aprobado) {
    hablar("Debes aprobar el nivel medio antes de continuar.", "es-ES");
    return;
  }

  nivelActual = nivel;
  preguntaActual = 0;
  puntaje = 0;

  document.getElementById("resultado").innerHTML = "";
  document.getElementById("diploma").classList.add("oculto");

  mostrarPregunta();
}


function mostrarPregunta() {
  const contenedor = document.getElementById("actividades");
  const p = niveles[nivelActual][preguntaActual];

  contenedor.innerHTML = `
    <h2 tabindex="0">Pregunta ${preguntaActual + 1} de 10</h2>

    <p tabindex="0"><strong>Español:</strong> ${p.es}</p>
    <p tabindex="0"><strong>English:</strong> ${p.en}</p>

    <button onclick="reproducirPregunta()">🔊 Escuchar pregunta</button>

    <div class="opciones">
      ${p.opciones
      .map(
        (op) => `
          <div>
            <button onclick="escucharOpcion('${op}')">🔊 Escuchar</button>
            <button onclick="evaluarRespuesta('${op}')">${op}</button>
          </div>
        `
      )
      .join("")}
    </div>
  `;
}
function finalizarExamen(puntajeTotal) {
  // guardar puntaje
  localStorage.setItem("puntajeExamen", puntajeTotal);

  // calcular calificación
  const calificacion = (puntajeTotal / 50) * 10;

  // SOLO si aprobó
  if (calificacion >= 8) {
    document.getElementById("btnCertificado").disabled = false;
  }
}



function reproducirPregunta() {
  const p = niveles[nivelActual][preguntaActual];
  hablar(p.es, "es-ES");
  setTimeout(() => hablar(p.en, "en-US"), 2500);
}

function escucharOpcion(texto) {
  hablar(texto, "en-US");
}


// ================== EVALUAR RESPUESTA ==================
function evaluarRespuesta(respuesta) {
  const correcta = niveles[nivelActual][preguntaActual].correcta;

  if (respuesta === correcta) {
    puntaje++;
    hablar("Respuesta correcta", "es-ES");
  } else {
    hablar("Respuesta incorrecta", "es-ES");
  }

  preguntaActual++;

  if (preguntaActual < niveles[nivelActual].length) {
    setTimeout(mostrarPregunta, 1500);
  } else {
    finalizarNivel();
  }
}

// ================== FINALIZAR NIVEL ==================
function finalizarNivel() {
  const totalPreguntas = niveles[nivelActual].length;
  const calificacionNivel = (puntaje / totalPreguntas) * 10;

  // Guardar puntaje por nivel
  localStorage.setItem(`puntajeNivel${nivelActual}`, puntaje);

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<h3 tabindex="0">Calificación Nivel ${nivelActual}: ${calificacionNivel.toFixed(1)}</h3>`;

  if (calificacionNivel >= 8) {
    hablar("Felicidades, aprobaste el nivel.", "es-ES");
    if (nivel === 1) {
  mostrarCursoNivel1();
  return;
}


    if (nivelActual === 1) nivel1Aprobado = true;
    if (nivelActual === 2) nivel2Aprobado = true;

    // Si es el nivel 3, calcular calificación final de los 3 niveles
    if (nivelActual === 3) {
      const totalPuntaje =
        Number(localStorage.getItem("puntajeNivel1") || 0) +
        Number(localStorage.getItem("puntajeNivel2") || 0) +
        Number(localStorage.getItem("puntajeNivel3") || 0);

      const calificacionFinal = (totalPuntaje / 30) * 10;

      const nombreUsuario =
        localStorage.getItem("nombreUsuario") || "Alumno";

      // Mostrar en el diploma
      const textoDiploma = document.getElementById("textoDiploma");
      if (textoDiploma) {
        textoDiploma.textContent =
          `Diploma ENGLISH4KIDS otorgado a ${nombreUsuario} con calificación final: ${calificacionFinal.toFixed(1)}`;
      }


      // Habilitar botón del diploma
      const btnCertificado = document.getElementById("btnCertificado");
      if (btnCertificado) {
        btnCertificado.disabled = calificacionFinal < 8;

        if (calificacionFinal >= 8) {
          btnCertificado.classList.remove("oculto");
        }
      }



      // Mostrar diploma
      const diploma = document.getElementById("diploma");
      if (diploma) diploma.classList.remove("oculto");
    }

  } else {
    hablar("No alcanzaste la calificación mínima. Intenta nuevamente.", "es-ES");
  }
}

function mostrarDiploma() {
  document.getElementById("diploma").classList.remove("oculto");
}