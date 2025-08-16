// Servicio de autenticación de usuarios
export function login(users, username, password) {
	return users.find(u => u.username === username && u.password === password) || null;
}

export function logout() {
	localStorage.removeItem('currentUser');
}
