class ValidationUtils {
    static validateRequest(form) {
        const errors = [];
        
        if (!form.internalNumber) errors.push('El N° Interno es requerido');
        if (!form.brand) errors.push('La Marca es requerida');
        if (!form.line) errors.push('La Línea es requerida');
        if (!form.plate) errors.push('La Placa es requerida');
        if (!form.model) errors.push('El Modelo es requerido');
        if (!form.vehicleType) errors.push('El Tipo de Vehículo es requerido');
        if (!form.vehicleClass) errors.push('La Clase de Automotor es requerida');
        if (!form.costCenter) errors.push('El Centro de Costo es requerido');
        
        return errors;
    }

    static validateLogin(username, password) {
        const errors = [];
        
        if (!username) errors.push('El usuario es requerido');
        if (!password) errors.push('La contraseña es requerida');
        
        return errors;
    }

    static validatePlate(plate) {
        const plateRegex = /^[A-Z]{2}-\d{4}$/;
        return plateRegex.test(plate);
    }

    static validateInternalNumber(internalNumber) {
        const internalNumberRegex = /^EQ-\d{3}$/;
        return internalNumberRegex.test(internalNumber);
    }
}