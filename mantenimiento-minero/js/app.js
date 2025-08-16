function maintenanceApp() {
    return {
        currentView: 'login',
        requests: [],
        loginForm: {
            username: '',
            password: ''
        },
        
        init() {
            // Verificar si ya hay una sesión activa
            if (AuthService.getCurrentUser()) {
                this.currentView = 'dashboard';
                this.loadRequests();
            }
            
            // Cargar usuarios de prueba si no existen
            const users = StorageService.getUsers();
            if (users.length === 0) {
                StorageService.saveUsers(sampleUsers);
            }
        },
        
        login() {
            const result = AuthService.login(this.loginForm.username, this.loginForm.password);
            
            if (result.success) {
                this.currentView = 'dashboard';
                this.loadRequests();
                Swal.fire('¡Bienvenido!', `Has iniciado sesión como ${result.user.name}`, 'success');
            } else {
                Swal.fire('Error', result.message, 'error');
            }
        },
        
        logout() {
            AuthService.logout();
            this.currentView = 'login';
            this.loginForm = { username: '', password: '' };
        },
        
        loadRequests() {
            const savedRequests = StorageService.getRequests();
            if (savedRequests.length > 0) {
                this.requests = savedRequests;
            } else {
                // Cargar datos de ejemplo iniciales
                this.requests = [...sampleRequests];
                this.saveRequests();
            }
        },
        
        saveRequests() {
            StorageService.saveRequests(this.requests);
        }
    }
}

// Registrar componentes cuando Alpine esté listo
document.addEventListener('alpine:init', () => {
    Alpine.data('maintenanceApp', maintenanceApp);
    Alpine.data('sidebarComponent', sidebarComponent);
    Alpine.data('headerComponent', headerComponent);
    Alpine.data('formComponent', formComponent);
    Alpine.data('listComponent', listComponent);
    Alpine.data('dashboardComponent', dashboardComponent);
});