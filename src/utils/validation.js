export const sanitizeInput = (value) => {
    if (typeof value !== 'string') return value;
    return value.replace(/<[^>]*>/g, '').trim();
};

export const sanitizeFormValues = (values) => {
    if (!values || typeof values !== 'object') return values;

    if (Array.isArray(values)) {
        return values.map(item => sanitizeFormValues(item));
    }

    const sanitized = {};
    for (const [key, value] of Object.entries(values)) {
        if (typeof value === 'string') {
            sanitized[key] = sanitizeInput(value);
        } else if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date) && !(value?.$d)) {
            sanitized[key] = sanitizeFormValues(value);
        } else {
            sanitized[key] = value;
        }
    }
    return sanitized;
};
