import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

declare const grecaptcha: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('recaptchaContainer') recaptchaContainer?: ElementRef<HTMLDivElement>;

  title = 'Bienvenue sur le site de Arturo !';
  sending = false;
  formStatus: 'idle' | 'success' | 'error' = 'idle';
  formMessage = '';
  recaptchaToken = '';
  private recaptchaWidgetId: number | null = null;

  ngAfterViewInit(): void {
    this.loadRecaptcha();
  }

  private loadRecaptcha(): void {
    const render = () => {
      if (!this.recaptchaContainer || this.recaptchaWidgetId !== null) return;
      this.recaptchaWidgetId = grecaptcha.render(this.recaptchaContainer.nativeElement, {
        sitekey: '6Le19E0uAAAAAPpeRxgdQR9r6t-cZsU9PTXhSsGx',
        theme: 'dark',
        callback: (token: string) => {
          this.recaptchaToken = token;
          if (this.formStatus === 'error') {
            this.formStatus = 'idle';
            this.formMessage = '';
          }
        },
        'expired-callback': () => { this.recaptchaToken = ''; },
        'error-callback': () => { this.recaptchaToken = ''; }
      });
    };

    if ((window as any).grecaptcha?.render) {
      render();
      return;
    }

    (window as any).onPortfolioRecaptchaLoad = render;
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?onload=onPortfolioRecaptchaLoad&render=explicit&hl=fr';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }

  private resetRecaptcha(): void {
    this.recaptchaToken = '';
    if (this.recaptchaWidgetId !== null && (window as any).grecaptcha?.reset) {
      grecaptcha.reset(this.recaptchaWidgetId);
    }
  }

  async sendMessage(event: Event, name: string, email: string, message: string, botcheck: boolean): Promise<void> {
    event.preventDefault();
    if (this.sending) return;

    const token = this.recaptchaToken ||
      (this.recaptchaWidgetId !== null && (window as any).grecaptcha?.getResponse
        ? grecaptcha.getResponse(this.recaptchaWidgetId)
        : '');

    if (!token) {
      this.formStatus = 'error';
      this.formMessage = 'Coche « Je ne suis pas un robot » avant d’envoyer ton message.';
      return;
    }

    const form = event.target as HTMLFormElement;
    this.sending = true;
    this.formStatus = 'idle';
    this.formMessage = '';
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'ecc47126-da34-46a9-bc5e-99c530921541',
          subject: `Message depuis le portfolio — ${name.trim()}`,
          from_name: 'Portfolio Arturo Pimentel',
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: botcheck ? "checked" : "",
          'g-recaptcha-response': token
        })
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error('send failed');
      this.formStatus = 'success';
      this.formMessage = 'Message envoyé, merci ! Arturo le recevra directement par e-mail.';
      form.reset();
      this.resetRecaptcha();
    } catch {
      this.formStatus = 'error';
      this.formMessage = "L'envoi a échoué. Réessaie, ou écris directement à pimentel.arturo@gmail.com.";
      this.resetRecaptcha();
    } finally {
      this.sending = false;
    }
  }
}
