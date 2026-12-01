export type EventCategoryId =
    | 'inicio-periodo'
    | 'fin-periodo'
    | 'baja-materias'
    | 'reinscripciones'
    | 'nuevo-ingreso'
    | 'estadias'
    | 'vacaciones'
    | 'reporte-estancias'
    | 'suspension'
    | 'inicio-estancia'
    | 'evaluacion'
    | 'calificaciones'
    | 'induccion';

export interface EventCategory {
    id: EventCategoryId;
    label: string;
    filterGroup: 'periodos' | 'tramites' | 'academico' | 'descanso';
    dotClass: string;
    cellClass: string;
    badgeClass: string;
}

export interface CalendarEvent {
    id: string;
    title: string;
    category: EventCategoryId;
    startDate: string; // - Este seria el Formato YYYY-MM-DD
    endDate?: string;  // - Y esto lo he dejado opcional? si es un rango de fechas (YYYY-MM-DD)
    description?: string;
}

export interface CalendarMonth {
    year: number;
    month: number; // 1 = Enero ... 12 = Diciembre
    name: string;
    shortName: string;
}

export const CALENDAR_CYCLE = '2026-2027';

export const CALENDAR_IMAGE_URL =
    'https://updc.edu.mx/wp-content/uploads/2026/07/Captura-de-pantalla-2026-07-31-110854-798x1024.png';

export const EVENT_CATEGORIES: Record<EventCategoryId, EventCategory> = {
    'inicio-periodo': {
        id: 'inicio-periodo',
        label: 'Inicio de periodo cuatrimestral',
        filterGroup: 'periodos',
        dotClass: 'bg-emerald-600',
        cellClass: 'bg-emerald-600 text-white font-bold shadow-xs',
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    'fin-periodo': {
        id: 'fin-periodo',
        label: 'Fin de periodo cuatrimestral',
        filterGroup: 'periodos',
        dotClass: 'bg-upc-primary',
        cellClass: 'bg-upc-primary text-white font-bold shadow-xs',
        badgeClass: 'bg-red-50 text-upc-primary border-red-200',
    },
    'baja-materias': {
        id: 'baja-materias',
        label: 'Semana límite de baja de materias',
        filterGroup: 'tramites',
        dotClass: 'bg-sky-600',
        cellClass: 'bg-sky-50 text-sky-900 font-semibold ring-2 ring-sky-500/70',
        badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    },
    reinscripciones: {
        id: 'reinscripciones',
        label: 'Reinscripciones',
        filterGroup: 'tramites',
        dotClass: 'bg-emerald-400',
        cellClass: 'bg-emerald-100 text-emerald-950 font-semibold',
        badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    },
    'nuevo-ingreso': {
        id: 'nuevo-ingreso',
        label: 'Inscripciones de nuevo ingreso',
        filterGroup: 'tramites',
        dotClass: 'bg-blue-400',
        cellClass: 'bg-blue-100 text-blue-950 font-semibold',
        badgeClass: 'bg-blue-50 text-blue-900 border-blue-200',
    },
    estadias: {
        id: 'estadias',
        label: 'Presentaciones de reportes de Estadía',
        filterGroup: 'academico',
        dotClass: 'bg-slate-400',
        cellClass: 'bg-slate-200 text-slate-900 font-semibold',
        badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
    },
    vacaciones: {
        id: 'vacaciones',
        label: 'Periodo vacacional',
        filterGroup: 'descanso',
        dotClass: 'bg-violet-600',
        cellClass: 'bg-violet-50 text-violet-900 font-semibold ring-1 ring-violet-400',
        badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
    },
    'reporte-estancias': {
        id: 'reporte-estancias',
        label: 'Revisión y presentación de reporte de estancias',
        filterGroup: 'academico',
        dotClass: 'bg-amber-500',
        cellClass: 'bg-amber-50 text-amber-900 font-semibold ring-1 ring-amber-400',
        badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    },
    suspension: {
        id: 'suspension',
        label: 'Suspensión de labores',
        filterGroup: 'descanso',
        dotClass: 'bg-red-600',
        cellClass: 'bg-red-50 text-red-700 font-bold ring-2 ring-red-500',
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
    },
    'inicio-estancia': {
        id: 'inicio-estancia',
        label: 'Inicio de periodo de estancia',
        filterGroup: 'academico',
        dotClass: 'bg-cyan-600',
        cellClass: 'bg-cyan-600 text-white font-bold shadow-xs',
        badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    },
    evaluacion: {
        id: 'evaluacion',
        label: 'Evaluación de competencias',
        filterGroup: 'academico',
        dotClass: 'bg-rose-600',
        cellClass: 'bg-rose-50 text-rose-900 font-semibold ring-1 ring-dashed ring-rose-500',
        badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    },
    calificaciones: {
        id: 'calificaciones',
        label: 'Entrega de reportes de calificaciones finales',
        filterGroup: 'academico',
        dotClass: 'bg-yellow-500',
        cellClass: 'bg-yellow-50 text-yellow-900 font-bold ring-2 ring-yellow-500',
        badgeClass: 'bg-yellow-50 text-yellow-900 border-yellow-200',
    },
    induccion: {
        id: 'induccion',
        label: 'Inducción y Curso Propedéutico',
        filterGroup: 'tramites',
        dotClass: 'bg-indigo-600',
        cellClass: 'bg-indigo-100 text-indigo-900 font-semibold',
        badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    },
};

export const CALENDAR_MONTHS: CalendarMonth[] = [
    { year: 2026, month: 9, name: 'Septiembre 2026', shortName: 'Sep 26' },
    { year: 2026, month: 10, name: 'Octubre 2026', shortName: 'Oct 26' },
    { year: 2026, month: 11, name: 'Noviembre 2026', shortName: 'Nov 26' },
    { year: 2026, month: 12, name: 'Diciembre 2026', shortName: 'Dic 26' },
    { year: 2027, month: 1, name: 'Enero 2027', shortName: 'Ene 27' },
    { year: 2027, month: 2, name: 'Febrero 2027', shortName: 'Feb 27' },
    { year: 2027, month: 3, name: 'Marzo 2027', shortName: 'Mar 27' },
    { year: 2027, month: 4, name: 'Abril 2027', shortName: 'Abr 27' },
    { year: 2027, month: 5, name: 'Mayo 2027', shortName: 'May 27' },
    { year: 2027, month: 6, name: 'Junio 2027', shortName: 'Jun 27' },
    { year: 2027, month: 7, name: 'Julio 2027', shortName: 'Jul 27' },
    { year: 2027, month: 8, name: 'Agosto 2027', shortName: 'Ago 27' },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
    // Septiembre 2026
    {
        id: 'sep-inicio',
        title: 'Inicio de periodo cuatrimestral (Sep - Dic 2026)',
        category: 'inicio-periodo',
        startDate: '2026-09-01',
    },
    {
        id: 'sep-16',
        title: 'Suspensión de labores (Día de la Independencia)',
        category: 'suspension',
        startDate: '2026-09-16',
    },

    // Octubre 2026
    {
        id: 'oct-baja',
        title: 'Semana límite de baja de materias',
        category: 'baja-materias',
        startDate: '2026-10-05',
        endDate: '2026-10-09',
    },

    // Noviembre 2026
    {
        id: 'nov-02',
        title: 'Suspensión de labores (Día de Muertos)',
        category: 'suspension',
        startDate: '2026-11-02',
    },
    {
        id: 'nov-16',
        title: 'Suspensión de labores (Revolución Mexicana)',
        category: 'suspension',
        startDate: '2026-11-16',
    },
    {
        id: 'nov-30',
        title: 'Inicio de periodo de estancia',
        category: 'inicio-estancia',
        startDate: '2026-11-30',
    },

    // Diciembre 2026
    {
        id: 'dic-calif',
        title: 'Entrega de reportes de calificaciones finales',
        category: 'calificaciones',
        startDate: '2026-12-04',
    },
    {
        id: 'dic-eval',
        title: 'Evaluación de competencias',
        category: 'evaluacion',
        startDate: '2026-12-07',
        endDate: '2026-12-10',
    },
    {
        id: 'dic-reins',
        title: 'Reinscripciones',
        category: 'reinscripciones',
        startDate: '2026-12-17',
        endDate: '2026-12-18',
    },
    {
        id: 'dic-vac',
        title: 'Periodo vacacional de invierno',
        category: 'vacaciones',
        startDate: '2026-12-21',
        endDate: '2026-12-31',
    },
    {
        id: 'dic-25',
        title: 'Suspensión de labores (Navidad)',
        category: 'suspension',
        startDate: '2026-12-25',
    },
    {
        id: 'dic-fin',
        title: 'Fin de periodo cuatrimestral',
        category: 'fin-periodo',
        startDate: '2026-12-31',
    },

    // Enero 2027
    {
        id: 'ene-01',
        title: 'Suspensión de labores (Año Nuevo)',
        category: 'suspension',
        startDate: '2027-01-01',
    },
    {
        id: 'ene-vac',
        title: 'Periodo vacacional de invierno',
        category: 'vacaciones',
        startDate: '2027-01-01',
        endDate: '2027-01-05',
    },
    {
        id: 'ene-inicio',
        title: 'Inicio de periodo cuatrimestral (Ene - Abr 2027)',
        category: 'inicio-periodo',
        startDate: '2027-01-06',
    },
    {
        id: 'ene-estancias',
        title: 'Revisión y presentación de reporte de estancias',
        category: 'reporte-estancias',
        startDate: '2027-01-07',
        endDate: '2027-01-08',
    },

    // Febrero 2027
    {
        id: 'feb-01',
        title: 'Suspensión de labores (Día de la Constitución)',
        category: 'suspension',
        startDate: '2027-02-01',
    },
    {
        id: 'feb-baja',
        title: 'Semana límite de baja de materias',
        category: 'baja-materias',
        startDate: '2027-02-08',
        endDate: '2027-02-12',
    },
    {
        id: 'feb-27',
        title: 'Suspensión de labores',
        category: 'suspension',
        startDate: '2027-02-27',
    },

    // Marzo 2027
    {
        id: 'mar-15',
        title: 'Suspensión de labores (Natalicio de Benito Juárez)',
        category: 'suspension',
        startDate: '2027-03-15',
    },
    {
        id: 'mar-vac',
        title: 'Periodo vacacional (Semana Santa)',
        category: 'vacaciones',
        startDate: '2027-03-22',
        endDate: '2027-03-31',
    },

    // Abril 2027
    {
        id: 'abr-vac',
        title: 'Periodo vacacional (Semana Santa)',
        category: 'vacaciones',
        startDate: '2027-04-01',
        endDate: '2027-04-02',
    },
    {
        id: 'abr-estancia',
        title: 'Inicio de periodo de estancia',
        category: 'inicio-estancia',
        startDate: '2027-04-12',
    },
    {
        id: 'abr-calif',
        title: 'Entrega de reportes de calificaciones finales',
        category: 'calificaciones',
        startDate: '2027-04-19',
    },
    {
        id: 'abr-eval',
        title: 'Evaluación de competencias',
        category: 'evaluacion',
        startDate: '2027-04-20',
        endDate: '2027-04-23',
    },
    {
        id: 'abr-reins',
        title: 'Reinscripciones',
        category: 'reinscripciones',
        startDate: '2027-04-28',
        endDate: '2027-04-29',
    },
    {
        id: 'abr-fin',
        title: 'Fin de periodo cuatrimestral',
        category: 'fin-periodo',
        startDate: '2027-04-30',
    },

    // Mayo 2027
    {
        id: 'may-01',
        title: 'Suspensión de labores (Día del Trabajo)',
        category: 'suspension',
        startDate: '2027-05-01',
    },
    {
        id: 'may-inicio',
        title: 'Inicio de periodo cuatrimestral (May - Ago 2027)',
        category: 'inicio-periodo',
        startDate: '2027-05-03',
    },
    {
        id: 'may-estancias',
        title: 'Revisión y presentación de reporte de estancias',
        category: 'reporte-estancias',
        startDate: '2027-05-03',
        endDate: '2027-05-04',
    },
    {
        id: 'may-05',
        title: 'Suspensión de labores (Batalla de Puebla)',
        category: 'suspension',
        startDate: '2027-05-05',
    },
    {
        id: 'may-15',
        title: 'Suspensión de labores (Día del Maestro)',
        category: 'suspension',
        startDate: '2027-05-15',
    },

    // Junio 2027
    {
        id: 'jun-baja',
        title: 'Semana límite de baja de materias',
        category: 'baja-materias',
        startDate: '2027-06-07',
        endDate: '2027-06-11',
    },

    // Julio 2027
    {
        id: 'jul-vac',
        title: 'Periodo vacacional de verano',
        category: 'vacaciones',
        startDate: '2027-07-12',
        endDate: '2027-07-23',
    },

    // Agosto 2027
    {
        id: 'ago-nuevo',
        title: 'Inscripciones de nuevo ingreso',
        category: 'nuevo-ingreso',
        startDate: '2027-08-09',
        endDate: '2027-08-13',
    },
    {
        id: 'ago-calif',
        title: 'Entrega de reportes de calificaciones finales',
        category: 'calificaciones',
        startDate: '2027-08-16',
    },
    {
        id: 'ago-eval',
        title: 'Evaluación de competencias',
        category: 'evaluacion',
        startDate: '2027-08-17',
        endDate: '2027-08-20',
    },
    {
        id: 'ago-induccion',
        title: 'Curso de inducción',
        category: 'induccion',
        startDate: '2027-08-23',
    },
    {
        id: 'ago-propedeutico',
        title: 'Curso propedéutico',
        category: 'induccion',
        startDate: '2027-08-24',
        endDate: '2027-08-27',
    },
    {
        id: 'ago-reins',
        title: 'Reinscripciones',
        category: 'reinscripciones',
        startDate: '2027-08-26',
        endDate: '2027-08-27',
    },
    {
        id: 'ago-fin',
        title: 'Fin de periodo cuatrimestral',
        category: 'fin-periodo',
        startDate: '2027-08-31',
    },
];
