# 📦 Straskapp - Sistema de Gestión de Inventario

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

Straskapp es una aplicación web Frontend (SPA) moderna e intuitiva diseñada para la gestión de inventarios. Permite a los usuarios llevar un control detallado de sus productos, calcular el valor total del stock y gestionar la información de manera eficiente y persistente.

🔗 **[Ver Demo en Vivo](<https://app-inventario-utn-final.vercel.app/>)**

## ✨ Características Principales

- **Dashboard Estadístico:** Cálculo en tiempo real del valor total del inventario, peso acumulado y cantidad de unidades.
- **CRUD Completo:** Capacidad para agregar, visualizar, editar y eliminar productos del inventario.
- **Búsqueda Dinámica:** Filtrado de productos en tiempo real por nombre.
- **Persistencia de Datos:** Uso de `localStorage` a través de un Custom Hook (`useLocalStorage`) para que los datos no se pierdan al recargar la página.
- **Modo Oscuro / Claro:** Soporte nativo de temas que mejora la accesibilidad y la experiencia del usuario (UX).
- **Diseño 100% Responsivo:** Interfaz adaptativa que funciona a la perfección desde dispositivos móviles muy pequeños (320px) hasta monitores ultra-wide (2000px).
- **Gestión de Estado Global:** Implementación de `Context API` para evitar el *prop drilling* y mantener un estado predecible y limpio en toda la aplicación.

## 🛠️ Tecnologías Utilizadas

- **React.js:** Librería principal para la construcción de la interfaz de usuario.
- **React Router:** Enrutamiento del lado del cliente para la navegación entre vistas (SPA).
- **Context API:** Manejo del estado global de la aplicación (productos, carrito, perfil, tema).
- **CSS3 Puro:** Estilos personalizados, uso de variables CSS (Custom Properties), Flexbox, CSS Grid y funciones avanzadas como `clamp()` para una tipografía fluida.

## 📁 Estructura del Proyecto

La arquitectura del proyecto sigue las mejores prácticas de modularidad:

```text
src/
├── components/       # Componentes reutilizables (ProductCard, etc.)
├── context/          # Estado global y Custom Hooks (InventoryContext)
├── data/             # Datos simulados de inicio (initialInventory)
├── screens/          # Vistas principales (Home, Detail, Login, Profile)
├── styles/           # Hojas de estilo globales y específicas
├── App.jsx           # Enrutamiento principal y Layout (Navbar/Sidebar)
└── main.jsx          # Punto de entrada de React

🚀 Instalación y Uso Local
Si deseas correr este proyecto en tu entorno local, sigue estos pasos:

Clona el repositorio:

Bash
git clone <https://github.com/Wander-96/APP_INVENTARIO_UTN_FINAL>
Navega al directorio del proyecto:

Bash
cd straskapp
Instala las dependencias:

Bash
npm install
Inicia el servidor de desarrollo:

Bash
npm run dev
Abre tu navegador en la dirección indicada en la terminal (usualmente http://localhost:5173).

👨‍💻 Autor
<Santiago Miguel Lago>