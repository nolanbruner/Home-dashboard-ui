import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CalendarStore } from '@domains/calendar/calendar-store';
import { TaskStore } from '@domains/task/task-store';
import { WeatherStore } from '@domains/weather/weather-store';
import { AutomationStore } from '@domains/automation/automation-store';
import { AsyncRegion } from '@shared/ui/async-region/async-region';
import { SectionCard } from '@shared/ui/section-card/section-card';
import { AutomationSummary } from '@features/home/components/automation-summary/automation-summary';
import { CalendarSummary } from '@features/home/components/calendar-summary/calendar-summary';
import { TaskSummary } from '@features/home/components/task-summary/task-summary';
import { WeatherSummary } from '@features/home/components/weather-summary/weather-summary';

@Component({
  selector: 'test-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SectionCard,
    AsyncRegion,
    CalendarSummary,
    TaskSummary,
    WeatherSummary,
    AutomationSummary,
  ],
  templateUrl: './home-page.html',
})
export class HomePage implements OnInit {
  protected readonly calendarStore = inject(CalendarStore);
  protected readonly taskStore = inject(TaskStore);
  protected readonly weatherStore = inject(WeatherStore);
  protected readonly automationStore = inject(AutomationStore);

  ngOnInit(): void {
    void this.calendarStore.load();
    void this.taskStore.load();
    void this.weatherStore.load();
    void this.automationStore.load();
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
}
