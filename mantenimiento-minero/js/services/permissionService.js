class PermissionService {
    static roles = {
        admin: [
            'view_dashboard', 'create_request', 'edit_request', 'delete_request',
            'assign_request', 'change_status', 'view_requests', 'manage_users',
            'generate_test_data', 'clear_all_data'
        ],
        editor: [
            'view_dashboard', 'create_request', 'edit_request', 'assign_request',
            'change_status', 'view_requests'
        ],
        viewer: [
            'view_dashboard', 'view_requests'
        ]
    };

    static hasPermission(userRole, permission) {
        return this.roles[userRole]?.includes(permission) || false;
    }

    static getRolePermissions(userRole) {
        return this.roles[userRole] || [];
    }
}