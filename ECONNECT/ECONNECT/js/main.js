document.addEventListener("DOMContentLoaded", () => {
    // Inicializar datos de prueba
    inicializarDatosPrueba();
    
    // Inicializar cupones predeterminados si no existen
    inicializarCuponesPredeterminados();
    
    // Verificar si hay elementos de credenciales
    const credencialElements = document.querySelectorAll('.credencial-element');
    if (credencialElements.length > 0) {
        credencialElements.forEach(element => {
            element.style.display = 'none';
        });
    }

    // Verificar si hay una sesión activa
    const sesionActiva = localStorage.getItem('sesion_activa') === 'true';
    const usuarioActual = JSON.parse(localStorage.getItem('usuario_actual'));

    if (sesionActiva && usuarioActual) {
        // Ocultar secciones de autenticación
        document.querySelector('.intro-section').style.display = 'none';
        document.getElementById('auth-nav').style.display = 'none';
        document.getElementById('registro').style.display = 'none';
        document.getElementById('login').style.display = 'none';

        // Mostrar la aplicación
        mostrarApp(usuarioActual);
        
        // Actualizar UI para administrador
        actualizarUI();
        
        // Mostrar la sección de videos por defecto
        mostrarSeccion('videos');
    } else {
        // Mostrar secciones de autenticación
        document.querySelector('.intro-section').style.display = 'block';
        document.getElementById('auth-nav').style.display = 'flex';
        document.getElementById('registro').style.display = 'none';
        document.getElementById('login').style.display = 'none';
    }

    // Configurar el carrusel
    actualizarCarrusel();

    // Configurar la animación de estadísticas
    configurarAnimacionEstadisticas();

    cargarGrupos(); // Asegura que el select de grupos se llene al cargar la página
});

function configurarAnimacionEstadisticas() {
    // Verificar si estamos en la página de inicio
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;

    // Función para verificar si un elemento está visible en la pantalla
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Función para animar contadores
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');

        if (isElementInViewport(statsSection)) {
            statNumbers.forEach(statNumber => {
                const id = statNumber.id;
                let targetValue;

                // Valores objetivo para cada estadística
                switch (id) {
                    case 'plasticStat':
                        targetValue = 8.3;
                        break;
                    case 'airStat':
                        targetValue = 7;
                        break;
                    case 'waterStat':
                        targetValue = 80;
                        break;
                    case 'co2Stat':
                        targetValue = 36.8;
                        break;
                    default:
                        return;
                }

                // Si ya se ha animado, no volver a hacerlo
                if (statNumber.dataset.animated === 'true') return;

                // Marcar como animado
                statNumber.dataset.animated = 'true';

                // Animación de conteo
                let startValue = 0;
                const duration = 2000; // 2 segundos
                const startTime = performance.now();

                function updateCounter(timestamp) {
                    const elapsedTime = timestamp - startTime;
                    const progress = Math.min(elapsedTime / duration, 1);

                    // Función de easing para hacer la animación más natural
                    const easeOutQuad = t => t * (2 - t);
                    const easedProgress = easeOutQuad(progress);

                    // Calcular el valor actual
                    let currentValue = startValue + (targetValue - startValue) * easedProgress;

                    // Formatear según el tipo de estadística
                    if (id === 'waterStat') {
                        statNumber.textContent = Math.round(currentValue) + '%';
                    } else {
                        statNumber.textContent = currentValue.toFixed(1);
                    }

                    // Continuar la animación si no ha terminado
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);
            });
        }
    }

    // Verificar la visibilidad al cargar la página
    animateCounters();

    // Verificar la visibilidad al hacer scroll
    window.addEventListener('scroll', animateCounters);
}

function inicializarCuponesPredeterminados() {
    // Verificar si ya existen cupones
    const cupones = JSON.parse(localStorage.getItem('cupones') || '[]');

    // Si no hay cupones, crear algunos predeterminados
    if (cupones.length === 0) {
        const fechaHoy = new Date();

        // Crear fecha de expiración (3 meses después)
        const fechaExpiracion = new Date(fechaHoy);
        fechaExpiracion.setMonth(fechaExpiracion.getMonth() + 3);

        // Crear fecha de expiración más cercana (1 mes después)
        const fechaExpiracionCorta = new Date(fechaHoy);
        fechaExpiracionCorta.setMonth(fechaExpiracionCorta.getMonth() + 1);

        // Crear fecha de expiración más lejana (6 meses después)
        const fechaExpiracionLarga = new Date(fechaHoy);
        fechaExpiracionLarga.setMonth(fechaExpiracionLarga.getMonth() + 6);

        const cuponesPredeterminados = [{
            titulo: "20% de descuento en H&M",
            codigo: "ECO20HM",
            puntos: 150,
            expiracion: fechaExpiracion.toISOString().split('T')[0],
            tienda: "H&M"
        }, {
            titulo: "15% de descuento en Zara",
            codigo: "ECOZARA15",
            puntos: 120,
            expiracion: fechaExpiracionLarga.toISOString().split('T')[0],
            tienda: "Zara"
        }, {
            titulo: "10% en productos ecológicos de Walmart",
            codigo: "ECOWMT10",
            puntos: 80,
            expiracion: fechaExpiracionCorta.toISOString().split('T')[0],
            tienda: "Walmart"
        }, {
            titulo: "25% en productos sostenibles de Adidas",
            codigo: "ECOADI25",
            puntos: 200,
            expiracion: fechaExpiracionLarga.toISOString().split('T')[0],
            tienda: "Adidas"
        }, {
            titulo: "2x1 en productos orgánicos de Whole Foods",
            codigo: "ECOWF2X1",
            puntos: 180,
            expiracion: fechaExpiracion.toISOString().split('T')[0],
            tienda: "Whole Foods"
        }, {
            titulo: "30% en botellas reutilizables de Starbucks",
            codigo: "ECOSBUX30",
            puntos: 100,
            expiracion: fechaExpiracionCorta.toISOString().split('T')[0],
            tienda: "Starbucks"
        }, {
            titulo: "15% en productos de The Body Shop",
            codigo: "ECOTBS15",
            puntos: 120,
            expiracion: fechaExpiracion.toISOString().split('T')[0],
            tienda: "The Body Shop"
        }, {
            titulo: "50% en segunda prenda de Patagonia",
            codigo: "ECOPAT50",
            puntos: 250,
            expiracion: fechaExpiracionLarga.toISOString().split('T')[0],
            tienda: "Patagonia"
        }];

        localStorage.setItem('cupones', JSON.stringify(cuponesPredeterminados));
    }
}

function mostrarFormularioLogin() {
    document.querySelector('.intro-section').style.display = 'none';
    document.getElementById("registro").style.display = "none";
    document.getElementById("login").style.display = "block";
    document.getElementById("app").style.display = "none";
    document.getElementById("main-nav").style.display = "none";
    document.getElementById("mobile-nav").style.display = "none";
    document.getElementById("auth-nav").style.display = "flex";
}

function mostrarFormularioRegistro() {
    document.querySelector('.intro-section').style.display = 'none';
    document.getElementById("registro").style.display = "block";
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "none";
    document.getElementById("main-nav").style.display = "none";
    document.getElementById("mobile-nav").style.display = "none";
    document.getElementById("auth-nav").style.display = "flex";
}

function iniciarSesion() {
    const identificador = document.getElementById("identificador").value;
    const clave = document.getElementById("claveLogin").value;

    if (!identificador || !clave) {
        mostrarMensaje("Por favor, completa todos los campos", "error");
        return;
    }

    fetch('/api/alumnos/login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: identificador,
            password: clave
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error en la autenticación");
        }
        return response.json();
    })
    .then(data => {
        const usuario = data.usuario;
        // Actualizar último acceso
        usuario.ultimoAcceso = new Date().toISOString();
        localStorage.setItem("usuario_actual", JSON.stringify({...usuario, ultimoAcceso: new Date().toISOString()}));
        localStorage.setItem("sesion_activa", "true");

        // Actualizar también en la lista de usuarios
        /*
        const index = usuarios.findIndex(u => u.email === usuario.email);
        if (index !== -1) {
            usuarios[index].ultimoAcceso = usuario.ultimoAcceso;
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
        }
            */

        // Mostrar mensaje de éxito
        mostrarMensaje("¡Bienvenido de nuevo!", "success");

        // Ocultar secciones de autenticación
        document.querySelector('.intro-section').style.display = 'none';
        document.getElementById("auth-nav").style.display = "none";
        document.getElementById("registro").style.display = "none";
        document.getElementById("login").style.display = "none";

        // Mostrar la aplicación
        mostrarApp(usuario);

        // Mostrar bienvenida
        mostrarBienvenida('login', usuario.nombre);
    })
    .catch(error => {
        console.error("Error:", error);
        mostrarMensaje("Ocurrió un error al iniciar sesión", "error");
    });
}

function crearUsuario() {
    const email = document.getElementById("correo").value;
    const nombre = document.getElementById("nombre").value;
    const apellidoPaterno = document.getElementById("apellidoPaterno").value;
    const apellidoMaterno = document.getElementById("apellidoMaterno").value;
    const clave = document.getElementById("clave").value;
    const matricula = document.getElementById("matricula").value;
    const materia = document.getElementById("materia").value;
    const grado = document.getElementById("grado").value;

    // Validar que todos los campos estén llenos
    if (!email || !nombre || !apellidoPaterno || !apellidoMaterno || !clave || !matricula || !materia || !grado) {
        mostrarMensaje("Por favor, completa todos los campos", "error");
        return;
    }
    fetch('/api/alumnos/signup.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email,
            nombre,
            apellidoPaterno,
            apellidoMaterno,
            password: clave,
            matricula,
            materia,
            semestre: grado
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error en la creación del usuario");
        }
        return response.json();
    })
    .then(data => {
        // Iniciar sesión automáticamente
        const nuevoUsuario = {
            apellidoMaterno,
            apellidoPaterno,
            correo: email,
            desafiosMostrados: [],
            email,
            grado,
            materia,
            matricula,
            nivel: 0,
            nombre,
            puntos: 0,
            ultimoAcceso: new Date().toISOString(),
        }
        localStorage.setItem("usuario_actual", JSON.stringify(nuevoUsuario));
        localStorage.setItem("sesion_activa", "true");

        // Mostrar mensaje de éxito
        mostrarMensaje("¡Usuario creado exitosamente!", "success");
        mostrarConfeti();

        // Mostrar la aplicación
        mostrarApp(nuevoUsuario);

        // Mostrar bienvenida cada vez que se registra
        mostrarBienvenida('registro', nuevoUsuario.nombre);
    })
    .catch(error => {
        console.error("Error:", error);
        mostrarMensaje("Ocurrió un error al crear el usuario", "error");
    });
}

function mostrarApp(usuario) {
    document.querySelector('.intro-section').style.display = 'none';
    document.getElementById("auth-nav").style.display = "none";
    document.getElementById("registro").style.display = "none";
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";

    // Mostrar navegación según el dispositivo
    /*
    if (window.innerWidth <= 768) {
        document.getElementById("main-nav").style.display = "none";
        document.getElementById("mobile-nav").style.display = "flex";
    } else {
        document.getElementById("main-nav").style.display = "flex";
        document.getElementById("mobile-nav").style.display = "none";
    }
    */

    // Actualizar barra de progreso
    actualizarBarraProgreso(usuario);

    // Cargar estado de desafíos
    cargarEstadoDesafios(usuario);
}

function actualizarBarraProgreso(usuario) {
    const puntosActuales = usuario.puntos || 0;
    const puntosSiguienteNivel = 700; // Puntos necesarios para el siguiente nivel
    const porcentaje = Math.min((puntosActuales / puntosSiguienteNivel) * 100, 100);
    
    // Actualizar la barra de progreso
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = `${porcentaje}%`;
    }

    // Actualizar el texto de puntos
    const puntosTexto = document.querySelector('.progress-container p');
    if (puntosTexto) {
        puntosTexto.textContent = `${puntosActuales}/${puntosSiguienteNivel} puntos`;
    }

    // Actualizar el nivel
    const nivelBadge = document.getElementById('nivel-badge');
    if (nivelBadge) {
        nivelBadge.textContent = `Nivel ${usuario.nivel || 1}`;
    }
}

function cargarEstadoDesafios(usuario) {
    // Si el usuario tiene desafíos completados, actualizar la interfaz
    if (usuario && usuario.desafiosCompletados && Array.isArray(usuario.desafiosCompletados)) {
        usuario.desafiosCompletados.forEach(desafioId => {
            const desafioElement = document.getElementById(`completeTask${desafioId}`);
            if (desafioElement) {
                const cardElement = desafioElement.closest('.challenge-card');
                if (cardElement) {
                    // Marcar como completado visualmente
                    cardElement.classList.add('completed');

                    // Actualizar el estado del desafío
                    const statusElement = cardElement.querySelector('.challenge-status');
                    if (statusElement) {
                        if (statusElement.textContent.includes('/')) {
                            const partes = statusElement.textContent.split('/');
                            if (partes.length === 2) {
                                statusElement.textContent = `${partes[1]}/${partes[1]}`;
                            }
                        } else {
                            statusElement.textContent = 'Completado';
                        }
                    }

                    // Mostrar y actualizar el botón
                    desafioElement.style.display = 'block';
                    desafioElement.innerHTML = '<i class="fas fa-check-circle"></i> Completado';
                    desafioElement.disabled = true;
                }
            }
        });
    }

    // Cargar desafíos adicionales que el usuario ya ha desbloqueado
    cargarDesafiosDesbloqueados(usuario);
}

function cargarDesafiosDesbloqueados(usuario) {
    // Si el usuario no tiene la propiedad desafiosMostrados, inicializarla
    if (!usuario.desafiosMostrados) {
        usuario.desafiosMostrados = [1, 2, 3, 4, 5]; // Desafíos iniciales
        localStorage.setItem('usuario_actual', JSON.stringify(usuario));

        // Actualizar en lista de usuarios
        let usuarios = JSON.parse(localStorage.getItem('usuarios'));
        const index = usuarios.findIndex(u => u.email === usuario.email);
        if (index !== -1) {
            usuarios[index] = usuario;
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        }

        return; // No hay desafíos adicionales que cargar
    }

    // Filtrar solo los desafíos adicionales (no los iniciales 1-5)
    const desafiosAdicionales = usuario.desafiosMostrados.filter(id => id > 5);

    // Si no hay desafíos adicionales, salir
    if (desafiosAdicionales.length === 0) return;

    // Contenedor de desafíos
    const container = document.querySelector('.challenges-grid');

    // Para cada desafío adicional
    desafiosAdicionales.forEach(desafioId => {
                // Buscar en el banco de desafíos
                const desafio = bancoDeSafios.find(d => d.id === desafioId);
                if (!desafio) return; // Si no se encuentra, saltar

                // Verificar si el desafío ya está completado
                const completado = usuario.desafiosCompletados && usuario.desafiosCompletados.includes(desafioId);

                // Crear elemento HTML para el desafío
                const desafioHTML = `
            <div class="challenge-card ${completado ? 'completed' : ''}" data-difficulty="${desafio.dificultad}">
                <div class="challenge-header">
                    <h3 class="challenge-title">${desafio.titulo}</h3>
                    <span class="challenge-status">${completado ? (desafio.estado.includes('/') ? desafio.estado.split('/')[1] + '/' + desafio.estado.split('/')[1] : 'Completado') : desafio.estado}</span>
                </div>
                <div class="challenge-badges">
                    <span class="challenge-badge ${desafio.dificultad}">${desafio.dificultad === 'facil' ? 'Fácil' : desafio.dificultad === 'medio' ? 'Medio' : 'Difícil'}</span>
                    <span class="challenge-badge points">${desafio.puntos} puntos</span>
                </div>
                <p style="margin-bottom: 1rem; color: #64748b;">${desafio.descripcion}</p>
                ${!completado ? `
                <div class="file-upload">
                    <label class="file-upload-label" for="evidence${desafio.id}">
                        <i class="fas fa-cloud-upload-alt"></i>
                        Subir Evidencia
                    </label>
                    <input type="file" id="evidence${desafio.id}" onchange="subirEvidencia(${desafio.id})">
                </div>
                ` : ''}
                <button class="btn btn-primary complete-task-btn" id="completeTask${desafio.id}" 
                    style="display: ${completado ? 'block' : 'none'}; margin-top: 1rem; width: 100%;" 
                    onclick="completarDesafio(${desafio.id})" ${completado ? 'disabled' : ''}>
                    <i class="fas fa-check-circle"></i> ${completado ? 'Completado' : 'Marcar como Completado'}
                </button>
            </div>
        `;
        
        // Agregar al DOM
        const temp = document.createElement('div');
        temp.innerHTML = desafioHTML;
        container.appendChild(temp.firstElementChild);
    });
}

function mostrarSeccion(seccionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.dashboard-section').forEach(seccion => {
        seccion.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    document.getElementById(seccionId).classList.add('active');
    
    // Actualizar estado activo de los botones móviles
    document.querySelectorAll('.mobile-nav .nav-item').forEach(btn => {
        if (btn.textContent.trim().toLowerCase().includes(seccionId)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Actualizar estado activo de los botones de escritorio
    document.querySelectorAll('.desktop-nav .btn-primary').forEach(btn => {
        if (btn.textContent.trim().toLowerCase().includes(seccionId)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    if (seccionId === 'recompensas') {
        cargarCupones();
        // La visibilidad de las secciones de admin ahora es manejada por actualizarUI()
        actualizarUI();
    } else {
        // Asegurarse de que las secciones de admin estén ocultas si no estamos en recompensas
        const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
        const esAdmin = usuario && usuario.email === 'admin@econnect.com';
        if (!esAdmin) {
            const adminCupones = document.getElementById('admin-cupones');
            const adminReportes = document.getElementById('admin-reportes');
            const adminDesafios = document.getElementById('admin-desafios');
            if (adminCupones) adminCupones.style.display = 'none';
            if (adminReportes) adminReportes.style.display = 'none';
            if (adminDesafios) adminDesafios.style.display = 'none';
        }
    }
    
    // Inicializar funcionalidades específicas de videos
    if (seccionId === 'videos') {
        setTimeout(() => {
            inicializarSeccionVideos();
        }, 100);
    }
}

function subirEvidencia(desafioId) {
    const evidenciaInput = document.getElementById(`evidence${desafioId}`);
    const archivo = evidenciaInput.files[0];

    if (!archivo) {
        return;
    }

    alert(`¡Evidencia del Desafío ${desafioId} subida con éxito!`);
    
    // Obtener información del desafío
    const desafioElement = evidenciaInput.closest('.challenge-card');
    const dificultad = desafioElement ? desafioElement.dataset.difficulty : 'facil';
    
    // Calcular puntos y créditos según dificultad
    let puntos = 25;
    let creditos = 5;
    
    switch(dificultad) {
        case 'medio':
            puntos = 50;
            creditos = 10;
            break;
        case 'dificil':
            puntos = 100;
            creditos = 20;
            break;
    }
    
    // Actualizar puntos y créditos del usuario
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    usuario.puntos += puntos;
    usuario.creditos = (usuario.creditos || 0) + creditos;
    
    if (usuario.puntos >= 100) {
        usuario.nivel++;
        usuario.puntos -= 100;
    }
    
    localStorage.setItem('usuario_actual', JSON.stringify(usuario));
    
    // Actualizar interfaz
    document.getElementById('nivel-badge').textContent = `Nivel ${usuario.nivel}`;
    if (document.getElementById('user-credits')) {
        document.getElementById('user-credits').textContent = usuario.creditos;
    }
    
    // Actualizar en la lista de usuarios
    let usuarios = JSON.parse(localStorage.getItem('usuarios'));
    const index = usuarios.findIndex(u => u.email === usuario.email);
    if (index !== -1) {
        usuarios[index] = usuario;
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }
    
    // Mostrar el botón de marcar como completado
    const completeButton = document.getElementById(`completeTask${desafioId}`);
    if (completeButton) {
        completeButton.style.display = 'block';
        
        // Ocultar el selector de archivos después de subir la evidencia
        const fileUpload = desafioElement.querySelector('.file-upload');
        if (fileUpload) {
            fileUpload.style.display = 'none';
        }
        
        // Mostrar mensaje de evidencia subida
        const evidenciaMsg = document.createElement('div');
        evidenciaMsg.className = 'evidence-message';
        evidenciaMsg.innerHTML = `
            <div style="display: flex; align-items: center; margin: 1rem 0; color: var(--primary-color);">
                <i class="fas fa-check-circle" style="font-size: 1.2rem; margin-right: 0.5rem;"></i>
                <span>Evidencia subida: ${archivo.name}</span>
            </div>
        `;
        
        // Insertar el mensaje antes del botón de completar
        desafioElement.insertBefore(evidenciaMsg, completeButton);
    }
}

function completarDesafio(desafioId) {
    const usuarioActual = JSON.parse(localStorage.getItem("usuario_actual"));
    if (!usuarioActual) return;

    // Obtener el desafío completado
    const desafioCompletado = document.querySelector(`#completeTask${desafioId}`).closest('.challenge-card');
    const puntosDesafio = parseInt(desafioCompletado.querySelector('.challenge-badge.points').textContent);

    // Actualizar puntos del usuario
    usuarioActual.puntos = (usuarioActual.puntos || 0) + puntosDesafio;

    // Verificar si sube de nivel
    const nivelActual = usuarioActual.nivel || 1;
    const puntosSiguienteNivel = nivelActual * 700;
    
    if (usuarioActual.puntos >= puntosSiguienteNivel) {
        usuarioActual.nivel = nivelActual + 1;
        mostrarMensaje(`¡Felicidades! Has subido al nivel ${usuarioActual.nivel}`, "success");
        mostrarConfeti();
    }

    // Agregar el desafío a la lista de completados
    if (!usuarioActual.desafiosCompletados) {
        usuarioActual.desafiosCompletados = [];
    }
    usuarioActual.desafiosCompletados.push(desafioId);

    // Actualizar el usuario en localStorage
    localStorage.setItem("usuario_actual", JSON.stringify(usuarioActual));

    // Actualizar la lista de usuarios
    let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const index = usuarios.findIndex(u => u.email === usuarioActual.email);
    if (index !== -1) {
        usuarios[index] = usuarioActual;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }

    // Actualizar la interfaz
    actualizarBarraProgreso(usuarioActual);
    mostrarMensaje("¡Desafío completado!", "success");

    // Ocultar el botón de completar
    document.getElementById(`completeTask${desafioId}`).style.display = "none";
}

// Banco de desafíos adicionales
const bancoDeSafios = [
    {
        id: 101,
        titulo: "Limpieza de Playa",
        descripcion: "Participa en una jornada de limpieza de playa o río en tu comunidad.",
        dificultad: "medio",
        puntos: 120,
        estado: "0/1"
    },
    {
        id: 102,
        titulo: "Huerto Urbano",
        descripcion: "Crea un pequeño huerto urbano en tu hogar con plantas comestibles.",
        dificultad: "facil",
        puntos: 80,
        estado: "0/1"
    },
    {
        id: 103,
        titulo: "Cero Plásticos",
        descripcion: "Evita el uso de plásticos de un solo uso durante una semana completa.",
        dificultad: "medio",
        puntos: 100,
        estado: "0/7 días"
    },
    {
        id: 104,
        titulo: "Taller Ecológico",
        descripcion: "Organiza un taller sobre reciclaje o sostenibilidad en tu comunidad.",
        dificultad: "dificil",
        puntos: 200,
        estado: "0/1"
    },
    {
        id: 105,
        titulo: "Compostaje",
        descripcion: "Implementa un sistema de compostaje para tus residuos orgánicos.",
        dificultad: "medio",
        puntos: 150,
        estado: "0/1"
    },
    {
        id: 106,
        titulo: "Transporte Cero Emisiones",
        descripcion: "Utiliza exclusivamente transporte sin emisiones (bicicleta, caminar) durante 5 días.",
        dificultad: "facil",
        puntos: 75,
        estado: "0/5 días"
    },
    {
        id: 107,
        titulo: "Ahorro Energético",
        descripcion: "Reduce tu consumo de energía eléctrica en un 15% durante un mes.",
        dificultad: "medio",
        puntos: 130,
        estado: "0/30 días"
    },
    {
        id: 108,
        titulo: "Reforestación",
        descripcion: "Participa en una campaña de reforestación o planta 3 árboles por tu cuenta.",
        dificultad: "dificil",
        puntos: 180,
        estado: "0/3"
    },
    {
        id: 109,
        titulo: "Educación Ambiental",
        descripcion: "Imparte una charla sobre medio ambiente en un colegio o centro comunitario.",
        dificultad: "dificil",
        puntos: 220,
        estado: "0/1"
    },
    {
        id: 110,
        titulo: "Consumo Local",
        descripcion: "Compra exclusivamente productos locales y de temporada durante 2 semanas.",
        dificultad: "medio",
        puntos: 140,
        estado: "0/14 días"
    }
];

// Función para agregar un nuevo desafío
function agregarNuevoDesafio() {
    // Verificar cuántos desafíos completados tiene el usuario
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    const desafiosCompletados = usuario.desafiosCompletados || [];
    
    // Obtener desafíos ya mostrados (incluyendo los iniciales 1-5)
    const desafiosMostrados = usuario.desafiosMostrados || [1, 2, 3, 4, 5];
    
    // Filtrar desafíos no mostrados aún
    const desafiosDisponibles = bancoDeSafios.filter(d => !desafiosMostrados.includes(d.id));
    
    // Si no hay más desafíos disponibles
    if (desafiosDisponibles.length === 0) {
        mostrarNotificacion("¡Has desbloqueado todos los desafíos disponibles! Pronto añadiremos más.");
        return;
    }
    
    // Seleccionar un desafío aleatorio
    const nuevoDesafio = desafiosDisponibles[Math.floor(Math.random() * desafiosDisponibles.length)];
    
    // Marcar como mostrado
    desafiosMostrados.push(nuevoDesafio.id);
    usuario.desafiosMostrados = desafiosMostrados;
    localStorage.setItem('usuario_actual', JSON.stringify(usuario));
    
    // Actualizar en lista de usuarios
    let usuarios = JSON.parse(localStorage.getItem('usuarios'));
    const index = usuarios.findIndex(u => u.email === usuario.email);
    if (index !== -1) {
        usuarios[index] = usuario;
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
    }
    
    // Crear elemento HTML para el nuevo desafío
    const desafioHTML = `
        <div class="challenge-card" data-difficulty="${nuevoDesafio.dificultad}">
            <div class="challenge-header">
                <h3 class="challenge-title">${nuevoDesafio.titulo}</h3>
                <span class="challenge-status">${nuevoDesafio.estado}</span>
            </div>
            <div class="challenge-badges">
                <span class="challenge-badge ${nuevoDesafio.dificultad}">${nuevoDesafio.dificultad === 'facil' ? 'Fácil' : nuevoDesafio.dificultad === 'medio' ? 'Medio' : 'Difícil'}</span>
                <span class="challenge-badge points">${nuevoDesafio.puntos} puntos</span>
            </div>
            <p style="margin-bottom: 1rem; color: #64748b;">${nuevoDesafio.descripcion}</p>
            <div class="file-upload">
                <label class="file-upload-label" for="evidence${nuevoDesafio.id}">
                    <i class="fas fa-cloud-upload-alt"></i>
                    Subir Evidencia
                </label>
                <input type="file" id="evidence${nuevoDesafio.id}" onchange="subirEvidencia(${nuevoDesafio.id})">
            </div>
            <button class="btn btn-primary complete-task-btn" id="completeTask${nuevoDesafio.id}" style="display: none; margin-top: 1rem; width: 100%;" onclick="completarDesafio(${nuevoDesafio.id})">
                <i class="fas fa-check-circle"></i> Marcar como Completado
            </button>
        </div>
    `;
    
    // Agregar el nuevo desafío al contenedor
    const container = document.querySelector('.challenges-grid');
    
    // Crear un elemento temporal para convertir la cadena HTML en un nodo DOM
    const temp = document.createElement('div');
    temp.innerHTML = desafioHTML;
    const nuevoDesafioElement = temp.firstElementChild;
    
    // Aplicar animación de entrada
    nuevoDesafioElement.style.opacity = '0';
    nuevoDesafioElement.style.transform = 'translateY(20px)';
    
    // Añadir al DOM
    container.appendChild(nuevoDesafioElement);
    
    // Mostrar notificación
    mostrarNotificacion(`¡Nuevo desafío desbloqueado: "${nuevoDesafio.titulo}"!`);
    
    // Animar entrada
    setTimeout(() => {
        nuevoDesafioElement.style.transition = 'all 0.5s ease';
        nuevoDesafioElement.style.opacity = '1';
        nuevoDesafioElement.style.transform = 'translateY(0)';
    }, 100);
}

function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.innerHTML = `
        <div style="position: fixed; bottom: 20px; right: 20px; background-color: var(--primary-color); color: white; 
                padding: 1rem; border-radius: var(--border-radius); box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); 
                z-index: 9999; max-width: 300px; animation: slideIn 0.3s ease;">
            <div style="display: flex; align-items: center;">
                <i class="fas fa-trophy" style="font-size: 1.5rem; margin-right: 0.75rem; color: #FFD700;"></i>
                <div>
                    ${mensaje}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(notificacion);
    
    // Eliminar después de 5 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 5000);
}

function mostrarConfeti() {
    // Crear elemento de confeti
    const confeti = document.createElement('div');
    confeti.className = 'confeti-container';
    confeti.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9998;
    `;
    
    // Crear 50 piezas de confeti
    for (let i = 0; i < 50; i++) {
        const pieza = document.createElement('div');
        const color = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'][Math.floor(Math.random() * 4)];
        const size = Math.random() * 10 + 5;
        const left = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 2;
        
        pieza.style.cssText = `
            position: absolute;
            top: -20px;
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            background-color: ${color};
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            animation: confeti ${duration}s ease-in forwards ${delay}s;
        `;
        
        confeti.appendChild(pieza);
    }
    
    document.body.appendChild(confeti);
    
    // Eliminar después de 5 segundos
    setTimeout(() => {
        document.body.removeChild(confeti);
    }, 5000);
}

function cerrarSesion() {
    if (confirm("¿Deseas cerrar sesión?")) {
        // Obtener usuario actual
        const usuarioActual = JSON.parse(localStorage.getItem("usuario_actual"));
        
        if (usuarioActual) {
            // Actualizar estado de sesión del usuario en la lista de usuarios
            let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
            const index = usuarios.findIndex(u => u.email === usuarioActual.email);
            if (index !== -1) {
                usuarios[index].sesionActiva = false;
                usuarios[index].ultimoAcceso = new Date().toISOString();
                localStorage.setItem("usuarios", JSON.stringify(usuarios));
            }
        }
        
        // Eliminar datos de sesión
        localStorage.removeItem("usuario_actual");
        localStorage.removeItem("sesion_activa");
        
        // Ocultar elementos de usuario autenticado
        document.getElementById("main-nav").style.display = "none";
        document.getElementById("mobile-nav").style.display = "none";
        document.getElementById("app").style.display = "none";
        
        // Mostrar elementos de inicio
        document.querySelector('.intro-section').style.display = 'block';
        document.getElementById("registro").style.display = "none";
        document.getElementById("login").style.display = "none";

        // Ajustar los botones de autenticación para móvil
        if (window.innerWidth <= 768) {
            const authNav = document.getElementById('auth-nav');
            authNav.style.flexDirection = 'row';
            authNav.style.justifyContent = 'flex-end';
            authNav.style.flex = '0 0 auto';
            
            // Aplicar estilos a los botones
            const buttons = authNav.querySelectorAll('.btn');
            buttons.forEach(btn => {
                const text = btn.querySelector('.btn-text');
                if (text) text.style.display = 'none';
                
                btn.style.width = '40px';
                btn.style.height = '40px';
                btn.style.padding = '0';
                btn.style.borderRadius = '50%';
                btn.style.minWidth = '40px';
            });
        }

        // Reiniciar el carrusel
        slideActual = 0;
        actualizarCarrusel();
        
        // Hacer scroll al inicio de la página
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function verPerfil() {
    const modal = document.getElementById("perfilModal");
    const usuarioActual = JSON.parse(localStorage.getItem("usuario_actual"));
    
    if (usuarioActual) {
        // Actualizar estadísticas
        document.getElementById("nivel-perfil").textContent = usuarioActual.nivel || 1;
        document.getElementById("puntos-perfil").textContent = usuarioActual.puntos || 0;
        document.getElementById("insignias-perfil").textContent = usuarioActual.insignias || 0;
        
        // Rellenar el formulario con los datos del usuario
        document.getElementById("perfilNombre").value = usuarioActual.nombreIndividual || usuarioActual.nombre.split(' ')[0] || '';
        document.getElementById("perfilApellidoPaterno").value = usuarioActual.apellidoPaterno || usuarioActual.nombre.split(' ')[1] || '';
        document.getElementById("perfilApellidoMaterno").value = usuarioActual.apellidoMaterno || usuarioActual.nombre.split(' ')[2] || '';
        document.getElementById("perfilEmail").value = usuarioActual.email;
        document.getElementById("perfilClave").value = "";
        
        // Cargar imagen de credencial si existe
        if (usuarioActual.credencial) {
            document.getElementById("credencialImage").src = usuarioActual.credencial;
            document.getElementById("credencialImage").style.display = "block";
            document.getElementById("uploadPlaceholder").style.display = "none";
            document.getElementById("removeCredencial").style.display = "inline-block";
        } else {
            document.getElementById("credencialImage").style.display = "none";
            document.getElementById("uploadPlaceholder").style.display = "flex";
            document.getElementById("removeCredencial").style.display = "none";
        }
        
        // Asegurar que el div de credencial sea clickeable
        document.getElementById("credencialPreview").onclick = function() {
            document.getElementById("credencialUpload").click();
        };
     
        // Mostrar el modal
        modal.style.display = "block";
    }
}

// Función para previsualizar la credencial antes de guardar
function previewCredencial(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    console.log("Archivo seleccionado:", file.name);
    
    // Verificar tipo de archivo
    if (!file.type.match('image.*')) {
        alert("Por favor, selecciona una imagen válida (JPG, PNG)");
        return;
    }
    
    // Verificar tamaño (máximo 2MB)
    if (file.size > 2 * 1024 * 1024) {
        alert("La imagen es demasiado grande. El tamaño máximo es 2MB.");
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        console.log("Imagen cargada correctamente");
        const img = document.getElementById("credencialImage");
        img.src = e.target.result;
        img.style.display = "block";
        
        document.getElementById("uploadPlaceholder").style.display = "none";
        document.getElementById("removeCredencial").style.display = "inline-block";
    };
    
    reader.onerror = function(error) {
        console.error("Error al leer el archivo:", error);
        alert("Ocurrió un error al cargar la imagen. Por favor, intenta de nuevo.");
    };
    
    reader.readAsDataURL(file);
}

// Función para eliminar la credencial
function eliminarCredencial() {
    if (confirm("¿Estás seguro de que deseas eliminar tu credencial?")) {
        document.getElementById("credencialImage").src = "";
        document.getElementById("credencialImage").style.display = "none";
        document.getElementById("uploadPlaceholder").style.display = "flex";
        document.getElementById("removeCredencial").style.display = "none";
        document.getElementById("credencialUpload").value = "";
    }
}

function cerrarModalPerfil() {
    document.getElementById("perfilModal").style.display = "none";
}

function actualizarPerfil(event) {
    event.preventDefault();
    
    const usuarioActual = JSON.parse(localStorage.getItem("usuario_actual"));
    const nombre = document.getElementById("perfilNombre").value;
    const apellidoPaterno = document.getElementById("perfilApellidoPaterno").value;
    const apellidoMaterno = document.getElementById("perfilApellidoMaterno").value;
    const nuevoEmail = document.getElementById("perfilEmail").value;
    const nuevaClave = document.getElementById("perfilClave").value;
    
    // Validar campos requeridos
    if (!nombre || !apellidoPaterno || !apellidoMaterno || !nuevoEmail) {
        mostrarMensaje("Por favor, completa todos los campos obligatorios", "error");
        return;
    }
    
    if (usuarioActual) {
        // Actualizar datos del usuario
        usuarioActual.nombre = `${nombre} ${apellidoPaterno} ${apellidoMaterno}`;
        usuarioActual.nombreIndividual = nombre;
        usuarioActual.apellidoPaterno = apellidoPaterno;
        usuarioActual.apellidoMaterno = apellidoMaterno;
        usuarioActual.email = nuevoEmail;
        
        // Actualizar contraseña solo si se proporciona una nueva
        if (nuevaClave.trim() !== "") {
            usuarioActual.clave = nuevaClave;
        }
        
        // Actualizar imagen de credencial
        const img = document.getElementById("credencialImage");
        if (img.style.display === "block") {
            usuarioActual.credencial = img.src;
        } else {
            // Si la imagen fue eliminada
            delete usuarioActual.credencial;
        }
        
        // Actualizar en localStorage
        localStorage.setItem("usuario_actual", JSON.stringify(usuarioActual));
        
        // Actualizar en la lista de usuarios
        const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
        const index = usuarios.findIndex(u => u.email === usuarioActual.email);
        if (index !== -1) {
            usuarios[index] = usuarioActual;
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
        }
        
        // Cerrar modal y mostrar mensaje
        cerrarModalPerfil();
        mostrarMensaje("Perfil actualizado correctamente", "success");
    }
}

// Cerrar modal al hacer clic fuera de él
window.onclick = function(event) {
    const modal = document.getElementById("perfilModal");
    if (event.target === modal) {
        cerrarModalPerfil();
    }
}

// Agregar listener para cambios de tamaño de ventana
/*
window.addEventListener('resize', function() {
    const usuarioActual = JSON.parse(localStorage.getItem("usuario_actual"));
    if (usuarioActual) {
        if (window.innerWidth <= 768) {
            document.getElementById("main-nav").style.display = "none";
            document.getElementById("mobile-nav").style.display = "flex";
        } else {
            document.getElementById("main-nav").style.display = "flex";
            document.getElementById("mobile-nav").style.display = "none";
        }
    }
});
*/

// Funciones para manejo de cupones
function cargarCupones() {
    const cupones = JSON.parse(localStorage.getItem('cupones') || '[]');
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    const container = document.getElementById('cupones-container');
    container.innerHTML = '';

    cupones.forEach(cupon => {
        const puedeReclamar = usuario.puntos >= cupon.puntos;
        const expirado = new Date(cupon.expiracion) < new Date();
        
        // Determinar clase CSS para la tienda
        let tiendaClase = '';
        let logoIcon = 'fa-tag';
        
        switch(cupon.tienda) {
            case 'H&M':
                tiendaClase = 'hm';
                logoIcon = 'fa-tshirt';
                break;
            case 'Zara':
                tiendaClase = 'zara';
                logoIcon = 'fa-tshirt';
                break;
            case 'Walmart':
                tiendaClase = 'walmart';
                logoIcon = 'fa-shopping-cart';
                break;
            case 'Adidas':
                tiendaClase = 'adidas';
                logoIcon = 'fa-running';
                break;
            case 'Whole Foods':
                tiendaClase = 'whole-foods';
                logoIcon = 'fa-apple-alt';
                break;
            case 'Starbucks':
                tiendaClase = 'starbucks';
                logoIcon = 'fa-coffee';
                break;
            case 'The Body Shop':
                tiendaClase = 'body-shop';
                logoIcon = 'fa-spa';
                break;
            case 'Patagonia':
                tiendaClase = 'patagonia';
                logoIcon = 'fa-mountain';
                break;
            default:
                logoIcon = 'fa-tag';
        }
        
        const cuponElement = document.createElement('div');
        cuponElement.className = `coupon-card ${tiendaClase}`;
        cuponElement.dataset.puntos = cupon.puntos;
        cuponElement.dataset.expiracion = cupon.expiracion;
        cuponElement.dataset.tienda = cupon.tienda || '';
        
        cuponElement.innerHTML = `
            <div class="coupon-store">
                <div class="store-logo">
                    <i class="fas ${logoIcon}"></i>
                </div>
                <div class="store-name">${cupon.tienda || 'Econnect'}</div>
            </div>
            <div class="coupon-header">
                <div class="coupon-title">${cupon.titulo}</div>
                <div class="coupon-points">${cupon.puntos} puntos</div>
            </div>
            <div class="coupon-code">${cupon.codigo}</div>
            <div class="coupon-footer">
                <div class="coupon-expiry">
                    <i class="fas fa-clock"></i>
                    Expira: ${new Date(cupon.expiracion).toLocaleDateString()}
                </div>
                <button class="coupon-claim" 
                        onclick="reclamarCupon('${cupon.codigo}')"
                        ${(!puedeReclamar || expirado) ? 'disabled' : ''}>
                    ${expirado ? 'Expirado' : puedeReclamar ? 'Reclamar' : 'Puntos insuficientes'}
                </button>
            </div>
        `;
        container.appendChild(cuponElement);
    });
}

function agregarCupon(event) {
    event.preventDefault();
    
    const cupon = {
        titulo: document.getElementById('cuponTitulo').value,
        codigo: document.getElementById('cuponCodigo').value,
        puntos: parseInt(document.getElementById('cuponPuntos').value),
        expiracion: document.getElementById('cuponExpiracion').value,
        tienda: document.getElementById('cuponTienda').value
    };

    let cupones = JSON.parse(localStorage.getItem('cupones') || '[]');
    cupones.push(cupon);
    localStorage.setItem('cupones', JSON.stringify(cupones));

    document.getElementById('formCupon').reset();
    cargarCupones();
    alert('Cupón agregado exitosamente');
}

function reclamarCupon(codigo) {
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    const cupones = JSON.parse(localStorage.getItem('cupones') || '[]');
    const cupon = cupones.find(c => c.codigo === codigo);

    if (cupon && usuario.puntos >= cupon.puntos) {
        usuario.puntos -= cupon.puntos;
        localStorage.setItem('usuario_actual', JSON.stringify(usuario));
        
        // Actualizar en la lista de usuarios
        let usuarios = JSON.parse(localStorage.getItem('usuarios'));
        const index = usuarios.findIndex(u => u.email === usuario.email);
        if (index !== -1) {
            usuarios[index] = usuario;
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        }

        alert(`¡Cupón reclamado exitosamente!\nCódigo: ${codigo}\nPuntos restantes: ${usuario.puntos}`);
        cargarCupones();
    }
}

// Funciones para el carrusel
let slideActual = 0;
const totalSlides = document.querySelectorAll('.carousel-item').length;

function moverCarrusel(direccion) {
    slideActual = (slideActual + direccion + totalSlides) % totalSlides;
    actualizarCarrusel();
}

function irASlide(index) {
    slideActual = index;
    actualizarCarrusel();
}

function actualizarCarrusel() {
    const carrusel = document.querySelector('.carousel-inner');
    carrusel.style.transform = `translateX(-${slideActual * 100}%)`;
    
    // Actualizar indicadores
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === slideActual);
    });
}

// Auto-avance del carrusel
setInterval(() => moverCarrusel(1), 5000);

// Script mejorado para ajustar los botones en móvil
document.addEventListener('DOMContentLoaded', function() {
    function adjustMobileLayout() {
        const headerContent = document.querySelector('.header-content');
        const authNav = document.getElementById('auth-nav');
        const usuarioActual = localStorage.getItem("usuario_actual");
        
        // Forzar el estilo correcto en móvil
        if (window.innerWidth <= 768) {
            headerContent.style.flexDirection = 'row';
            headerContent.style.justifyContent = 'space-between';
            headerContent.style.alignItems = 'center';
            
            // Si el usuario está autenticado, ocultar los botones de auth
            if (usuarioActual) {
                if (authNav) {
                    authNav.style.display = 'none';
                }
            }
            // Si no está autenticado, mostrar botones de auth
            else if (authNav) {
                authNav.style.display = 'flex';
                authNav.style.flexDirection = 'row';
                authNav.style.justifyContent = 'flex-end';
                authNav.style.flex = '0 0 auto';
                
                // Aplicar estilos a los botones
                const buttons = authNav.querySelectorAll('.btn');
                buttons.forEach(btn => {
                    const text = btn.querySelector('.btn-text');
                    if (text) text.style.display = 'none';
                    
                    btn.style.width = '40px';
                    btn.style.height = '40px';
                    btn.style.padding = '0';
                    btn.style.borderRadius = '50%';
                    btn.style.minWidth = '40px';
                });
            }
        }
    }
    
    // Ejecutar inmediatamente y en cada cambio de tamaño
    adjustMobileLayout();
    window.addEventListener('resize', adjustMobileLayout);
    
    // Como refuerzo, ejecutar después de un breve retraso para asegurar que los estilos se apliquen
    setTimeout(adjustMobileLayout, 100);
});

// Agregar texto de tooltip a los botones de icono
document.addEventListener('DOMContentLoaded', function() {
    const perfilBtn = document.getElementById('perfilBtn');
    const cerrarBtn = document.getElementById('cerrarBtn');
    
    if (perfilBtn) perfilBtn.setAttribute('data-tooltip', 'Mi Perfil');
    if (cerrarBtn) cerrarBtn.setAttribute('data-tooltip', 'Cerrar Sesión');
});

// Ajustar escala en dispositivos móviles
document.addEventListener('DOMContentLoaded', function() {
    function adjustMobileScale() {
        // Reducir el contenido para evitar zoom excesivo
        if (window.innerWidth <= 768) {
            const introSection = document.querySelector('.intro-section');
            const appDescription = document.querySelector('.app-description');
            
            if (introSection) introSection.style.fontSize = '0.95rem';
            if (appDescription) {
                appDescription.style.fontSize = '0.95rem';
                appDescription.style.width = '100%';
            }
        }
    }
    
    // Ejecutar al cargar y al cambiar tamaño
    adjustMobileScale();
    window.addEventListener('resize', adjustMobileScale);
});

// Funciones para la sección de desafíos y cupones
function filtrarDesafios() {
    const filtro = document.getElementById('filter-challenge').value;
    const desafios = document.querySelectorAll('.challenge-card');
    
    desafios.forEach(desafio => {
        if (filtro === 'todos' || desafio.dataset.difficulty === filtro) {
            desafio.style.display = 'block';
        } else {
            desafio.style.display = 'none';
        }
    });
}

// Funciones mejoradas para videos educativos
function abrirVideo(videoId, titulo, descripcion) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    const videoTitle = document.getElementById('videoTitle');
    const videoDescription = document.getElementById('videoDescription');
    
    // Configurar el iframe con el video
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&showinfo=0`;
    
    // Actualizar título y descripción
    videoTitle.textContent = titulo;
    videoDescription.textContent = descripcion;
    
    // Mostrar el modal con animación
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    
    // Animar la aparición del modal
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Prevenir scroll en el body
    document.body.style.overflow = 'hidden';
    
    // Registrar el video visto
    registrarVideoVisto(videoId, titulo);
}

function cerrarVideo() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoIframe');
    
    // Animar la desaparición del modal
    modal.style.opacity = '0';
    
    setTimeout(() => {
        // Detener el video
        iframe.src = '';
        
        // Ocultar el modal
        modal.style.display = 'none';
        
        // Restaurar scroll en el body
        document.body.style.overflow = 'auto';
    }, 300);
}

function filtrarVideos(categoria) {
    const videos = document.querySelectorAll('.video-card');
    const filtros = document.querySelectorAll('.video-filter');
    
    // Actualizar botones de filtro
    filtros.forEach(filtro => {
        const filtroText = filtro.textContent.toLowerCase().trim();
        const categoriaLower = categoria.toLowerCase();
        
        if (filtroText === 'todos' && categoria === 'todos') {
            filtro.classList.add('active');
        } else if (filtroText === categoriaLower) {
            filtro.classList.add('active');
        } else {
            filtro.classList.remove('active');
        }
    });
    
    // Filtrar videos con animación
    videos.forEach((video, index) => {
        const videoCategoria = video.dataset.category;
        
        if (categoria === 'todos' || videoCategoria === categoria) {
            video.style.display = 'block';
            // Animar la aparición
            setTimeout(() => {
                video.style.opacity = '1';
                video.style.transform = 'translateY(0)';
            }, index * 100);
        } else {
            video.style.opacity = '0';
            video.style.transform = 'translateY(20px)';
            setTimeout(() => {
                video.style.display = 'none';
            }, 300);
        }
    });
    
    // Mostrar mensaje si no hay videos en la categoría
    const videosVisibles = document.querySelectorAll('.video-card[style*="display: block"]');
    if (videosVisibles.length === 0 && categoria !== 'todos') {
        mostrarMensajeNoVideos(categoria);
    }
}

function mostrarMensajeNoVideos(categoria) {
    const videosGrid = document.querySelector('.videos-grid');
    const mensajeExistente = document.querySelector('.no-videos-message');
    
    if (mensajeExistente) {
        mensajeExistente.remove();
    }
    
    const mensaje = document.createElement('div');
    mensaje.className = 'no-videos-message';
    mensaje.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: #64748b; grid-column: 1 / -1;">
            <i class="fas fa-video-slash" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
            <h3 style="margin-bottom: 0.5rem; color: #475569;">No hay videos disponibles</h3>
            <p>No se encontraron videos en la categoría "${categoria}". Prueba con otra categoría.</p>
        </div>
    `;
    
    videosGrid.appendChild(mensaje);
}

function registrarVideoVisto(videoId, titulo) {
    const usuarioActual = JSON.parse(localStorage.getItem('usuario_actual'));
    if (usuarioActual) {
        if (!usuarioActual.videosVistos) {
            usuarioActual.videosVistos = [];
        }
        
        // Verificar si el video ya fue visto
        const videoYaVisto = usuarioActual.videosVistos.find(v => v.id === videoId);
        if (!videoYaVisto) {
            usuarioActual.videosVistos.push({
                id: videoId,
                titulo: titulo,
                fecha: new Date().toISOString()
            });
            
            // Dar puntos por ver el video
            usuarioActual.puntos = (usuarioActual.puntos || 0) + 10;
            
            localStorage.setItem('usuario_actual', JSON.stringify(usuarioActual));
            
            // Mostrar notificación
            mostrarNotificacion(`¡Has ganado 10 puntos por ver "${titulo}"!`);
        }
    }
}

// Función para cargar thumbnails con fallback
function cargarThumbnails() {
    const thumbnails = document.querySelectorAll('.video-thumbnail img');
    
    thumbnails.forEach(img => {
        img.addEventListener('error', function() {
            // Si falla la carga, mostrar un placeholder
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjRjFGNUY5Ii8+CjxwYXRoIGQ9Ik0xNjAgOTBDMTY4LjI4NCA5MCAxNzUgODIuMjg0MyAxNzUgNzRDMTc1IDY1LjcxNTcgMTY4LjI4NCA1OCAxNjAgNThDMTUxLjcxNiA1OCAxNDUgNjUuNzE1NyAxNDUgNzRDMTQ1IDgyLjI4NDMgMTUxLjcxNiA5MCAxNjAgOTBaIiBmaWxsPSIjOTRBM0I4Ii8+CjxwYXRoIGQ9Ik0xNDUgMTEwQzE0NSAxMDEuNzE2IDE1MS43MTYgOTUgMTYwIDk1QzE2OC4yODQgOTUgMTc1IDEwMS43MTYgMTc1IDExMEMxNzUgMTE4LjI4NCAxNjguMjg0IDEyNSAxNjAgMTI1QzE1MS43MTYgMTI1IDE0NSAxMTguMjg0IDE0NSAxMTBaIiBmaWxsPSIjOTRBM0I4Ii8+Cjx0ZXh0IHg9IjE2MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRBM0I4IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPk5vIGltYWdlbiBkaXNwb25pYmxlPC90ZXh0Pgo8L3N2Zz4K';
            this.classList.add('loaded');
        });
    });
}

// Cerrar el modal de video al hacer clic fuera del contenido
window.addEventListener('click', function(event) {
    const modal = document.getElementById('videoModal');
    if (event.target === modal) {
        cerrarVideo();
    }
});

// Cerrar el modal de video con la tecla ESC
window.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('videoModal');
        if (modal.style.display === 'flex') {
            cerrarVideo();
        }
    }
});

// Inicializar videos cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Cargar thumbnails
    cargarThumbnails();
    
    // Configurar filtros de video
    const filtros = document.querySelectorAll('.video-filter');
    filtros.forEach(filtro => {
        filtro.addEventListener('click', function() {
            // Remover clase active de todos los filtros
            filtros.forEach(f => f.classList.remove('active'));
            // Agregar clase active al filtro clickeado
            this.classList.add('active');
        });
    });
});

function filtrarCupones() {
    const filtro = document.getElementById('filter-coupon').value;
    let cupones = Array.from(document.querySelectorAll('.coupon-card'));
    const container = document.getElementById('cupones-container');
    const tiendasFilter = document.getElementById('tiendas-filter');
    
    // Mostrar u ocultar el filtro de tiendas
    if (filtro === 'tiendas') {
        tiendasFilter.style.display = 'block';
        return; // No hacemos más cambios, esperamos que el usuario seleccione una tienda
    } else {
        tiendasFilter.style.display = 'none';
    }
    
    switch(filtro) {
        case 'menor':
            cupones.sort((a, b) => parseInt(a.dataset.puntos) - parseInt(b.dataset.puntos));
            break;
        case 'mayor':
            cupones.sort((a, b) => parseInt(b.dataset.puntos) - parseInt(a.dataset.puntos));
            break;
        case 'fecha':
            cupones.sort((a, b) => new Date(a.dataset.expiracion) - new Date(b.dataset.expiracion));
            break;
    }
    
    container.innerHTML = '';
    cupones.forEach(cupon => container.appendChild(cupon));
}

function filtrarPorTienda(tienda) {
    const cupones = Array.from(document.querySelectorAll('.coupon-card'));
    const container = document.getElementById('cupones-container');
    
    container.innerHTML = '';
    
    if (tienda === 'todas') {
        cupones.forEach(cupon => container.appendChild(cupon));
    } else {
        const cuponesFiltrados = cupones.filter(cupon => cupon.dataset.tienda === tienda);
        
        if (cuponesFiltrados.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #64748b;">
                    <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                    <p>No se encontraron cupones para ${tienda}.</p>
                </div>
            `;
        } else {
            cuponesFiltrados.forEach(cupon => container.appendChild(cupon));
        }
    }
    
    // Resaltar el botón seleccionado
    document.querySelectorAll('#tiendas-filter .btn').forEach(btn => {
        if (btn.textContent === tienda || (btn.textContent === 'Todas' && tienda === 'todas')) {
            btn.style.boxShadow = '0 0 0 2px white';
            btn.style.transform = 'scale(1.05)';
        } else {
            btn.style.boxShadow = 'none';
            btn.style.transform = 'none';
        }
    });
}

function canjearCreditos(tipo, costo) {
    const creditsElement = document.getElementById('user-credits');
    let credits = parseInt(creditsElement.textContent);
    
    if (credits >= costo) {
        if (confirm(`¿Confirmar canje de ${costo} créditos para: ${tipo}?`)) {
            credits -= costo;
            creditsElement.textContent = credits;
            
            const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
            if (usuario) {
                usuario.creditos = credits;
                localStorage.setItem('usuario_actual', JSON.stringify(usuario));
                
                // Actualizar en la lista de usuarios
                let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
                const index = usuarios.findIndex(u => u.email === usuario.email);
                if (index !== -1) {
                    usuarios[index] = usuario;
                    localStorage.setItem('usuarios', JSON.stringify(usuarios));
                }
            }
            
            alert(`¡Canje realizado con éxito! Has contribuido a: ${tipo}`);
        }
    } else {
        alert('No tienes suficientes créditos para realizar este canje.');
    }
}

// Función para contactar como patrocinador
function contactarPatrocinio() {
    // Crear modal para formulario de patrocinio
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h3 class="modal-title">Conviértete en Patrocinador</h3>
                <button class="close-modal" onclick="cerrarModalPatrocinio()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
            </div>
            
            <p style="margin-bottom: 1.5rem; color: #64748b;">
                Gracias por tu interés en apoyar nuestras iniciativas ambientales. Complete el formulario y nuestro equipo se pondrá en contacto contigo para discutir las opciones de patrocinio.
            </p>
            
            <form id="formPatrocinio" onsubmit="enviarFormularioPatrocinio(event)">
                <div class="form-group">
                    <label for="empresaNombre">Nombre de la Empresa</label>
                    <input type="text" id="empresaNombre" required>
                </div>
                
                <div class="form-group">
                    <label for="contactoNombre">Nombre de Contacto</label>
                    <input type="text" id="contactoNombre" required>
                </div>
                
                <div class="form-group">
                    <label for="contactoEmail">Email de Contacto</label>
                    <input type="email" id="contactoEmail" required>
                </div>
                
                <div class="form-group">
                    <label for="contactoTelefono">Teléfono</label>
                    <input type="tel" id="contactoTelefono" required>
                </div>
                
                <div class="form-group">
                    <label for="nivelPatrocinio">Nivel de Patrocinio Interesado</label>
                    <select id="nivelPatrocinio" required>
                        <option value="">Seleccionar nivel</option>
                        <option value="Platino">Platino</option>
                        <option value="Oro">Oro</option>
                        <option value="Plata">Plata</option>
                        <option value="Bronce">Bronce</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="comentarios">Comentarios Adicionales</label>
                    <textarea id="comentarios" rows="4" style="width: 100%; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: var(--border-radius); font-size: 1rem; resize: vertical;"></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary" style="margin-top: 1rem; width: 100%;">
                    <i class="fas fa-paper-plane"></i>
                    Enviar Solicitud
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Prevenir scroll en el body
    document.body.style.overflow = 'hidden';
}

function cerrarModalPatrocinio() {
    const modal = document.querySelector('.modal');
    if (modal) {
        document.body.removeChild(modal);
        // Restaurar scroll en el body
        document.body.style.overflow = 'auto';
    }
}

function enviarFormularioPatrocinio(event) {
    event.preventDefault();
    
    const empresa = document.getElementById('empresaNombre').value;
    const contacto = document.getElementById('contactoNombre').value;
    const email = document.getElementById('contactoEmail').value;
    const telefono = document.getElementById('contactoTelefono').value;
    const nivel = document.getElementById('nivelPatrocinio').value;
    
    // Aquí se podría implementar el envío real de los datos a un servidor
    // Por ahora, solo mostraremos un mensaje de éxito
    
    // Guardar solicitud en localStorage para demostración
    const solicitud = {
        empresa,
        contacto,
        email,
        telefono,
        nivel,
        comentarios: document.getElementById('comentarios').value,
        fecha: new Date().toISOString()
    };
    
    let solicitudes = JSON.parse(localStorage.getItem('solicitudes_patrocinio') || '[]');
    solicitudes.push(solicitud);
    localStorage.setItem('solicitudes_patrocinio', JSON.stringify(solicitudes));
    
    // Cerrar el modal
    cerrarModalPatrocinio();
    
    // Mostrar mensaje de éxito
    mostrarNotificacion(`¡Gracias por tu interés! Hemos recibido la solicitud de ${empresa} y nos pondremos en contacto pronto.`);
}

// Función para volver a la página de inicio al hacer clic en el logo
function volverInicio() {
    const usuarioActual = localStorage.getItem("usuario_actual");
    
    if (usuarioActual) {
        // Si hay un usuario logueado, mostrar su dashboard
        document.querySelector('.intro-section').style.display = 'none';
        document.getElementById("registro").style.display = "none";
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "block";
        mostrarSeccion('progreso');
    } else {
        // Si no hay usuario logueado, mostrar la página de inicio
        document.querySelector('.intro-section').style.display = 'block';
        document.getElementById("auth-nav").style.display = "flex";
        document.getElementById("registro").style.display = "none";
        document.getElementById("login").style.display = "none";
        document.getElementById("app").style.display = "none";
        document.getElementById("main-nav").style.display = "none";
        document.getElementById("mobile-nav").style.display = "none";
        
        // Hacer scroll al inicio de la página
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Reiniciar el carrusel
        slideActual = 0;
        actualizarCarrusel();
        
        // Aplicar estilos específicos para botones en modo móvil
        if (window.innerWidth <= 768) {
            const authNav = document.getElementById('auth-nav');
            authNav.style.flexDirection = 'row';
            authNav.style.justifyContent = 'flex-end';
            authNav.style.flex = '0 0 auto';
            
            // Aplicar estilos a los botones
            const buttons = authNav.querySelectorAll('.btn');
            buttons.forEach(btn => {
                const text = btn.querySelector('.btn-text');
                if (text) text.style.display = 'none';
                
                btn.style.width = '40px';
                btn.style.height = '40px';
                btn.style.padding = '0';
                btn.style.borderRadius = '50%';
                btn.style.minWidth = '40px';
            });
        }
    }
}

function cerrarBienvenida() {
    const overlay = document.getElementById("welcomeOverlay");
    overlay.style.animation = "fadeOut 0.5s ease forwards";
    
    // Marcar como mostrado para no volver a mostrar en esta sesión
    localStorage.setItem("bienvenida_mostrada", "true");
    
    // Eliminar el overlay después de la animación
    setTimeout(() => {
        overlay.style.display = "none";
        overlay.style.animation = "";
    }, 500);
}

function mostrarBienvenida(tipo, nombre = "") {
    const overlay = document.getElementById("welcomeOverlay");
    const titulo = overlay.querySelector(".welcome-title");
    const texto = overlay.querySelector(".welcome-text");
    const boton = overlay.querySelector(".welcome-button");
    
    // Personalizar el mensaje según el tipo
    switch(tipo) {
        case "registro":
            titulo.textContent = `¡Bienvenido a Econnect, ${nombre}!`;
            texto.textContent = "Gracias por unirte a nuestra comunidad. Tu viaje hacia un estilo de vida más sostenible comienza ahora. Completa desafíos, gana puntos y contribuye a un planeta más verde.";
            boton.textContent = "Comenzar mi aventura";
            break;
            
        case "login":
            titulo.textContent = `¡Bienvenido a Econnect!`;
            texto.innerHTML = `Una plataforma educativa que transforma tus acciones en impacto.<br><br>Econnect está diseñada para motivar a estudiantes y comunidades a adoptar hábitos sostenibles mediante desafíos, quizzes y recompensas.<br><br>Nuestro objetivo es fomentar la conciencia ambiental y promover la acción colectiva, logrando un cambio positivo y medible en el entorno que compartimos.`;
            boton.textContent = "Comenzar mi viaje verde";
            break;
            
        default: // visitante
            titulo.textContent = "¡Bienvenido a Econnect!";
            texto.textContent = "Descubre cómo pequeñas acciones pueden generar un gran impacto en nuestro planeta. Únete a nuestra comunidad comprometida con el medio ambiente.";
            boton.textContent = "Explorar";
    }
    
    // Mostrar el overlay con animación
    overlay.style.display = "flex";
    
    // No marcar como mostrado para visitantes (se hará al cerrar)
    // Para login y registro, marcar inmediatamente
    if (tipo !== "visitante") {
        localStorage.setItem("bienvenida_mostrada", "true");
    }
}

function toggleInfo(id) {
    // Eliminando función toggleInfo
}

function mostrarMensaje(mensaje, tipo = "info") {
    // Crear elemento de notificación
    const notificacion = document.createElement("div");
    notificacion.className = `notificacion ${tipo}`;
    notificacion.textContent = mensaje;
    
    // Agregar al DOM
    document.body.appendChild(notificacion);
    
    // Mostrar con animación
    setTimeout(() => {
        notificacion.classList.add("show");
    }, 10);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notificacion.classList.remove("show");
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 3000);
}

// Banco de quizzes para cada desafío
const bancoDeQuizzes = [
    // Desafíos iniciales (1-5)
    {
        desafioId: 1,
        titulo: "Quiz: Reciclaje de plásticos",
        pdfUrl: "https://drive.google.com/file/d/1sAq8GJBaH7gYPWpB7mQ6Fhm5KRX7ZqJR/preview",
        preguntas: [
            {
                pregunta: "¿Cuál de los siguientes plásticos es más difícil de reciclar?",
                opciones: [
                    "PET (botellas de agua)",
                    "HDPE (botellas de detergente)",
                    "PVC (tuberías y cables)",
                    "PP (tapas de botellas)"
                ],
                respuestaCorrecta: 2
            },
            {
                pregunta: "¿Qué porcentaje aproximado de plástico se recicla a nivel mundial?",
                opciones: [
                    "Menos del 10%",
                    "Entre 10% y 25%",
                    "Entre 25% y 50%",
                    "Más del 50%"
                ],
                respuestaCorrecta: 0
            },
            {
                pregunta: "¿Cuánto tiempo tarda aproximadamente una botella de plástico en descomponerse?",
                opciones: [
                    "10-20 años",
                    "50-100 años",
                    "100-450 años",
                    "500-1000 años"
                ],
                respuestaCorrecta: 2
            }
        ]
    },
    {
        desafioId: 2,
        titulo: "Quiz: Plantación de árboles",
        pdfUrl: "https://drive.google.com/file/d/1sL9XR9F9Ci_EoUQ6xRGkxJlwMQvNi6G3/preview",
        preguntas: [
            {
                pregunta: "¿Cuál es el beneficio principal de plantar árboles?",
                opciones: [
                    "Absorben dióxido de carbono",
                    "Proporcionan sombra",
                    "Dan frutos",
                    "Embellecen el paisaje"
                ],
                respuestaCorrecta: 0
            },
            {
                pregunta: "¿Cuántos árboles se necesitan plantar para compensar la huella de carbono anual de una persona promedio?",
                opciones: [
                    "1-5 árboles",
                    "7-15 árboles",
                    "20-30 árboles",
                    "Más de 50 árboles"
                ],
                respuestaCorrecta: 1
            },
            {
                pregunta: "¿Cuál de las siguientes especies de árboles absorbe más CO2?",
                opciones: [
                    "Pino",
                    "Encino/Roble",
                    "Eucalipto",
                    "Álamo"
                ],
                respuestaCorrecta: 2
            }
        ]
    },
    {
        desafioId: 3,
        titulo: "Quiz: Transporte sostenible",
        pdfUrl: "https://drive.google.com/file/d/1sGhYdW63HbTmD_fIGKOYFaGZTxg-ZJqI/preview",
        preguntas: [
            {
                pregunta: "¿Qué porcentaje de las emisiones de gases de efecto invernadero proviene del transporte?",
                opciones: [
                    "Menos del 5%",
                    "10-15%",
                    "20-25%",
                    "Más del 30%"
                ],
                respuestaCorrecta: 2
            },
            {
                pregunta: "¿Cuál de los siguientes medios de transporte es más eficiente energéticamente?",
                opciones: [
                    "Automóvil eléctrico",
                    "Bicicleta",
                    "Autobús público",
                    "Tren"
                ],
                respuestaCorrecta: 1
            },
            {
                pregunta: "¿Cuál es una desventaja significativa de los vehículos eléctricos actualmente?",
                opciones: [
                    "Baja velocidad máxima",
                    "Bajo rendimiento en carretera",
                    "Tiempo de recarga prolongado",
                    "Mayor consumo de combustible"
                ],
                respuestaCorrecta: 2
            }
        ]
    },
    {
        desafioId: 4,
        titulo: "Quiz: Jardines comunitarios",
        pdfUrl: "https://drive.google.com/file/d/1sLdjw9UYTR4fLl5MTc1BwxEd6mJLJbKf/preview",
        preguntas: [
            {
                pregunta: "¿Cuál es un beneficio social de los jardines comunitarios?",
                opciones: [
                    "Generan ingresos significativos",
                    "Fortalecen el sentido de comunidad",
                    "Eliminan la necesidad de parques públicos",
                    "Reducen los impuestos municipales"
                ],
                respuestaCorrecta: 1
            },
            {
                pregunta: "¿Qué práctica es recomendable en un jardín comunitario sostenible?",
                opciones: [
                    "Uso intensivo de fertilizantes químicos",
                    "Plantar una sola especie de cultivo",
                    "Compostaje de residuos orgánicos",
                    "Riego abundante diariamente"
                ],
                respuestaCorrecta: 2
            },
            {
                pregunta: "Los huertos urbanos contribuyen a mitigar el efecto isla de calor porque:",
                opciones: [
                    "Reflejan la luz solar",
                    "Aumentan la humedad relativa",
                    "Crean sombra sobre el asfalto",
                    "Todas las anteriores"
                ],
                respuestaCorrecta: 3
            }
        ]
    },
    {
        desafioId: 5,
        titulo: "Quiz: Reducción de consumo de agua",
        pdfUrl: "https://drive.google.com/file/d/1sFBj-QFu6GMUmFlxmWZjnJULoAZbJCMI/preview",
        preguntas: [
            {
                pregunta: "¿Cuánta agua se desperdicia aproximadamente por una fuga de goteo en un grifo?",
                opciones: [
                    "1-2 litros al día",
                    "5-10 litros al día",
                    "15-20 litros al día",
                    "Más de 20 litros al día"
                ],
                respuestaCorrecta: 3
            },
            {
                pregunta: "¿Qué actividad doméstica consume más agua en un hogar promedio?",
                opciones: [
                    "Lavar los platos",
                    "Ducharse",
                    "Tirar de la cadena del inodoro",
                    "Regar el jardín"
                ],
                respuestaCorrecta: 2
            },
            {
                pregunta: "¿Cuál de las siguientes acciones NO contribuye significativamente al ahorro de agua?",
                opciones: [
                    "Cerrar el grifo mientras te cepillas los dientes",
                    "Usar lavavajillas en lugar de lavar a mano",
                    "Ducharse en lugar de bañarse",
                    "Hervir el agua antes de usarla"
                ],
                respuestaCorrecta: 3
            }
        ]
    },
    // Desafíos adicionales
    {
        desafioId: 101,
        titulo: "Quiz: Limpieza de playas",
        pdfUrl: "https://drive.google.com/file/d/1sLdj-QHdRvTfJeGMWmfghjkLLsdYFRmH/preview",
        preguntas: [
            {
                pregunta: "¿Cuál es el tipo de basura más común encontrado en limpiezas de playa?",
                opciones: [
                    "Botellas de vidrio",
                    "Colillas de cigarrillos",
                    "Bolsas de plástico",
                    "Latas de aluminio"
                ],
                respuestaCorrecta: 1
            },
            {
                pregunta: "¿Cuánto tiempo tarda una colilla de cigarrillo en degradarse en el ambiente?",
                opciones: [
                    "1-2 meses",
                    "1-2 años",
                    "5-10 años",
                    "Más de 10 años"
                ],
                respuestaCorrecta: 2
            },
            {
                pregunta: "¿Qué porcentaje de la basura marina proviene de actividades terrestres?",
                opciones: [
                    "Menos del 20%",
                    "Entre 20% y 50%",
                    "Entre 50% y 80%",
                    "Más del 80%"
                ],
                respuestaCorrecta: 3
            }
        ]
    }
    // Puedes agregar más quizzes para el resto de desafíos...
];

// Variables para el quiz actual
let quizActual = null;
let respuestasUsuario = [];

// Función para cerrar el modal de quiz
function cerrarModalQuiz() {
    document.getElementById("quizModal").style.display = "none";
    
    // Resetear el estado del quiz
    quizActual = null;
    respuestasUsuario = [];
    
    // Ocultar resultados y mostrar preguntas para el próximo quiz
    document.getElementById("quizQuestions").style.display = "block";
    document.getElementById("quizResults").style.display = "none";
    document.getElementById("submitQuiz").style.display = "block";
}

// Función para mostrar el quiz después de completar un desafío
function mostrarQuiz(desafioId, titulo) {
    // Buscar el quiz correspondiente al desafío
    const quiz = bancoDeQuizzes.find(q => q.desafioId === desafioId);
    
    // Si no hay quiz para este desafío, no hacer nada
    if (!quiz) {
        console.log("No se encontró quiz para el desafío ID:", desafioId);
        return;
    }
    
    quizActual = quiz;
    respuestasUsuario = new Array(quiz.preguntas.length).fill(-1);
    
    // Actualizar título del quiz
    document.getElementById("quizTitulo").textContent = quiz.titulo;
    
    // Cargar PDF si existe
    const pdfViewer = document.getElementById("pdfViewer");
    const pdfPlaceholder = pdfViewer.querySelector(".pdf-placeholder");
    const pdfFrame = document.getElementById("pdfFrame");
    
    if (quiz.pdfUrl) {
        pdfFrame.src = quiz.pdfUrl;
        pdfFrame.style.display = "block";
        pdfPlaceholder.style.display = "none";
    } else {
        pdfFrame.style.display = "none";
        pdfPlaceholder.style.display = "flex";
        pdfPlaceholder.innerHTML = `
            <i class="fas fa-file-pdf"></i>
            <span>No hay material educativo disponible para este desafío.</span>
        `;
    }
    
    // Generar preguntas
    const questionsContainer = document.getElementById("quizQuestions");
    questionsContainer.innerHTML = "";
    
    quiz.preguntas.forEach((pregunta, preguntaIndex) => {
        const questionElement = document.createElement("div");
        questionElement.className = "quiz-question";
        
        const questionText = document.createElement("div");
        questionText.className = "question-text";
        questionText.textContent = `${preguntaIndex + 1}. ${pregunta.pregunta}`;
        
        const optionsContainer = document.createElement("div");
        optionsContainer.className = "question-options";
        
        pregunta.opciones.forEach((opcion, opcionIndex) => {
            const optionItem = document.createElement("label");
            optionItem.className = "option-item";
            
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `pregunta-${preguntaIndex}`;
            radio.className = "option-radio";
            radio.value = opcionIndex;
            radio.addEventListener("change", () => {
                respuestasUsuario[preguntaIndex] = opcionIndex;
            });
            
            const optionText = document.createElement("span");
            optionText.className = "option-text";
            optionText.textContent = opcion;
            
            optionItem.appendChild(radio);
            optionItem.appendChild(optionText);
            optionsContainer.appendChild(optionItem);
        });
        
        questionElement.appendChild(questionText);
        questionElement.appendChild(optionsContainer);
        questionsContainer.appendChild(questionElement);
    });
    
    // Mostrar el botón de enviar respuestas
    document.getElementById("submitQuiz").style.display = "block";
    // Ocultar los resultados
    document.getElementById("quizResults").style.display = "none";
    // Mostrar las preguntas
    document.getElementById("quizQuestions").style.display = "block";
    
    // Mostrar el modal
    document.getElementById("quizModal").style.display = "block";
}

// Función para evaluar el quiz
function evaluarQuiz() {
    if (!quizActual) return;
    
    // Verificar si todas las preguntas están respondidas
    const sinResponder = respuestasUsuario.some(r => r === -1);
    if (sinResponder) {
        alert("Por favor, responde todas las preguntas antes de enviar.");
        return;
    }
    
    // Calcular puntuación
    let puntosObtenidos = 0;
    respuestasUsuario.forEach((respuesta, index) => {
        if (respuesta === quizActual.preguntas[index].respuestaCorrecta) {
            puntosObtenidos++;
        }
    });
    
    // Mostrar resultados
    const resultadosContainer = document.getElementById("quizResults");
    document.getElementById("quizScore").textContent = `${puntosObtenidos}/${quizActual.preguntas.length}`;
    
    // Determinar mensaje según puntuación
    const porcentajeAcierto = (puntosObtenidos / quizActual.preguntas.length) * 100;
    let mensaje = "";
    let puntosExtra = 0;
    
    if (porcentajeAcierto === 100) {
        mensaje = "¡Excelente! Has respondido correctamente todas las preguntas. Recibirás 30 puntos extra.";
        puntosExtra = 30;
    } else if (porcentajeAcierto >= 70) {
        mensaje = "¡Muy bien! Has respondido correctamente la mayoría de las preguntas. Recibirás 20 puntos extra.";
        puntosExtra = 20;
    } else if (porcentajeAcierto >= 50) {
        mensaje = "¡Bien! Has aprobado el quiz. Recibirás 10 puntos extra.";
        puntosExtra = 10;
    } else {
        mensaje = "Has completado el quiz, pero necesitas reforzar tus conocimientos sobre este tema. No recibirás puntos extra esta vez.";
        puntosExtra = 0;
    }
    
    document.getElementById("resultMessage").textContent = mensaje;
    
    // Marcar respuestas correctas e incorrectas
    const questionsContainer = document.getElementById("quizQuestions");
    const questionElements = questionsContainer.querySelectorAll(".quiz-question");
    
    questionElements.forEach((questionElement, questionIndex) => {
        const optionItems = questionElement.querySelectorAll(".option-item");
        const respuestaCorrecta = quizActual.preguntas[questionIndex].respuestaCorrecta;
        
        optionItems.forEach((optionItem, optionIndex) => {
            if (optionIndex === respuestaCorrecta) {
                optionItem.classList.add("correct-answer");
            } else if (optionIndex === respuestasUsuario[questionIndex] && respuestasUsuario[questionIndex] !== respuestaCorrecta) {
                optionItem.classList.add("wrong-answer");
            }
            
            // Deshabilitar los inputs
            const radio = optionItem.querySelector("input");
            if (radio) radio.disabled = true;
        });
    });
    
    // Actualizar puntos del usuario
    if (puntosExtra > 0) {
        const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
        usuario.puntos += puntosExtra;
        
        // Actualizar nivel si es necesario
        if (usuario.puntos >= 700) {
            usuario.nivel++;
            usuario.puntos -= 700;
            mostrarNotificacion(`¡Felicidades! Has subido al nivel ${usuario.nivel}.`);
        }
        
        localStorage.setItem('usuario_actual', JSON.stringify(usuario));
        
        // Actualizar en lista de usuarios
        let usuarios = JSON.parse(localStorage.getItem('usuarios'));
        const index = usuarios.findIndex(u => u.email === usuario.email);
        if (index !== -1) {
            usuarios[index] = usuario;
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        }
        
        // Actualizar nivel en la UI
        document.getElementById('nivel-badge').textContent = `Nivel ${usuario.nivel}`;
        
        // Mostrar notificación
        mostrarNotificacion(`Has ganado ${puntosExtra} puntos extra por completar el quiz.`);
    }
    
    // Ocultar botón de enviar y mostrar resultados
    document.getElementById("submitQuiz").style.display = "none";
    resultadosContainer.style.display = "block";
}    

// Funciones para recuperar contraseña
function mostrarRecuperarContrasena() {
    const modal = document.getElementById("recuperarContrasenaModal");
    modal.style.display = "block";
    
    // Limpiar formulario
    document.getElementById("formRecuperarContrasena").reset();
}

function cerrarModalRecuperarContrasena() {
    const modal = document.getElementById("recuperarContrasenaModal");
    modal.style.display = "none";
}

function recuperarContrasena(event) {
    event.preventDefault();
    
    const identificador = document.getElementById("identificadorRecuperar").value;
    const nuevaContrasena = document.getElementById("nuevaContrasena").value;
    const confirmarContrasena = document.getElementById("confirmarContrasena").value;
    
    // Validar campos
    if (!identificador || !nuevaContrasena || !confirmarContrasena) {
        mostrarMensaje("Por favor, completa todos los campos", "error");
        return;
    }
    
    // Validar que las contraseñas coincidan
    if (nuevaContrasena !== confirmarContrasena) {
        mostrarMensaje("Las contraseñas no coinciden", "error");
        return;
    }
    
    // Validar longitud de contraseña
    if (nuevaContrasena.length < 6) {
        mostrarMensaje("La contraseña debe tener al menos 6 caracteres", "error");
        return;
    }
    
    // Buscar usuario por correo o matrícula
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const usuario = usuarios.find(u => 
        u.email === identificador || u.matricula === identificador
    );
    
    if (!usuario) {
        mostrarMensaje("No se encontró un usuario con ese correo o matrícula", "error");
        return;
    }
    
    // Actualizar contraseña
    usuario.clave = nuevaContrasena;
    
    // Guardar cambios en localStorage
    const index = usuarios.findIndex(u => u.email === usuario.email);
    if (index !== -1) {
        usuarios[index] = usuario;
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }
    
    // Si el usuario está logueado, actualizar también su sesión actual
    const usuarioActual = JSON.parse(localStorage.getItem("usuario_actual"));
    if (usuarioActual && usuarioActual.email === usuario.email) {
        usuarioActual.clave = nuevaContrasena;
        localStorage.setItem("usuario_actual", JSON.stringify(usuarioActual));
    }
    
    // Mostrar mensaje de éxito
    mostrarMensaje("Contraseña actualizada exitosamente", "success");
    
    // Cerrar modal
    cerrarModalRecuperarContrasena();
    
    // Limpiar formulario
    document.getElementById("formRecuperarContrasena").reset();
}

// Cerrar modal de recuperar contraseña al hacer clic fuera de él
window.addEventListener('click', function(event) {
    const modal = document.getElementById("recuperarContrasenaModal");
    if (event.target === modal) {
        cerrarModalRecuperarContrasena();
    }
});

// Función para marcar videos como vistos visualmente
function marcarVideosVistos() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuario_actual'));
    if (!usuarioActual || !usuarioActual.videosVistos) return;
    
    const videosVistos = usuarioActual.videosVistos.map(v => v.id);
    const videoCards = document.querySelectorAll('.video-card');
    
    videoCards.forEach(card => {
        const playButton = card.querySelector('.video-play-button');
        const videoId = playButton.getAttribute('onclick').match(/abrirVideo\('([^']+)'/)[1];
        
        if (videosVistos.includes(videoId)) {
            card.classList.add('visto');
            
            // Agregar indicador visual
            const indicador = document.createElement('div');
            indicador.className = 'video-visto-indicador';
            indicador.innerHTML = '<i class="fas fa-check"></i>';
            indicador.style.cssText = `
                position: absolute;
                top: 1rem;
                right: 1rem;
                background-color: var(--primary-color);
                color: white;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
                z-index: 3;
                animation: fadeIn 0.3s ease;
            `;
            card.appendChild(indicador);
        }
    });
}

// Función para actualizar estadísticas de videos
function actualizarEstadisticasVideos() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuario_actual'));
    if (!usuarioActual) return;
    
    const videosVistos = usuarioActual.videosVistos ? usuarioActual.videosVistos.length : 0;
    const totalVideos = document.querySelectorAll('.video-card').length;
    
    // Actualizar contador en el header si existe
    const headerTitle = document.querySelector('#videos .card-title');
    if (headerTitle) {
        headerTitle.innerHTML = `Videos Educativos <span style="font-size: 0.8rem; color: #64748b; font-weight: normal;">(${videosVistos}/${totalVideos} vistos)</span>`;
    }
}

// Función para mostrar progreso de videos
function mostrarProgresoVideos() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuario_actual'));
    if (!usuarioActual) return;
    
    const videosVistos = usuarioActual.videosVistos ? usuarioActual.videosVistos.length : 0;
    const totalVideos = document.querySelectorAll('.video-card').length;
    const porcentaje = Math.round((videosVistos / totalVideos) * 100);
    
    // Crear barra de progreso si no existe
    let progressBar = document.querySelector('.video-progress-bar');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'video-progress-bar';
        progressBar.style.cssText = `
            margin: 1rem 0;
            padding: 1rem;
            background-color: #f8fafc;
            border-radius: var(--border-radius);
            border: 1px solid #e2e8f0;
        `;
        
        const header = document.querySelector('#videos .card-header');
        if (header) {
            header.appendChild(progressBar);
        }
    }
    
    progressBar.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span style="font-weight: 500; color: var(--text-color);">Progreso de Videos</span>
            <span style="color: #64748b; font-size: 0.9rem;">${videosVistos}/${totalVideos} (${porcentaje}%)</span>
        </div>
        <div style="background-color: #e2e8f0; border-radius: 1rem; height: 8px; overflow: hidden;">
            <div style="background-color: var(--primary-color); height: 100%; width: ${porcentaje}%; transition: width 0.5s ease; border-radius: 1rem;"></div>
        </div>
    `;
}

// Función para filtrar videos por estado (vistos/no vistos)
function filtrarPorEstado(estado) {
    const videos = document.querySelectorAll('.video-card');
    const filtros = document.querySelectorAll('.video-filter');
    
    // Actualizar botones de filtro
    filtros.forEach(filtro => {
        filtro.classList.remove('active');
    });
    
    // Agregar botón de estado si no existe
    let estadoFiltro = document.querySelector('.video-filter[data-estado]');
    if (!estadoFiltro) {
        estadoFiltro = document.createElement('button');
        estadoFiltro.className = 'video-filter active';
        estadoFiltro.setAttribute('data-estado', estado);
        estadoFiltro.textContent = estado === 'vistos' ? 'Vistos' : 'No Vistos';
        estadoFiltro.onclick = () => filtrarPorEstado(estado);
        
        const videoFilters = document.querySelector('.video-filters');
        if (videoFilters) {
            videoFilters.appendChild(estadoFiltro);
        }
    } else {
        estadoFiltro.classList.add('active');
    }
    
    // Filtrar videos
    videos.forEach((video, index) => {
        const esVisto = video.classList.contains('visto');
        
        if (estado === 'todos' || 
            (estado === 'vistos' && esVisto) || 
            (estado === 'no-vistos' && !esVisto)) {
            video.style.display = 'block';
            setTimeout(() => {
                video.style.opacity = '1';
                video.style.transform = 'translateY(0)';
            }, index * 50);
        } else {
            video.style.opacity = '0';
            video.style.transform = 'translateY(20px)';
            setTimeout(() => {
                video.style.display = 'none';
            }, 300);
        }
    });
}

// Función para buscar videos
function buscarVideos(termino) {
    const videos = document.querySelectorAll('.video-card');
    const terminoLower = termino.toLowerCase();
    
    videos.forEach((video, index) => {
        const titulo = video.querySelector('.video-title').textContent.toLowerCase();
        const descripcion = video.querySelector('.video-description').textContent.toLowerCase();
        const categoria = video.querySelector('.video-category').textContent.toLowerCase();
        
        const coincide = titulo.includes(terminoLower) || 
                        descripcion.includes(terminoLower) || 
                        categoria.includes(terminoLower);
        
        if (coincide) {
            video.style.display = 'block';
            setTimeout(() => {
                video.style.opacity = '1';
                video.style.transform = 'translateY(0)';
            }, index * 50);
        } else {
            video.style.opacity = '0';
            video.style.transform = 'translateY(20px)';
            setTimeout(() => {
                video.style.display = 'none';
            }, 300);
        }
    });
}

// Inicializar funcionalidades de video cuando se carga la sección
function inicializarSeccionVideos() {
    marcarVideosVistos();
    actualizarEstadisticasVideos();
    mostrarProgresoVideos();
    
    // Agregar barra de búsqueda si no existe
    if (!document.querySelector('.video-search')) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'video-search';
        searchContainer.style.cssText = `
            margin-bottom: 1rem;
            display: flex;
            gap: 0.5rem;
            align-items: center;
        `;
        
        searchContainer.innerHTML = `
            <input type="text" placeholder="Buscar videos..." 
                   style="flex: 1; padding: 0.5rem; border: 1px solid #e2e8f0; border-radius: var(--border-radius); font-size: 0.9rem;"
                   onkeyup="buscarVideos(this.value)">
            <button class="btn btn-secondary" onclick="filtrarPorEstado('todos')" style="padding: 0.5rem 1rem; font-size: 0.8rem;">
                <i class="fas fa-list"></i> Todos
            </button>
            <button class="btn btn-secondary" onclick="filtrarPorEstado('vistos')" style="padding: 0.5rem 1rem; font-size: 0.8rem;">
                <i class="fas fa-check"></i> Vistos
            </button>
            <button class="btn btn-secondary" onclick="filtrarPorEstado('no-vistos')" style="padding: 0.5rem 1rem; font-size: 0.8rem;">
                <i class="fas fa-eye"></i> No Vistos
            </button>
        `;
        
        const videosGrid = document.querySelector('.videos-grid');
        if (videosGrid) {
            videosGrid.parentNode.insertBefore(searchContainer, videosGrid);
        }
    }
}

// Funciones para el sistema de reportes de administrador
function cargarGrupos() {
    const semestre = document.getElementById('report-semestre').value;
    const grupoSelect = document.getElementById('report-grupo');
    
    // Limpiar opciones existentes
    grupoSelect.innerHTML = '<option value="">Todos los grupos</option>';
    
    if (semestre) {
        // Grupos de la A a la L
        const grupos = ['A','B','C','D','E','F','G','H','I','J','K','L'];
        grupos.forEach(grupo => {
            const option = document.createElement('option');
            option.value = `${semestre}${grupo}`;
            option.textContent = `Grupo ${grupo}`;
            grupoSelect.appendChild(option);
        });
    }
    
    generarReporte();
}

function generarReporte() {
    const semestre = document.getElementById('report-semestre').value;
    const grupo = document.getElementById('report-grupo').value;
    
    // Obtener todos los usuarios
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Filtrar usuarios según los criterios seleccionados
    let usuariosFiltrados = usuarios;
    
    if (semestre) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.grado && usuario.grado.startsWith(semestre)
        );
    }
    
    if (grupo) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.grado === grupo
        );
    }
    
    // Actualizar estadísticas
    actualizarEstadisticasReporte(usuariosFiltrados);
    
    // Actualizar tabla
    actualizarTablaUsuarios(usuariosFiltrados);
    
    // Actualizar gráficos si existen
    actualizarGraficosReporte(usuariosFiltrados);
}

function actualizarEstadisticasReporte(usuarios) {
    const totalUsuarios = usuarios.length;
    const usuariosActivos = usuarios.filter(u => u.puntos > 0).length;
    const promedioPuntos = usuarios.length > 0 ? 
        Math.round(usuarios.reduce((sum, u) => sum + (u.puntos || 0), 0) / usuarios.length) : 0;
    
    // Estadísticas adicionales
    const usuariosPorNivel = {};
    const usuariosPorSemestre = {};
    const topUsuarios = usuarios
        .sort((a, b) => (b.puntos || 0) - (a.puntos || 0))
        .slice(0, 5);
    
    usuarios.forEach(usuario => {
        const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
        const semestre = usuario.grado ? usuario.grado.charAt(0) : 'N/A';
        
        usuariosPorNivel[nivel] = (usuariosPorNivel[nivel] || 0) + 1;
        usuariosPorSemestre[semestre] = (usuariosPorSemestre[semestre] || 0) + 1;
    });
    
    document.getElementById('total-usuarios').textContent = totalUsuarios;
    document.getElementById('usuarios-activos').textContent = usuariosActivos;
    document.getElementById('promedio-puntos').textContent = promedioPuntos;
    
    // Actualizar estadísticas adicionales si existen
    const statsContainer = document.getElementById('additional-stats');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${usuariosActivos}</div>
                    <div class="stat-label">Usuarios Activos</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-percentage"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${totalUsuarios > 0 ? Math.round((usuariosActivos / totalUsuarios) * 100) : 0}%</div>
                    <div class="stat-label">Tasa de Actividad</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-trophy"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${topUsuarios.length > 0 ? topUsuarios[0].puntos || 0 : 0}</div>
                    <div class="stat-label">Puntos Máximos</div>
                </div>
            </div>
        `;
    }
}

function actualizarGraficosReporte(usuarios) {
    // Crear gráfico de distribución por niveles
    const usuariosPorNivel = {};
    usuarios.forEach(usuario => {
        const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
        usuariosPorNivel[nivel] = (usuariosPorNivel[nivel] || 0) + 1;
    });
    
    // Crear gráfico de distribución por semestres
    const usuariosPorSemestre = {};
    usuarios.forEach(usuario => {
        const semestre = usuario.grado ? usuario.grado.charAt(0) : 'N/A';
        usuariosPorSemestre[semestre] = (usuariosPorSemestre[semestre] || 0) + 1;
    });
    
    // Actualizar gráficos si existen
    const chartsContainer = document.getElementById('charts-container');
    if (chartsContainer) {
        chartsContainer.innerHTML = `
            <div class="chart-section">
                <h4>Distribución por Niveles</h4>
                <div class="chart-bars">
                    ${Object.entries(usuariosPorNivel).map(([nivel, cantidad]) => `
                        <div class="chart-bar">
                            <div class="bar-label">Nivel ${nivel}</div>
                            <div class="bar-container">
                                <div class="bar-fill" style="width: ${(cantidad / usuarios.length) * 100}%"></div>
                            </div>
                            <div class="bar-value">${cantidad}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="chart-section">
                <h4>Distribución por Semestres</h4>
                <div class="chart-bars">
                    ${Object.entries(usuariosPorSemestre).map(([semestre, cantidad]) => `
                        <div class="chart-bar">
                            <div class="bar-label">${semestre}° Semestre</div>
                            <div class="bar-container">
                                <div class="bar-fill" style="width: ${(cantidad / usuarios.length) * 100}%"></div>
                            </div>
                            <div class="bar-value">${cantidad}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

function actualizarTablaUsuarios(usuarios) {
    const tbody = document.getElementById('users-table-body');
    tbody.innerHTML = '';
    fetch('/api/alumnos/getUsuarios.php')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const usuarios = data.usuarios;
                usuarios.forEach(usuario => {
                    const row = document.createElement('tr');
                    const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
                    const estado = (usuario.puntos || 0) > 0 ? 'active' : 'inactive';
                    const fechaRegistro = usuario.fechaRegistro || 'N/A';
                    
                    // Calcular porcentaje de avance (puntos actuales vs puntos máximos del nivel)
                    const puntosNivelActual = (nivel - 1) * 100;
                    const puntosEnNivel = (usuario.puntos || 0) - puntosNivelActual;
                    const porcentajeAvance = Math.round((puntosEnNivel / 100) * 100);
                    
                    row.innerHTML = `
                        <td>${usuario.nombre} ${usuario.apellidoPaterno} ${usuario.apellidoMaterno}</td>
                        <td>${usuario.matricula}</td>
                        <td>${usuario.correo || usuario.email || 'N/A'}</td>
                        <td>${usuario.grado || 'N/A'}</td>
                        <td>${usuario.materia || 'N/A'}</td>
                        <td>${usuario.puntos || 0}</td>
                        <td>Nivel ${nivel}</td>
                        <td>
                            <div class="progress-container">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${porcentajeAvance}%"></div>
                                </div>
                                <span class="progress-text">${porcentajeAvance}%</span>
                            </div>
                        </td>
                        <td><span class="user-status ${estado}">${estado === 'active' ? 'Activo' : 'Inactivo'}</span></td>
                        <td>${fechaRegistro}</td>
                        <td class="user-actions">
                            <button class="btn-view" onclick="verDetallesUsuario('${usuario.matricula}')" title="Ver detalles">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-edit" onclick="editarUsuario('${usuario.matricula}')" title="Editar usuario">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-delete" onclick="eliminarUsuario('${usuario.matricula}')" title="Eliminar usuario">
                                <i class="fas fa-trash"></i>
                            </button>
                        </td>
                    `;
                    
                    tbody.appendChild(row);
                });
            } else {
                console.error('Error al cargar usuarios:', data.message);
                mostrarMensaje('Error al cargar usuarios', 'error');
            }
    });
}

function filtrarUsuarios() {
    const searchTerm = document.getElementById('search-users').value.toLowerCase();
    const tbody = document.getElementById('users-table-body');
    const rows = tbody.getElementsByTagName('tr');
    
    Array.from(rows).forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function ordenarUsuarios() {
    const sortBy = document.getElementById('sort-users').value;
    const tbody = document.getElementById('users-table-body');
    const rows = Array.from(tbody.getElementsByTagName('tr'));
    
    rows.sort((a, b) => {
        let aValue, bValue;
        
        switch(sortBy) {
            case 'nombre':
                aValue = a.cells[0].textContent;
                bValue = b.cells[0].textContent;
                return aValue.localeCompare(bValue);
            case 'puntos':
                aValue = parseInt(a.cells[4].textContent) || 0;
                bValue = parseInt(b.cells[4].textContent) || 0;
                return bValue - aValue; // Orden descendente
            case 'grado':
                aValue = a.cells[2].textContent;
                bValue = b.cells[2].textContent;
                return aValue.localeCompare(bValue);
            case 'fecha':
                // Por ahora usamos el orden original
                return 0;
        }
    });
    
    // Reinsertar filas ordenadas
    rows.forEach(row => tbody.appendChild(row));
}

function generarReporteCompleto() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const semestre = document.getElementById('report-semestre').value;
    const grupo = document.getElementById('report-grupo').value;
    
    let titulo = 'Reporte Completo de Usuarios - Econnect';
    let subtitulo = '';
    
    if (semestre && grupo) {
        subtitulo = `${semestre}° Semestre Grupo ${grupo.charAt(grupo.length-1)}`;
    } else if (semestre) {
        subtitulo = `${semestre}° Semestre`;
    } else {
        subtitulo = 'Todos los usuarios';
    }
    
    // Estadísticas del reporte
    const totalUsuarios = usuarios.length;
    const usuariosActivos = usuarios.filter(u => u.puntos > 0).length;
    const promedioPuntos = usuarios.length > 0 ? 
        Math.round(usuarios.reduce((sum, u) => sum + (u.puntos || 0), 0) / usuarios.length) : 0;
    
    // Crear contenido del reporte
    let contenido = `
        <html>
        <head>
            <title>${titulo}</title>
            <style>
                body { 
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                    margin: 20px; 
                    background-color: #f8fafc;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    padding: 30px;
                    border-radius: 12px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                .header { 
                    text-align: center; 
                    margin-bottom: 30px; 
                    border-bottom: 2px solid #22c55e;
                    padding-bottom: 20px;
                }
                .header h1 {
                    color: #22c55e;
                    margin: 0;
                    font-size: 2.5em;
                }
                .header .subtitle {
                    color: #64748b;
                    font-size: 1.2em;
                    margin: 10px 0;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }
                .stat-card {
                    background: #f1f5f9;
                    padding: 20px;
                    border-radius: 8px;
                    text-align: center;
                    border-left: 4px solid #22c55e;
                }
                .stat-number {
                    font-size: 2em;
                    font-weight: bold;
                    color: #22c55e;
                }
                .stat-label {
                    color: #64748b;
                    margin-top: 5px;
                }
                table { 
                    width: 100%; 
                    border-collapse: collapse; 
                    margin-top: 20px; 
                    background: white;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                    font-size: 0.9rem;
                }
                th, td { 
                    border: 1px solid #e2e8f0; 
                    padding: 8px; 
                    text-align: left; 
                }
                th { 
                    background-color: #22c55e; 
                    color: white;
                    font-weight: 600;
                    font-size: 0.85rem;
                }
                tr:nth-child(even) {
                    background-color: #f8fafc;
                }
                tr:hover {
                    background-color: #f1f5f9;
                }
                .status-active {
                    color: #22c55e;
                    font-weight: 600;
                }
                .status-inactive {
                    color: #ef4444;
                    font-weight: 600;
                }
                .progress-bar {
                    width: 100%;
                    height: 8px;
                    background-color: #e2e8f0;
                    border-radius: 4px;
                    overflow: hidden;
                }
                .progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #22c55e, #16a34a);
                    border-radius: 4px;
                    transition: width 0.3s ease;
                }
                .footer {
                    margin-top: 30px;
                    text-align: center;
                    color: #64748b;
                    font-size: 0.9em;
                }
                @media print {
                    body { margin: 0; }
                    .container { box-shadow: none; }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>${titulo}</h1>
                    <div class="subtitle">${subtitulo}</div>
                    <p>Generado el: ${new Date().toLocaleDateString('es-ES', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}</p>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-number">${totalUsuarios}</div>
                        <div class="stat-label">Total de Usuarios</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${usuariosActivos}</div>
                        <div class="stat-label">Usuarios Activos</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${promedioPuntos}</div>
                        <div class="stat-label">Promedio de Puntos</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${totalUsuarios > 0 ? Math.round((usuariosActivos / totalUsuarios) * 100) : 0}%</div>
                        <div class="stat-label">Tasa de Actividad</div>
                    </div>
                </div>
                
                <table>
                    <thead>
                        <tr>
                            <th>Nombre Completo</th>
                            <th>Matrícula</th>
                            <th>Correo Electrónico</th>
                            <th>Semestre</th>
                            <th>Materia</th>
                            <th>Puntos</th>
                            <th>Nivel</th>
                            <th>% Avance</th>
                            <th>Estado</th>
                            <th>Fecha Registro</th>
                        </tr>
                    </thead>
                    <tbody>
    `;
    
    usuarios.forEach(usuario => {
        const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
        const estado = (usuario.puntos || 0) > 0 ? 'Activo' : 'Inactivo';
        const estadoClass = (usuario.puntos || 0) > 0 ? 'status-active' : 'status-inactive';
        const fechaRegistro = usuario.fechaRegistro || 'N/A';
        
        // Calcular porcentaje de avance
        const puntosNivelActual = (nivel - 1) * 100;
        const puntosEnNivel = (usuario.puntos || 0) - puntosNivelActual;
        const porcentajeAvance = Math.round((puntosEnNivel / 100) * 100);
        
        contenido += `
            <tr>
                <td>${usuario.nombre} ${usuario.apellidoPaterno} ${usuario.apellidoMaterno}</td>
                <td>${usuario.matricula}</td>
                <td>${usuario.correo || usuario.email || 'N/A'}</td>
                <td>${usuario.grado || 'N/A'}</td>
                <td>${usuario.materia || 'N/A'}</td>
                <td>${usuario.puntos || 0}</td>
                <td>Nivel ${nivel}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${porcentajeAvance}%"></div>
                        </div>
                        <span style="font-weight: 600; min-width: 30px;">${porcentajeAvance}%</span>
                    </div>
                </td>
                <td class="${estadoClass}">${estado}</td>
                <td>${fechaRegistro}</td>
            </tr>
        `;
    });
    
    contenido += `
                    </tbody>
                </table>
                
                <div class="footer">
                    <p>Reporte generado automáticamente por Econnect - Plataforma de Sostenibilidad Ambiental</p>
                    <p>© ${new Date().getFullYear()} Econnect. Todos los derechos reservados.</p>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // Generar PDF usando la API del navegador
    const ventana = window.open('', '_blank');
    ventana.document.write(contenido);
    ventana.document.close();
    
    // Esperar a que se cargue el contenido antes de imprimir
    setTimeout(() => {
        ventana.print();
    }, 500);
}

function exportarExcel() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const semestre = document.getElementById('report-semestre').value;
    const grupo = document.getElementById('report-grupo').value;
    
    // Filtrar usuarios si hay filtros aplicados
    let usuariosFiltrados = usuarios;
    if (semestre) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.grado && usuario.grado.startsWith(semestre)
        );
    }
    if (grupo) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.grado === grupo
        );
    }
    
    // Crear contenido CSV con BOM para caracteres especiales
    let csvContent = '\uFEFF'; // BOM para UTF-8
    csvContent += 'Nombre Completo,Matrícula,Correo Electrónico,Semestre,Materia,Puntos,Nivel,% Avance,Estado,Fecha Registro\n';
    
    usuariosFiltrados.forEach(usuario => {
        const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
        const estado = (usuario.puntos || 0) > 0 ? 'Activo' : 'Inactivo';
        const nombreCompleto = `${usuario.nombre} ${usuario.apellidoPaterno} ${usuario.apellidoMaterno}`;
        const fechaRegistro = usuario.fechaRegistro || 'N/A';
        const correo = usuario.correo || usuario.email || 'N/A';
        
        // Calcular porcentaje de avance
        const puntosNivelActual = (nivel - 1) * 100;
        const puntosEnNivel = (usuario.puntos || 0) - puntosNivelActual;
        const porcentajeAvance = Math.round((puntosEnNivel / 100) * 100);
        
        csvContent += `"${nombreCompleto}","${usuario.matricula}","${correo}","${usuario.grado || 'N/A'}","${usuario.materia || 'N/A'}",${usuario.puntos || 0},${nivel},${porcentajeAvance}%,"${estado}","${fechaRegistro}"\n`;
    });
    
    // Crear nombre del archivo con fecha y filtros
    let nombreArchivo = 'reporte_usuarios';
    if (semestre && grupo) {
        nombreArchivo += `_${semestre}sem_grupo${grupo.charAt(grupo.length-1)}`;
    } else if (semestre) {
        nombreArchivo += `_${semestre}semestre`;
    }
    nombreArchivo += `_${new Date().toISOString().split('T')[0]}.csv`;
    
    // Crear y descargar archivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', nombreArchivo);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Mostrar notificación
    mostrarNotificacion(`Reporte exportado exitosamente: ${nombreArchivo}`);
}

// Nueva función para exportar reporte en formato JSON
function exportarJSON() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const semestre = document.getElementById('report-semestre').value;
    const grupo = document.getElementById('report-grupo').value;
    
    // Filtrar usuarios si hay filtros aplicados
    let usuariosFiltrados = usuarios;
    if (semestre) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.grado && usuario.grado.startsWith(semestre)
        );
    }
    if (grupo) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.grado === grupo
        );
    }
    
    // Crear objeto de reporte
    const reporte = {
        metadata: {
            titulo: 'Reporte de Usuarios - Econnect',
            fechaGeneracion: new Date().toISOString(),
            totalUsuarios: usuariosFiltrados.length,
            filtros: {
                semestre: semestre || 'Todos',
                grupo: grupo || 'Todos'
            }
        },
        estadisticas: {
            totalUsuarios: usuariosFiltrados.length,
            usuariosActivos: usuariosFiltrados.filter(u => u.puntos > 0).length,
            promedioPuntos: usuariosFiltrados.length > 0 ? 
                Math.round(usuariosFiltrados.reduce((sum, u) => sum + (u.puntos || 0), 0) / usuariosFiltrados.length) : 0
        },
        usuarios: usuariosFiltrados.map(usuario => {
            const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
            const estado = (usuario.puntos || 0) > 0 ? 'Activo' : 'Inactivo';
            
            // Calcular porcentaje de avance
            const puntosNivelActual = (nivel - 1) * 100;
            const puntosEnNivel = (usuario.puntos || 0) - puntosNivelActual;
            const porcentajeAvance = Math.round((puntosEnNivel / 100) * 100);
            
            return {
                ...usuario,
                nivel: nivel,
                estado: estado,
                porcentajeAvance: porcentajeAvance,
                correoElectronico: usuario.correo || usuario.email || 'N/A'
            };
        })
    };
    
    // Crear nombre del archivo
    let nombreArchivo = 'reporte_usuarios';
    if (semestre && grupo) {
        nombreArchivo += `_${semestre}sem_grupo${grupo.charAt(grupo.length-1)}`;
    } else if (semestre) {
        nombreArchivo += `_${semestre}semestre`;
    }
    nombreArchivo += `_${new Date().toISOString().split('T')[0]}.json`;
    
    // Crear y descargar archivo
    const blob = new Blob([JSON.stringify(reporte, null, 2)], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', nombreArchivo);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Mostrar notificación
    mostrarNotificacion(`Reporte JSON exportado exitosamente: ${nombreArchivo}`);
}

// Nueva función para generar reporte detallado por grupo
function generarReportePorGrupo() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Agrupar usuarios por semestre y grupo
    const grupos = {};
    usuarios.forEach(usuario => {
        if (usuario.grado) {
            const semestre = usuario.grado.charAt(0);
            const grupo = usuario.grado.charAt(1);
            const key = `${semestre}${grupo}`;
            
            if (!grupos[key]) {
                grupos[key] = {
                    semestre: semestre,
                    grupo: grupo,
                    usuarios: [],
                    estadisticas: {
                        total: 0,
                        activos: 0,
                        promedioPuntos: 0,
                        puntosMaximos: 0
                    }
                };
            }
            
            grupos[key].usuarios.push(usuario);
        }
    });
    
    // Calcular estadísticas por grupo
    Object.values(grupos).forEach(grupo => {
        grupo.estadisticas.total = grupo.usuarios.length;
        grupo.estadisticas.activos = grupo.usuarios.filter(u => u.puntos > 0).length;
        grupo.estadisticas.promedioPuntos = grupo.usuarios.length > 0 ? 
            Math.round(grupo.usuarios.reduce((sum, u) => sum + (u.puntos || 0), 0) / grupo.usuarios.length) : 0;
        grupo.estadisticas.puntosMaximos = Math.max(...grupo.usuarios.map(u => u.puntos || 0));
    });
    
    // Crear contenido del reporte
    let contenido = `
        <html>
        <head>
            <title>Reporte por Grupos - Econnect</title>
            <style>
                body { 
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                    margin: 20px; 
                    background-color: #f8fafc;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    padding: 30px;
                    border-radius: 12px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                .header { 
                    text-align: center; 
                    margin-bottom: 30px; 
                    border-bottom: 2px solid #22c55e;
                    padding-bottom: 20px;
                }
                .header h1 {
                    color: #22c55e;
                    margin: 0;
                }
                .grupo-section {
                    margin-bottom: 40px;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    overflow: hidden;
                }
                .grupo-header {
                    background: #22c55e;
                    color: white;
                    padding: 15px 20px;
                    font-weight: 600;
                    font-size: 1.2em;
                }
                .grupo-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                    gap: 15px;
                    padding: 20px;
                    background: #f8fafc;
                }
                .stat-item {
                    text-align: center;
                    padding: 10px;
                    background: white;
                    border-radius: 6px;
                    border-left: 4px solid #22c55e;
                }
                .stat-number {
                    font-size: 1.5em;
                    font-weight: bold;
                    color: #22c55e;
                }
                .stat-label {
                    color: #64748b;
                    font-size: 0.9em;
                }
                table { 
                    width: 100%; 
                    border-collapse: collapse; 
                    font-size: 0.85rem;
                }
                th, td { 
                    border: 1px solid #e2e8f0; 
                    padding: 8px; 
                    text-align: left; 
                }
                th { 
                    background-color: #f1f5f9; 
                    font-weight: 600;
                }
                tr:nth-child(even) {
                    background-color: #f8fafc;
                }
                .progress-bar {
                    width: 100%;
                    height: 6px;
                    background-color: #e2e8f0;
                    border-radius: 3px;
                    overflow: hidden;
                }
                .progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #22c55e, #16a34a);
                    border-radius: 3px;
                }
                .footer {
                    margin-top: 30px;
                    text-align: center;
                    color: #64748b;
                    font-size: 0.9em;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Reporte por Grupos - Econnect</h1>
                    <p>Generado el: ${new Date().toLocaleDateString('es-ES', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}</p>
                </div>
    `;
    
    // Ordenar grupos por semestre y grupo
    const gruposOrdenados = Object.values(grupos).sort((a, b) => {
        if (a.semestre !== b.semestre) return a.semestre - b.semestre;
        return a.grupo.localeCompare(b.grupo);
    });
    
    gruposOrdenados.forEach(grupo => {
        contenido += `
            <div class="grupo-section">
                <div class="grupo-header">
                    ${grupo.semestre}° Semestre - Grupo ${grupo.grupo}
                </div>
                <div class="grupo-stats">
                    <div class="stat-item">
                        <div class="stat-number">${grupo.estadisticas.total}</div>
                        <div class="stat-label">Total Usuarios</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${grupo.estadisticas.activos}</div>
                        <div class="stat-label">Usuarios Activos</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${grupo.estadisticas.promedioPuntos}</div>
                        <div class="stat-label">Promedio Puntos</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${grupo.estadisticas.puntosMaximos}</div>
                        <div class="stat-label">Puntos Máximos</div>
                    </div>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Nombre Completo</th>
                            <th>Matrícula</th>
                            <th>Correo Electrónico</th>
                            <th>Materia</th>
                            <th>Puntos</th>
                            <th>Nivel</th>
                            <th>% Avance</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        grupo.usuarios.forEach(usuario => {
            const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
            const estado = (usuario.puntos || 0) > 0 ? 'Activo' : 'Inactivo';
            const correo = usuario.correo || usuario.email || 'N/A';
            
            // Calcular porcentaje de avance
            const puntosNivelActual = (nivel - 1) * 100;
            const puntosEnNivel = (usuario.puntos || 0) - puntosNivelActual;
            const porcentajeAvance = Math.round((puntosEnNivel / 100) * 100);
            
            contenido += `
                <tr>
                    <td>${usuario.nombre} ${usuario.apellidoPaterno} ${usuario.apellidoMaterno}</td>
                    <td>${usuario.matricula}</td>
                    <td>${correo}</td>
                    <td>${usuario.materia || 'N/A'}</td>
                    <td>${usuario.puntos || 0}</td>
                    <td>Nivel ${nivel}</td>
                    <td>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${porcentajeAvance}%"></div>
                            </div>
                            <span style="font-weight: 600; min-width: 25px;">${porcentajeAvance}%</span>
                        </div>
                    </td>
                    <td>${estado}</td>
                </tr>
            `;
        });
        
        contenido += `
                    </tbody>
                </table>
            </div>
        `;
    });
    
    contenido += `
                <div class="footer">
                    <p>Reporte generado automáticamente por Econnect - Plataforma de Sostenibilidad Ambiental</p>
                    <p>© ${new Date().getFullYear()} Econnect. Todos los derechos reservados.</p>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // Generar PDF
    const ventana = window.open('', '_blank');
    ventana.document.write(contenido);
    ventana.document.close();
    
    setTimeout(() => {
        ventana.print();
    }, 500);
}

function verDetallesUsuario(matricula) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuario = usuarios.find(u => u.matricula === matricula);
    
    if (usuario) {
        const detalles = `
            Nombre: ${usuario.nombre} ${usuario.apellidoPaterno} ${usuario.apellidoMaterno}
            Matrícula: ${usuario.matricula}
            Correo: ${usuario.correo}
            Semestre: ${usuario.grado}
            Materia: ${usuario.materia}
            Puntos: ${usuario.puntos || 0}
            Nivel: ${Math.floor((usuario.puntos || 0) / 100) + 1}
            Desafíos completados: ${usuario.desafiosCompletados ? usuario.desafiosCompletados.length : 0}
        `;
        
        alert(detalles);
    }
}

function editarUsuario(matricula) {
    // Por ahora solo mostramos un mensaje
    alert(`Función de edición para usuario ${matricula} - En desarrollo`);
}

function eliminarUsuario(matricula) {
    if (confirm(`¿Estás seguro de que quieres eliminar al usuario con matrícula ${matricula}?`)) {
        const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
        const usuariosFiltrados = usuarios.filter(u => u.matricula !== matricula);
        localStorage.setItem('usuarios', JSON.stringify(usuariosFiltrados));
        
        mostrarMensaje('Usuario eliminado correctamente', 'success');
        generarReporte(); // Actualizar la tabla
    }
}

// Función para mostrar la sección de reportes cuando el usuario es administrador
function mostrarSeccionReportes() {
    document.getElementById('admin-reportes').style.display = 'block';
    generarReporte(); // Cargar datos iniciales
}

// Modificar la función actualizarUI para incluir la sección de reportes
function actualizarUI() {
    const usuarioActual = JSON.parse(localStorage.getItem('usuario_actual'));
    if (!usuarioActual) return;
    
    // Actualizar elementos de la UI si existen
    const nivelBadge = document.getElementById('nivel-badge');
    if (nivelBadge) {
        nivelBadge.textContent = `Nivel ${usuarioActual.nivel || 1}`;
    }
    
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = `${(usuarioActual.puntos || 0) / 1000 * 100}%`;
    }
    
    const progressText = document.querySelector('.progress-container p');
    if (progressText) {
        progressText.textContent = `${usuarioActual.puntos || 0} / 1000 puntos`;
    }
    
    const userPoints = document.getElementById('user-points');
    if (userPoints) {
        userPoints.textContent = usuarioActual.puntos || 0;
    }

    // Verificar si el usuario es administrador - SOLO admin@econnect.com
    const esAdmin = usuarioActual && (
        usuarioActual.email === 'admin@econnect.com' || 
        usuarioActual.correo === 'admin@econnect.com'
    );
    
    const adminCupones = document.getElementById('admin-cupones');
    const adminReportes = document.getElementById('admin-reportes');
    const adminDesafios = document.getElementById('admin-desafios');

    if (esAdmin) {
        console.log('Usuario administrador detectado:', usuarioActual.email || usuarioActual.correo);
        
        if (adminCupones) {
            adminCupones.style.display = 'block';
            console.log('Sección admin-cupones mostrada');
        }
        if (adminReportes) {
            adminReportes.style.display = 'block';
            console.log('Sección admin-reportes mostrada');
            // Inicializar reportes si estamos en la sección de recompensas
            if (document.getElementById('recompensas').classList.contains('active')) {
                setTimeout(() => {
                    generarReporte();
                }, 100);
            }
        }
        if (adminDesafios) {
            adminDesafios.style.display = 'block';
            console.log('Sección admin-desafios mostrada');
        }
        
        // Mostrar indicador visual de que es admin
        const header = document.querySelector('header');
        if (header) {
            header.style.borderBottom = '3px solid #22c55e';
        }
    } else {
        console.log('Usuario regular:', usuarioActual.email || usuarioActual.correo);
        
        if (adminCupones) adminCupones.style.display = 'none';
        if (adminReportes) adminReportes.style.display = 'none';
        if (adminDesafios) adminDesafios.style.display = 'none';
        
        // Remover indicador visual de admin si existe
        const header = document.querySelector('header');
        if (header) {
            header.style.borderBottom = '';
        }
    }
}

// Función para inicializar datos de prueba (solo para desarrollo)
function inicializarDatosPrueba() {
    const usuariosExistentes = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Crear cuenta de administrador si no existe - SOLO admin@econnect.com
    const adminExiste = usuariosExistentes.find(u => 
        u.correo === 'admin@econnect.com' || u.email === 'admin@econnect.com'
    );
    if (!adminExiste) {
        const adminUser = {
            nombre: 'Administrador',
            apellidoPaterno: 'Econnect',
            apellidoMaterno: 'Sistema',
            matricula: 'ADMIN001',
            correo: 'admin@econnect.com',
            email: 'admin@econnect.com', // Asegurar compatibilidad
            grado: 'ADMIN',
            materia: 'Administración del Sistema',
            puntos: 9999,
            nivel: 100,
            fechaRegistro: new Date().toISOString().split('T')[0],
            clave: '123'
        };
        usuariosExistentes.push(adminUser);
        console.log('Cuenta de administrador creada automáticamente: admin@econnect.com');
    }
    
    // Solo agregar datos de prueba si no hay usuarios existentes (excepto admin)
    if (usuariosExistentes.length <= 1) {
        const usuariosPrueba = [
            {
                nombre: 'Ana',
                apellidoPaterno: 'García',
                apellidoMaterno: 'López',
                matricula: '2024001',
                correo: 'ana.garcia@email.com',
                grado: '1A',
                materia: 'Matemáticas',
                puntos: 150,
                nivel: 2,
                fechaRegistro: '2024-01-15'
            },
            {
                nombre: 'Carlos',
                apellidoPaterno: 'Martínez',
                apellidoMaterno: 'Rodríguez',
                matricula: '2024002',
                correo: 'carlos.martinez@email.com',
                grado: '1B',
                materia: 'Física',
                puntos: 75,
                nivel: 1,
                fechaRegistro: '2024-01-16'
            },
            {
                nombre: 'María',
                apellidoPaterno: 'Hernández',
                apellidoMaterno: 'González',
                matricula: '2024003',
                correo: 'maria.hernandez@email.com',
                grado: '2A',
                materia: 'Química',
                puntos: 300,
                nivel: 4,
                fechaRegistro: '2024-01-17'
            },
            {
                nombre: 'Luis',
                apellidoPaterno: 'Fernández',
                apellidoMaterno: 'Pérez',
                matricula: '2024004',
                correo: 'luis.fernandez@email.com',
                grado: '2B',
                materia: 'Biología',
                puntos: 0,
                nivel: 1,
                fechaRegistro: '2024-01-18'
            },
            {
                nombre: 'Sofía',
                apellidoPaterno: 'Díaz',
                apellidoMaterno: 'Morales',
                matricula: '2024005',
                correo: 'sofia.diaz@email.com',
                grado: '3A',
                materia: 'Historia',
                puntos: 450,
                nivel: 5,
                fechaRegistro: '2024-01-19'
            },
            {
                nombre: 'Diego',
                apellidoPaterno: 'Jiménez',
                apellidoMaterno: 'Vargas',
                matricula: '2024006',
                correo: 'diego.jimenez@email.com',
                grado: '3B',
                materia: 'Literatura',
                puntos: 200,
                nivel: 3,
                fechaRegistro: '2024-01-20'
            },
            {
                nombre: 'Valeria',
                apellidoPaterno: 'Ruiz',
                apellidoMaterno: 'Castro',
                matricula: '2024007',
                correo: 'valeria.ruiz@email.com',
                grado: '4A',
                materia: 'Filosofía',
                puntos: 600,
                nivel: 7,
                fechaRegistro: '2024-01-21'
            },
            {
                nombre: 'Roberto',
                apellidoPaterno: 'Moreno',
                apellidoMaterno: 'Silva',
                matricula: '2024008',
                correo: 'roberto.moreno@email.com',
                grado: '4B',
                materia: 'Psicología',
                puntos: 125,
                nivel: 2,
                fechaRegistro: '2024-01-22'
            },
            {
                nombre: 'Carmen',
                apellidoPaterno: 'Alvarez',
                apellidoMaterno: 'Reyes',
                matricula: '2024009',
                correo: 'carmen.alvarez@email.com',
                grado: '5A',
                materia: 'Economía',
                puntos: 800,
                nivel: 9,
                fechaRegistro: '2024-01-23'
            },
            {
                nombre: 'Javier',
                apellidoPaterno: 'Torres',
                apellidoMaterno: 'Flores',
                matricula: '2024010',
                correo: 'javier.torres@email.com',
                grado: '5B',
                materia: 'Administración',
                puntos: 350,
                nivel: 4,
                fechaRegistro: '2024-01-24'
            }
        ];
        
        usuariosExistentes.push(...usuariosPrueba);
        console.log('Datos de prueba inicializados');
    }
    
    localStorage.setItem('usuarios', JSON.stringify(usuariosExistentes));
}

// Llamar a la función de inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    inicializarDatosPrueba();
    // ... resto del código existente
});

// Función de depuración para verificar el estado del administrador
function debugAdminStatus() {
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    console.log('=== DEBUG ADMIN STATUS ===');
    console.log('Usuario actual:', usuario);
    console.log('Email del usuario:', usuario ? (usuario.email || usuario.correo) : 'No hay usuario');
    console.log('¿Es admin por email?:', usuario ? (usuario.email === 'admin@econnect.com' || usuario.correo === 'admin@econnect.com') : false);
    
    const adminCupones = document.getElementById('admin-cupones');
    const adminReportes = document.getElementById('admin-reportes');
    const adminDesafios = document.getElementById('admin-desafios');
    
    console.log('Elementos DOM encontrados:');
    console.log('- admin-cupones:', adminCupones);
    console.log('- admin-reportes:', adminReportes);
    console.log('- admin-desafios:', adminDesafios);
    
    if (adminCupones) console.log('admin-cupones display:', adminCupones.style.display);
    if (adminReportes) console.log('admin-reportes display:', adminReportes.style.display);
    if (adminDesafios) console.log('admin-desafios display:', adminDesafios.style.display);
    
    console.log('=== FIN DEBUG ===');
}

// Función para forzar la visualización de secciones de administrador
function forzarMostrarAdmin() {
    console.log('=== FORZANDO MOSTRAR ADMIN ===');
    
    const adminCupones = document.getElementById('admin-cupones');
    const adminReportes = document.getElementById('admin-reportes');
    const adminDesafios = document.getElementById('admin-desafios');
    
    if (adminCupones) {
        adminCupones.style.display = 'block';
        console.log('admin-cupones mostrado');
    }
    
    if (adminReportes) {
        adminReportes.style.display = 'block';
        console.log('admin-reportes mostrado');
        // Inicializar reportes
        setTimeout(() => {
            generarReporte();
        }, 100);
    }
    
    if (adminDesafios) {
        adminDesafios.style.display = 'block';
        console.log('admin-desafios mostrado');
    }
    
    // Mostrar información del usuario
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    alert(`Usuario: ${usuario ? (usuario.email || usuario.correo) : 'No hay usuario'}\nSecciones de admin forzadas a mostrar.`);
}

// Función para verificar el estado del administrador
function verificarAdmin() {
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    const esAdmin = usuario && (usuario.email === 'admin@econnect.com' || usuario.correo === 'admin@econnect.com');
    
    const adminCupones = document.getElementById('admin-cupones');
    const adminReportes = document.getElementById('admin-reportes');
    const adminDesafios = document.getElementById('admin-desafios');
    
    let mensaje = `=== VERIFICACIÓN DE ADMINISTRADOR ===\n\n`;
    mensaje += `Usuario actual: ${usuario ? (usuario.email || usuario.correo) : 'No hay usuario'}\n`;
    mensaje += `Email: ${usuario ? (usuario.email || usuario.correo) : 'No hay email'}\n`;
    mensaje += `¿Es admin?: ${esAdmin}\n\n`;
    mensaje += `Elementos DOM:\n`;
    mensaje += `- admin-cupones: ${adminCupones ? 'Encontrado' : 'No encontrado'}\n`;
    mensaje += `- admin-reportes: ${adminReportes ? 'Encontrado' : 'No encontrado'}\n`;
    mensaje += `- admin-desafios: ${adminDesafios ? 'Encontrado' : 'No encontrado'}\n\n`;
    
    if (adminCupones) mensaje += `admin-cupones display: ${adminCupones.style.display}\n`;
    if (adminReportes) mensaje += `admin-reportes display: ${adminReportes.style.display}\n`;
    if (adminDesafios) mensaje += `admin-desafios display: ${adminDesafios.style.display}\n`;
    
    alert(mensaje);
    
    // Si no es admin pero debería serlo, forzar mostrar
    if (!esAdmin && usuario && (usuario.email === 'admin@econnect.com' || usuario.correo === 'admin@econnect.com')) {
        if (confirm('El usuario debería ser admin pero no se detectó. ¿Forzar mostrar secciones?')) {
            forzarMostrarAdmin();
        }
    }
}

// Función para diagnosticar problemas de administrador
function diagnosticarAdmin() {
    const usuario = JSON.parse(localStorage.getItem('usuario_actual'));
    const esAdmin = usuario && (usuario.email === 'admin@econnect.com' || usuario.correo === 'admin@econnect.com');
    
    const adminCupones = document.getElementById('admin-cupones');
    const adminReportes = document.getElementById('admin-reportes');
    const adminDesafios = document.getElementById('admin-desafios');
    
    let mensaje = `=== DIAGNÓSTICO DE ADMINISTRADOR ===\n\n`;
    mensaje += `Usuario actual: ${usuario ? (usuario.email || usuario.correo) : 'No hay usuario'}\n`;
    mensaje += `Email: ${usuario ? (usuario.email || usuario.correo) : 'No hay email'}\n`;
    mensaje += `¿Es admin?: ${esAdmin}\n`;
    mensaje += `¿Email es admin@econnect.com?: ${usuario ? (usuario.email === 'admin@econnect.com' || usuario.correo === 'admin@econnect.com') : false}\n\n`;
    
    mensaje += `Elementos DOM:\n`;
    mensaje += `- admin-cupones: ${adminCupones ? 'Encontrado' : 'No encontrado'}\n`;
    mensaje += `- admin-reportes: ${adminReportes ? 'Encontrado' : 'No encontrado'}\n`;
    mensaje += `- admin-desafios: ${adminDesafios ? 'Encontrado' : 'No encontrado'}\n\n`;
    
    if (adminCupones) mensaje += `admin-cupones display: ${adminCupones.style.display}\n`;
    if (adminReportes) mensaje += `admin-reportes display: ${adminReportes.style.display}\n`;
    if (adminDesafios) mensaje += `admin-desafios display: ${adminDesafios.style.display}\n`;
    
    mensaje += `\n=== ACCIONES ===\n`;
    mensaje += `1. Si eres admin pero no ves las opciones, se forzarán a mostrar\n`;
    mensaje += `2. Si no eres admin, se te explicará cómo crear una cuenta admin\n`;
    
    alert(mensaje);
    
    // Si es admin pero no ve las opciones, forzar mostrar
    if (esAdmin) {
        if (confirm('¿Forzar mostrar todas las secciones de administrador?')) {
            forzarMostrarAdmin();
        }
    } else {
        if (confirm('¿Quieres crear una cuenta de administrador?')) {
            alert('Para crear una cuenta de administrador:\n\n1. Cierra sesión\n2. Regístrate con el correo: admin@econnect.com\n3. Inicia sesión con esa cuenta\n4. Ve a la sección de Recompensas\n\nNOTA: Solo el correo admin@econnect.com tiene acceso al panel administrador.');
        }
    }
}

function generarEstadisticasAdicionales(usuarios) {
    const container = document.getElementById('additional-stats');
    
    // Calcular estadísticas por nivel
    const niveles = {};
    const porcentajesAvance = [];
    
    usuarios.forEach(usuario => {
        const nivel = Math.floor((usuario.puntos || 0) / 100) + 1;
        if (!niveles[nivel]) {
            niveles[nivel] = 0;
        }
        niveles[nivel]++;
        
        // Calcular porcentaje de avance
        const puntosNivelActual = (nivel - 1) * 100;
        const puntosEnNivel = (usuario.puntos || 0) - puntosNivelActual;
        const porcentajeAvance = Math.round((puntosEnNivel / 100) * 100);
        porcentajesAvance.push(porcentajeAvance);
    });
    
    // Calcular estadísticas de porcentaje de avance
    const promedioAvance = porcentajesAvance.length > 0 ? 
        Math.round(porcentajesAvance.reduce((sum, p) => sum + p, 0) / porcentajesAvance.length) : 0;
    
    const usuariosAvanzados = porcentajesAvance.filter(p => p >= 50).length;
    const usuariosPrincipiantes = porcentajesAvance.filter(p => p < 25).length;
    
    // Encontrar el nivel más común
    const nivelMasComun = Object.keys(niveles).reduce((a, b) => niveles[a] > niveles[b] ? a : b, 1);
    
    container.innerHTML = `
        <h4>Estadísticas Detalladas</h4>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-layer-group"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${nivelMasComun}</div>
                    <div class="stat-label">Nivel Más Común</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-percentage"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${promedioAvance}%</div>
                    <div class="stat-label">Promedio de Avance</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-rocket"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${usuariosAvanzados}</div>
                    <div class="stat-label">Usuarios Avanzados (≥50%)</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-seedling"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">${usuariosPrincipiantes}</div>
                    <div class="stat-label">Usuarios Principiantes (<25%)</div>
                </div>
            </div>
        </div>
        
        <div class="nivel-distribution">
            <h5>Distribución por Niveles</h5>
            <div class="nivel-bars">
                ${Object.keys(niveles).sort((a, b) => a - b).map(nivel => `
                    <div class="nivel-bar">
                        <div class="nivel-label">Nivel ${nivel}</div>
                        <div class="nivel-progress">
                            <div class="nivel-fill" style="width: ${(niveles[nivel] / usuarios.length) * 100}%"></div>
                        </div>
                        <div class="nivel-count">${niveles[nivel]} usuarios</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}