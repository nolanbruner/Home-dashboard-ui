import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Button } from 'primeng/button';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { AutomationStore } from '@domains/automation/automation-store';
import { CalendarStore } from '@domains/calendar/calendar-store';
import { MorningBriefStore } from '@domains/morning-brief/morning-brief-store';
import { MorningBriefSummary } from '@domains/morning-brief/morning-brief-summary';
import { MorningBriefWarnings } from '@domains/morning-brief/morning-brief-warnings';
import { TaskStore } from '@domains/task/task-store';
import { WeatherStore } from '@domains/weather/weather-store';
import { AutomationSummary } from '@features/home/components/automation-summary/automation-summary';
import { CalendarSummary } from '@features/home/components/calendar-summary/calendar-summary';
import { TaskSummary } from '@features/home/components/task-summary/task-summary';
import { WeatherSummary } from '@features/home/components/weather-summary/weather-summary';
import { formatTimestamp } from '@shared/lib/format-timestamp';
import { AsyncRegion } from '@shared/ui/async-region/async-region';
import { SectionCard } from '@shared/ui/section-card/section-card';

@Component({
  selector: 'test-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SectionCard,
    AsyncRegion,
    Button,
    CalendarSummary,
    TaskSummary,
    WeatherSummary,
    AutomationSummary,
    MorningBriefSummary,
    MorningBriefWarnings,
  ],
  templateUrl: './home-page.html',
})
export class HomePage implements OnInit {
  protected readonly calendarStore = inject(CalendarStore);
  protected readonly taskStore = inject(TaskStore);
  protected readonly weatherStore = inject(WeatherStore);
  protected readonly automationStore = inject(AutomationStore);
  protected readonly morningBriefStore = inject(MorningBriefStore);
  protected readonly appSettings = inject(AppSettingsStore);

  protected readonly formatTime = formatTimestamp;

  ngOnInit(): void {
    void this.calendarStore.load();
    void this.taskStore.load();
    void this.weatherStore.load();
    void this.automationStore.load();
    if (this.appSettings.settings().featureFlags.showNews) {
      void this.morningBriefStore.load();
    }
  }

  protected refreshCalendar(): void {
    void this.calendarStore.load();
  }

  protected refreshTasks(): void {
    void this.taskStore.load();
  }

  protected refreshWeather(): void {
    void this.weatherStore.load();
  }

  protected refreshAutomation(): void {
    void this.automationStore.load();
  }

  protected refreshMorningBrief(): void {
    void this.morningBriefStore.load({ forceRefresh: true });
  }
}