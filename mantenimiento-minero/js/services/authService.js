class AuthService {
    static login(username, password) {
        const users = StorageService.getUsers();
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            StorageService.setCurrentUser(user);
            return { success: true, user };
        }
        return { success: false, message: 'Credenciales inválidas' };
    }

    static logout() {
        StorageService.removeCurrentUser();
    }

    static getCurrentUser() {
        return StorageService.getCurrentUser();
    }

    static hasPermission(permission) {
        const user = this.getCurrentUser();
        if (!user) return false;
        return PermissionService.hasPermission(user.role, permission);
    }
}