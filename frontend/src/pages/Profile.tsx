/**
 * Profile List Page
 */

import React, { useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi, usePagination, useDebounce } from '@/hooks';
import { profileService } from '@/services/profile.service';
import { ShimmerTable } from '@/components/ShimmerLoader';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Pagination } from '@/components/Pagination';
import { Profile } from '@/types/user.types';
import { ApiError, PaginatedResponse } from '@/types/api.types';
import { useForm } from '@/hooks';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const { currentPage, pageSize, totalPages, setTotal, goToPage } = usePagination(10);
  const { values, setFieldValue, resetForm } = useForm({
    name: '',
    email: '',
    age: '',
    bio: '',
  });

  const [creating, setCreating] = React.useState(false);
  const [createError, setCreateError] = React.useState<string | null>(null);
  const [createSuccess, setCreateSuccess] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  // Fetch profiles with optimized dependencies
  const fetchProfiles = useCallback(async () => {
    return profileService.getProfiles(currentPage, pageSize);
  }, [currentPage, pageSize]);

  const { data, loading, error, refetch } = useApi<PaginatedResponse<Profile>>(fetchProfiles);

  // Update total when data changes
  useEffect(() => {
    if (data) {
      setTotal(data.total);
    }
  }, [data, setTotal]);

  const handleCreateProfile = React.useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setCreateError(null);
      setFieldErrors({});
      setCreating(true);

      try {
        const payload: Record<string, unknown> = {
          name: values.name,
          email: values.email,
          bio: values.bio,
        };

        if (values.age !== '') {
          payload.age = Number(values.age);
        }

        await profileService.createProfile(payload);
        resetForm();
        goToPage(1);
        await refetch();
        setCreateSuccess('Profile saved successfully');
      } catch (err) {
        if (err instanceof ApiError) {
          const responseData = err.data as {
            message?: string;
            error?: string;
            errors?: Array<{ path?: string; msg?: string; param?: string; message?: string }>;
          };

          const validationErrors = responseData?.errors || [];
          if (validationErrors.length > 0) {
            const mappedErrors: Record<string, string> = {};
            for (const item of validationErrors) {
              const key = item.path || item.param;
              const message = item.msg || item.message;
              if (key && message) {
                mappedErrors[key] = message;
              }
            }
            setFieldErrors(mappedErrors);
          }

          setCreateError(responseData?.message || responseData?.error || err.message || 'Failed to create profile');
        } else {
          setCreateError((err as Error).message || 'Failed to create profile');
        }
      } finally {
        setCreating(false);
      }
    },
    [values, resetForm, refetch, goToPage]
  );

  useEffect(() => {
    if (!createSuccess) return;
    const timer = window.setTimeout(() => setCreateSuccess(null), 2500);
    return () => window.clearTimeout(timer);
  }, [createSuccess]);

  // Handle search (refetch on search term change)
  useEffect(() => {
    refetch();
  }, [debouncedSearchTerm, refetch]);

  // Memoize filtered profiles
  const filteredProfiles = useMemo(() => {
    if (!data?.items) return [];
    if (!debouncedSearchTerm) return data.items;

    const q = debouncedSearchTerm.toLowerCase();

    return data.items.filter(
      (profile) => {
        const p = profile as unknown as {
          _id?: string;
          id?: string;
          name?: string;
          email?: string;
          bio?: string;
        };

        return (
          (p._id || p.id || '').toLowerCase().includes(q) ||
          (p.name || '').toLowerCase().includes(q) ||
          (p.email || '').toLowerCase().includes(q) ||
          (p.bio || '').toLowerCase().includes(q)
        );
      }
    );
  }, [data?.items, debouncedSearchTerm]);

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400 mb-4">Error loading profiles</p>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">{error.message}</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 relative">
      {createSuccess && (
        <div className="fixed top-5 right-5 z-50 rounded-xl bg-emerald-600 text-white px-4 py-3 shadow-lg animate-pulse">
          {createSuccess}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-cyan-100/70 to-orange-100/50 dark:from-gray-800 dark:to-gray-900 p-6">
        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Profiles Studio</h1>
        <p className="text-gray-700 dark:text-gray-300">Create, search, and view profiles with instant feedback.</p>
      </div>

      {/* Create profile form */}
      <section className="bg-white/90 dark:bg-gray-800/90 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Add New Profile</h2>
        <form onSubmit={handleCreateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Name"
            value={values.name as string}
            required
            error={fieldErrors.name}
            onChange={(e) => setFieldValue('name', e.target.value)}
          />
          <Input
            label="Email"
            value={values.email as string}
            required
            validation="email"
            error={fieldErrors.email}
            onChange={(e) => setFieldValue('email', e.target.value)}
          />
          <Input
            label="Age"
            value={values.age as string}
            error={fieldErrors.age}
            onChange={(e) => setFieldValue('age', e.target.value)}
            type="number"
          />
          <div className="md:col-span-2">
            <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">Bio</label>
            <textarea
              value={values.bio as string}
              onChange={(e) => setFieldValue('bio', e.target.value)}
              className="w-full p-2 border rounded-lg dark:bg-gray-900 dark:text-white border-gray-300 dark:border-gray-700"
              rows={3}
            />
            {fieldErrors.bio && <p className="text-sm text-red-600 dark:text-red-400 mt-1">{fieldErrors.bio}</p>}
          </div>
          <div className="md:col-span-2 space-y-2">
            <Button type="submit" isLoading={creating} variant="primary">
              {creating ? 'Creating...' : 'Create Profile'}
            </Button>
            {createError && <p className="text-sm text-red-600 dark:text-red-400">{createError}</p>}
          </div>
        </form>
      </section>

      {/* Search */}
      <Input
        type="search"
        placeholder="Search profiles..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.currentTarget.value)}
        icon="🔍"
        containerClassName="max-w-md"
      />

      {/* Loading State */}
      {loading ? (
        <ShimmerTable rows={5} columns={4} />
      ) : (
        <>
          {/* Profiles Table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
            <table className="w-full">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Name / Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Bio
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredProfiles.length > 0 ? (
                  filteredProfiles.map((profile: Profile) => {
                    const p = profile as unknown as {
                      _id?: string;
                      id?: string;
                      name?: string;
                      email?: string;
                      bio?: string;
                    };
                    const profileId = p._id || p.id || '';

                    return (
                    <tr
                      key={profileId}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {profileId || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {p.name ? `${p.name}${p.email ? ` (${p.email})` : ''}` : p.email || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">
                        {profile.bio || 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => profileId && navigate(`/profiles/${profileId}`)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-600 dark:text-gray-400">
                      No profiles found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
              className="mt-6"
            />
          )}
        </>
      )}
    </div>
  );
};

export default ProfilePage;
