# Template Genérico Para Projeto Simples Pronto Para Vercel

## Objetivo

Transformar uma ideia simples em um projeto pequeno, completo e publicável na Vercel, evitando desperdício de tokens e priorizando entrega prática.

---

## Regra Principal

Sempre gerar a menor solução que:

- funcione localmente;
- tenha estrutura clara;
- esteja pronta para deploy na Vercel;
- tenha arquivos suficientes para manutenção básica;
- evite dependências desnecessárias;
- evite explicações longas quando o código resolve melhor.

---

## Padrão de Entrega

Ao criar um projeto, entregar:

- código funcional;
- `README.md` curto com instruções reais de uso;
- configuração mínima de deploy;
- nomes de arquivos claros;
- estrutura compatível com Vercel;
- versão inicial já utilizável.

Não entregar:

- arquitetura exagerada;
- camadas desnecessárias;
- bibliotecas sem necessidade;
- documentação longa;
- arquivos supérfluos.

---

## Estrutura Base

Escolher a estrutura mais simples possível.

### Para projeto estático

Usar algo como:

```text
/
  index.html
  style.css
  script.js
  README.md
```

### Para projeto com Node

Usar algo como:

```text
/
  package.json
  index.html
  src/
  public/
  README.md
  .gitignore
```

### Para projeto com framework

Só usar framework se houver motivo claro. Se usar, manter o mínimo:

- Vite para front simples;
- Next.js apenas se routing, SSR, API routes ou necessidade real justificarem;
- sem plugins extras por padrão.

---

## Decisão Técnica

Antes de gerar o projeto, decidir nesta ordem:

1. Pode ser HTML/CSS/JS puro?
2. Precisa de build?
3. Precisa de backend?
4. Precisa mesmo de framework?

Se a resposta anterior resolver o caso, parar nela.

---

## Compatibilidade Com Vercel

O projeto deve nascer pensando em deploy.

### Requisitos mínimos

- script de build apenas se necessário;
- script de dev quando houver Node;
- caminhos de arquivos consistentes;
- sem dependência de ambiente local específico;
- sem arquivos temporários versionados;
- pronto para importar no GitHub e subir na Vercel.

### Quando usar `vercel.json`

Criar `vercel.json` apenas se realmente precisar:

- rewrite;
- headers;
- rotas customizadas;
- output directory fora do padrão.

Se não precisar, não criar.

---

## README Curto Obrigatório

Todo projeto deve ter `README.md` curto com:

- o que é o projeto;
- como rodar;
- como fazer deploy;
- tecnologias usadas;
- observações importantes, se houver.

Modelo:

```md
# Nome do Projeto

Descrição curta.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Suba o repositório na Vercel e use a configuração padrão.
```

Se não houver Node, adaptar para abrir `index.html` ou usar servidor estático simples.

---

## Economia de Tokens

Para economizar tokens:

- preferir arquivos curtos;
- evitar comentários óbvios;
- evitar duplicação de lógica;
- evitar listar opções demais;
- evitar documentação excessiva;
- responder com foco em execução;
- fazer primeiro a versão funcional, depois refinamentos.

---

## Checklist de Entrega

Antes de considerar pronto, confirmar:

- o projeto abre e funciona;
- não há arquivo faltando;
- a estrutura está limpa;
- o `README.md` existe;
- o projeto está adequado para Vercel;
- dependências são mínimas;
- nomes de arquivos e scripts fazem sentido.

---

## Prompt Base Reutilizável

Use este texto como base para pedir novos projetos:

```text
Crie um projeto simples, completo e pronto para deploy na Vercel.
Priorize a menor solução funcional possível.
Evite dependências desnecessárias e economize tokens.
Entregue estrutura limpa, README curto e tudo necessário para rodar e publicar.
Só use framework se houver necessidade real.
```

---

## Regra Final

Projeto pequeno não deve virar boilerplate pesado.

A meta é:

- simples para entender;
- rápido para ajustar;
- barato em tokens;
- pronto para deploy.
