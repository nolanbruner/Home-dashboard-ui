import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/main/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/pages/home-page/home-page').then((m) => m.HomePage),
      },
      {
        path: 'calendar',
        loadComponent: () =>
          import('./features/calendar/pages/calendar-page/calendar-page').then(
            (m) => m.CalendarPage,
          ),
      },
      {
        path: 'tasks',
        loadComponent: () =>
          import('./features/tasks/pages/tasks-page/tasks-page').then((m) => m.TasksPage),
      },
      {
        path: 'reminders',
        loadComponent: () =>
          import('./features/reminders/pages/reminders-page/reminders-page').then(
            (m) => m.RemindersPage,
          ),
      },
      {
        path: 'weather',
        loadComponent: () =>
          import('./features/weather/pages/weather-page/weather-page').then(
            (m) => m.WeatherPage,
          ),
      },
      {
        path: 'news',
        loadComponent: () =>
          import('./features/news/pages/news-page/news-page').then((m) => m.NewsPage),
      },
      {
        path: 'stocks',
        loadComponent: () =>
          import('./features/stocks/pages/stocks-page/stocks-page').then(
            (m) => m.StocksPage,
          ),
      },
      {
        path: 'automations',
        loadComponent: () =>
          import('./features/automations/pages/automations-page/automations-page').then(
            (m) => m.AutomationsPage,
          ),
      },
    ],
  },
];
