function listComponent() {
    return {
        searchTerm: '',
        filterStatus: '',
        sortField: 'id',
        sortDirection: 'asc',
        currentPage: 1,
        itemsPerPage: 10,
        
        init() {
            // Verificar permisos
            if (!AuthService.hasPermission('view_requests')) {
                Swal.fire('Acceso denegado', 'No tienes permiso para ver las solicitudes', 'error');
                this.$root.currentView = 'dashboard';
            }
        },
        
        get canEdit() {
            return AuthService.hasPermission('edit_request');
        },
        
        get canDelete() {
            return AuthService.hasPermission('delete_request');
        },
        
        get canAssign() {
            return AuthService.hasPermission('assign_request');
        },
        
        get canChangeStatus() {
            return AuthService.hasPermission('change_status');
        },
        
        get filteredRequests() {
            let filtered = [...this.$root.requests];
            
            if (this.searchTerm) {
                const term = this.searchTerm.toLowerCase();
                filtered = filtered.filter(r => 
                    r.internalNumber.toLowerCase().includes(term) ||
                    r.brand.toLowerCase().includes(term) ||
                    r.model.toLowerCase().includes(term) ||
                    r.vehicleType.toLowerCase().includes(term) ||
                    r.plate.toLowerCase().includes(term)
                );
            }
            
            if (this.filterStatus) {
                filtered = filtered.filter(r => r.status === this.filterStatus);
            }
            
            return filtered;
        },
        
        get sortedRequests() {
            return [...this.filteredRequests].sort((a, b) => {
                let aVal = a[this.sortField];
                let bVal = b[this.sortField];
                
                if (typeof aVal === 'string') {
                    aVal = aVal.toLowerCase();
                    bVal = bVal.toLowerCase();
                }
                
                if (this.sortDirection === 'asc') {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });
        },
        
        get paginatedRequests() {
            const startIndex = (this.currentPage - 1) * this.itemsPerPage;
            const endIndex = startIndex + this.itemsPerPage;
            return this.sortedRequests.slice(startIndex, endIndex);
        },
        
        get totalPages() {
            return Math.ceil(this.filteredRequests.length / this.itemsPerPage);
        },
        
        get startIndex() {
            return (this.currentPage - 1) * this.itemsPerPage;
        },
        
        get endIndex() {
            return this.startIndex + this.itemsPerPage;
        },
        
        sortBy(field) {
            if (this.sortField === field) {
                this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                this.sortField = field;
                this.sortDirection = 'asc';
            }
        },
        
        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.currentPage++;
            }
        },
        
        prevPage() {
            if (this.currentPage > 1) {
                this.currentPage--;
            }
        },
        
        goToPage(page) {
            this.currentPage = page;
        },
        
        updateRequest(request) {
            const index = this.$root.requests.findIndex(r => r.id === request.id);
            if (index !== -1) {
                this.$root.requests[index] = { ...request };
                this.$root.saveRequests();
            }
        },
        
        deleteRequest(id) {
            Swal.fire({
                title: '¿Estás seguro?',
                text: 'Esta acción no se puede revertir',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Sí, eliminar',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    this.$root.requests = this.$root.requests.filter(r => r.id !== id);
                    this.$root.saveRequests();
                    
                    Swal.fire(
                        '¡Eliminado!',
                        'La solicitud ha sido eliminada',
                        'success'
                    );
                }
            });
        }
    }
}