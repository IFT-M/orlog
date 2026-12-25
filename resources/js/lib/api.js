export const formatPrice = (value) =>
    new Intl.NumberFormat('ro-RO', {
        style: 'currency',
        currency: 'RON',
        maximumFractionDigits: 0,
    }).format(value);

async function request(path, options = {}) {
    const response = await fetch(`/api${path}`, {
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(payload.message || 'Eroare la comunicarea cu serverul.');
        error.status = response.status;
        error.errors = payload.errors || {};
        throw error;
    }

    return payload;
}

export const api = {
    getCategories: () => request('/categories'),
    getWatches: (params = {}) => {
        const query = new URLSearchParams();
        Object.entries(params).forEach(([key, val]) => {
            if (val !== undefined && val !== null && val !== '' && val !== 'all') {
                query.set(key, val);
            }
        });
        const suffix = query.toString() ? `?${query.toString()}` : '';
        return request(`/watches${suffix}`);
    },
    createOrder: (body) =>
        request('/orders', {
            method: 'POST',
            body: JSON.stringify(body),
        }),
};
