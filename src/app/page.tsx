import React from 'react';
import AppLayout from '@/components/AppLayout';
import AnalyticsBentoGrid from './components/AnalyticsBentoGrid';
import AnalyticsCharts from './components/AnalyticsCharts';
import ContributorTable from './components/ContributorTable';
import ActivityFeed from './components/ActivityFeed';
import AnalyticsHeader from './components/AnalyticsHeader';

export default function AnalyticsDashboardPage() {
  return (
    <AppLayout activeRoute="/analytics-dashboard">
      <div className="min-h-screen p-6 xl:p-8 2xl:p-10 max-w-screen-2xl mx-auto">
        <AnalyticsHeader />
        <AnalyticsBentoGrid />
        <AnalyticsCharts />
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mt-6">
          <div className="xl:col-span-3">
            <ContributorTable />
          </div>
          <div className="xl:col-span-2">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}