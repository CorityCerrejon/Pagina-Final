function sidebarComponent() {
    return {
        generateTestData() {
            if (!AuthService.hasPermission('generate_test_data')) {
                Swal.fire('Error', 'No tienes permiso para realizar esta acción', 'error');
                return;
            }

            Swal.fire({
                title: 'Generar datos de prueba',
                text: '¿Estás seguro de que quieres generar 20 solicitudes de prueba?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, generar',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    const newRequests = this.generateSampleRequests(20);
                    this.$root.requests = [...this.$root.requests, ...newRequests];
                    this.$root.saveRequests();
                    
                    Swal.fire('¡Éxito!', 'Se han generado 20 solicitudes de prueba', 'success');
                }
            });
        },

        clearAllData() {
            if (!AuthService.hasPermission('clear_all_data')) {
                Swal.fire('Error', 'No tienes permiso para realizar esta acción', 'error');
                return;
            }

            Swal.fire({
                title: 'Eliminar todos los datos',
                text: 'Esta acción eliminará permanentemente todas las solicitudes. ¿Continuar?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonText: 'Cancelar',
                confirmButtonText: 'Sí, eliminar todo'
            }).then((result) => {
                if (result.isConfirmed) {
                    this.$root.requests = [];
                    this.$root.saveRequests();
                    
                    Swal.fire('¡Eliminados!', 'Todos los datos han sido eliminados', 'success');
                }
            });
        },

        generateSampleRequests(count) {
            const vehicleTypes = ['Camión', 'Excavadora', 'Bulldozer', 'Cargador Frontal', 'Retroexcavadora'];
            const vehicleClasses = ['Pesado', 'Semipesado', 'Ligero'];
            const statuses = ['Pendiente', 'En Progreso', 'Cerrada'];
            const brands = ['Caterpillar', 'Komatsu', 'Liebherr', 'Hitachi', 'Volvo'];
            
            const requests = [];
            const startId = this.$root.requests.length > 0 ? 
                Math.max(...this.$root.requests.map(r => r.id)) + 1 : 1;
            
            for (let i = 0; i < count; i++) {
                requests.push({
                    id: startId + i,
                    internalNumber: `EQ-${String(startId + i).padStart(3, '0')}`,
                    brand: brands[Math.floor(Math.random() * brands.length)],
                    line: `Línea ${String.fromCharCode(65 + Math.floor(Math.random() * 4))}`,
                    plate: `MN-${Math.floor(1000 + Math.random() * 9000)}`,
                    model: `Modelo ${Math.floor(1 + Math.random() * 10)}`,
                    vehicleType: vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)],
                    vehicleClass: vehicleClasses[Math.floor(Math.random() * vehicleClasses.length)],
                    costCenter: `CC-${String(Math.floor(1 + Math.random() * 9)).padStart(3, '0')}`,
                    status: statuses[Math.floor(Math.random() * statuses.length)],
                    assignedTo: Math.random() > 0.5 ? `Técnico ${Math.floor(1 + Math.random() * 10)}` : '',
                    date: new Date().toISOString().split('T')[0]
                });
            }
            
            return requests;
        }
    }
}