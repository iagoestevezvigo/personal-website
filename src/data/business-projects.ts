import { Project, text as t } from "@/types/content";

export const businessProjects: Project[] = [
  {
    id: "mariela-erp",
    slug: "mariela-erp",
    name: "Mariela ERP",
    order: 2,
    status: "active",
    featured: true,
    published: true,
    visual: "editorial",
    accentColor: "#a5c7b4",
    logo: "/images/projects/mariela-erp/logo.svg",
    coverImage: "/images/projects/mariela-erp/cover.webp",
    category: t(
      "BUSINESS SOFTWARE / ERP / HOSPITALITY",
      "SOFTWARE DE GESTIÓN / ERP / HOSTELERÍA",
    ),
    headline: t(
      "From the recipe\nto the whole business.",
      "De la receta\na todo el negocio.",
    ),
    shortDescription: t(
      "A Spanish-language management platform for bakeries and hospitality businesses. Recipes, production, stock and teams, connected through a tailored ERPNext experience.",
      "Una plataforma de gestión para pastelerías y hostelería. Recetas, producción, inventario y equipo conectados mediante una experiencia adaptada sobre ERPNext.",
    ),
    fullDescription: [
      t(
        "Mariela ERP adapts ERPNext and Frappe to the everyday work of bakeries and hospitality businesses. A custom Spanish-language panel brings recipes, production planning, inventory and operational information into a workflow shaped around the people using it.",
        "Mariela ERP adapta ERPNext y Frappe al trabajo diario de pastelerías y negocios de hostelería. Un panel propio en español reúne recetas, planificación de producción, inventario e información operativa en un flujo pensado para quienes lo utilizan.",
      ),
      t(
        "The platform supports batch-based FIFO inventory, optional expiry dates, suppliers, waste tracking, staff, costs and temperature and cleaning checks. A shared access portal routes users to their business, with separate data and permissions for each workspace.",
        "La plataforma permite gestionar inventario FIFO por lotes, caducidades opcionales, proveedores, merma, personal, costes y controles de temperatura y limpieza. Un acceso común dirige a cada usuario a su comercio, con datos y permisos independientes por espacio de trabajo.",
      ),
      t(
        "My work combines custom interface development, ERP integration and deployment automation. The project builds on an established open-source ERP, adding a more focused product experience for this sector. The public website includes illustrative product views; these are not screenshots of a customer’s private data.",
        "Mi trabajo combina el desarrollo de una interfaz propia, la integración del ERP y la automatización del despliegue. El proyecto parte de un ERP de código abierto y añade una experiencia de producto centrada en este sector. La web pública incluye vistas ilustrativas del producto, sin mostrar datos privados de clientes.",
      ),
    ],
    role: t(
      "Product development · ERP integration · Deployment",
      "Desarrollo de producto · Integración ERP · Despliegue",
    ),
    technologies: [
      "Python",
      "Frappe",
      "ERPNext",
      "JavaScript",
      "MariaDB",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Tesseract",
    ],
    capabilities: [
      t(
        "Recipes, costing and production planning",
        "Recetas, escandallos y planificación de producción",
      ),
      t(
        "FIFO inventory by batch and expiry date",
        "Inventario FIFO por lotes y caducidades",
      ),
      t(
        "Suppliers, purchases and waste tracking",
        "Proveedores, compras y control de merma",
      ),
      t(
        "Staff, tasks and operational costs",
        "Personal, tareas y costes operativos",
      ),
      t(
        "Temperature and cleaning checks",
        "Controles de temperatura y limpieza",
      ),
      t(
        "A shared portal with separate business workspaces",
        "Acceso común con espacios independientes por comercio",
      ),
    ],
    gallery: [
      {
        src: "/images/projects/mariela-erp/cover.webp",
        type: "image",
        alt: t(
          "Mariela ERP public website with an illustrative bakery production view",
          "Web pública de Mariela ERP con una vista ilustrativa de la producción del obrador",
        ),
        caption: t(
          "Public product website. The bakery view contains illustrative data.",
          "Portada pública del producto. La vista del obrador contiene datos ilustrativos.",
        ),
      },
    ],
    links: [
      {
        label: t("Visit Mariela ERP", "Visitar Mariela ERP"),
        url: "https://mariela.deangueira.com/bienvenida",
        type: "website",
      },
    ],
    seoTitle: t(
      "Mariela ERP — Business software | Iago Estévez",
      "Mariela ERP — Software de gestión | Iago Estévez",
    ),
  },
  {
    id: "pampa-alerta",
    slug: "pampa-alerta",
    name: "Pampa Alerta",
    order: 3,
    status: "active",
    featured: true,
    published: true,
    visual: "editorial",
    accentColor: "#afcda5",
    coverImage: "/images/projects/pampa-alerta/cover.webp",
    category: t(
      "CIVIC TECHNOLOGY / ENVIRONMENT / MAPPING",
      "TECNOLOGÍA CÍVICA / MEDIOAMBIENTE / MAPAS",
    ),
    headline: t(
      "Put pampas grass\non the map.",
      "El plumero de la pampa,\nen el mapa.",
    ),
    shortDescription: t(
      "A collaborative map to report pampas grass sightings in Spain and follow their removal. A practical web application that makes contributing as simple as placing a point on a map.",
      "Un mapa colaborativo para comunicar avistamientos de plumero de la pampa en España y seguir su eliminación. Una aplicación web que hace tan sencillo colaborar como señalar un punto en el mapa.",
    ),
    fullDescription: [
      t(
        "Pampa Alerta is a citizen-facing web application for locating possible specimens of pampas grass (Cortaderia selloana) in Spain and sharing their follow-up. It turns a location and a short description into a report that other people can find on a shared map.",
        "Pampa Alerta es una aplicación web ciudadana para localizar posibles ejemplares de plumero de la pampa (Cortaderia selloana) en España y compartir su seguimiento. Convierte una ubicación y una breve descripción en un aviso que otras personas pueden encontrar en un mapa compartido.",
      ),
      t(
        "People can contribute with a nickname, without creating an account: choose a location, describe the sighting and update its status when removal has been checked. The application preserves a history of changes and allows reports to be reopened. Status updates are community contributions, not official verification.",
        "Se puede colaborar con un apodo y sin crear una cuenta: elegir una ubicación, describir el avistamiento y actualizar su estado al comprobar la eliminación. La aplicación conserva el historial de cambios y permite reabrir avisos. Los estados son aportaciones de la comunidad, no verificaciones oficiales.",
      ),
      t(
        "The project connects interface design, interactive mapping and a persistent backend. Leaflet and OpenStreetMap power the map; the self-hosted application uses React, Node.js and SQLite, deployed with Docker and Nginx.",
        "El proyecto conecta diseño de interfaz, cartografía interactiva y un backend con persistencia. El mapa utiliza Leaflet y OpenStreetMap; la aplicación en servidor propio emplea React, Node.js y SQLite, con despliegue mediante Docker y Nginx.",
      ),
    ],
    role: t(
      "Product design & full-stack development",
      "Diseño de producto y desarrollo full-stack",
    ),
    technologies: [
      "React",
      "TypeScript",
      "Leaflet",
      "OpenStreetMap",
      "Node.js",
      "SQLite",
      "Docker",
      "Nginx",
    ],
    capabilities: [
      t(
        "An interactive map of sightings in Spain",
        "Mapa interactivo de avistamientos en España",
      ),
      t(
        "Reporting with a nickname, without registration",
        "Avisos con apodo y sin registro",
      ),
      t(
        "Map selection and optional geolocation",
        "Selección en el mapa y geolocalización opcional",
      ),
      t(
        "Pending, removed and reopened reports",
        "Avisos pendientes, eliminados y reabiertos",
      ),
      t(
        "Search, status filters and change history",
        "Búsqueda, filtros por estado e historial de cambios",
      ),
      t(
        "Persistent reports shared across visitors",
        "Avisos persistentes compartidos entre visitantes",
      ),
    ],
    gallery: [
      {
        src: "/images/projects/pampa-alerta/cover.webp",
        type: "image",
        alt: t(
          "Pampa Alerta public website with its collaborative map of Spain",
          "Web pública de Pampa Alerta con su mapa colaborativo de España",
        ),
        caption: t(
          "The live public map. Map data © OpenStreetMap contributors; interface labels are in Spanish.",
          "Mapa público en funcionamiento. Datos cartográficos © colaboradores de OpenStreetMap; interfaz en español.",
        ),
      },
    ],
    links: [
      {
        label: t("Visit Pampa Alerta", "Visitar Pampa Alerta"),
        url: "https://pampaalerta.deangueira.com",
        type: "website",
      },
    ],
    seoTitle: t(
      "Pampa Alerta — Pampas grass mapping | Iago Estévez",
      "Pampa Alerta — Plumero de la Pampa | Iago Estévez",
    ),
  },
];
