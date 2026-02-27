# 📦 Straskapp - Sistema de Gestión de Importaciones e Inventario

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

Straskapp es una aplicación web Frontend (SPA) diseñada para resolver un problema real: **reemplazar las complejas y tediosas planillas de Excel por una herramienta visual, ágil e intuitiva.** Creada específicamente como una herramienta de uso interno, permite gestionar de manera eficiente el control de stock de artículos importados, facilitando la visualización rápida de cantidades, cálculos de inversión y toma de decisiones para reposición de mercadería.


## 🧠 Dificultades Presentadas y Soluciones

Durante el desarrollo de Straskapp, me encontré con diversos retos técnicos que me ayudaron a profundizar mis conocimientos en React y CSS:

1. **Responsividad Extrema y Profesional:** * **Dificultad:** El requerimiento exigía que la aplicación fuera 100% funcional desde pantallas muy pequeñas (320px) hasta monitores ultra-wide (2000px). Adaptar paneles de administración y tablas de datos suele romper los diseños en dispositivos móviles.
   * **Solución:** Implementé un uso riguroso de **Media Queries** combinadas con `Flexbox` y `CSS Grid`. Utilicé medidas relativas (`clamp`, porcentajes, `vw`/`vh`) para las tarjetas de productos, asegurando que la información de stock y subtotales se apilara verticalmente en móviles y se expandiera en desktop sin desbordar el contenedor.

2. **Persistencia de Datos en una SPA sin Backend:**
   * **Dificultad:** Al ser un proyecto estrictamente Frontend, cualquier recarga de la página (F5) reiniciaba el estado de React, perdiendo todos los inventarios y productos cargados.
   * **Solución:** Desarrollé un Custom Hook llamado `useLocalStorage` y lo integré directamente en el `InventoryContext`. Esto sincroniza el estado global de la aplicación con la memoria del navegador en tiempo real, logrando una experiencia fluida y persistente sin necesidad de una base de datos externa.

3. **Iteración de UI/UX (De E-commerce a Backoffice):**
   * **Dificultad:** Inicialmente, el diseño visual se asemejaba mucho a una tienda online (tarjetas grandes con imágenes predominantes), lo cual no encajaba con el propósito de ser una herramienta ágil de gestión interna.
   * **Solución:** Refactoricé la estructura HTML y el CSS de los componentes para transicionar hacia un diseño modular. Oculté barras de navegación en pantallas de inicio de sesión (`useLocation`) y ajusté las tarjetas para priorizar la lectura rápida de datos (stock, precios, pesos) por encima de lo visual.

   
🔗 **[Ver Demo en Vivo](https://straskapp-final-front-end-utn.vercel.app/)**

## ✨ Características Principales

- **Gestión Multi-Inventario:** Capacidad de crear y administrar múltiples listas o lotes de mercadería de forma totalmente independiente desde un panel central (Hub).
- **Dashboard Estadístico Interno:** Cálculo automático y en tiempo real del capital invertido total, peso acumulado (crucial para logística de importación) y cantidad de unidades por lote.
- **Flujo de Trabajo CRUD Completo:** Interfaz optimizada para el ingreso ágil (Create), lectura rápida (Read), actualización de stock/precios (Update) y eliminación (Delete) de artículos.
- **Persistencia de Datos en Navegador:** Uso de un Custom Hook (`useLocalStorage`) para garantizar que la información de los inventarios no se pierda entre sesiones sin necesidad de un backend tradicional.
- **Interfaz Adaptativa y Accesible:** Diseño 100% responsivo (320px a 2000px) con soporte nativo para Modo Oscuro/Claro, protegiendo la vista durante largas jornadas de carga de datos.
- **Búsqueda Dinámica:** Motor de filtrado en tiempo real para localizar rápidamente artículos específicos dentro de lotes grandes.

## 🛠️ Tecnologías Utilizadas

- **React.js:** Librería principal para la construcción de la interfaz de usuario basada en componentes.
- **React Router (v6+):** Enrutamiento del lado del cliente para una navegación fluida entre el panel general, el detalle de productos y los formularios.
- **Context API:** Manejo avanzado del estado global de la aplicación (inventarios múltiples, perfil activo, tema visual) evitando el *prop drilling*.
- **CSS3 Puro:** Estilos modulares, uso intensivo de Custom Properties (Variables CSS), Flexbox, CSS Grid y tipografía fluida.

## 📁 Estructura del Proyecto

La arquitectura del proyecto sigue las mejores prácticas de modularidad para facilitar su escalabilidad:

```text
src/
├── components/       # Componentes reutilizables (ProductCard, OnboardingTour, etc.)
├── context/          # Estado global de inventarios y Custom Hooks (useLocalStorage)
├── data/             # Semilla de datos iniciales para demostración (initialInventory)
├── screens/          # Vistas principales (Login, InventoriesHub, Home, Detail, Forms)
├── styles/           # Hojas de estilo globales y modulares por componente
├── App.jsx           # Enrutamiento principal y lógica de Layout condicional
└── main.jsx          # Punto de entrada de React