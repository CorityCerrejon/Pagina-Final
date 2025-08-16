function headerComponent() {
    return {
        get viewTitle() {
            switch(this.$root.currentView) {
                case 'dashboard': return 'Panel de Control';
                case 'form': return 'Nueva Solicitud';
                case 'list': return 'Lista de Solicitudes';
                default: return '';
            }
        },
        
        logout() {
            Swal.fire({
                title: '¿Cerrar sesión?',
                text: 'Estás a punto de cerrar tu sesión',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Sí, cerrar sesión',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    this.$root.logout();
                }
            });
        }
    }
}