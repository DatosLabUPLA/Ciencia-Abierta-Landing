// Images
import TallerBD2025Image from "@/assets/actividades/taller_db_2025.png";
import OrcidUpla2025Image from "@/assets/actividades/orcid_upla_2025.png";
import ReunidasUpla2026Image from "@/assets/actividades/reunidas_upla_2026.png";
import EspacioCiencia2025Image from "@/assets/actividades/espacio_ciencia_2025.jpg";
import SeminarioEtica2025Image from "@/assets/actividades/seminario_etica_2025.jpg";
import PlanCapacitacion2026Image from "@/assets/actividades/plan_capacitacion_2026.png";
import CapacitacionesOrcid2025Image from "@/assets/actividades/capacitaciones_orcid_2025.jpg";
import CapacitacionesOrcid2026Image from "@/assets/actividades/capacitaciones_orcid_2026.png";
import DiplomadoCienciaAbierta2026Image from "@/assets/actividades/diplomado_ciencia_abierta_2026.jpg";

export interface IActividadLink {
    label: string;
    href: string;
}

export interface IActividadData {
    name: string;
    /** Fecha visible en la tarjeta y en el modal. */
    date: string;
    /** Fecha ISO (AAAA-MM-DD) usada solo para ordenar. En rangos, usar la fecha de inicio. */
    sortDate: string;
    imagePath?: string;
    description: string;
    links?: IActividadLink[];
}

/**
 * Noticias / actividades del proyecto.
 * Se pueden agregar en cualquier orden: la página las ordena por `sortDate`
 * (más reciente primero).
 */
const ActividadesData: IActividadData[] = [
    {
        name: "Participación en lanzamiento de Estrategia Nacional de Datos FAIR en Chile",
        date: "20 de marzo, 2025",
        sortDate: "2025-03-20",
        imagePath: undefined,
        description: "En el marco de sus acciones de vinculación y fortalecimiento institucional, el **Proyecto InES Ciencia Abierta UPLA** participó en el lanzamiento de la **“Estrategia para la Implementación de una Política de Datos FAIR en Chile”**. Esta iniciativa está orientada a promover la generación de valor de los datos en el ecosistema público-académico. El evento se desarrolló el **20 de marzo de 2025** en las oficinas del **Data Observatory**, en Eliodoro Yáñez 2990, Providencia, Región Metropolitana.\n\nEste hito, impulsado por diversas instituciones del ámbito científico y académico, busca avanzar en la adopción de los principios **FAIR** (Findable, Accessible, Interoperable, Reusable). Estos principios son fundamentales para el desarrollo de la **Ciencia Abierta**, la investigación y la formulación de políticas públicas basadas en evidencia. La participación en esta instancia reforzó el compromiso de la **UPLA** con la gestión responsable y abierta de los datos de investigación."
    },
    {
        name: "ORCID UPLA: fortaleciendo la identidad académica institucional",
        date: "Julio, 2025",
        sortDate: "2025-07-01",
        imagePath: OrcidUpla2025Image,
        description: "La **Universidad de Playa Ancha** se incorporó, a partir de julio de 2025, al **consorcio ORCID** mediante un convenio con la **Corporación CINCEL**. Así consolidó su compromiso con el fortalecimiento de la **identidad digital** de su comunidad investigadora. **ORCID** es un identificador único y persistente que permite distinguir a cada investigador/a, vincular su producción científica y asegurar una correcta atribución de sus contribuciones.\n\nEsta incorporación permitió a la **UPLA** avanzar en la integración de **estándares internacionales**. Además, facilitó la interoperabilidad entre sistemas, mejoró la **visibilidad de la investigación institucional** y promovió una gestión más transparente y conectada del quehacer académico."
    },
    {
        name: "Taller de búsqueda y uso de bases de datos 2025: fortaleciendo la visibilidad en investigación",
        date: "1 y 8 de octubre, 2025",
        sortDate: "2025-10-01",
        imagePath: TallerBD2025Image,
        description: "El **Proyecto InES Ciencia Abierta UPLA** desarrolló el taller **“Búsqueda y uso de bases de datos bibliográficas”**. Estuvo dirigido a asistentes de investigación y estudiantes de postgrado, con el objetivo de fortalecer sus competencias en el acceso y uso estratégico de información científica. Las sesiones se realizaron el **1 y el 8 de octubre de 2025**, de **16:00 a 17:30 hrs.**, en modalidad online.\n\nLa actividad abordó herramientas y metodologías para la recuperación eficiente de literatura académica. Además, incorporó una perspectiva de **Ciencia Abierta** orientada a mejorar la visibilidad, la trazabilidad y la calidad de la producción científica. Esta instancia formativa contribuye al desarrollo de capacidades clave para una investigación más informada, accesible y conectada con el ecosistema global del conocimiento."
    },
    {
        name: "Asistencia a lanzamiento de Espacio Ciencia: acceso abierto a la producción científica nacional",
        date: "21 de octubre, 2025",
        sortDate: "2025-10-21",
        imagePath: EspacioCiencia2025Image,
        description: "El **Proyecto InES Ciencia Abierta UPLA** participó en el lanzamiento de **“Espacio Ciencia”**. Este servicio digital constituye un punto de acceso integrado a la producción científica alojada en los repositorios institucionales de universidades chilenas y en el repositorio de **ANID**. El evento tuvo lugar el **21 de octubre de 2025** en el **Auditorio Andrés Antonio Gorbea** de la Universidad de Chile, Región Metropolitana.\n\nEsta iniciativa fue desarrollada de manera colaborativa por organismos clave del sistema de ciencia y educación superior:\n\n- La **Agencia Nacional de Investigación y Desarrollo (ANID)**, junto al **Consejo de Rectoras y Rectores de las Universidades Chilenas (CRUCH)**;\n- La **Corporación de Universidades Privadas (CUP)**;\n- La **Corporación para el Acceso a la Información Científica Electrónica (CINCEL)**;\n- **LA Referencia**, Red Latinoamericana y de España de Ciencia Abierta.\n\nEste trabajo conjunto representó un avance significativo en la articulación del ecosistema nacional de acceso abierto. **Espacio Ciencia** busca facilitar la circulación del conocimiento generado en Chile y fortalecer su visibilidad y proyección a nivel regional e internacional."
    },
    {
        name: "Capacitaciones ORCID 2025: fortaleciendo la visibilidad académica",
        date: "12 de noviembre, 2025",
        sortDate: "2025-11-12",
        imagePath: CapacitacionesOrcid2025Image,
        description: "En el marco de sus acciones formativas, el **Proyecto InES Ciencia Abierta UPLA**, en conjunto con la **Vicerrectoría de Investigación y Postgrado**, realizó el taller **“ORCID y la identidad académica: herramientas para investigadores”**. La actividad tuvo lugar el **12 de noviembre de 2025** a las **16:00 hrs.**\n\nEsta instancia fue de carácter abierto y en modalidad online. Buscó fortalecer el uso de **ORCID** como herramienta clave para la gestión de la producción científica, la visibilidad académica y la integración en el ecosistema global de investigación. La dictó el profesional **Gastón Olivares Fernández**, ingeniero informático de la **Corporación CINCEL**. Estuvo orientada a toda la comunidad académica interesada en optimizar su perfil de investigador/a."
    },
    {
        name: "Seminario “Ciencia Abierta y Ética de la Investigación: Claves para una práctica responsable”",
        date: "24 de noviembre, 2025",
        sortDate: "2025-11-24",
        imagePath: SeminarioEtica2025Image,
        description: "El **Proyecto InES Ciencia Abierta UPLA** invitó a la comunidad académica a participar en el seminario **“Ciencia Abierta y Ética de la Investigación”**, un espacio de reflexión orientado a abordar los desafíos actuales de la investigación responsable.\n\nLa actividad se realizó el **24 de noviembre de 2025**, entre las **15:00 y 18:00 horas**, en el **Aula Media del Edificio Puntángeles**. Contó con la participación de destacadas expositoras y expositores nacionales e internacionales. Durante la jornada se abordaron temáticas vinculadas a la **ética en la gestión de datos**, la **publicación científica** y los **enfoques inclusivos de la ciencia abierta**."
    },
    {
        name: "Capacitaciones ORCID 2026: herramientas para investigadores/as",
        date: "14 de abril, 2026",
        sortDate: "2026-04-14",
        imagePath: CapacitacionesOrcid2026Image,
        description: "El **Proyecto InES Ciencia Abierta UPLA**, en conjunto con la **Vicerrectoría de Investigación y Postgrado**, realizó la segunda versión del taller **“ORCID y la identidad académica: herramientas para investigadores”**. La actividad tuvo lugar el **14 de abril de 2026** a las **14:00 hrs.**\n\nEsta instancia fue de carácter abierto y en modalidad online. Dio continuidad a nuestra misión de fortalecer el uso de **ORCID** para la gestión de la producción científica, la visibilidad académica y la integración en el ecosistema global de investigación. Nuevamente, la dictó el profesional **Gastón Olivares Fernández**, ingeniero informático de la **Corporación CINCEL**. Estuvo orientada a toda la comunidad académica interesada en optimizar su perfil de investigador/a."
    },
    {
        name: "Reunidas UPLA 2026: Ciencia Abierta con enfoque de género",
        date: "23 de abril, 2026",
        sortDate: "2026-04-23",
        imagePath: ReunidasUpla2026Image,
        description: "El **Proyecto InES Ciencia Abierta**, en conjunto con **InES Género**, invitó a la comunidad universitaria a participar en **“Reunidas: Red de Investigadoras UPLA 2026”**. Fue un espacio de encuentro orientado a fortalecer prácticas de investigación más inclusivas y situadas.\n\nLa jornada se realizó el **23 de abril de 2026**, de **10:00 a 13:00 hrs.**, en el **Salón Pacífico, Casino Institucional**. Contempló un taller teórico-práctico y espacios de diálogo. En ellos se abordó la **ciencia abierta** desde una perspectiva de género e interseccional, y se promovió el intercambio de experiencias y la construcción de conocimiento colaborativo. Esta iniciativa buscó contribuir a la transformación de los procesos de investigación académica hacia modelos más equitativos y diversos."
    },
    {
        name: "Plan de capacitación en Ciencia Abierta 2026: formación para una investigación conectada y transparente",
        date: "Abril a junio, 2026",
        sortDate: "2026-04-29",
        imagePath: PlanCapacitacion2026Image,
        description: "Durante el primer semestre de 2026, el **Proyecto InES Ciencia Abierta UPLA** impulsó un ciclo de formación especializado, orientado a fortalecer las competencias de la comunidad académica en prácticas de investigación abierta.\n\nEl programa contempló **seis talleres teórico-prácticos** en modalidad online. Los talleres abordaron temáticas como uso de bases de datos, gestores bibliográficos, ética en la investigación, ciencia abierta, gestión de datos y estrategias de publicación. Esta iniciativa buscó promover la **democratización del conocimiento**, fortalecer la **visibilidad de la investigación institucional** y fomentar una cultura científica basada en la colaboración, la transparencia y el acceso abierto.\n\nA continuación, se detallan las fechas en que se realizaron las sesiones.\n\n- **1.ª sesión: 29 de abril / 30 de abril.** Uso de bases de datos. Introducción a la Web of Science (WoS) y sus principales funcionalidades para la búsqueda y recuperación de información científica.\n- **2.ª sesión: 6 de mayo / 7 de mayo.** Gestores bibliográficos. Uso del gestor bibliográfico Zotero, sus ventajas y sus aplicaciones prácticas en la organización de referencias.\n- **3.ª sesión: 13 de mayo / 14 de mayo.** Buenas prácticas en la investigación. Introducción a conceptos fundamentales sobre ética académica, derechos de autor y propiedad intelectual (copyleft y los tipos de licencias Creative Commons).\n- **4.ª sesión: 19 de mayo / 20 de mayo.** Fundamentos de Ciencia Abierta. Se presentaron el concepto de Ciencia Abierta, su evolución histórica y los principios FAIR. También se presentó la iniciativa InES Ciencia Abierta UPLA y su función dentro de la universidad.\n- **5.ª sesión: 26 de mayo / 27 de mayo.** Datos de investigación. Identificación de la importancia de los datos y metadatos en la investigación científica, junto con las etapas y herramientas asociadas al Plan de Gestión de Datos (PGD).\n- **6.ª sesión: 3 de junio / 4 de junio.** Estrategias para la publicación. Evaluación de criterios para identificar revistas académicas de calidad y revistas depredadoras. Revisión de indicadores de impacto como JCR y Scimago. Descripción de las diferentes rutas de publicación científica y de los costos asociados a los Article Processing Charges (APC).\n\nSe otorgó una **certificación oficial** a quienes cumplieron con al menos el **80 % de participación** en el total de los talleres. Para mayor flexibilidad, las y los participantes pudieron asistir a cualquiera de los dos días programados por sesión.\n\nLas inscripciones se gestionaron a través del perfil de Instagram de la **Vicerrectoría de Investigación y Postgrado**."
    },
    {
        name: "Taller técnico “APIs de ORCID y procesamiento de metadatos”",
        date: "16 de junio, 2026",
        sortDate: "2026-06-16",
        imagePath: undefined,
        description: "El **Proyecto InES Ciencia Abierta UPLA**, en colaboración con **Datos Lab** y **ORCID Chile**, realizó el taller técnico **“APIs de ORCID y procesamiento de metadatos”**. La actividad tuvo lugar el **16 de junio de 2026** a las **14:00 hrs.**, en modalidad online. La dictó el profesional **Gastón Olivares Fernández**, ingeniero informático de la **Corporación CINCEL**.\n\nEl taller abordó herramientas y metodologías para trabajar con APIs abiertas y recuperar metadatos académicos desde **ORCID**. Entre sus contenidos, contempló el consumo de la API pública mediante Postman y la exploración de estructuras JSON. También incluyó el reconocimiento de identificadores persistentes, como DOI, Scopus ID y ROR, y el procesamiento y la organización de datos académicos en formatos tabulares. Esta instancia formativa contribuyó a fortalecer las capacidades técnicas de la comunidad académica para la gestión y reutilización de información científica, en línea con los principios de la **Ciencia Abierta**.",
        links: [
            { label: "Publicación en Instagram", href: "https://www.instagram.com/p/DZDlOeKSOx4/" }
        ]
    },
    {
        name: "InES Ciencia Abierta estrena ciclo de cápsulas formativas en Ciencia Abierta",
        date: "19 de junio, 2026",
        sortDate: "2026-06-19",
        imagePath: undefined,
        description: "El **Proyecto InES Ciencia Abierta UPLA** lanzó el **19 de junio de 2026** un ciclo de **cápsulas formativas en Ciencia Abierta**. La serie está compuesta por **ocho videos gratuitos**, orientados a fortalecer las competencias de la comunidad académica en el uso de herramientas clave para la investigación.\n\nLas cápsulas abordan la búsqueda de información científica, la gestión de datos de investigación, el uso de gestores bibliográficos, la creación y gestión del perfil **ORCID**, los fundamentos de la **Ciencia Abierta** y la publicación en acceso abierto. Esta iniciativa buscó ampliar el acceso a la formación en prácticas de investigación abierta mediante un formato flexible, disponible para que cada persona avance a su propio ritmo.",
        links: [
            { label: "Nota en upla.cl", href: "https://www.upla.cl/investigacion/2026/06/19/ines-ciencia-abierta-estrena-ciclo-de-capsulas-formativas-para-fortalecer-las-competencias-en-investigacion/" },
            { label: "Canal de YouTube InES Ciencia Abierta UPLA", href: "https://www.youtube.com/@InESCienciaAbiertaUPLA" },
            { label: "Publicación en Instagram", href: "https://www.instagram.com/p/DZxyiCflXw9/" }
        ]
    },
    {
        name: "Foro Abierto “Hacia una cultura institucional de conocimiento abierto”",
        date: "23 de junio, 2026",
        sortDate: "2026-06-23",
        imagePath: undefined,
        description: "El **Proyecto InES Ciencia Abierta UPLA**, en conjunto con **Datos Lab UPLA**, organizó el Foro Abierto **“Hacia una cultura institucional de conocimiento abierto”**. La actividad se realizó el **23 de junio de 2026** y reunió diversas perspectivas sobre los desafíos contemporáneos en la gestión, el monitoreo y la evaluación de la actividad científica.\n\nEl foro contó con la participación de **Rodrigo Costas** (Universidad de Leiden), **Paulina Peña** (ConCienciAbierta UDP) y **Bárbara Rivera López** (Declaración de Barcelona). Durante la jornada, abordaron los alcances de la ciencia abierta y sus implicancias en la producción y circulación del conocimiento. Esta instancia buscó fortalecer la reflexión académica en torno a la apertura de la ciencia y sus infraestructuras de evaluación.",
        links: [
            { label: "Nota en upla.cl", href: "https://upla.cl/noticias/2026/06/24/foro-abordo-los-desafios-de-la-gestion-monitoreo-y-evaluacion-de-la-actividad-cientifica-desde-el-conocimiento-abierto/" },
            { label: "Reel en Instagram", href: "https://www.instagram.com/reel/DZ-tbrHS4pF/" }
        ]
    },
    {
        name: "UPLA da inicio a la primera versión de su Diplomado en Ciencia Abierta",
        date: "3 de diciembre, 2026",
        sortDate: "2026-12-03",
        imagePath: DiplomadoCienciaAbierta2026Image,
        description: "El **Proyecto InES Ciencia Abierta** de la **Universidad de Playa Ancha (UPLA)** dio inicio a la primera versión intensiva del **Diplomado en Ciencia Abierta** (Decreto Exento N.° 1281/2026). El programa, dictado en modalidad **100 % virtual** y con una duración de **cinco semanas**, busca entregar herramientas para abrir el conocimiento, conectar la ciencia con la sociedad y responder a las actuales exigencias de **ANID** y **UNESCO**.\n\nEsta primera edición es de carácter **gratuito** y combina horas de docencia directa sincrónica con trabajo autónomo a lo largo de cinco módulos formativos:\n\n- **Módulo 1:** Ecosistema CTCI y Ciencia Abierta.\n- **Módulo 2:** Ética de la Investigación y Políticas de Ciencia Abierta.\n- **Módulo 3:** Publicación en Acceso Abierto.\n- **Módulo 4:** Gestión de Datos Abiertos de Investigación.\n- **Módulo 5:** Ciencia Ciudadana.\n\nCon el desarrollo de este programa, la institución avanza en la consolidación de capacidades internas y regionales para promover prácticas científicas más transparentes, colaborativas y sostenibles."
    }
];

export default ActividadesData;
