// Servicio de permisos para roles y acciones
export function canEditRequest(currentUser, request) {
	if (currentUser.role === 'admin' || currentUser.role === 'editor') {
		return request.status === 'Pendiente';
	}
	return false;
}

export function canDeleteRequest(currentUser, request) {
	if (currentUser.role === 'viewer') {
		return false;
	}
	if (currentUser.role === 'editor') {
		return request.status === 'Pendiente';
	}
	return true;
}
