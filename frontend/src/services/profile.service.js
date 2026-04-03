/**
 * Profile API Service
 * Handles all profile-related API calls
 */
import { apiClient } from './api.client';
class ProfileService {
    async getProfile(userId) {
        const response = await apiClient.get(`/profiles/${userId}`, { cache: true });
        return response.data;
    }
    async getProfiles(page = 1, pageSize = 10) {
        const response = await apiClient.get('/profiles', {
            params: { page, pageSize },
            cache: true,
        });
        const allItems = response.data || [];
        const total = allItems.length;
        const totalPages = Math.max(1, Math.ceil(total / pageSize));
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        return {
            items: allItems.slice(start, end),
            total,
            page,
            pageSize,
            totalPages,
        };
    }
    async updateProfile(userId, data) {
        const response = await apiClient.put(`/profiles/${userId}`, data);
        apiClient.clearCache();
        return response.data;
    }
    async createProfile(data) {
        const response = await apiClient.post('/profiles', data);
        apiClient.clearCache();
        return response.data;
    }
    async deleteProfile(userId) {
        await apiClient.delete(`/profiles/${userId}`);
        apiClient.clearCache();
    }
}
export const profileService = new ProfileService();
