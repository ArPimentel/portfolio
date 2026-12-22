import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { ButtonComponent } from './button/button.component';
import { CardComponent } from './card/card.component';
import { FooterComponent } from './footer/footer.component';
import { BioComponent } from './bio/bio.component';
import { AnimationComponent } from './animation/animation.component';
import { SkillsComponent } from './skills/skills.component';
import { MockElementComponent } from './mock-element/mock-element.component';
import { ProjectsComponent } from './projects/projects.component';
import { ShowcaseComponent } from './showcase/showcase.component';
import { ParcoursComponent } from './parcours/parcours.component';
import { ContactComponent } from './contact/contact.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ButtonComponent,
    CardComponent,
    FooterComponent,
    BioComponent,
    AnimationComponent,
    SkillsComponent,
    MockElementComponent,
    ProjectsComponent,
    ShowcaseComponent,
    ParcoursComponent,
    ContactComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
