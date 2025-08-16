function formComponent() {
    return {
        form: {
            id: null,
            internalNumber: '',
            brand: '',
            line: '',
            plate: '',
            model: '',
            vehicleType: '',
            vehicleClass: '',
            costCenter: '',
            status: 'Pendiente',
            assignedTo: '',
            date: new Date().toISOString().split('T')[0]
        },
        
        init() {
            // Verificar permisos
            if (!AuthService.hasPermission('create_request')) {
                Swal.fire('Acceso denegado', 'No tienes permiso para crear solicitudes', 'error');
                this.$root.currentView = 'dashboard';
            }
        },
        
        resetForm() {
            this.form = {
                id: null,
                internalNumber: '',
                brand: '',
                line: '',
                plate: '',
                model: '',
                vehicleType: '',
                vehicleClass: '',
                costCenter: '',
                status: 'Pendiente',
                assignedTo: '',
                date: new Date().toISOString().split('T')[0]
            };
        },
        
        saveRequest() {
            // Validar formulario
            const errors = ValidationUtils.validateRequest(this.form);
            if (errors.length > 0) {
                Swal.fire('Error de validación', errors.join('<br>'), 'error');
                return;
            }
            
            if (this.form.id) {
                // Actualizar solicitud existente
                const index = this.$root.requests.findIndex(r => r.id === this.form.id);
                if (index !== -1) {
                    this.$root.requests[index] = { ...this.form };
                }
            } else {
                // Crear nueva solicitud
                const newId = this.$root.requests.length > 0 ? 
                    Math.max(...this.$root.requests.map(r => r.id)) + 1 : 1;
                this.$root.requests.push({
                    ...this.form,
                    id: newId
                });
            }
            
            this.$root.saveRequests();
            this.resetForm();
            
            Swal.fire({
                title: '¡Éxito!',
                text: 'La solicitud ha sido guardada correctamente',
                icon: 'success',
                confirmButtonText: 'Aceptar'
            });
            
            this.$root.currentView = 'list';
        }
    }
}
