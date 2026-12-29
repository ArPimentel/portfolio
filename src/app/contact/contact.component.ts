import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CONTACT_LINKS, LinkAction } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { LanguageService } from '../language/language.service';

declare const hcaptcha: any;

type FormStatus = 'idle' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ContactComponent implements AfterViewInit {
  readonly links: LinkAction[] = CONTACT_LINKS;
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}
  sending = false;
  formStatus: FormStatus = 'idle';
  formMessage = '';

  @ViewChild('recaptchaContainer') recaptchaContainer?: ElementRef<HTMLDivElement>;
  private recaptchaWidgetId: number | null = null;
  private recaptchaToken = '';
  private readonly recaptchaSiteKey = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

  ngAfterViewInit(): void {
    this.loadRecaptcha();
  }

  private loadRecaptcha(): void {
    (window as any).onPortfolioRecaptchaLoad = () => this.renderRecaptcha();
    if ((window as any).hcaptcha?.render) {
      this.renderRecaptcha();
      return;
    }
    const script = document.createElement('script');
    script.src =
      `https://js.hcaptcha.com/1/api.js?onload=onPortfolioRecaptchaLoad&render=explicit&hl=${this.language.current}`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }

  private renderRecaptcha(): void {
    if (!this.recaptchaContainer || this.recaptchaWidgetId !== null) return;
    this.recaptchaWidgetId = hcaptcha.render(this.recaptchaContainer.nativeElement, {
      sitekey: this.recaptchaSiteKey,
      theme: 'dark',
      callback: (token: string) => {
        this.recaptchaToken = token;
        if (this.formStatus === 'error') {
          this.formStatus = 'idle';
          this.formMessage = '';
        }
      },
      'expired-callback': () => {
        this.recaptchaToken = '';
      },
      'error-callback': () => {
        this.recaptchaToken = '';
      },
    });
  }

  private resetRecaptcha(): void {
    this.recaptchaToken = '';
    if (this.recaptchaWidgetId !== null && (window as any).hcaptcha?.reset) {
      hcaptcha.reset(this.recaptchaWidgetId);
    }
  }

  async sendMessage(event: Event, name: string, email: string, message: string, botcheck: boolean): Promise<void> {
    event.preventDefault();
    if (this.sending) return;
    const token =
      this.recaptchaToken ||
      (this.recaptchaWidgetId !== null && (window as any).hcaptcha?.getResponse
        ? hcaptcha.getResponse(this.recaptchaWidgetId)
        : '');
    if (!token) {
      this.formStatus = 'error';
      this.formMessage = this.texts[this.language.current].captchaRequired;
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
          subject: `Message depuis le portfolio – ${name.trim()}`,
          from_name: 'Portfolio Arturo Pimentel',
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: botcheck ? 'checked' : '',
          'h-captcha-response': token,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error('send failed');
      this.formStatus = 'success';
      this.formMessage = this.texts[this.language.current].sendSuccess;
      form.reset();
      this.resetRecaptcha();
    } catch {
      this.formStatus = 'error';
      this.formMessage = this.texts[this.language.current].sendError;
      this.resetRecaptcha();
    } finally {
      this.sending = false;
    }
  }
}
