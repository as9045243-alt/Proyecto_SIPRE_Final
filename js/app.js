// BASE DE USUARIOS LOCAL (Misma estructura que app.js visto en clase)
const base = [
    { user: 'admin@utleon.edu.mx', pass: '123', nombre: 'Angel Solorio', rol: 'Administrador', url: 'panel.html' },
    { user: 'encargado@utleon.edu.mx', pass: '123', nombre: 'Karen Moreno', rol: 'Encargado', url: 'inventario.html' },
    { user: 'alumno@utleon.edu.mx', pass: '123', nombre: 'Alan Uriel', rol: 'Estudiante', url: 'prestamos.html' },
    { user: 'docente@utleon.edu.mx', pass: '123', nombre: 'Arath Rocha', rol: 'Docente', url: 'prestamos.html' }
];

// CONFIGURACION DE API REST SNIPE-IT
const urlApiHardware = 'https://develop.snipeitapp.com/api/v1/hardware';
const urlApiAccessories = 'https://develop.snipeitapp.com/api/v1/accessories';

// CATEGORIAS BASE DEL INVENTARIO
const categoriasBase = [
    'Cómputo y Redes',
    'Audiovisual y Conectividad',
    'Biblioteca y Estudio',
    'Deportes y Recreación',
    'Laboratorios de Ciencias y Salud',
    'Logística de Eventos y Seguridad'
];

// CATALOGO INICIAL DEL INVENTARIO
const materialesBase = [
    { codigo: 'HW-01', nombre: 'Laptop Dell Latitude 5430 (Serie DL-8841)', categoria: 'Cómputo y Redes', tipoRegistro: 'hardware', disponibles: 1, total: 1, descripcion: 'Equipo individual de cómputo con cargador original.' },
    { codigo: 'HW-02', nombre: 'Proyector Epson Full HD (Serie EP-3310)', categoria: 'Audiovisual y Conectividad', tipoRegistro: 'hardware', disponibles: 1, total: 1, descripcion: 'Equipo individual audiovisual con control remoto y cable HDMI.' },
    { codigo: 'HW-03', nombre: 'Microscopio Óptico Binocular (Serie MC-109)', categoria: 'Laboratorios de Ciencias y Salud', tipoRegistro: 'hardware', disponibles: 1, total: 1, descripcion: 'Equipo individual de laboratorio clínico y biología.' },
    { codigo: 'ACC-01', nombre: 'Libro de texto Ingeniería de Software', categoria: 'Biblioteca y Estudio', tipoRegistro: 'accessories', disponibles: 12, total: 15, descripcion: 'Material bibliográfico escolar gestionado por cantidad.' },
    { codigo: 'ACC-02', nombre: 'Balón de Fútbol, Básquetbol y Voleibol', categoria: 'Deportes y Recreación', tipoRegistro: 'accessories', disponibles: 15, total: 20, descripcion: 'Material deportivo escolar gestionado por cantidad.' },
    { codigo: 'ACC-03', nombre: 'Cable HDMI 2.0 y Extensión Eléctrica 10m', categoria: 'Audiovisual y Conectividad', tipoRegistro: 'accessories', disponibles: 14, total: 18, descripcion: 'Accesorios de conectividad escolar por cantidad.' }
];

// PRESTAMOS INICIALES DEL SISTEMA
const prestamosIniciales = [
    { matricula: '23001122', solicitante: 'Juanito Pérez', usuarioCorreo: 'juanito@utleon.edu.mx', codigoEquipo: 'HW-02', equipo: 'Proyector Epson Full HD (Serie EP-3310)', cantidad: 1, fechaLimite: '2026-11-25', estado: 'Vencido', observaciones: '' },
    { matricula: '23004455', solicitante: 'Alan Uriel', usuarioCorreo: 'alumno@utleon.edu.mx', codigoEquipo: 'ACC-03', equipo: 'Cable HDMI 2.0 y Extensión Eléctrica 10m', cantidad: 1, fechaLimite: '2026-12-10', estado: 'Activo', observaciones: '' },
    { matricula: '23007788', solicitante: 'Juancho López', usuarioCorreo: 'juancho@utleon.edu.mx', codigoEquipo: 'ACC-01', equipo: 'Libro de texto Ingeniería de Software', cantidad: 1, fechaLimite: '2026-11-30', estado: 'Devuelto', observaciones: 'Buen estado' }
];

// FUNCIONES SENCILLAS PARA LEER DATOS DE LOCALSTORAGE
function obtenerUsuarios() {
    const guardados = JSON.parse(localStorage.getItem('sipre_usuarios'));
    if (guardados) {
        return guardados;
    }
    localStorage.setItem('sipre_usuarios', JSON.stringify(base));
    return base;
}

function obtenerInventario() {
    const guardados = JSON.parse(localStorage.getItem('sipre_inventario'));
    if (guardados) {
        return guardados;
    }
    localStorage.setItem('sipre_inventario', JSON.stringify(materialesBase));
    return materialesBase;
}

function obtenerPrestamos() {
    const guardados = JSON.parse(localStorage.getItem('sipre_prestamos'));
    if (guardados) {
        return guardados;
    }
    localStorage.setItem('sipre_prestamos', JSON.stringify(prestamosIniciales));
    return prestamosIniciales;
}

function inicializarDatos() {
    obtenerUsuarios();
    obtenerInventario();
    obtenerPrestamos();
}

// INICIAR SESION (Misma estructura que app.js de clase)
function iniciarSesion(e) {
    e.preventDefault();
    const inputUser = document.getElementById('inputUser').value.trim().toLowerCase();
    const inputPass = document.getElementById('inputPass').value.trim();

    const usuarios = obtenerUsuarios();
    const usuarioAutenticado = usuarios.find(
        u => u.user.toLowerCase() === inputUser && u.pass === inputPass
    );

    if (usuarioAutenticado) {
        registrarAcceso();
        sessionStorage.setItem('sesionActiva', JSON.stringify(usuarioAutenticado));
        window.location.href = usuarioAutenticado.url;
    } else {
        document.getElementById('errorMsg').classList.remove('d-none');
    }
}

// SALTAR LOGIN SI YA HAY SESION ACTIVA
function saltarLoginSiAutenticado() {
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    if (sesion) {
        alert(`Ya tienes una sesión iniciada como ${sesion.rol}`);
        window.location.href = sesion.url;
    }
}

// CERRAR SESION
function cerrarSesion() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        sessionStorage.removeItem('sesionActiva');
        window.location.href = 'index.html';
    }
}

// REGISTRAR HISTORIAL DE ACCESOS EN SESSIONSTORAGE
function registrarAcceso() {
    let historial = JSON.parse(sessionStorage.getItem('historialAccesos')) || [];
    let numero = historial.length + 1;
    let fechaHora = new Date().toLocaleString();

    historial.push('Acceso ' + numero + ': ' + fechaHora);
    sessionStorage.setItem('historialAccesos', JSON.stringify(historial));
}

// AUTOCOMPLETAR ACCESO RAPIDO
function completarAcceso(correo, clave) {
    document.getElementById('inputUser').value = correo;
    document.getElementById('inputPass').value = clave;
    document.getElementById('errorMsg').classList.add('d-none');
}

// REGISTRAR NUEVO USUARIO
function registrarUsuario(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombreReg').value.trim();
    const correo = document.getElementById('correoReg').value.trim().toLowerCase();
    const rol = document.getElementById('rolReg').value;
    const pass = document.getElementById('claveReg').value.trim();
    const confirmar = document.getElementById('claveConfirmReg').value.trim();
    const alerta = document.getElementById('alertaRegistro');

    if (pass.length < 3 || pass !== confirmar) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'Verifica que la contraseña tenga mínimo 3 caracteres y coincida.';
        alerta.classList.remove('d-none');
        return;
    }

    let usuarios = obtenerUsuarios();
    const existe = usuarios.find(u => u.user.toLowerCase() === correo);
    if (existe) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'Ese correo ya está registrado.';
        alerta.classList.remove('d-none');
        return;
    }

    let urlDestino = 'prestamos.html';
    if (rol === 'Administrador') urlDestino = 'panel.html';
    if (rol === 'Encargado') urlDestino = 'inventario.html';

    usuarios.push({ user: correo, pass: pass, nombre: nombre, rol: rol, url: urlDestino });
    localStorage.setItem('sipre_usuarios', JSON.stringify(usuarios));

    alerta.className = 'alert alert-success';
    alerta.textContent = 'Registro exitoso. Redirigiendo a iniciar sesión...';
    alerta.classList.remove('d-none');
    setTimeout(function () {
        window.location.href = 'acceso.html';
    }, 1000);
}

// VERIFICAR SESION ACTIVA Y CARGAR ARCHIVO JS DE CADA ROL
function verificarSesionActiva() {
    const infoUsuario = document.getElementById('infoUsuarioActivo');
    if (!infoUsuario) return null;

    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    if (!sesion) {
        window.location.href = 'acceso.html';
        return null;
    }

    // Revisar que el usuario siga activo y no haya sido expulsado por el Admin
    const usuarios = obtenerUsuarios();
    const sigueActivo = usuarios.find(u => u.user.toLowerCase() === sesion.user.toLowerCase());
    if (!sigueActivo) {
        sessionStorage.removeItem('sesionActiva');
        alert('Tu cuenta fue dada de baja por el Administrador.');
        window.location.href = 'acceso.html';
        return null;
    }

    infoUsuario.textContent = sesion.nombre + ' (' + sesion.rol + ')';
    return sesion;
}

// FUNCION AUXILIAR PARA OCULTAR ELEMENTOS POR CLASE
function ocultarElementos(clase) {
    const lista = document.querySelectorAll(clase);
    for (let i = 0; i < lista.length; i++) {
        lista[i].classList.add('d-none');
    }
}

// FUNCIONES COMPARTIDAS DEL CATALOGO (INVENTARIO Y SELECT DE PRESTAMOS)
function cargarCategoriasEnSelects() {
    const filtroCategoria = document.getElementById('filtroCategoria');
    const nuevaCategoria = document.getElementById('nuevaCategoria');

    if (filtroCategoria) {
        let opciones = '<option value="Todas">Categoría: Todas las áreas</option>';
        for (let i = 0; i < categoriasBase.length; i++) {
            opciones += `<option value="${categoriasBase[i]}">${categoriasBase[i]}</option>`;
        }
        filtroCategoria.innerHTML = opciones;
    }

    if (nuevaCategoria) {
        let opcionesModal = '';
        for (let i = 0; i < categoriasBase.length; i++) {
            opcionesModal += `<option value="${categoriasBase[i]}">${categoriasBase[i]}</option>`;
        }
        nuevaCategoria.innerHTML = opcionesModal;
    }
}

function mostrarTablaInventario() {
    const cuerpo = document.getElementById('tablaInventarioBody');
    if (!cuerpo) return;

    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    const busqueda = document.getElementById('buscarInventario').value.toLowerCase();
    const categoria = document.getElementById('filtroCategoria').value;
    const tipo = document.getElementById('filtroTipo').value;

    const inventario = obtenerInventario();
    let filas = '';

    for (let i = 0; i < inventario.length; i++) {
        const item = inventario[i];
        const coincideTexto = item.nombre.toLowerCase().includes(busqueda) || item.codigo.toLowerCase().includes(busqueda);
        const coincideCategoria = categoria === 'Todas' || item.categoria === categoria;
        const coincideTipo = tipo === 'Todos' || item.tipoRegistro === tipo;

        if (coincideTexto && coincideCategoria && coincideTipo) {
            const etiquetaTipo = item.tipoRegistro === 'hardware'
                ? '<span class="badge bg-info text-dark ms-1">Equipo individual</span>'
                : '<span class="badge bg-success bg-opacity-75 ms-1">Por cantidad</span>';

            let botonesAccion = `
                <button type="button" class="btn btn-sm btn-outline-success me-1" onclick="verDetalleEquipo('${item.codigo}')">
                    <i class="bi bi-eye"></i>
                </button>`;

            if (sesion && (sesion.rol === 'Docente' || sesion.rol === 'Estudiante') && item.disponibles > 0) {
                botonesAccion += `
                    <a href="prestamos.html?equipo=${item.codigo}" class="btn btn-sm btn-sipre py-1 px-2">
                        Pedir
                    </a>`;
            }

            if (sesion && (sesion.rol === 'Administrador' || sesion.rol === 'Encargado')) {
                botonesAccion += `
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="eliminarEquipo('${item.codigo}')">
                        <i class="bi bi-trash"></i> Eliminar
                    </button>`;
            }

            filas += `
                <tr>
                    <td><strong>${item.codigo}</strong></td>
                    <td class="text-start">${item.nombre} ${etiquetaTipo}</td>
                    <td>${item.categoria}</td>
                    <td>${item.disponibles}/${item.total}</td>
                    <td>${botonesAccion}</td>
                </tr>`;
        }
    }

    if (filas === '') {
        filas = '<tr><td colspan="5">No hay registros en el inventario. Usa "Refrescar API" para cargar datos.</td></tr>';
    }
    cuerpo.innerHTML = filas;
}

function verDetalleEquipo(codigo) {
    const inventario = obtenerInventario();
    const item = inventario.find(e => e.codigo === codigo);
    if (!item) return;

    const tipoTexto = item.tipoRegistro === 'hardware'
        ? 'Equipo individual (/hardware)'
        : 'Material escolar por cantidad (/accessories)';

    document.getElementById('detalleTitulo').textContent = item.nombre;
    document.getElementById('detalleCodigo').textContent = item.codigo + ' — ' + tipoTexto;
    document.getElementById('detalleCategoria').textContent = item.categoria;
    document.getElementById('detalleStock').textContent = item.disponibles + ' de ' + item.total + ' unidades';
    document.getElementById('detalleDescripcion').textContent = item.descripcion;

    const modal = new bootstrap.Modal(document.getElementById('modalDetalleEquipo'));
    modal.show();
}

function cargarOpcionesPrestamo() {
    const select = document.getElementById('selectEquipoPrestamo');
    if (!select) return;

    const inventario = obtenerInventario();
    let opciones = '<option value="">Seleccionar equipo o material...</option>';

    for (let i = 0; i < inventario.length; i++) {
        const item = inventario[i];
        if (item.disponibles > 0) {
            const tipo = item.tipoRegistro === 'hardware' ? 'Equipo' : 'Material';
            opciones += `<option value="${item.codigo}">[${tipo}] ${item.nombre} (${item.disponibles}/${item.total})</option>`;
        }
    }
    select.innerHTML = opciones;
}

function actualizarVistaPrevia() {
    const select = document.getElementById('selectEquipoPrestamo');
    if (!select) return;

    const inventario = obtenerInventario();
    const equipo = inventario.find(e => e.codigo === select.value);

    if (equipo) {
        const tipoTexto = equipo.tipoRegistro === 'hardware' ? 'Equipo individual' : 'Material por cantidad';
        document.getElementById('vistaNombre').textContent = equipo.nombre;
        document.getElementById('vistaCategoria').textContent = equipo.categoria + ' — ' + tipoTexto;
        document.getElementById('vistaDisponibles').textContent = 'Disponibles: ' + equipo.disponibles + '/' + equipo.total;
    } else {
        document.getElementById('vistaNombre').textContent = 'Nombre de artículo';
        document.getElementById('vistaCategoria').textContent = 'Selecciona un equipo del catálogo';
        document.getElementById('vistaDisponibles').textContent = 'Disponibles: --/--';
    }
}

// CONSUMO SENCILLO DE API REST CON FETCH
function refrescarInventarioDesdeAPI() {
    fetch(urlApiHardware)
        .then(function (respuesta) {
            return respuesta.json();
        })
        .then(function (datos) {
            let inventario = obtenerInventario();
            if (datos && datos.rows && datos.rows.length > 0) {
                for (let i = 0; i < datos.rows.length && i < 10; i++) {
                    const eq = datos.rows[i];
                    const codigo = eq.asset_tag || 'HW-API-' + eq.id;
                    const existe = inventario.find(item => item.codigo === codigo);
                    if (!existe) {
                        inventario.push({
                            codigo: codigo,
                            nombre: eq.name || 'Equipo API #' + eq.id,
                            categoria: 'Cómputo y Redes',
                            tipoRegistro: 'hardware',
                            disponibles: 1,
                            total: 1,
                            descripcion: 'Equipo sincronizado desde Snipe-IT (/hardware).'
                        });
                    }
                }
            } else {
                restaurarCatalogoBase(inventario);
            }
            localStorage.setItem('sipre_inventario', JSON.stringify(inventario));
            mostrarTablaInventario();
            mostrarMensajeInventario('API refrescada correctamente: ' + inventario.length + ' artículos en tabla.');
        })
        .catch(function () {
            let inventario = obtenerInventario();
            restaurarCatalogoBase(inventario);
            localStorage.setItem('sipre_inventario', JSON.stringify(inventario));
            mostrarTablaInventario();
            mostrarMensajeInventario('Catálogo restaurado desde API base: ' + inventario.length + ' artículos en tabla.');
        });
}

function restaurarCatalogoBase(inventario) {
    for (let i = 0; i < materialesBase.length; i++) {
        const baseItem = materialesBase[i];
        const existe = inventario.find(item => item.codigo === baseItem.codigo);
        if (!existe) {
            inventario.push({
                codigo: baseItem.codigo,
                nombre: baseItem.nombre,
                categoria: baseItem.categoria,
                tipoRegistro: baseItem.tipoRegistro,
                disponibles: baseItem.disponibles,
                total: baseItem.total,
                descripcion: baseItem.descripcion
            });
        }
    }
}

function mostrarMensajeInventario(texto) {
    const alerta = document.getElementById('alertaInventario');
    if (!alerta) return;
    alerta.textContent = texto;
    alerta.classList.remove('d-none');
    setTimeout(function () {
        alerta.classList.add('d-none');
    }, 3000);
}

// INICIO GENERAL AL CARGAR CADA PAGINA INTERNA
document.addEventListener('DOMContentLoaded', function () {
    inicializarDatos();

    const sesion = verificarSesionActiva();
    if (!sesion) return;

    if (sesion.rol === 'Administrador') {
        iniciarVistaAdmin(sesion);
    } else if (sesion.rol === 'Encargado') {
        iniciarVistaEncargado(sesion);
    } else if (sesion.rol === 'Docente') {
        iniciarVistaDocente(sesion);
    } else if (sesion.rol === 'Estudiante') {
        iniciarVistaEstudiante(sesion);
    }
});
