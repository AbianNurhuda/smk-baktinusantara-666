export const apiFetch = async (url, options = {}) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let mockData = { success: true, message: 'Mock data from frontend' };

    // Dashboard endpoints
    if (url.includes('/api/admin/me')) {
        mockData = { id: 1, name: 'Admin Perusahaan', email: 'admin@semk.sch.id', role: 'admin' };
    } else if (url.includes('/api/admin/articles')) {
        mockData = { data: { data: [], total: 0 } };
    } else if (url.includes('/api/admin/jobs')) {
        mockData = { data: { data: [], total: 0 } };
    } else if (url.includes('/api/admin/ppdb')) {
        mockData = { data: { data: [], total: 0 } };
    } else if (url.includes('/api/admin/messages')) {
        mockData = { data: { data: [], total: 0 } };
    } else if (url.includes('/api/jobs')) {
        // Public jobs array
        mockData = { data: [] };
    } else if (url.includes('/api/admin/logout')) {
        mockData = { message: 'Logged out' };
    }

    // Wrap the mock data in a Response object to simulate fetch
    const responseBody = JSON.stringify(mockData);
    
    return new Response(responseBody, {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
};
