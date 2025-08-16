const appConfig = {
    appName: 'Sistema de Seguimiento de Mantenimiento Minero',
    appVersion: '1.0.0',
    itemsPerPage: 10,
    defaultRole: 'viewer',
    availableRoles: ['admin', 'editor', 'viewer'],
    vehicleTypes: [
        'Camión', 'Excavadora', 'Bulldozer', 
        'Cargador Frontal', 'Retroexcavadora'
    ],
    vehicleClasses: ['Pesado', 'Semipesado', 'Ligero'],
    requestStatuses: ['Pendiente', 'En Progreso', 'Cerrada']
};