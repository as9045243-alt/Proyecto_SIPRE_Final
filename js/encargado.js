// VISTA Y FUNCIONES DEL ROL: ENCARGADO
function iniciarVistaEncargado(sesion) {
    // Ocultar opciones del menú que no corresponden al Encargado
    ocultarElementos('.menu-rol-admin');
    ocultarElementos('.menu-rol-prestamos');
    ocultarElementos('.solo-admin');

    const esVistaInventario = Boolean(document.getElementById('tablaInventarioBody'));
    const esVistaDevoluciones = Boolean(document.getElementById('formDevolucion'));

    // Si entra a una vista distinta a Inventario o Devoluciones, redirigir a Inventario
    if (!esVistaInventario && !esVistaDevoluciones) {
        alert('Vista no disponible para Encargado: redirigiendo al Inventario.');
        window.location.href = 'inventario.html';
        return;
    }

    // 1. Vista Inventario (inventario.html)
    if (esVistaInventario) {
        document.getElementById('subtituloVistaInventario').textContent =
            'Vista de Encargado (' + sesion.nombre + '): registra, elimina o refresca los artículos del inventario.';

        cargarCategoriasEnSelects();
        mostrarTablaInventario();
        configurarFiltrosYModalInventario();
    }

    // 2. Vista Devoluciones (devoluciones.html)
    if (esVistaDevoluciones) {
        cargarVistaDevolucionesAdmin();
        const formDev = document.getElementById('formDevolucion');
        formDev.removeEventListener('submit', registrarDevolucionAdmin);
        formDev.addEventListener('submit', registrarDevolucionAdmin);
    }
}

