import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Bienvenue sur le site de Arturo !';
  sending = false;
  formStatus: 'idle' | 'success' | 'error' = 'idle';
  formMessage = '';

  async sendMessage(event: Event, name: string, email: string, message: string, botcheck: boolean): Promise<void> {
    event.preventDefault();
    if (this.sending) return;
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
          botcheck: botcheck ? "checked" : ""
        })
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) throw new Error('send failed');
      this.formStatus = 'success';
      this.formMessage = 'Message envoyé, merci ! Arturo le recevra directement par e-mail.';
      form.reset();
    } catch {
      this.formStatus = 'error';
      this.formMessage = "L'envoi a échoué. Réessaie, ou écris directement à pimentel.arturo@gmail.com.";
    } finally {
      this.sending = false;
    }
  }
}
