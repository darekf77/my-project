//#region imports
import { AsyncPipe, CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  TaonAdminContentFooterService,
  TaonAdminLayoutComponent,
} from '@taon-dev/ui/src';
import { TaonBaselineBackofficeOutletName } from '@taon-dev/ui/src';

import { MyProjectBackofficeRoutes } from './my-project-backoffice.routes';
//#endregion

@Component({
  selector: 'app-my-project-backoffice',
  templateUrl: './my-project-backoffice.component.html',
  styleUrls: ['./my-project-backoffice.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, RouterOutlet, TaonAdminLayoutComponent, CommonModule],
})
export class MyProjectBackofficeComponent {
  taonAdminContentFooterService = inject(TaonAdminContentFooterService);

  appHeader() {
    return this.taonAdminContentFooterService.appHeader();
  }

  appTopLeftTitleBar() {
    return this.taonAdminContentFooterService.appTopLeftTitleBar();
  }

  appBottomLeftMenuFooter() {
    return this.taonAdminContentFooterService.appBottomLeftMenuFooter()
  }

  currentTemplate() {
    return this.taonAdminContentFooterService.currentTemplate();
  }

  get adminRoutes() {
    return MyProjectBackofficeRoutes[0].children;
  }

  outlet = TaonBaselineBackofficeOutletName;
}