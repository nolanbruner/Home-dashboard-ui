import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AppSettingsStore } from '@core/settings/app-settings-store';
import { Menubar } from 'primeng/menubar';
import type { MenuItem } from 'primeng/api';
import { PRIMARY_NAV_ITEMS } from './nav-items';

@Component({
  selector: 'test-main-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, Menubar],
  templateUrl: './main-layout.html',
})
export class MainLayout {
  readonly #settings = inject(AppSettingsStore);

  protected readonly menuItems = computed((): MenuItem[] => {
    const flags = this.#settings.settings().featureFlags;
    return PRIMARY_NAV_ITEMS.filter((item) => {
      if (item.path === '') {
        return true;
      }
      return flags[item.flag];
    }).map((item) => ({
      label: item.label,
      routerLink: item.path === '' ? '/' : `/${item.path}`,
    }));
  });
}
