import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

interface ProjectItem {
  id: string;
  title: string;
  category: 'Desarrollo Web' | 'Bases de Datos & API' | 'Gestión & SG-SST';
  summary: string;
  details: string;
  role: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
}

interface SkillGroup {
  title: string;
  items: { name: string; level: string }[];
}

interface EducationItem {
  program: string;
  institution: string;
  focus: string;
}

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="isDarkMode() ? 'min-h-screen bg-slate-950 text-slate-100 transition-colors duration-300' : 'min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300'">
      <!-- Navbar -->
      <header [class]="isDarkMode() ? 'sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md' : 'sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md'">
        <div class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#inicio" (click)="scrollTo($event, 'inicio')" class="flex items-center gap-2.5 font-semibold tracking-tight">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm">
              YT
            </span>
            <span class="text-base sm:text-lg">Yesid Torres</span>
          </a>

          <nav class="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#proyectos" (click)="scrollTo($event, 'proyectos')" class="transition-colors hover:text-indigo-500">Proyectos</a>
            <a href="#habilidades" (click)="scrollTo($event, 'habilidades')" class="transition-colors hover:text-indigo-500">Habilidades</a>
            <a href="#formacion" (click)="scrollTo($event, 'formacion')" class="transition-colors hover:text-indigo-500">Formación</a>
            <a href="#contacto" (click)="scrollTo($event, 'contacto')" class="transition-colors hover:text-indigo-500">Contacto</a>
          </nav>

          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="toggleTheme()"
              [attr.aria-label]="isDarkMode() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
              [class]="isDarkMode() ? 'rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800' : 'rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200'">
              {{ isDarkMode() ? 'Modo claro' : 'Modo oscuro' }}
            </button>
            <button
              type="button"
              (click)="mobileMenuOpen.set(!mobileMenuOpen())"
              class="rounded-lg border border-slate-700/40 px-2.5 py-1.5 text-xs font-medium md:hidden"
              aria-label="Abrir menú">
              {{ mobileMenuOpen() ? 'Cerrar' : 'Menú' }}
            </button>
          </div>
        </div>

        @if (mobileMenuOpen()) {
          <div [class]="isDarkMode() ? 'border-t border-slate-800 bg-slate-950 px-4 py-3 md:hidden' : 'border-t border-slate-200 bg-white px-4 py-3 md:hidden'">
            <div class="flex flex-col gap-2 text-sm font-medium">
              <a href="#proyectos" (click)="scrollTo($event, 'proyectos'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-indigo-500/10">Proyectos</a>
              <a href="#habilidades" (click)="scrollTo($event, 'habilidades'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-indigo-500/10">Habilidades</a>
              <a href="#formacion" (click)="scrollTo($event, 'formacion'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-indigo-500/10">Formación</a>
              <a href="#contacto" (click)="scrollTo($event, 'contacto'); mobileMenuOpen.set(false)" class="rounded-lg px-3 py-2 hover:bg-indigo-500/10">Contacto</a>
            </div>
          </div>
        }
      </header>

      <main class="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-20">
        <!-- Hero -->
        <section id="inicio" class="grid items-center gap-8 md:grid-cols-12">
          <div class="space-y-5 md:col-span-8">
            <div class="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-400">
              <span>La Unión, Antioquia · Desarrollo de Software & Gestión Técnica</span>
            </div>

            <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">
              Yesid Alexander Torres Muñoz
            </h1>

            <p [class]="isDarkMode() ? 'max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg' : 'max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg'">
              Estudiante con formación técnica enfocada en desarrollo web, bases de datos SQL y gestión técnica. Construyo aplicaciones funcionales con JavaScript, Angular, Node.js y Tailwind CSS, combinando lógica de programación con enfoque en procesos organizacionales y SG-SST.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#proyectos"
                (click)="scrollTo($event, 'proyectos')"
                class="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500">
                Ver proyectos
              </a>
              <a
                href="https://github.com/Xaandder"
                target="_blank"
                rel="noopener noreferrer"
                [class]="isDarkMode() ? 'rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-indigo-500' : 'rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-indigo-500'">
                GitHub @Xaandder
              </a>
              <button
                type="button"
                (click)="copyGithubHandle()"
                [class]="isDarkMode() ? 'rounded-xl border border-slate-800 px-4 py-2.5 text-xs font-medium text-slate-300 hover:bg-slate-900' : 'rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100'">
                {{ copiedHandle() ? 'Usuario copiado' : 'Copiar @Xaandder' }}
              </button>
            </div>
          </div>

          <div class="md:col-span-4">
            <div [class]="isDarkMode() ? 'rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg' : 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'">
              <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl font-bold text-white shadow-md">
                YT
              </div>
              <h2 class="text-sm font-semibold uppercase tracking-wider text-indigo-400">Resumen rápido</h2>
              <ul [class]="isDarkMode() ? 'mt-3 space-y-2.5 text-sm text-slate-300' : 'mt-3 space-y-2.5 text-sm text-slate-600'">
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Ubicación</span>
                  <span class="font-medium">La Unión, Antioquia</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Enfoque</span>
                  <span class="font-medium">Web, API & SQL</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">Formación</span>
                  <span class="font-medium">SENA · Pío XI · UCO</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="opacity-75">GitHub</span>
                  <span class="font-medium">Xaandder</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Proyectos -->
        <section id="proyectos" class="space-y-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Proyectos destacados</h2>
              <p [class]="isDarkMode() ? 'mt-1 text-sm text-slate-400' : 'mt-1 text-sm text-slate-600'">
                Experiencia práctica en desarrollo web, modelado de datos y gestión técnica.
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              @for (cat of categories; track cat) {
                <button
                  type="button"
                  (click)="selectedCategory.set(cat)"
                  [class]="selectedCategory() === cat
                    ? 'rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white'
                    : (isDarkMode() ? 'rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700' : 'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100')">
                  {{ cat }}
                </button>
              }
            </div>
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            @for (project of filteredProjects(); track project.id) {
              <article
                [class]="isDarkMode() ? 'flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-indigo-500/60' : 'flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-400'">
                <div class="space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-400">
                      {{ project.category }}
                    </span>
                    <span [class]="isDarkMode() ? 'text-xs text-slate-400' : 'text-xs text-slate-500'">
                      {{ project.role }}
                    </span>
                  </div>

                  <h3 class="text-lg font-bold">{{ project.title }}</h3>
                  <p [class]="isDarkMode() ? 'text-sm leading-relaxed text-slate-300' : 'text-sm leading-relaxed text-slate-600'">
                    {{ project.summary }}
                  </p>
                </div>

                <div class="mt-5 space-y-4">
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of project.stack; track tech) {
                      <span [class]="isDarkMode() ? 'rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300' : 'rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700'">
                        {{ tech }}
                      </span>
                    }
                  </div>

                  <div class="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      (click)="selectedProject.set(project)"
                      class="text-xs font-semibold text-indigo-400 hover:text-indigo-300">
                      Ver detalles →
                    </button>
                    @if (project.link) {
                      <a
                        [href]="project.link"
                        target="_blank"
                        rel="noopener noreferrer"
                        [class]="isDarkMode() ? 'text-xs font-medium text-slate-400 hover:text-slate-200' : 'text-xs font-medium text-slate-500 hover:text-slate-800'">
                        {{ project.linkLabel }} ↗
                      </a>
                    }
                  </div>
                </div>
              </article>
            }
          </div>
        </section>

        <!-- Habilidades -->
        <section id="habilidades" class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Habilidades técnicas</h2>
            <p [class]="isDarkMode() ? 'mt-1 text-sm text-slate-400' : 'mt-1 text-sm text-slate-600'">
              Herramientas y tecnologías con las que diseño, programo y gestiono proyectos.
            </p>
          </div>

          <div class="grid gap-5 md:grid-cols-3">
            @for (group of skillGroups; track group.title) {
              <div [class]="isDarkMode() ? 'rounded-2xl border border-slate-800 bg-slate-900/60 p-5' : 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'">
                <h3 class="mb-4 text-base font-semibold text-indigo-400">{{ group.title }}</h3>
                <ul class="space-y-3">
                  @for (skill of group.items; track skill.name) {
                    <li class="flex items-center justify-between text-sm">
                      <span class="font-medium">{{ skill.name }}</span>
                      <span [class]="isDarkMode() ? 'rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300' : 'rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600'">
                        {{ skill.level }}
                      </span>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        </section>

        <!-- Formación -->
        <section id="formacion" class="space-y-6">
          <div>
            <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">Formación y programas</h2>
            <p [class]="isDarkMode() ? 'mt-1 text-sm text-slate-400' : 'mt-1 text-sm text-slate-600'">
              Trayectoria académica y participación en semilleros tecnológicos.
            </p>
          </div>

          <div class="grid gap-4 md:grid-cols-3">
            @for (edu of educationList; track edu.program) {
              <div [class]="isDarkMode() ? 'rounded-2xl border border-slate-800 bg-slate-900/60 p-5' : 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'">
                <p class="text-xs font-semibold uppercase tracking-wider text-indigo-400">{{ edu.institution }}</p>
                <h3 class="mt-1.5 text-base font-bold">{{ edu.program }}</h3>
                <p [class]="isDarkMode() ? 'mt-2 text-sm text-slate-300' : 'mt-2 text-sm text-slate-600'">
                  {{ edu.focus }}
                </p>
              </div>
            }
          </div>
        </section>

        <!-- Contacto -->
        <section id="contacto" [class]="isDarkMode() ? 'rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8' : 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8'">
          <div class="grid gap-8 md:grid-cols-12">
            <div class="space-y-3 md:col-span-5">
              <h2 class="text-2xl font-bold tracking-tight">Hablemos</h2>
              <p [class]="isDarkMode() ? 'text-sm leading-relaxed text-slate-300' : 'text-sm leading-relaxed text-slate-600'">
                ¿Tienes un proyecto web, una colaboración técnica o quieres revisar mis repositorios? Envíame un mensaje directo.
              </p>
              <div class="pt-2 text-sm">
                <a
                  href="https://github.com/Xaandder"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-semibold text-indigo-400 hover:underline">
                  github.com/Xaandder
                </a>
              </div>
            </div>

            <form (submit)="submitContact($event)" class="space-y-4 md:col-span-7">
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="mb-1 block text-xs font-medium">Nombre</label>
                  <input
                    type="text"
                    [value]="contactName()"
                    (input)="contactName.set($any($event.target).value)"
                    placeholder="Tu nombre"
                    [class]="isDarkMode() ? 'w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none' : 'w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none'" />
                </div>
                <div>
                  <label class="mb-1 block text-xs font-medium">Correo electrónico</label>
                  <input
                    type="email"
                    [value]="contactEmail()"
                    (input)="contactEmail.set($any($event.target).value)"
                    placeholder="correo@ejemplo.com"
                    [class]="isDarkMode() ? 'w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none' : 'w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none'" />
                </div>
              </div>

              <div>
                <label class="mb-1 block text-xs font-medium">Mensaje</label>
                <textarea
                  rows="3"
                  [value]="contactMessage()"
                  (input)="contactMessage.set($any($event.target).value)"
                  placeholder="Cuéntame sobre tu proyecto o idea..."
                  [class]="isDarkMode() ? 'w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none' : 'w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none'"></textarea>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  class="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">
                  Enviar mensaje
                </button>

                @if (contactFeedback()) {
                  <p [class]="contactError() ? 'text-xs font-medium text-rose-400' : 'text-xs font-medium text-emerald-400'">
                    {{ contactFeedback() }}
                  </p>
                }
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer [class]="isDarkMode() ? 'border-t border-slate-800/80 py-6 text-center text-xs text-slate-500' : 'border-t border-slate-200 py-6 text-center text-xs text-slate-500'">
        Yesid Alexander Torres Muñoz · Portafolio desarrollado en Angular
      </footer>

      <!-- Modal de detalle del proyecto -->
      @if (selectedProject(); as proj) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          (click)="selectedProject.set(null)">
          <div
            (click)="$event.stopPropagation()"
            [class]="isDarkMode() ? 'w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl' : 'w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl'">
            <div class="flex items-start justify-between gap-4">
              <div>
                <span class="rounded-md bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-400">
                  {{ proj.category }}
                </span>
                <h3 class="mt-2 text-xl font-bold">{{ proj.title }}</h3>
              </div>
              <button
                type="button"
                (click)="selectedProject.set(null)"
                [class]="isDarkMode() ? 'rounded-lg px-2.5 py-1 text-sm text-slate-400 hover:bg-slate-800' : 'rounded-lg px-2.5 py-1 text-sm text-slate-500 hover:bg-slate-100'">
                ✕
              </button>
            </div>

            <p [class]="isDarkMode() ? 'mt-4 text-sm leading-relaxed text-slate-300' : 'mt-4 text-sm leading-relaxed text-slate-600'">
              {{ proj.details }}
            </p>

            <div class="mt-4">
              <p class="text-xs font-semibold uppercase tracking-wider opacity-70">Tecnologías y herramientas</p>
              <div class="mt-2 flex flex-wrap gap-1.5">
                @for (tech of proj.stack; track tech) {
                  <span [class]="isDarkMode() ? 'rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200' : 'rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700'">
                    {{ tech }}
                  </span>
                }
              </div>
            </div>

            <div class="mt-6 flex justify-end gap-3">
              @if (proj.link) {
                <a
                  [href]="proj.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
                  {{ proj.linkLabel }} ↗
                </a>
              }
              <button
                type="button"
                (click)="selectedProject.set(null)"
                [class]="isDarkMode() ? 'rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800' : 'rounded-xl border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100'">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
  `,
})
export class App {
  readonly isDarkMode = signal(true);
  readonly mobileMenuOpen = signal(false);
  readonly copiedHandle = signal(false);

  readonly categories = [
    'Todos',
    'Desarrollo Web',
    'Bases de Datos & API',
    'Gestión & SG-SST',
  ] as const;

  readonly selectedCategory = signal<string>('Todos');
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly contactName = signal('');
  readonly contactEmail = signal('');
  readonly contactMessage = signal('');
  readonly contactFeedback = signal('');
  readonly contactError = signal(false);

  readonly projects: ProjectItem[] = [
    {
      id: 'equipo-9-api',
      title: 'Sistema de Evaluación Backend & Web API',
      category: 'Bases de Datos & API',
      role: 'Equipo 9',
      summary:
        'Desarrollo colaborativo de un sistema de evaluación con backend, página web conectada a API, scripts SQL y modelo de negocio Canvas.',
      details:
        'Proyecto desarrollado junto al Equipo 9 integrando lógica de evaluación en servidor, consumo desde interfaz web basada en API, estructuración de scripts SQL y presentación del modelo de negocio (Modelo Canvas).',
      stack: ['JavaScript', 'Node.js', 'SQL', 'API REST', 'Modelo Canvas'],
    },
    {
      id: '4-seguros-sgy',
      title: 'Caracterización SG-SST — 4 Seguros SGY',
      category: 'Gestión & SG-SST',
      role: 'Coordinación y diagnóstico',
      summary:
        'Evaluación y diagnóstico de condiciones de seguridad y salud en el trabajo para empresas locales en La Unión, Antioquia.',
      details:
        'Iniciativa enfocada en el levantamiento de diagnósticos SG-SST para empresas de La Unión, realizando evaluaciones de riesgo laboral, caracterización de condiciones y jornadas de capacitación.',
      stack: ['SG-SST', 'Evaluación de Riesgos', 'Capacitación', 'Gestión Técnica'],
    },
    {
      id: 'github-xaandder',
      title: 'Aplicaciones Web y Repositorios en GitHub',
      category: 'Desarrollo Web',
      role: 'Desarrollador',
      summary:
        'Colección de repositorios de código incluyendo aplicaciones de notas y ejercicios prácticos de desarrollo frontend y backend.',
      details:
        'Espacio de código abierto bajo el usuario @Xaandder con proyectos prácticos en JavaScript, desarrollo web moderno con Tailwind CSS, Angular/AngularJS y control de versiones con Git.',
      stack: ['Angular', 'JavaScript', 'Tailwind CSS', 'Git & GitHub'],
      link: 'https://github.com/Xaandder',
      linkLabel: 'Ver en GitHub',
    },
    {
      id: 'drawdb-sql',
      title: 'Modelado Relacional de Bases de Datos',
      category: 'Bases de Datos & API',
      role: 'Diseño de datos',
      summary:
        'Diseño de diagramas entidad-relación y generación de scripts SQL optimizados mediante herramientas visuales.',
      details:
        'Estructuración de bases de datos relacionales usando drawDB para definir entidades, llaves primarias/foráneas y consultas SQL aplicables a sistemas de información.',
      stack: ['SQL', 'drawDB', 'Modelado Relacional'],
    },
  ];

  readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'Todos') return this.projects;
    return this.projects.filter((p) => p.category === cat);
  });

  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Frontend & Web',
      items: [
        { name: 'JavaScript', level: 'Intermedio' },
        { name: 'Angular / AngularJS', level: 'En progreso' },
        { name: 'Tailwind CSS', level: 'Intermedio' },
      ],
    },
    {
      title: 'Backend & Datos',
      items: [
        { name: 'Node.js', level: 'Intermedio' },
        { name: 'SQL (Consultas y Scripts)', level: 'Intermedio' },
        { name: 'drawDB', level: 'Modelado' },
      ],
    },
    {
      title: 'Herramientas & Flujo',
      items: [
        { name: 'Git & GitHub', level: 'Control de versiones' },
        { name: 'VS Code & npm', level: 'Entorno diario' },
        { name: 'OpenCode CLI', level: 'Asistencia IA' },
      ],
    },
  ];

  readonly educationList: EducationItem[] = [
    {
      institution: 'SENA',
      program: 'Técnico en Recursos Humanos',
      focus: 'Gestión organizacional, normativa laboral y acompañamiento en procesos de seguridad y salud en el trabajo.',
    },
    {
      institution: 'Quipux & UCO',
      program: 'Semillero Aulas de Ciudad',
      focus: 'Formación en desarrollo de software, trabajo colaborativo por retos y soluciones tecnológicas locales.',
    },
    {
      institution: 'I.E. Pío XI',
      program: 'Formación Académica Media',
      focus: 'Base académica y participación en proyectos técnicos y comunitarios en La Unión, Antioquia.',
    },
  ];

  toggleTheme(): void {
    this.isDarkMode.update((v) => !v);
  }

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  copyGithubHandle(): void {
    const text = 'https://github.com/Xaandder';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => this.fallbackCopy(text));
    } else {
      this.fallbackCopy(text);
    }
    this.copiedHandle.set(true);
    setTimeout(() => this.copiedHandle.set(false), 2000);
  }

  private fallbackCopy(text: string): void {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  submitContact(event: Event): void {
    event.preventDefault();
    const name = this.contactName().trim();
    const email = this.contactEmail().trim();
    const msg = this.contactMessage().trim();

    if (!name || !email || !msg) {
      this.contactError.set(true);
      this.contactFeedback.set('Por favor completa tu nombre, correo y mensaje.');
      return;
    }

    this.contactError.set(false);
    this.contactFeedback.set(`¡Gracias, ${name}! Tu mensaje ha sido registrado en esta vista previa.`);
    this.contactName.set('');
    this.contactEmail.set('');
    this.contactMessage.set('');
  }
}
