class StorageService {
    static getRequests() {
        const requests = localStorage.getItem('maintenanceRequests');
        return requests ? JSON.parse(requests) : [];
    }

    static saveRequests(requests) {
        localStorage.setItem('maintenanceRequests', JSON.stringify(requests));
    }

    static getUsers() {
        const users = localStorage.getItem('maintenanceUsers');
        if (users) {
            return JSON.parse(users);
        }
        // Si no hay usuarios, guardar los usuarios de prueba
        localStorage.setItem('maintenanceUsers', JSON.stringify(sampleUsers));
        return sampleUsers;
    }

    static saveUsers(users) {
        localStorage.setItem('maintenanceUsers', JSON.stringify(users));
    }

    static getCurrentUser() {
        const user = localStorage.getItem('maintenanceCurrentUser');
        return user ? JSON.parse(user) : null;
    }

    static setCurrentUser(user) {
        localStorage.setItem('maintenanceCurrentUser', JSON.stringify(user));
    }

    static removeCurrentUser() {
        localStorage.removeItem('maintenanceCurrentUser');
    }

    static clearAllData() {
        localStorage.removeItem('maintenanceRequests');
        localStorage.removeItem('maintenanceUsers');
        localStorage.removeItem('maintenanceCurrentUser');
    }
}