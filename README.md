# SIPRE — Sistema de Préstamos de Equipos y Materiales Escolares

**Materia:** Aplicaciones Web (Grupo LDSM402)  
**Institución:** Universidad Tecnológica de León (UTL)  
**Actividad:** Actividad Colaborativa 3B — Prototipo web navegable y responsivo (Front-End)  

* **Repositorio en GitHub:** https://github.com/as9045243-alt/Proyecto_SIPRE_Final
* **Página publicada (GitHub Pages):** https://as9045243-alt.github.io/Proyecto_SIPRE_Final/index.html
* **Api utilizada:**  https://develop.snipeitapp.com/login

---

## 1. ¿De qué trata el proyecto?

**SIPRE** es una página web creada para controlar los préstamos y devoluciones de equipos y materiales escolares de la UTL (como laptops, proyectores, microscopios y accesorios). 

Todo funciona directamente en el navegador sin necesidad de instalar programas extra ni tener un servidor propio. El diseño se adapta automáticamente a celulares, tablets y computadoras (*mobile-first*).

### Tecnologías que usamos
* **HTML5:** Para la estructura de las 7 pantallas usando etiquetas ordenadas (`header`, `nav`, `main`, `section`, `footer`).
* **CSS3 (`css/estilos.css`):** Para los colores propios de la escuela (verde institucional, blanco y gris claro), tipos de letra y tamaños de botones.
* **Bootstrap 5:** Para el menú desplegable en celular (hamburguesa), las tarjetas, tablas responsivas, formularios y ventanas emergentes (modales).
* **JavaScript (`js/`):** Para revisar que los formularios estén bien llenos, guardar la sesión del usuario (`sessionStorage`), guardar los registros en el navegador (`localStorage`) y cargar datos del inventario desde una API pública de prueba (Snipe-IT).
* **Git y GitHub:** Para que cada integrante subiera su parte del código en su propia rama.

---

## 2. Integrantes y roles del equipo

Somos un equipo de 4 integrantes. Como indican las instrucciones de la actividad para equipos de 4 personas, se juntaron los roles 4 y 5, y todos programamos y subimos avances al repositorio:

| Integrante | Rol en el equipo | Rama en GitHub | ¿Qué parte hizo? |
| :--- | :--- | :--- | :--- |
| **Solorio Garibay Angel** | 1. Coordinador y gestor del repositorio | `main` y `solorio-rama` | Creó el repositorio, organizó las ramas, revisó y unió los cambios (*Pull Requests*), publicó la página en GitHub Pages y programó `panel.html`, `inventario.html`, `js/app.js`, `js/admin.js` y este `README.md`. |
| **Karen Moreno** | 2. Diseñadora UX/UI | `karen-rama` | Definió los colores, letras y estilos generales en `css/estilos.css`, cuidó que el menú y pie de página fueran iguales en todas las pantallas y armó `devoluciones.html`. |
| **Alan Uriel** | 3. Desarrollador Front-End 1 (acceso) | `alan-rama` | Programó las pantallas públicas (`index.html`, `acceso.html` y `registro.html`), las validaciones de los formularios y el archivo `js/encargado.js`. |
| **Arath Emiliano Rocha Amaro** | 4 y 5. Desarrollador Front-End 2 (módulos) y QA responsivo | `arath-rama` | Programó `prestamos.html` junto con las reglas de `js/docente.js` y `js/estudiante.js`, revisó que no hubiera errores en celular/tablet y guardó las evidencias en `docs/`. |

---

## 3. ¿Cómo abrir y probar el proyecto?

1. Entra directo a la página publicada en GitHub Pages: `https://arathrochaamaro.github.io/sipre-web/` (o descarga el proyecto y abre el archivo `index.html` con doble clic en tu navegador).
2. Haz clic en **Iniciar Sesión** (`acceso.html`).
3. Escribe cualquiera de los siguientes usuarios de prueba (o presiona los botones de acceso rápido que aparecen abajo del formulario):

| Rol | Correo | Contraseña | Pantalla a la que entra | ¿Qué puede hacer? |
| :--- | :--- | :--- | :--- | :--- |
| **Administrador** | `admin@utleon.edu.mx` | `123` | `panel.html` | Ve los contadores generales, revisa préstamos vencidos, da de baja usuarios y controla inventario, préstamos y devoluciones. |
| **Encargado** | `encargado@utleon.edu.mx` | `123` | `inventario.html` | Agrega o elimina equipos del inventario, actualiza datos con el botón *Refrescar API* y registra devoluciones. |
| **Docente** | `docente@utleon.edu.mx` | `123` | `prestamos.html` | Revisa el catálogo disponible y puede pedir prestados hasta **3 artículos** al mismo tiempo. |
| **Estudiante** | `alumno@utleon.edu.mx` | `123` | `prestamos.html` | Revisa el catálogo disponible y puede pedir prestado máximo **1 artículo** a la vez. |

*(También puedes crear una cuenta nueva en la pantalla **Registrarse** (`registro.html`) e iniciar sesión con ella).*

---

## 4. Carpetas del proyecto y mapa de navegación

El recorrido completo de la página funciona así: **Inicio (`index.html`) → Iniciar sesión (`acceso.html`) o Registrarse (`registro.html`) → Panel o módulo según el rol → Navegación entre Inventario, Préstamos y Devoluciones → Cerrar sesión → Regreso a Inicio**. El diagrama completo está guardado en `docs/mapa-navegacion.pdf`.

```text
sipre-web/
├── index.html                 # Pantalla principal de bienvenida
├── acceso.html                # Pantalla para iniciar sesión
├── registro.html              # Pantalla para crear cuenta nueva
├── panel.html                 # Tablero principal con resumen del sistema
├── inventario.html            # Lista de equipos, buscador y alta/baja de artículos
├── prestamos.html             # Formulario para pedir equipos y ver préstamos activos
├── devoluciones.html          # Pantalla para recibir equipos devueltos
├── css/
│   └── estilos.css            # Colores, fuentes y ajustes visuales propios
├── js/
│   ├── app.js                 # Control de sesión, datos guardados y conexión API
│   ├── admin.js               # Funciones del Administrador
│   ├── encargado.js           # Funciones del Encargado
│   ├── docente.js             # Funciones del Docente (límite de 3 préstamos)
│   └── estudiante.js          # Funciones del Estudiante (límite de 1 préstamo)
├── imagenes/
│   └── logoSIPRE.png          # Logo del sistema
├── docs/
│   ├── mapa-navegacion.pdf    # Diagrama de cómo se conectan las pantallas
│   └── evidencias-responsive/ # Capturas en celular, tablet y computadora
└── README.md                  # Este archivo de explicación
```

---

## 5. Matriz de trazabilidad (Requerimientos → Pantallas)

| Requerimiento | Pantalla (.html) | ¿Qué se usó de Bootstrap / JavaScript? | ¿Cómo comprobamos que funciona? |
| :--- | :--- | :--- | :--- |
| **RF-01** Mostrar inicio y accesos | `index.html` | Menú responsivo, rejilla de columnas (`row`, `col-*`) y tarjetas. | Los botones llevan directo a Iniciar sesión y Registrarse sin fallar. |
| **RF-02** Registrar usuarios nuevos | `registro.html` | Formulario con etiquetas `<label>` y revisión de datos en `js/app.js`. | Si falta un dato o las contraseñas no coinciden sale aviso; si todo está bien guarda el usuario. |
| **RF-03** Iniciar y cerrar sesión | `acceso.html` → `panel.html` | Validación de usuario, guardado en `sessionStorage` y botón de salir. | Cada usuario entra solo a lo que le corresponde; al cerrar sesión regresa al inicio. |
| **RF-04** Ver resumen del sistema | `panel.html` | Tarjetas de contadores y tabla de vencidos en `js/admin.js`. | Los números cambian solos cuando se prestan o devuelven equipos. |
| **RF-05** Consultar y editar inventario | `inventario.html` | Tabla responsiva (`table-responsive`), buscador, filtros y ventana modal. | Al escribir en el buscador se filtra la tabla; Admin y Encargado pueden agregar o borrar equipos. |
| **RF-06** Solicitar préstamos | `prestamos.html` | Lista desplegable con vista previa y límites en `docente.js` y `estudiante.js`. | Resta unidades disponibles al prestar y avisa si el usuario ya alcanzó su límite. |
| **RF-07** Registrar devoluciones | `devoluciones.html` | Tabla de préstamos activos y ventana modal para confirmar entrega. | Cambia el estado a *Devuelto* y vuelve a sumar el equipo al inventario. |
| **RNF-01** Adaptación a celulares y tablets | Todas las vistas | Menú hamburguesa, imágenes fluidas (`img-fluid`) y columnas adaptables. | Probado en tamaños de 360 px, 390 px, 768 px, 1024 px y 1366 px sin barras horizontales. |
| **RNF-02** Código ordenado y sin errores | Todas las vistas | Etiquetas semánticas HTML5, `meta viewport` y archivos JS separados. | Revisado en el validador W3C y en la consola del navegador sin errores en rojo. |

---

## 6. Pruebas en diferentes pantallas (Responsividad)

Revisamos todas las pantallas usando la vista de dispositivos del navegador (`F12`) y también abriendo el enlace desde un teléfono celular real:

| Dispositivo | Tamaño (px) | ¿Qué revisamos? | Resultado |
| :--- | :--- | :--- | :--- |
| **Celular chico (Android)** | `360 × 640` | Que funcione el menú hamburguesa, los formularios queden en una sola columna y no se salga nada hacia los lados. | Correcto en las 7 vistas. |
| **Celular estándar (iPhone)** | `390 × 844` | Que las tarjetas se acomoden una debajo de otra, las tablas tengan su propio deslizamiento y los botones se puedan tocar fácil. | Correcto en las 7 vistas. |
| **Tablet vertical** | `768 × 1024` | Que las tarjetas se acomoden en 2 columnas y el menú no se encime con el logo. | Correcto en las 7 vistas. |
| **Tablet horizontal / Laptop chica** | `1024 × 768` | Que el menú superior se muestre completo y las tablas se lean claras. | Correcto en las 7 vistas. |
| **Computadora / Escritorio** | `1366 × 768` y `1920 × 1080` | Que el contenido quede centrado y bien distribuido. | Correcto en las 7 vistas. |
| **Celular real** | Pantalla física | Navegación real entrando al link de GitHub Pages desde el teléfono. | Funcionó sin problemas ni necesidad de hacer zoom. |

*(Las capturas de estas pruebas se encuentran guardadas en la carpeta `docs/evidencias-responsive/`).*

---

## 7. Uso de Inteligencia Artificial

Para realizar este proyecto utilizamos un asistente de inteligencia artificial (**Gemini**) como apoyo para organizar la documentación, revisar que las etiquetas de HTML5 y Bootstrap estuvieran bien escritas y corregir detalles en las funciones de JavaScript. Todos los integrantes del equipo revisamos el código de nuestras ramas y sabemos explicar cómo funciona cada parte.
