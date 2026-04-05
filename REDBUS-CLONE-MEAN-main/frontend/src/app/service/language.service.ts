import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class LanguageService {

  constructor(private translate: TranslateService, private http: HttpClient) {

    translate.addLangs(['en', 'hi']);

    const savedLang = localStorage.getItem('lang');

    if (savedLang) {
      translate.use(savedLang);
    } else {
      const browserLang = translate.getBrowserLang();
      translate.use(browserLang?.match(/en|hi/) ? browserLang : 'en');
    }
  }

  switchLanguage(lang: string, userId?: string) {
    this.translate.use(lang);
    localStorage.setItem('lang', lang);

    // Save to backend (optional)
    if (userId) {
      this.http.put(`http://localhost:3000/api/users/language/${userId}`, {
        language: lang
      }).subscribe();
    }
  }

  getCurrentLang() {
    return this.translate.currentLang;
  }
}
