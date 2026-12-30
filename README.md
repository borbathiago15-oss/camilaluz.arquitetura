# Camila Luz Arquitetura & Interiores — site

Site institucional de **Camila Luz Arquitetura & Interiores**, João Pessoa / PB.

🌐 **Produção:** https://www.camilaluzarquitetura.com.br

---

## O que é este repositório

Um site estático gerado a partir de arquivos de dados. Todo o **conteúdo** vive em
`src/data/*.json` — projetos, serviços, depoimentos e textos do método.
Quem for publicar um projeto novo mexe **só em JSON**, não em HTML.

A cada `git push` na branch `main`, a Vercel faz o build e publica sozinha.
Não existe "subir arquivo por FTP" nem editar HTML no servidor.

---

## Começando

```bash
npm install      # uma vez
npm run build    # gera o site em dist/
npm run serve    # gera e abre em http://localhost:4000
```

Requer Node 18 ou superior.

---

## Estrutura

```
├── src/
│   ├── data/              ← CONTEÚDO (é aqui que você edita)
│   │   ├── site.json          dados da marca, contato, números
│   │   ├── servicos.json      as 8 soluções
│   │   ├── formatos.json      os 4 formatos de contratação
│   │   ├── formulario.json    as opções do formulário de contato
│   │   ├── projetos.json      portfólio
│   │   ├── depoimentos.json   depoimentos de clientes
│   │   └── metodo.json        etapas do atendimento e controles de gestão
│   ├── templates/         ← estrutura das páginas (HTML em JS)
│   │   ├── layout/base.js     documento, <head>, SEO
│   │   ├── partials/          cabeçalho, rodapé, blocos reutilizáveis
│   │   └── pages/             uma página por arquivo
│   ├── css/input.css      ← sistema visual (Tailwind)
│   └── js/site.js         ← comportamento e animações
├── public/                ← arquivos copiados direto para o site
│   └── assets/
│       ├── img/               imagens (marca, projetos)
│       └── qr/                QR Code do cartão
├── build.mjs              ← o gerador
├── vercel.json            ← redirecionamentos, cache e cabeçalhos
└── dist/                  ← saída do build (não versionado)
```

---

## Páginas geradas

| Rota | Página |
|---|---|
| `/` | Início |
| `/solucoes` | Todas as soluções |
| `/solucoes/gestao-de-implantacao` | Gestão de Implantação |
| `/solucoes/vistoria-e-regularizacao` | Vistorias e Regularização |
| `/solucoes/imoveis-para-locacao-e-airbnb` | Locação e Airbnb |
| `/solucoes/solucoes-corporativas` | Soluções Corporativas |
| `/como-trabalhamos` | Método e acompanhamento |
| `/projetos` | Portfólio |
| `/sobre` | Sobre a Camila |
| `/contato` | Contato |

Serviços com `"pagina": true` em `servicos.json` ganham página própria
automaticamente. Os demais aparecem na home e em `/solucoes`.

### Páginas por intenção de busca (João Pessoa)

| Rota | Momento do cliente |
|---|---|
| `/vistoria-imovel-novo-joao-pessoa` | Recebeu as chaves |
| `/vistoria-entrega-imovel-joao-pessoa` | Vai receber o imóvel |
| `/regularizacao-tecnica-imovel-joao-pessoa` | Precisa regularizar |

Todo o conteúdo está em `src/data/paginas-locais.json`. As entradas com
`"publicado": false` (fiscalização, laudo, imóvel usado, Airbnb, home staging)
**não geram página**: só mude para `true` depois que a Camila validar o serviço
e os campos forem preenchidos — o build falha se faltar algum.

**Fotos de vistoria.** Ficam em `public/assets/img/vistoria/` (1000×1250,
`.webp`), com o texto alternativo em `paginas-locais.json`. Ao trocar uma foto
já publicada, use um nome novo de arquivo: `/assets` tem cache de um ano. Nunca
entra foto com rosto ou marca de terceiro legível, endereço ou documento.

**Amostra do relatório.** O texto está em `src/data/amostra-relatorio.json` e é
ilustrativo. Não copie para lá dados de um relatório real.

Cidades atendidas: `cidadesAtendidas` e `regiao` em `src/data/site.json`.

Não há analytics no site. O cliente chega no WhatsApp com uma mensagem que
identifica a página de origem.

---

## Rota especial: `/wpp`

`https://camilaluzarquitetura.com.br/wpp` redireciona para o WhatsApp com
mensagem pronta. É o destino do **QR Code do cartão impresso**.

Por que não apontar o QR direto para o `wa.me`: se o número mudar, basta
editar o destino em `vercel.json` — o cartão já impresso continua funcionando.
O QR anterior usava um encurtador de terceiros (`getqr.com`) que foi
desativado e levou o cartão a uma página de erro. Esse risco não se repete
porque o redirecionamento agora é do próprio domínio.

---

## Documentação

- [Como adicionar um projeto ao portfólio](docs/COMO-ADICIONAR-PROJETO.md)
- [Como editar conteúdo (serviços, depoimentos, textos)](docs/CONTEUDO.md)
- [Marca: paleta, tipografia e regras de uso](docs/MARCA.md)
- [Deploy e domínio](docs/DEPLOY.md)

---

## Regras do projeto

1. **Paleta e logotipo não mudam** sem autorização expressa.
2. Não inventar projetos, clientes, depoimentos, números ou certificações.
3. Todo texto novo precisa ter função — sem frase de efeito sem objetivo.
4. Antes de publicar, rodar `npm run build` e conferir em desktop e celular.
