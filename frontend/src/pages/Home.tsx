/**
 * Home Page
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';

const HomePage: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-700 min-h-[70vh] bg-white dark:bg-gray-900">
      <div className="absolute -top-40 -right-20 h-96 w-96 rounded-full bg-cyan-300/40 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl" />

      <section className="relative px-6 py-16 md:px-14 md:py-24">
        <p className="inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-800 px-4 py-1 text-sm font-medium text-gray-700 dark:text-gray-300">
          Fast. Clean. Live.
        </p>

        <h1 className="mt-6 max-w-3xl text-4xl md:text-6xl font-black leading-tight text-gray-900 dark:text-white">
          Build profiles in seconds with a modern dashboard vibe.
        </h1>

        <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-400">
          Real-time create flow, instant list updates, smooth theme switching, and clean responsive screens.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to="/profiles">
            <Button variant="primary" size="lg">
              Launch Profiles
            </Button>
          </Link>
          <Link to="/profiles">
            <Button variant="secondary" size="lg">
              Add New Profile
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Instant Save Feedback', 'Smart Dark/Light Mode', 'Responsive Profile Grid'].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-800/60 p-4 backdrop-blur"
            >
              <p className="font-semibold text-gray-900 dark:text-white">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
