import { Component, OnInit, AfterViewInit } from '@angular/core';
declare var google: any;
import { CustomerService } from '../../service/customer.service';
import { Customer } from '../../model/customer.model';
import { Router } from '@angular/router';
import { LanguageService } from '../../service/language.service';
import { ThemeService } from '../../service/theme.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, AfterViewInit {

  isDark = false;
  isloggedIn: boolean = false;

  constructor(
    private themeService: ThemeService,
    private router: Router,
    private customerservice: CustomerService,
    private langService: LanguageService
  ) {
    this.isDark = this.themeService.isDarkMode();
  }

  ngOnInit(): void {
    if (sessionStorage.getItem('Loggedinuser')) {
      this.isloggedIn = true;
    } else {
      this.isloggedIn = false;
    }

    this.initializeGoogleSignIn();
  }

  ngAfterViewInit(): void {
    this.rendergooglebutton();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
    this.isDark = this.themeService.isDarkMode();
  }

  changeLang(event: any) {
    const lang = event.target.value;
    this.langService.switchLanguage(lang);
  }

  private initializeGoogleSignIn(): void {
    google.accounts.id.initialize({
      client_id: '129421237209-jricn8ed4fgld4glk6k716deq5ebsmpb.apps.googleusercontent.com',
      callback: (response: any) => {
        this.handlelogin(response);
      }
    });
  }

  private rendergooglebutton(): void {
    const googlebtn = document.getElementById('google-btn');
    if (googlebtn) {
      google.accounts.id.renderButton(googlebtn, {
        theme: 'outline',
        size: 'medium',
        shape: 'pill',
        width: 150
      });
    }
  }

  private decodetoken(token: String) {
    return JSON.parse(atob(token.split('.')[1]));
  }

  handlelogin(response: any) {
    const payload = this.decodetoken(response.credential);
    this.customerservice.addcustomermongo(payload).subscribe({
      next: (response) => {
        console.log('POST success', response);
        sessionStorage.setItem('Loggedinuser', JSON.stringify(response));
        this.isloggedIn = true;
      },
      error: (error) => {
        console.error('Post request failed', error);
      }
    });
  }

  handlelogout() {
    google.accounts.id.disableAutoSelect();
    sessionStorage.removeItem('Loggedinuser');
    this.isloggedIn = false;
    window.location.reload();
  }

  navigate(route: string) {
    this.router.navigate([route]);
  }
}


