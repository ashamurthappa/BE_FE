/**
 * Profile API Service
 * Handles all profile-related API calls
 */

import { apiClient } from './api.client';
import { Profile } from '@/types/user.types';
import { PaginatedResponse } from '@/types/api.types';

type ProfilesApiResponse = {
  success: boolean;
  data: Profile[];
};

type ProfileApiResponse = {
  success: boolean;
  data: Profile;
};

class ProfileService {
  async getProfile(userId: string): Promise<Profile> {
    const response = await apiClient.get<ProfileApiResponse>(`/profiles/${userId}`, { cache: true });
    return response.data;
  }

  async getProfiles(
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<Profile>> {
    const response = await apiClient.get<ProfilesApiResponse>('/profiles', {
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

  async updateProfile(userId: string, data: Partial<Profile>): Promise<Profile> {
    const response = await apiClient.put<ProfileApiResponse>(`/profiles/${userId}`, data);
    apiClient.clearCache();
    return response.data;
  }

  async createProfile(data: Record<string, unknown>): Promise<Profile> {
    const response = await apiClient.post<ProfileApiResponse>('/profiles', data);
    apiClient.clearCache();
    return response.data;
  }

  async deleteProfile(userId: string): Promise<void> {
    await apiClient.delete(`/profiles/${userId}`);
    apiClient.clearCache();
  }
}

export const profileService = new ProfileService();
