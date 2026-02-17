const urlbase = "http://127.0.0.1:8000";

// Helper to get token safely (only in browser)
const getJwtToken = () => {
    if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem("token");
    }
    return null;
};

// Generic fetch wrapper to mimic axios-like behavior
const apiFetch = (url, options = {}) => {
    const jwtToken = getJwtToken();
    return $fetch(url, {
        baseURL: urlbase,
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(jwtToken ? { Authorization: `Bearer ${jwtToken}` } : {}),
            ...options.headers,
        },
        ...options,
    });
};

const api = {
    get: (url, options) => apiFetch(url, { ...options, method: 'GET' }),
    post: (url, data, options) => apiFetch(url, { ...options, method: 'POST', body: data }),
    put: (url, data, options) => apiFetch(url, { ...options, method: 'PUT', body: data }),
    delete: (url, options) => apiFetch(url, { ...options, method: 'DELETE' }),
};

const apiFormData = {
    post: (url, data, options) => apiFetch(url, {
        ...options,
        method: 'POST',
        headers: {
            ...options?.headers,
            "Content-Type": "multipart/form-data",
        },
        body: data
    }),
};

export { api, apiFormData, urlbase };
