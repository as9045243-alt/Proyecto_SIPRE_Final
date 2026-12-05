// VISTA Y FUNCIONES DEL ROL: ESTUDIANTE (LIMITE MAXIMO: 1 ARTICULO)
function iniciarVistaEstudiante(sesion) {
    // Ocultar opciones exclusivas de Admin y Encargado
    ocultarElementos('.menu-rol-admin');
    ocultarElementos('.solo-admin');
    ocultarElementos('.solo-gestion-inventario');

    // Si entra a Inventario, mostrar en modo consulta
    if (document.getElementById('tablaInventarioBody')) {
        document.getElementById('subtituloVistaInventario').textContent =
            'Vista de Estudiante: consulta los artículos disponibles para solicitar préstamo.';
        cargarCategoriasEnSelects();
        mostrarTablaInventario();
        document.getElementById('buscarInventario').addEventListener('input', mostrarTablaInventario);
        document.getElementById('filtroCategoria').addEventListener('change', mostrarTablaInventario);
        document.getElementById('filtroTipo').addEventListener('change', mostrarTablaInventario);
        return;
    }

    // Vista de Préstamos del Estudiante
    if (document.getElementById('formPrestamo')) {
        actualizarVistaEstudiante(sesion);
        cargarOpcionesPrestamo();
        mostrarTablaPrestamosEstudiante(sesion);

        // Si viene desde Inventario con ?equipo=CODIGO
        const parametro = window.location.search.replace('?equipo=', '');
        if (parametro) {
            const select = document.getElementById('selectEquipoPrestamo');
            select.value = parametro;
            actualizarVistaPrevia();
        }

        document.getElementById('selectEquipoPrestamo').addEventListener('change', actualizarVistaPrevia);
        document.getElementById('formPrestamo').addEventListener('submit', function (e) {
            registrarPrestamoEstudiante(e, sesion);
        });
    }
}

function contarArticulosEstudiante(sesion) {
    const prestamos = obtenerPrestamos();
    let total = 0;
    for (let i = 0; i < prestamos.length; i++) {
        const p = prestamos[i];
        if ((p.estado === 'Activo' || p.estado === 'Vencido') && p.usuarioCorreo === sesion.user) {
            total += Number(p.cantidad) || 1;
        }
    }
    return total;
}

function actualizarVistaEstudiante(sesion) {
    const usados = contarArticulosEstudiante(sesion);

    document.getElementById('tituloVistaPrestamos').textContent = 'Préstamos — Vista de Estudiante';
    document.getElementById('badgeLimiteRol').textContent = 'Límite Estudiante: ' + usados + ' / 1 artículo activo';
    document.getElementById('tituloTablaPrestamos').textContent = 'Mi préstamo activo (Máximo 1 artículo)';

    const inputCantidad = document.getElementById('cantidadPrestamo');
    inputCantidad.value = 1;
    inputCantidad.min = 1;
    inputCantidad.max = 1;
    inputCantidad.readOnly = true;
}

function registrarPrestamoEstudiante(e, sesion) {
    e.preventDefault();
    const matricula = document.getElementById('matriculaPrestamo').value.trim();
    const codigo = document.getElementById('selectEquipoPrestamo').value;
    const fechaLimite = document.getElementById('fechaPrestamo').value;
    const alerta = document.getElementById('alertaPrestamo');

    // Validar límite máximo de 1 artículo para Estudiante
    const usados = contarArticulosEstudiante(sesion);
    if (usados + 1 > 1) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'Límite alcanzado: como Estudiante solo puedes tener 1 artículo en préstamo a la vez.';
        alerta.classList.remove('d-none');
        return;
    }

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
    if (!equipo || equipo.disponibles < 1) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'No hay unidades disponibles de este artículo.';
        alerta.classList.remove('d-none');
        return;
    }

    equipo.disponibles = equipo.disponibles - 1;
    localStorage.setItem('sipre_inventario', JSON.stringify(inventario));

    prestamos.unshift({
        matricula: matricula,
        solicitante: sesion.nombre,
        usuarioCorreo: sesion.user,
        codigoEquipo: equipo.codigo,
        equipo: equipo.nombre,
        cantidad: 1,
        fechaLimite: fechaLimite,
        estado: 'Activo',
        observaciones: ''
    });
    localStorage.setItem('sipre_prestamos', JSON.stringify(prestamos));

    alerta.className = 'alert alert-success';
    alerta.textContent = 'Préstamo confirmado: 1 unidad de ' + equipo.nombre + '.';
    alerta.classList.remove('d-none');

    e.target.reset();
    cargarOpcionesPrestamo();
    actualizarVistaEstudiante(sesion);
    mostrarTablaPrestamosEstudiante(sesion);
    actualizarVistaPrevia();
}

function mostrarTablaPrestamosEstudiante(sesion) {
    const cuerpo = document.getElementById('tablaPrestamosBody');
    if (!cuerpo) return;

    const prestamos = obtenerPrestamos();
    let filas = '';

    for (let i = 0; i < prestamos.length; i++) {
        const p = prestamos[i];
        if (p.usuarioCorreo === sesion.user) {
            const claseBadge = p.estado === 'Vencido' ? 'bg-danger' : p.estado === 'Activo' ? 'bg-warning text-dark' : 'bg-success';
            filas += `
                <tr>
                    <td>${p.matricula}</td>
                    <td>${p.solicitante}</td>
                    <td>${p.equipo}</td>
                    <td>${p.cantidad || 1}</td>
                    <td>${p.fechaLimite}</td>
                    <td><span class="badge ${claseBadge}">${p.estado}</span></td>
                </tr>`;
        }
    }

    if (filas === '') {
        filas = '<tr><td colspan="6">Aún no tienes préstamos registrados.</td></tr>';
    }
    cuerpo.innerHTML = filas;
}