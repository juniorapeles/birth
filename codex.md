# CODEX.md

## Objetivo

Usar este projeto como base para transformar ideias simples em projetos pequenos, completos e prontos para deploy na Vercel.

A prioridade é:

- entregar rápido;
- gastar poucos tokens;
- manter estrutura limpa;
- deixar o projeto utilizável de verdade;
- evitar complexidade desnecessária.

---

## Regra Principal

Sempre construir a menor solução funcional possível.

Isso significa:

- resolver primeiro com HTML, CSS e JavaScript puro quando der;
- só usar Node se ajudar de forma real;
- só usar framework se houver necessidade concreta;
- evitar dependências sem benefício claro;
- entregar algo publicável, não só uma demo incompleta.

---

## Padrão de Decisão

Antes de criar qualquer projeto, decidir nesta ordem:

1. Dá para fazer estático?
2. Precisa de build?
3. Precisa de backend?
4. Precisa mesmo de framework?

Se a etapa atual já resolver, parar nela.

---

## Formato de Entrega

Todo projeto deve sair com:

- estrutura clara;
- arquivos mínimos necessários;
- código funcional;
- `README.md` curto;
- pronto para GitHub;
- pronto para Vercel.

Evitar:

- boilerplate exagerado;
- documentação longa;
- abstrações cedo demais;
- pasta ou arquivo inútil;
- dependências por hábito.

---

## Estruturas Preferidas

### Projeto estático

```text
/
  index.html
  style.css
  script.js
  README.md
```

### Projeto pequeno com Node

```text
/
  package.json
  public/
  src/
  README.md
  .gitignore
```

### Projeto com framework

Usar apenas quando houver motivo real.

Preferência:

- `Vite` para front-end simples;
- `Next.js` apenas se houver necessidade de rotas, SSR, API routes ou algo equivalente.

---

## Regra Para Vercel

O projeto já deve nascer pensando em deploy.

### Sempre garantir

- estrutura compatível com Vercel;
- build simples ou inexistente;
- scripts claros quando houver Node;
- nenhuma dependência local obrigatória fora do normal;
- nada quebrado por caminho absoluto;
- configuração mínima.

### `vercel.json`

Criar `vercel.json` somente quando necessário:

- rewrites;
- headers;
- rotas customizadas;
- saída fora do padrão.

Se não precisar, não criar.

---

## README Obrigatório

Todo projeto deve ter um `README.md` curto com:

- nome do projeto;
- descrição curta;
- como rodar;
- como fazer deploy;
- stack usada.

Modelo base:

```md
# Nome do Projeto

Descrição curta do que ele faz.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Suba o repositório na Vercel e use a configuração padrão.
```

Se for projeto sem Node, adaptar para abrir `index.html` ou usar servidor estático simples.

---

## Economia de Tokens

Sempre trabalhar com economia de tokens.

Para isso:

- responder com foco em execução;
- evitar explicações longas quando o código bastar;
- evitar listar possibilidades demais;
- criar primeiro a versão funcional;
- refinar depois;
- não duplicar código;
- não comentar o óbvio;
- não inventar arquitetura sem necessidade.

---

## Critério de Projeto Pronto

Antes de encerrar, confirmar:

- funciona;
- está organizado;
- tem os arquivos essenciais;
- tem `README.md`;
- está pronto para subir na Vercel;
- não depende de ajustes escondidos;
- não carrega complexidade desnecessária.

---

## Prompt Base

Usar esta base para novos pedidos:

```text
Crie um projeto simples, completo e pronto para deploy na Vercel.
Priorize a menor solução funcional possível.
Economize tokens.
Evite dependências desnecessárias.
Entregue estrutura limpa, README curto e tudo que for necessário para rodar e publicar.
Só use framework se houver necessidade real.
```

---

## Regra Final

Projeto pequeno deve continuar pequeno.

A meta é sempre esta:

- simples de entender;
- simples de manter;
- pronto para deploy;
- completo o bastante para uso real.
