import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Bienvenue sur le site de Arturo !';

  sendMessage(event: Event, name: string, email: string, message: string): void {
    event.preventDefault();
    const subject = encodeURIComponent(`Message depuis le portfolio — ${name.trim()}`);
    const body = encodeURIComponent(`Bonjour Arturo,\n\n${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`);
    window.location.href = `mailto:pimentel.arturo@gmail.com?subject=${subject}&body=${body}`;
  }
}
