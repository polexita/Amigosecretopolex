// Obtener los elementos del DOM
const inputNombre = document.getElementById('nombre-participante');
const btnAnadir = document.getElementById('btn-anadir');
const listaParticipantes = document.getElementById('lista-participantes');
const btnSortear = document.getElementById('btn-sortear');
const resultadoSorteo = document.getElementById('resultado-sorteo');

// Array para guardar los nombres de los participantes
let participantes = [];

// Función para añadir un nombre a la lista
function anadirParticipante() {
    const nombre = inputNombre.value.trim();
    if (nombre !== '') {
        // Verificar si el nombre ya existe para evitar duplicados
        if (!participantes.includes(nombre)) {
            participantes.push(nombre);
            mostrarParticipantes();
            inputNombre.value = ''; // Limpiar el input
            inputNombre.focus(); // Devolver el foco al input
        } else {
            alert('¡Este nombre ya está en la lista!');
        }
    }
}

// Función para mostrar la lista de participantes en el HTML
function mostrarParticipantes() {
    listaParticipantes.innerHTML = ''; // Limpiar la lista antes de volver a mostrarla
    participantes.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        listaParticipantes.appendChild(li);
    });
}

// Función para realizar el sorteo
function sortearAmigoSecreto() {
    if (participantes.length < 2) {
        alert('Se necesitan al menos 2 participantes para realizar el sorteo.');
        return;
    }

    // Copiar el array y mezclarlo aleatoriamente
    const participantesMezclados = [...participantes];
    participantesMezclados.sort(() => Math.random() - 0.5);

    // Asignar el amigo secreto
    resultadoSorteo.innerHTML = ''; // Limpiar resultados anteriores
    for (let i = 0; i < participantes.length; i++) {
        const regalador = participantes[i];
        let regalado = participantesMezclados[i];

        // Evitar que una persona se regale a sí misma
        if (regalador === regalado) {
            // Si la última persona se regala a sí misma, se intercambia con la anterior
            if (i === participantes.length - 1) {
                [participantesMezclados[i], participantesMezclados[i-1]] = [participantesMezclados[i-1], participantesMezclados[i]];
            } else {
                // Si es cualquier otro, se intercambia con el siguiente
                [participantesMezclados[i], participantesMezclados[i+1]] = [participantesMezclados[i+1], participantesMezclados[i]];
            }
            regalado = participantesMezclados[i];
        }

        const p = document.createElement('p');
        p.textContent = `${regalador} le regala a ${regalado}`;
        resultadoSorteo.appendChild(p);
    }
}

// Asignar los eventos a los botones
btnAnadir.addEventListener('click', anadirParticipante);
btnSortear.addEventListener('click', sortearAmigoSecreto);

// Permitir añadir con la tecla "Enter"
inputNombre.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        anadirParticipante();
    }
});