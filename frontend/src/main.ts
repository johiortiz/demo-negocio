import { HttpClient, provideHttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { business } from './app/business';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  styleUrl: './bravio.css',
  styles: [`
    .button.button-whatsapp {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      border-color: #17613e;
      background: #17613e;
      color: #fff;
    }

    .button.button-whatsapp:hover {
      border-color: #10482e;
      background: #10482e;
      color: #fff;
    }

    .whatsapp-icon {
      flex-shrink: 0;
    }

    .whatsapp-contact {
      margin-top: 1rem;
    }
  `],
  template: `
    <svg
      width="0"
      height="0"
      style="position: absolute"
      aria-hidden="true"
      focusable="false"
    >
      <symbol id="bravio-whatsapp-icon" viewBox="0 0 24 24">
        <path
          d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.45L4 20l1.05-3.8A8.5 8.5 0 1 1 20.5 11.5Z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <path
          d="M8.2 7.5c.3-.3.8-.3 1 .1l1 2c.1.3.1.5-.1.7l-.6.7a6.7 6.7 0 0 0 3.5 3.1l.6-.8c.2-.2.5-.3.8-.1l1.9.9c.4.2.5.5.3.8-.4 1-1.3 1.4-2.2 1.3-3.4-.5-6.4-3.3-7-6.5-.2-.9.1-1.7.8-2.2Z"
          fill="currentColor"
        />
      </symbol>
    </svg>

    <header class="wrap topbar">
      <a href="#inicio">{{ business.name }}</a>
      <a href="#presupuesto">Pedir presupuesto</a>
    </header>

    <main class="wrap" id="inicio">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="hero-area">{{ business.area }}</p>
          <h1 id="hero-title">{{ business.headline }}</h1>
          <p>{{ business.description }}</p>

          <div class="hero-actions">
            <a class="button" href="#presupuesto">Pedir presupuesto</a>

            <a class="button button-whatsapp" [href]="whatsappUrl">
              <svg
                class="whatsapp-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <use href="#bravio-whatsapp-icon"></use>
              </svg>
              Consultar por WhatsApp
            </a>

            <a href="#trabajos">Ver trabajos de ejemplo</a>
          </div>

          <p class="hero-note">Demo de diseño web · Negocio ficticio</p>
        </div>

        <img
          class="hero-image"
          [src]="business.heroImage"
          [alt]="business.heroAlt"
        >
      </section>

      <section id="servicios" aria-labelledby="servicios-titulo">
        <h2 id="servicios-titulo">¿Qué quieres renovar?</h2>

        <div class="grid">
          @for (service of business.services; track service.name) {
            <article>
              <h3>{{ service.name }}</h3>
              <p>{{ service.description }}</p>
              <a href="#presupuesto" (click)="form.service = service.name">
                Consultar por {{ service.name.toLowerCase() }}
              </a>
            </article>
          }
        </div>
      </section>

      <section id="trabajos" aria-labelledby="trabajos-titulo">
        <h2 id="trabajos-titulo">Así podría quedar tu proyecto</h2>
        <p>Imágenes de referencia para esta demo. No son encargos realizados.</p>

        <div class="grid">
          @for (project of business.projects; track project.id) {
            <article class="project-card">
              <img
                [src]="project.image"
                [alt]="project.alt"
                loading="lazy"
              >

              <div class="project-copy">
                <h3>{{ project.title }}</h3>
                <p>{{ project.description }}</p>
                <a href="#presupuesto" (click)="form.service = project.service">
                  Pedir presupuesto: {{ project.service.toLowerCase() }}
                </a>
              </div>
            </article>
          }
        </div>
      </section>

      <section id="proceso" aria-labelledby="proceso-titulo">
        <h2 id="proceso-titulo">¿Cómo funciona?</h2>
        <p>Así sería el proceso para preparar tu presupuesto.</p>

        <ol class="grid process-list">
          @for (step of business.process; track step.id; let number = $index) {
            <li class="process-step">
              <span class="step-number" aria-hidden="true">{{ number + 1 }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </li>
          }
        </ol>
      </section>

      <section id="presupuesto" aria-labelledby="presupuesto-titulo">
        <h2 id="presupuesto-titulo">Pide un presupuesto</h2>
        <p>Formulario de demostración. Usa datos ficticios.</p>

        <form #quoteForm="ngForm" (ngSubmit)="submit(quoteForm.valid === true)">
          <label>
            Nombre
            <input
              name="name"
              [(ngModel)]="form.name"
              required
              minlength="2"
              maxlength="80"
            >
          </label>

          <label>
            Correo
            <input
              type="email"
              name="email"
              [(ngModel)]="form.email"
              required
              email
            >
          </label>

          <label>
            Servicio
            <select name="service" [(ngModel)]="form.service" required>
              <option value="">Elige un servicio</option>

              @for (service of business.services; track service.name) {
                <option [value]="service.name">{{ service.name }}</option>
              }
            </select>
          </label>

          <label>
            ¿Qué necesitas?
            <textarea
              name="message"
              [(ngModel)]="form.message"
              required
              minlength="10"
              maxlength="1000"
              rows="4"
            ></textarea>
          </label>

          <button type="submit" [disabled]="!quoteForm.valid || sending()">
            {{ sending() ? 'Enviando…' : 'Enviar solicitud de prueba' }}
          </button>

          <p role="status">{{ feedback() }}</p>
        </form>

        <div class="whatsapp-contact">
          <a class="button button-whatsapp" [href]="whatsappUrl">
            <svg
              class="whatsapp-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <use href="#bravio-whatsapp-icon"></use>
            </svg>
            Escribir por WhatsApp
          </a>
        </div>
      </section>
    </main>
  `,
})
class DemoApp {
  private readonly http = inject(HttpClient);

  readonly business = business;
  readonly sending = signal(false);
  readonly feedback = signal('');

  readonly whatsappPhone = '34628472558';
  readonly whatsappMessage =
    'Hola, vengo de la demo de Bravío Ventanas. Me gustaría consultar sobre un cerramiento.';

  readonly whatsappUrl =
    `https://wa.me/${this.whatsappPhone}?text=${encodeURIComponent(this.whatsappMessage)}`;

  form = {
    name: '',
    email: '',
    service: '',
    message: '',
  };

  submit(valid: boolean): void {
    if (!valid || this.sending()) return;

    this.sending.set(true);
    this.feedback.set('');

    const request = {
      ...this.form,
      name: this.form.name.trim(),
      email: this.form.email.trim(),
      message: this.form.message.trim(),
    };

    this.http
      .post<{ reference: string }>('/api/quote-requests', request)
      .subscribe({
        next: ({ reference }) => {
          this.feedback.set(
            `Prueba completada. Referencia: ${reference}. No se ha enviado ningún correo.`,
          );
          this.sending.set(false);
        },
        error: (error) => {
          this.feedback.set(
            error.status === 422
              ? 'Revisa el correo y la longitud del nombre y del mensaje.'
              : 'No se pudo completar la prueba. Inténtalo de nuevo.',
          );
          this.sending.set(false);
        },
      });
  }
}

bootstrapApplication(DemoApp, {
  providers: [provideHttpClient()],
}).catch(console.error);