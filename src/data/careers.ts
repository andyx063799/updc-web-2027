export interface Career {
    slug: string;
    title: string;
    shortTitle: string;
    category: string;
    duration: string;
    quarters: string;
    modality: string;
    badge: string;
    image: string;
    description: string;
    overview: string;
    highlights: string[];
    admissionProfile: string[];
    graduateProfile: string[];
    workField: string[];
    pdfLink: string;
}

export const careers: Career[] = [
    {
        slug: "tecnologias-de-la-informacion",
        title: "Ingeniería en Tecnologías de la Información e Innovación Digital",
        shortTitle: "Tecnologías de la Información",
        category: "Ingeniería",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Alta Demanda",
        image: "/assets/images/tics.svg",
        description: "Desarrollo de software, ciberseguridad, infraestructura en la nube y arquitectura de sistemas modernos.",
        overview: "Forma profesionales capaces de diseñar, desarrollar e implementar soluciones de software escalables, administrar infraestructura en la nube y proteger activos digitales mediante estándares modernos de ciberseguridad e innovación tecnológica.",
        highlights: [
            "Desarrollo Web y Móvil",
            "Ciberseguridad",
            "Computación en la Nube",
            "Inteligencia Artificial y Datos"
        ],
        admissionProfile: [
            "Interés por la lógica matemática, la programación y la resolución de problemas.",
            "Capacidad de análisis, trabajo colaborativo y aprendizaje autónomo.",
            "Afinidad por las tecnologías digitales y la innovación."
        ],
        graduateProfile: [
            "Diseña y desarrolla aplicaciones web, móviles y sistemas empresariales bajo metodologías ágiles.",
            "Administra redes, servidores, bases de datos e infraestructura en la nube.",
            "Implementa políticas y controles de ciberseguridad para proteger la información organizacional."
        ],
        workField: [
            "Empresas de desarrollo de software y consultoría tecnológica.",
            "Áreas de TI, infraestructura y ciberseguridad en el sector público y privado.",
            "Emprendimiento digital y desarrollo de productos tecnológicos propios.",
            "Centros de investigación e innovación tecnológica."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-TecnologiasI.pdf"
    },
    {
        slug: "mecatronica",
        title: "Ingeniería en Mecatrónica",
        shortTitle: "Mecatrónica",
        category: "Ingeniería",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Tecnología Avanzada",
        image: "/assets/images/mecatronica.svg",
        description: "Automatización industrial, robótica, sistemas embebidos y control de procesos inteligentes.",
        overview: "Integra la mecánica de precisión, la electrónica, el control automático y la informática industrial para diseñar sistemas automatizados, líneas de producción inteligentes y soluciones robóticas de alto impacto.",
        highlights: [
            "Automatización y PLC",
            "Robótica Industrial",
            "Sistemas Embebidos",
            "Manufactura Avanzada"
        ],
        admissionProfile: [
            "Gusto por la física, las matemáticas y el funcionamiento de máquinas o circuitos.",
            "Habilidad para el diseño técnico y el pensamiento estructurado.",
            "Disposición para el trabajo práctico en laboratorios y talleres."
        ],
        graduateProfile: [
            "Diseña, programa e integra sistemas automatizados y robots industriales.",
            "Desarrolla sistemas embebidos e instrumentación para control de procesos.",
            "Optimiza líneas de manufactura aplicando mantenimiento predictivo e Industria 4.0."
        ],
        workField: [
            "Industria manufacturera, energética y de transformación.",
            "Empresas de automatización, robótica y control industrial.",
            "Ingeniería de diseño mecánico-electrónico y mantenimiento especializado.",
            "Consultoría técnica e integración de sistemas."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-mecatronica.pdf"
    },
    {
        slug: "animacion-y-efectos-visuales",
        title: "Ingeniería en Animación y Efectos Visuales",
        shortTitle: "Animación y Efectos Visuales",
        category: "Multimedia",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Creatividad Digital",
        image: "/assets/images/animacion.svg",
        description: "Creación de entornos 3D, modelado, animación digital, renderizado y efectos visuales para la industria del entretenimiento y simulaciones.",
        overview: "Combina fundamentos de ingeniería gráfica con narrativa visual para crear modelos 3D, animación de personajes, entornos virtuales, videojuegos y composición de efectos visuales con herramientas de estándar internacional.",
        highlights: [
            "Modelado y Escultura 3D",
            "Animación Digital",
            "VFX y Postproducción",
            "Entornos Interactivos"
        ],
        admissionProfile: [
            "Creatividad visual e interés por el cine, la animación, los videojuegos o el arte digital.",
            "Capacidad para combinar herramientas tecnológicas con expresión artística.",
            "Constancia, atención al detalle y trabajo en equipo multidisciplinario."
        ],
        graduateProfile: [
            "Modela, texturiza, ilumina y renderiza escenas y personajes en 3D.",
            "Produce secuencias animadas y efectos visuales integrados con imagen real.",
            "Desarrolla activos digitales para simuladores, realidad virtual y videojuegos."
        ],
        workField: [
            "Estudios de animación, cine, televisión y postproducción.",
            "Desarrollo de videojuegos y experiencias de realidad virtual o aumentada.",
            "Agencias de publicidad digital y visualización arquitectónica.",
            "Producción independiente y servicios creativos internacionales."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-Animacion-.pdf"
    },
    {
        slug: "biotecnologia",
        title: "Ingeniería en Biotecnología",
        shortTitle: "Biotecnología",
        category: "Ciencia y Salud",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Innovación Científica",
        image: "/assets/images/biotecnologia.svg",
        description: "Aplicación de la tecnología en procesos biológicos, ingeniería genética, bioprocesos y desarrollo sustentable.",
        overview: "Capacita ingenieros para aprovechar sistemas biológicos y organismos vivos en el desarrollo de bioproductos, soluciones ambientales, innovación agroalimentaria y procesos industriales sostenibles.",
        highlights: [
            "Bioprocesos y Fermentación",
            "Biología Molecular",
            "Biotecnología Ambiental",
            "Control de Calidad"
        ],
        admissionProfile: [
            "Interés por la biología, la química y la investigación científica.",
            "Rigor metodológico y disciplina para el trabajo en laboratorio.",
            "Compromiso con el medio ambiente y el desarrollo sustentable."
        ],
        graduateProfile: [
            "Diseña y escala bioprocesos para la obtención de bienes y servicios.",
            "Aplica técnicas de análisis microbiológico, molecular y bioquímico.",
            "Desarrolla estrategias de biorremediación y aprovechamiento de recursos biológicos."
        ],
        workField: [
            "Industria alimentaria, farmacéutica y agroindustrial.",
            "Laboratorios de análisis clínico, molecular y control de calidad.",
            "Empresas de tratamiento de aguas y gestión ambiental.",
            "Centros de investigación científica y desarrollo tecnológico."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-Biotecnologia-.pdf"
    },
    {
        slug: "sistemas-electronicos",
        title: "Ingeniería en Sistemas Electrónicos",
        shortTitle: "Sistemas Electrónicos",
        category: "Ingeniería",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Diseño Hardware",
        image: "/assets/images/sistemas_electronicos.svg",
        description: "Diseño de circuitos integrados, sistemas de telecomunicaciones, instrumentación virtual y microelectrónica.",
        overview: "Prepara especialistas en el diseño de hardware, electrónica de potencia, microcontroladores y sistemas de telecomunicaciones capaces de crear dispositivos electrónicos confiables para la industria moderna.",
        highlights: [
            "Diseño de Circuitos y PCB",
            "Telecomunicaciones",
            "Electrónica de Potencia",
            "Instrumentación e IoT"
        ],
        admissionProfile: [
            "Inquietud por el funcionamiento interno de dispositivos electrónicos.",
            "Base sólida o interés en matemáticas, electricidad y física.",
            "Capacidad de análisis, precisión y resolución técnica."
        ],
        graduateProfile: [
            "Diseña, simula y fabrica tarjetas electrónicas y sistemas digitales.",
            "Implementa redes de telecomunicaciones y enlaces de transmisión de datos.",
            "Desarrolla soluciones de monitoreo e Internet de las Cosas (IoT)."
        ],
        workField: [
            "Empresas de telecomunicaciones y conectividad.",
            "Industria de manufactura electrónica, automotriz y energética.",
            "Diseño de hardware, instrumentación industrial y soporte especializado.",
            "Proyectos de automatización y energía renovable."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-Sistemas-Elec.pdf"
    },
    {
        slug: "mecanica-automotriz",
        title: "Ingeniería Mecánica Automotriz",
        shortTitle: "Mecánica Automotriz",
        category: "Ingeniería",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Industria y Motor",
        image: "/assets/images/mecanica.svg",
        description: "Diseño, diagnóstico y optimización de sistemas automotrices, trenes motrices y tecnologías de combustión y eléctricas.",
        overview: "Forma ingenieros especializados en el diseño mecánico, diagnóstico electrónico avanzado, trenes motrices y nuevas tecnologías de movilidad híbrida y eléctrica para la industria automotriz y de transporte.",
        highlights: [
            "Diseño Automotriz CAD/CAE",
            "Tren Motriz y Combustión",
            "Vehículos Híbridos y Eléctricos",
            "Manufactura y Calidad"
        ],
        admissionProfile: [
            "Interés por la mecánica, los vehículos y los sistemas de propulsión.",
            "Habilidad espacial, análisis físico-matemático y trabajo en taller.",
            "Orientación a la calidad, seguridad y mejora continua."
        ],
        graduateProfile: [
            "Diseña y evalúa componentes mecánicos automotrices mediante software CAD/CAE.",
            "Diagnostica sistemas electrónicos, de inyección, transmisión y chasis.",
            "Gestiona procesos de manufactura, ensamblaje y mantenimiento de flotillas."
        ],
        workField: [
            "Plantas armadoras y proveedoras de autopartes.",
            "Centros de servicio automotriz, diagnóstico avanzado y flotillas.",
            "Empresas de ingeniería de diseño mecánico y pruebas de materiales.",
            "Emprendimiento en servicios técnicos especializados."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-mecanica.pdf"
    },
    {
        slug: "petrolera",
        title: "Ingeniería Petrolera",
        shortTitle: "Ingeniería Petrolera",
        category: "Energía",
        duration: "3 años 4 meses",
        quarters: "10 cuatrimestres",
        modality: "Escolarizado",
        badge: "Sector Energético",
        image: "/assets/images/petrolera.svg",
        description: "Exploración, perforación, extracción y administración de hidrocarburos bajo estrictos estándares de seguridad y sostenibilidad.",
        overview: "Prepara profesionales altamente capacitados para participar en la exploración, perforación, terminación de pozos y producción de hidrocarburos, aplicando criterios técnicos, económicos y de seguridad industrial en una región energética clave.",
        highlights: [
            "Exploración y Yacimientos",
            "Perforación y Terminación",
            "Producción de Hidrocarburos",
            "Seguridad Industrial"
        ],
        admissionProfile: [
            "Interés por las ciencias de la tierra, la física, la química y el sector energético.",
            "Capacidad de liderazgo, toma de decisiones bajo presión y trabajo en campo.",
            "Compromiso con la seguridad industrial y la protección ambiental."
        ],
        graduateProfile: [
            "Participa en la caracterización y evaluación de yacimientos petroleros.",
            "Supervisa operaciones de perforación, terminación y mantenimiento de pozos.",
            "Aplica normativas de seguridad industrial, salud ocupacional y cuidado ambiental."
        ],
        workField: [
            "Empresas operadoras y de servicios petroleros nacionales e internacionales.",
            "Compañías de perforación, registros geofísicos y logística energética.",
            "Consultoría en seguridad industrial y gestión de proyectos energéticos.",
            "Organismos reguladores y sector energético en general."
        ],
        pdfLink: "http://updc.edu.mx/wp-content/uploads/2025/12/Plan-de-estudios-petrolera.pdf"
    }
];
