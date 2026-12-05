// VISTA Y FUNCIONES DEL ROL: ADMINISTRADOR
function iniciarVistaAdmin(sesion) {
    // 1. Vista Panel de Control (panel.html)
    if (document.getElementById('metricaStock')) {
        cargarPanelAdmin(sesion);
    }

    // 2. Vista Inventario (inventario.html)
    if (document.getElementById('tablaInventarioBody')) {
        document.getElementById('subtituloVistaInventario').textContent =
            'Vista de Administrador: control total de registros, eliminación y sincronización API.';
        cargarCategoriasEnSelects();
        mostrarTablaInventario();
        configurarFiltrosYModalInventario();
    }

    // 3. Vista Préstamos (prestamos.html)
    if (document.getElementById('formPrestamo')) {
        document.getElementById('tituloVistaPrestamos').textContent = 'Control de Préstamos — Administrador';
        document.getElementById('badgeLimiteRol').textContent = 'Modo Administrador: Control total de registros';
        document.getElementById('cantidadPrestamo').max = 20;

        cargarOpcionesPrestamo();
        mostrarTablaPrestamosAdmin();
        document.getElementById('selectEquipoPrestamo').addEventListener('change', actualizarVistaPrevia);
        document.getElementById('formPrestamo').addEventListener('submit', registrarPrestamoAdmin);
    }

    // 4. Vista Devoluciones (devoluciones.html)
    if (document.getElementById('formDevolucion')) {
        cargarVistaDevolucionesAdmin();
        document.getElementById('formDevolucion').addEventListener('submit', registrarDevolucionAdmin);
    }
}

// --- PANEL DE CONTROL DEL ADMINISTRADOR ---
function cargarPanelAdmin(sesion) {
    const inventario = obtenerInventario();
    const prestamos = obtenerPrestamos();

    let stockTotal = 0;
    for (let i = 0; i < inventario.length; i++) {
        stockTotal += Number(inventario[i].disponibles);
    }

    let activos = 0;
    let devueltos = 0;
    let filasVencidos = '';

    for (let i = 0; i < prestamos.length; i++) {
        const p = prestamos[i];
        if (p.estado === 'Activo') activos++;
        if (p.estado === 'Devuelto') devueltos++;
        if (p.estado === 'Vencido') {
            filasVencidos += `
                <tr>
                    <td>${p.matricula}</td>
                    <td>${p.solicitante}</td>
                    <td>${p.equipo}</td>
                    <td><span class="badge bg-danger">${p.fechaLimite}</span></td>
                    <td>
                        <button type="button" class="btn btn-sm btn-outline-danger" onclick="eliminarPrestamo(${i})">
                            <i class="bi bi-trash"></i> Eliminar
                        </button>
                    </td>
                </tr>`;
        }
    }

    const totalVencidos = prestamos.filter(p => p.estado === 'Vencido').length;

    document.getElementById('metricaStock').textContent = stockTotal;
    document.getElementById('metricaActivos').textContent = activos;
    document.getElementById('metricaSolicitudes').textContent = devueltos;
    document.getElementById('metricaVencidos').textContent = totalVencidos;

    if (filasVencidos === '') {
        filasVencidos = '<tr><td colspan="5">No hay préstamos vencidos.</td></tr>';
    }
    document.getElementById('tablaVencidosBody').innerHTML = filasVencidos;

    mostrarTablaUsuariosAdmin(sesion);
}

function mostrarTablaUsuariosAdmin(sesion) {
    const cuerpoUsuarios = document.getElementById('tablaUsuariosBody');
    if (!cuerpoUsuarios) return;

    const usuarios = obtenerUsuarios();
    let filas = '';

    for (let i = 0; i < usuarios.length; i++) {
        const u = usuarios[i];
        const esMismoAdmin = sesion && sesion.user.toLowerCase() === u.user.toLowerCase();

        const celdaAccion = esMismoAdmin
            ? '<span class="badge bg-success">Sesión actual</span>'
            : `<button type="button" class="btn btn-sm btn-outline-danger" onclick="expulsarUsuario('${u.user}')">
                   <i class="bi bi-person-x me-1"></i> Expulsar
               </button>`;

        filas += `
            <tr>
                <td>${u.nombre || u.user}</td>
                <td>${u.user}</td>
                <td><span class="badge bg-secondary">${u.rol}</span></td>
                <td>${celdaAccion}</td>
            </tr>`;
    }

    cuerpoUsuarios.innerHTML = filas;
}

function expulsarUsuario(correoUsuario) {
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    if (sesion && sesion.user.toLowerCase() === correoUsuario.toLowerCase()) {
        alert('No puedes expulsar tu propia cuenta activa.');
        return;
    }

    if (!confirm('¿Confirmas expulsar al usuario ' + correoUsuario + ' del sistema?')) return;

    let usuarios = obtenerUsuarios();
    usuarios = usuarios.filter(u => u.user.toLowerCase() !== correoUsuario.toLowerCase());
    localStorage.setItem('sipre_usuarios', JSON.stringify(usuarios));
    mostrarTablaUsuariosAdmin(sesion);
}

// --- GESTION DE INVENTARIO (ADMINISTRADOR Y ENCARGADO) ---
function configurarFiltrosYModalInventario() {
    document.getElementById('buscarInventario').addEventListener('input', mostrarTablaInventario);
    document.getElementById('filtroCategoria').addEventListener('change', mostrarTablaInventario);
    document.getElementById('filtroTipo').addEventListener('change', mostrarTablaInventario);

    const nuevoTipo = document.getElementById('nuevoTipo');
    const nuevaCantidad = document.getElementById('nuevaCantidad');
    nuevoTipo.addEventListener('change', function () {
        if (nuevoTipo.value === 'hardware') {
            nuevaCantidad.value = 1;
            nuevaCantidad.readOnly = true;
        } else {
            nuevaCantidad.readOnly = false;
            nuevaCantidad.value = 5;
        }
    });

    document.getElementById('formNuevoEquipo').addEventListener('submit', function (e) {
        e.preventDefault();
        const tipoRegistro = document.getElementById('nuevoTipo').value;
        const codigo = document.getElementById('nuevoCodigo').value.trim().toUpperCase();
        const nombre = document.getElementById('nuevoNombre').value.trim();
        const categoria = document.getElementById('nuevaCategoria').value;
        const descripcion = document.getElementById('nuevaDescripcion').value.trim();
        let total = parseInt(document.getElementById('nuevaCantidad').value, 10) || 1;

        if (tipoRegistro === 'hardware') {
            total = 1;
        }

        let inventario = obtenerInventario();
        const repetido = inventario.find(item => item.codigo === codigo);
        if (repetido) {
            alert('Ya existe un artículo con ese código.');
            return;
        }

        inventario.unshift({
            codigo: codigo,
            nombre: nombre,
            categoria: categoria,
            tipoRegistro: tipoRegistro,
            disponibles: total,
            total: total,
            descripcion: descripcion
        });
        localStorage.setItem('sipre_inventario', JSON.stringify(inventario));

        e.target.reset();
        nuevaCantidad.readOnly = true;
        mostrarTablaInventario();
        mostrarMensajeInventario('Artículo "' + nombre + '" registrado en el inventario.');
    });
}

function eliminarEquipo(codigo) {
    if (!confirm('¿Confirmas eliminar este registro por completo de la tabla?')) return;
    let inventario = obtenerInventario();
    inventario = inventario.filter(item => item.codigo !== codigo);
    localStorage.setItem('sipre_inventario', JSON.stringify(inventario));
    mostrarTablaInventario();
}

function eliminarTodoInventario() {
    if (!confirm('¿Confirmas eliminar TODOS los registros de la tabla de inventario?')) return;
    localStorage.setItem('sipre_inventario', JSON.stringify([]));
    mostrarTablaInventario();
}

// --- GESTION DE PRESTAMOS DEL ADMINISTRADOR ---
function registrarPrestamoAdmin(e) {
    e.preventDefault();
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    const matricula = document.getElementById('matriculaPrestamo').value.trim();
    const codigo = document.getElementById('selectEquipoPrestamo').value;
    const cantidad = parseInt(document.getElementById('cantidadPrestamo').value, 10) || 1;
    const fechaLimite = document.getElementById('fechaPrestamo').value;
    const alerta = document.getElementById('alertaPrestamo');

    let prestamos = obtenerPrestamos();
    const tieneVencido = prestamos.find(p => p.matricula === matricula && p.estado === 'Vencido');
    if (tieneVencido) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'Solicitud bloqueada: esta matrícula tiene un préstamo vencido.';
        alerta.classList.remove('d-none');
        return;
    }

    let inventario = obtenerInventario();
    const equipo = inventario.find(item => item.codigo === codigo);
    if (!equipo || equipo.disponibles < cantidad) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'No hay suficientes unidades disponibles.';
        alerta.classList.remove('d-none');
        return;
    }

    equipo.disponibles = equipo.disponibles - cantidad;
    localStorage.setItem('sipre_inventario', JSON.stringify(inventario));

    prestamos.unshift({
        matricula: matricula,
        solicitante: sesion.nombre,
        usuarioCorreo: sesion.user,
        codigoEquipo: equipo.codigo,
        equipo: equipo.nombre,
        cantidad: cantidad,
        fechaLimite: fechaLimite,
        estado: 'Activo',
        observaciones: ''
    });
    localStorage.setItem('sipre_prestamos', JSON.stringify(prestamos));

    alerta.className = 'alert alert-success';
    alerta.textContent = 'Préstamo confirmado: ' + cantidad + ' unidad(es) de ' + equipo.nombre + '.';
    alerta.classList.remove('d-none');
    e.target.reset();
    cargarOpcionesPrestamo();
    mostrarTablaPrestamosAdmin();
    actualizarVistaPrevia();
}

function mostrarTablaPrestamosAdmin() {
    const cuerpo = document.getElementById('tablaPrestamosBody');
    if (!cuerpo) return;

    const prestamos = obtenerPrestamos();
    let filas = '';

    for (let i = 0; i < prestamos.length; i++) {
        const p = prestamos[i];
        const claseBadge = p.estado === 'Vencido' ? 'bg-danger' : p.estado === 'Activo' ? 'bg-warning text-dark' : 'bg-success';
        filas += `
            <tr>
                <td>${p.matricula}</td>
                <td>${p.solicitante}</td>
                <td>${p.equipo}</td>
                <td>${p.cantidad || 1}</td>
                <td>${p.fechaLimite}</td>
                <td><span class="badge ${claseBadge}">${p.estado}</span></td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="eliminarPrestamo(${i})">
                        <i class="bi bi-trash"></i> Eliminar
                    </button>
                </td>
            </tr>`;
    }

    if (filas === '') {
        filas = '<tr><td colspan="7">No hay préstamos registrados.</td></tr>';
    }
    cuerpo.innerHTML = filas;
}

function eliminarPrestamo(indice) {
    if (!confirm('¿Confirmas eliminar este registro de préstamo por completo?')) return;

    let prestamos = obtenerPrestamos();
    const eliminado = prestamos[indice];
    if (!eliminado) return;

    if (eliminado.estado === 'Activo' || eliminado.estado === 'Vencido') {
        let inventario = obtenerInventario();
        const equipo = inventario.find(item => item.codigo === eliminado.codigoEquipo);
        if (equipo) {
            equipo.disponibles = equipo.disponibles + (Number(eliminado.cantidad) || 1);
            if (equipo.disponibles > equipo.total) {
                equipo.disponibles = equipo.total;
            }
            localStorage.setItem('sipre_inventario', JSON.stringify(inventario));
        }
    }

    prestamos.splice(indice, 1);
    localStorage.setItem('sipre_prestamos', JSON.stringify(prestamos));

    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    if (document.getElementById('tablaPrestamosBody')) {
        cargarOpcionesPrestamo();
        mostrarTablaPrestamosAdmin();
    }
    if (document.getElementById('tablaDevolucionesBody')) {
        cargarVistaDevolucionesAdmin();
    }
    if (document.getElementById('metricaStock')) {
        cargarPanelAdmin(sesion);
    }
}

function eliminarTodosPrestamos() {
    if (!confirm('¿Confirmas eliminar TODOS los registros de esta tabla?')) return;
    localStorage.setItem('sipre_prestamos', JSON.stringify([]));
    if (document.getElementById('tablaPrestamosBody')) {
        mostrarTablaPrestamosAdmin();
    }
    if (document.getElementById('tablaDevolucionesBody')) {
        cargarVistaDevolucionesAdmin();
    }
}

// --- DEVOLUCIONES DEL ADMINISTRADOR ---
function cargarVistaDevolucionesAdmin() {
    const select = document.getElementById('selectPrestamoDevolver');
    const cuerpo = document.getElementById('tablaDevolucionesBody');
    const prestamos = obtenerPrestamos();

    let opciones = '<option value="">Seleccionar préstamo por devolver...</option>';
    let filas = '';

    for (let i = 0; i < prestamos.length; i++) {
        const p = prestamos[i];
        if (p.estado === 'Activo' || p.estado === 'Vencido') {
            opciones += `<option value="${i}">${p.solicitante} (${p.matricula}) - ${p.equipo} (${p.cantidad || 1})</option>`;
        }

        const claseBadge = p.estado === 'Devuelto' ? 'bg-success' : p.estado === 'Vencido' ? 'bg-danger' : 'bg-warning text-dark';
        const textoEstado = p.estado === 'Activo' ? 'En proceso' : p.estado;

        filas += `
            <tr>
                <td>${p.solicitante}</td>
                <td>${p.equipo} (${p.cantidad || 1})</td>
                <td><span class="badge ${claseBadge}">${textoEstado}</span></td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="eliminarPrestamo(${i})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>`;
    }

    select.innerHTML = opciones;
    if (filas === '') {
        filas = '<tr><td colspan="4">No hay registros en la tabla.</td></tr>';
    }
    cuerpo.innerHTML = filas;
}

function registrarDevolucionAdmin(e) {
    e.preventDefault();
    const indice = document.getElementById('selectPrestamoDevolver').value;
    if (indice === '') return;

    const comentarios = document.getElementById('comentariosDevolucion').value.trim();
    const condicion = document.querySelector('input[name="condicion"]:checked').value;
    const alerta = document.getElementById('alertaDevolucion');

    let prestamos = obtenerPrestamos();
    const prestamo = prestamos[Number(indice)];
    if (!prestamo) return;

    const cantidadDevuelta = Number(prestamo.cantidad) || 1;
    prestamo.estado = 'Devuelto';
    prestamo.observaciones = condicion + (comentarios ? ': ' + comentarios : '');
    localStorage.setItem('sipre_prestamos', JSON.stringify(prestamos));

    let inventario = obtenerInventario();
    const equipo = inventario.find(item => item.codigo === prestamo.codigoEquipo);
    if (equipo) {
        equipo.disponibles = equipo.disponibles + cantidadDevuelta;
        if (equipo.disponibles > equipo.total) {
            equipo.disponibles = equipo.total;
        }
        localStorage.setItem('sipre_inventario', JSON.stringify(inventario));
    }

    alerta.textContent = 'Devolución registrada (' + condicion + '). Stock de ' + prestamo.equipo + ' actualizado.';
    alerta.classList.remove('d-none');
    e.target.reset();
    cargarVistaDevolucionesAdmin();
}
