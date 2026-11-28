// Carrega o Zone.js antes de qualquer código Angular (obrigatório quando o NgZone está ativo)
import 'zone.js';

// Importa a função que inicializa uma aplicação Angular moderna no navegador
import { bootstrapApplication } from '@angular/platform-browser';

// Importa o componente raiz 'App' do arquivo app.ts
import { App } from './app/app';

// Importa as configurações globais da aplicação
import { appConfig } from './app/app.config';

// Inicia a aplicação Angular com o componente principal e as configurações padrão
bootstrapApplication(App, appConfig)
  // Exibe qualquer erro de inicialização no console caso ocorra
  .catch((err) => console.error(err));