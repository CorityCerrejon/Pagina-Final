function dashboardComponent() {
    return {
        init() {
            // Verificar permisos
            if (!AuthService.hasPermission('view_dashboard')) {
                Swal.fire('Acceso denegado', 'No tienes permiso para ver el dashboard', 'error');
                this.$root.currentView = 'list';
                return;
            }
            
            // Renderizar gráficos cuando el componente esté listo
            this.$nextTick(() => {
                this.renderCharts();
            });
            
            // Actualizar gráficos cuando cambien los datos
            this.$watch('$root.requests', () => {
                this.renderCharts();
            });
        },
        
        get stats() {
            const pending = this.$root.requests.filter(r => r.status === 'Pendiente').length;
            const inProgress = this.$root.requests.filter(r => r.status === 'En Progreso').length;
            const closed = this.$root.requests.filter(r => r.status === 'Cerrada').length;
            
            return { pending, inProgress, closed };
        },
        
        renderCharts() {
            // Renderizar gráficos solo si estamos en la vista de dashboard
            if (this.$root.currentView !== 'dashboard') return;
            
            ChartUtils.createStatusChart('statusChart', this.$root.requests);
            ChartUtils.createClassChart('classChart', this.$root.requests);
        }
    }
}