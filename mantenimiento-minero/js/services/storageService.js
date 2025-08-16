// Servicio de almacenamiento local para usuarios y solicitudes
export function loadUsers() {
	const savedUsers = localStorage.getItem('maintenanceUsers');
	if (savedUsers) {
		return JSON.parse(savedUsers);
	}
	return null;
}

export function saveUsers(users) {
	localStorage.setItem('maintenanceUsers', JSON.stringify(users));
}

export function loadRequests() {
	const savedRequests = localStorage.getItem('maintenanceRequests');
	if (savedRequests) {
		return JSON.parse(savedRequests);
	}
	return null;
}

export function saveRequests(requests) {
	localStorage.setItem('maintenanceRequests', JSON.stringify(requests));
}

export function loadDeletedRequests() {
	const savedDeletedRequests = localStorage.getItem('maintenanceDeletedRequests');
	if (savedDeletedRequests) {
		return JSON.parse(savedDeletedRequests);
	}
	return null;
}

export function saveDeletedRequests(deletedRequests) {
	localStorage.setItem('maintenanceDeletedRequests', JSON.stringify(deletedRequests));
}
