import { TranslateService } from '@ngx-translate/core';

constructor(private translate: TranslateService) {}

showBookingSuccess() {
  this.translate.get('NOTIFICATION.BOOKED').subscribe(msg => {
    alert(msg);
  });
}
