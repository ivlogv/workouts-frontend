import type { ComponentType, JSX } from 'react';

import { IndexPage } from '@/pages/IndexPage/IndexPage';
import { InitDataPage } from '@/pages/InitDataPage.tsx';
import { LaunchParamsPage } from '@/pages/LaunchParamsPage.tsx';
import { ThemeParamsPage } from '@/pages/ThemeParamsPage.tsx';
import { WorkoutPage } from '@/pages/WorkoutPage/WorkoutPage';
import { WorkoutDetailPage } from '@/pages/WorkoutDetailPage/WorkoutDetailPage';
import { HistoryPage } from '@/pages/HistoryPage/HistoryPage';
import { StatsPage } from '@/pages/StatsPage/StatsPage';
import { TemplatesPage } from '@/pages/TemplatesPage/TemplatesPage';
import { TemplateStartPage } from '@/pages/TemplateStartPage/TemplateStartPage';

interface Route {
  path: string;
  Component: ComponentType;
  title?: string;
  icon?: JSX.Element;
}

export const routes: Route[] = [
  { path: '/', Component: IndexPage },
  { path: '/init-data', Component: InitDataPage, title: 'Init Data' },
  { path: '/theme-params', Component: ThemeParamsPage, title: 'Theme Params' },
  { path: '/launch-params', Component: LaunchParamsPage, title: 'Launch Params' },
  { path: '/workout/new', Component: WorkoutPage, title: 'New Workout' },
  { path: '/workout/:id', Component: WorkoutDetailPage, title: 'Workout' },
  { path: '/workout/:id/edit', Component: WorkoutPage, title: 'Edit Workout' },
  { path: '/history', Component: HistoryPage, title: 'History' },
  { path: '/stats', Component: StatsPage, title: 'Statistics' },
  { path: '/templates', Component: TemplatesPage, title: 'Templates' },
  { path: '/templates/:id/start', Component: TemplateStartPage, title: 'Start Template' },
];
