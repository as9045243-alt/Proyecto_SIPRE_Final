# SIPRE — Sistema de Préstamos de Equipos y Materiales Escolares

Aplicación web responsiva desarrollada con **HTML5, CSS3, Bootstrap 5 y JavaScript** siguiendo la estructura vista en clase (`14_sesion_LDSM402`) para gestionar préstamos y devoluciones escolares en la Universidad Tecnológica de León.

## Estructura de Archivos JavaScript (`js/`)
* **`js/app.js`** — Base de usuarios, sesión activa (`sessionStorage`), almacenamiento local (`localStorage`), conexión con API REST Snipe-IT y funciones compartidas del catálogo.
* **`js/admin.js`** — Vista y control total del rol **Administrador** (panel de métricas, préstamos vencidos, expulsión de usuarios, gestión completa de inventario, préstamos y devoluciones).
* **`js/encargado.js`** — Vista y funciones del rol **Encargado** (registro, eliminación y actualización desde API del inventario).
* **`js/docente.js`** — Vista y reglas del rol **Docente** (solicitud y consulta de préstamos con límite máximo de **3 artículos** activos).
* **`js/estudiante.js`** — Vista y reglas del rol **Estudiante** (solicitud y consulta de préstamos con límite máximo de **1 artículo** activo).

## Accesos por Rol
* **Administrador:** `admin@utleon.edu.mx` / `123`
* **Encargado:** `encargado@utleon.edu.mx` / `123`
* **Docente:** `docente@utleon.edu.mx` / `123`
* **Estudiante:** `alumno@utleon.edu.mx` / `123`
