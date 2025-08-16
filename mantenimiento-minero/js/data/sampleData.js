// Datos de usuarios de prueba
const sampleUsers = [
    { id: 1, name: 'Admin', username: 'admin', password: 'admin123', role: 'admin' },
    { id: 2, name: 'Editor', username: 'editor', password: 'editor123', role: 'editor' },
    { id: 3, name: 'Viewer', username: 'viewer', password: 'viewer123', role: 'viewer' }
];

// Datos de solicitudes de ejemplo
const sampleRequests = [
    {
        id: 1,
        internalNumber: 'EQ-001',
        brand: 'Caterpillar',
        line: 'Línea A',
        plate: 'MN-1234',
        model: '777G',
        vehicleType: 'Camión',
        vehicleClass: 'Pesado',
        costCenter: 'CC-001',
        status: 'Pendiente',
        assignedTo: '',
        date: '2023-05-15'
    },
    {
        id: 2,
        internalNumber: 'EQ-002',
        brand: 'Komatsu',
        line: 'Línea B',
        plate: 'MN-5678',
        model: 'PC8000',
        vehicleType: 'Excavadora',
        vehicleClass: 'Pesado',
        costCenter: 'CC-002',
        status: 'En Progreso',
        assignedTo: 'Juan Pérez',
        date: '2023-05-16'
    },
    {
        id: 3,
        internalNumber: 'EQ-003',
        brand: 'Liebherr',
        line: 'Línea C',
        plate: 'MN-9012',
        model: 'T 282',
        vehicleType: 'Camión',
        vehicleClass: 'Pesado',
        costCenter: 'CC-003',
        status: 'Cerrada',
        assignedTo: 'María López',
        date: '2023-05-10'
    },
    {
        id: 4,
        internalNumber: 'EQ-004',
        brand: 'Hitachi',
        line: 'Línea A',
        plate: 'MN-3456',
        model: 'EX5600',
        vehicleType: 'Excavadora',
        vehicleClass: 'Pesado',
        costCenter: 'CC-001',
        status: 'Pendiente',
        assignedTo: '',
        date: '2023-05-17'
    },
    {
        id: 5,
        internalNumber: 'EQ-005',
        brand: 'Volvo',
        line: 'Línea B',
        plate: 'MN-7890',
        model: 'A60H',
        vehicleType: 'Camión',
        vehicleClass: 'Semipesado',
        costCenter: 'CC-002',
        status: 'En Progreso',
        assignedTo: 'Carlos Rodríguez',
        date: '2023-05-14'
    }
];