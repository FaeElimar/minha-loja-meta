// Importa a função que inicializa uma aplicação Angular moderna (standalone) no navegador
import { bootstrapApplication } from '@angular/platform-browser';

// Importa a função 'inject' responsável por ativar o rastreamento de visitantes da Vercel
import { inject } from '@vercel/analytics';

// Importa o componente raiz 'App' do arquivo app.ts (padrão da estrutura do seu projeto)
import { App } from './app/app';

// Importa as configurações globais da aplicação (rotas, provedores, etc.)
import { appConfig } from './app/app.config';

// Inicializa o Vercel Analytics antes de carregar o componente principal
// Isso garante que a primeira visita já seja registrada assim que a página abrir
inject();

// Inicia a aplicação Angular montando o componente App com as configurações definidas
bootstrapApplication(App, appConfig)
  // Caso ocorra algum erro crítico na inicialização, exibe o detalhe no console do navegador
  .catch((err) => console.error(err));