/**
 * Profile Detail Page
 */

import React, { useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApi } from '@/hooks';
import { profileService } from '@/services/profile.service';
import { Profile } from '@/types/user.types';
import { ShimmerCard } from '@/components/ShimmerLoader';
import { Button } from '@/components/Button';
import { ResponsiveImage } from '@/components/ResponsiveImage';

const ProfileDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  if (!id) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">Invalid profile ID</p>
        <Link to="/profiles">
          <Button className="mt-4">Back to Profiles</Button>
        </Link>
      </div>
    );
  }

  // Fetch profile with React.memo optimization
  const fetchProfile = useCallback(() => profileService.getProfile(id), [id]);
  const { data: profile, loading, error, refetch } = useApi<Profile>(fetchProfile, {
    cache: true,
  });

  if (loading) {
    return <ShimmerCard />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400 mb-4">Error loading profile</p>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">{error.message}</p>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => refetch()}>Retry</Button>
          <Link to="/profiles">
            <Button variant="secondary">Back to Profiles</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">Profile not found</p>
        <Link to="/profiles">
          <Button className="mt-4">Back to Profiles</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link to="/profiles">
        <Button variant="secondary">← Back to Profiles</Button>
      </Link>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Avatar */}
          {profile.avatar && (
            <div className="flex-shrink-0">
              <ResponsiveImage
                src={profile.avatar}
                alt={`${profile.userId}'s avatar`}
                containerClassName="w-32 h-32 rounded-full object-cover"
              />
            </div>
          )}

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Profile #{profile.id}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-4">User ID: {profile.userId}</p>

            <div className="space-y-4">
              {profile.bio && (
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Bio</h3>
                  <p className="text-gray-600 dark:text-gray-400">{profile.bio}</p>
                </div>
              )}

              {profile.phone && (
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Phone</h3>
                  <p className="text-gray-600 dark:text-gray-400">{profile.phone}</p>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Theme</h3>
                <div className="inline-block px-3 py-1 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 text-sm capitalize">
                  {profile.theme}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <p>Created: {new Date(profile.createdAt).toLocaleDateString()}</p>
                <p>Updated: {new Date(profile.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex gap-4">
          <Button onClick={() => navigate(`/profiles/${id}/edit`)} variant="primary">
            Edit Profile
          </Button>
          <Button variant="danger">Delete Profile</Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetailPage;
