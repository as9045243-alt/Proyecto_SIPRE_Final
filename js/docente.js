// VISTA Y FUNCIONES DEL ROL: DOCENTE (LIMITE MAXIMO: 3 ARTICULOS)
function iniciarVistaDocente(sesion) {
    // Ocultar opciones exclusivas de Admin y Encargado
    ocultarElementos('.menu-rol-admin');
    ocultarElementos('.solo-admin');
    ocultarElementos('.solo-gestion-inventario');

    // Si entra a Inventario, mostrar en modo consulta
    if (document.getElementById('tablaInventarioBody')) {
        document.getElementById('subtituloVistaInventario').textContent =
            'Vista de Docente: consulta los artículos disponibles para solicitar préstamo.';
        cargarCategoriasEnSelects();
        mostrarTablaInventario();
        document.getElementById('buscarInventario').addEventListener('input', mostrarTablaInventario);
        document.getElementById('filtroCategoria').addEventListener('change', mostrarTablaInventario);
        document.getElementById('filtroTipo').addEventListener('change', mostrarTablaInventario);
        return;
    }

    // Vista de Préstamos del Docente
    if (document.getElementById('formPrestamo')) {
        actualizarVistaDocente(sesion);
        cargarOpcionesPrestamo();
        mostrarTablaPrestamosDocente(sesion);

        // Si viene desde Inventario con ?equipo=CODIGO
        const parametro = window.location.search.replace('?equipo=', '');
        if (parametro) {
            const select = document.getElementById('selectEquipoPrestamo');
            select.value = parametro;
            actualizarVistaPrevia();
        }

        document.getElementById('selectEquipoPrestamo').addEventListener('change', actualizarVistaPrevia);
        document.getElementById('formPrestamo').addEventListener('submit', function (e) {
            registrarPrestamoDocente(e, sesion);
        });
    }
}

function contarArticulosDocente(sesion) {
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

function actualizarVistaDocente(sesion) {
    const usados = contarArticulosDocente(sesion);
    const disponiblesParaPedir = 3 - usados;

    document.getElementById('tituloVistaPrestamos').textContent = 'Préstamos — Vista de Docente';
    document.getElementById('badgeLimiteRol').textContent = 'Límite Docente: ' + usados + ' / 3 artículos activos';
    document.getElementById('tituloTablaPrestamos').textContent = 'Mis préstamos solicitados (Máximo 3 artículos)';

    const inputCantidad = document.getElementById('cantidadPrestamo');
    inputCantidad.min = 1;
    inputCantidad.max = disponiblesParaPedir > 0 ? disponiblesParaPedir : 1;
    inputCantidad.value = 1;
}

function registrarPrestamoDocente(e, sesion) {
    e.preventDefault();
    const matricula = document.getElementById('matriculaPrestamo').value.trim();
    const codigo = document.getElementById('selectEquipoPrestamo').value;
    const cantidad = parseInt(document.getElementById('cantidadPrestamo').value, 10) || 1;
    const fechaLimite = document.getElementById('fechaPrestamo').value;
    const alerta = document.getElementById('alertaPrestamo');

    // Validar límite máximo de 3 artículos para Docente
    const usados = contarArticulosDocente(sesion);
    if (usados + cantidad > 3) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'Límite alcanzado: como Docente solo puedes pedir máximo 3 artículos (tienes ' + usados + ' activos).';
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
    if (!equipo || equipo.disponibles < cantidad) {
        alerta.className = 'alert alert-danger';
        alerta.textContent = 'No hay suficientes unidades disponibles de este artículo.';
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
    actualizarVistaDocente(sesion);
    mostrarTablaPrestamosDocente(sesion);
    actualizarVistaPrevia();
}

function mostrarTablaPrestamosDocente(sesion) {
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