# IDIA · Identidade Visual com IA

Landing page da formação da Oriento Academy, feita com React e Vite.

## Rodar localmente

Use Node.js 22 (a partir de 22.12) e npm.

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Para conferir a versão de produção, rode `npm run build` e depois `npm run preview`.

## Estrutura

- `src/` contém a página React e seus estilos.
- `public/assets/` contém as imagens servidas como `/assets/...`.
- `idia-projeto-github/` contém a versão HTML anterior, preservada para referência.

## Publicar na Vercel

Importe o repositório usando a raiz como **Root Directory**. O arquivo `vercel.json` define Vite, instalação com `npm ci`, build com `npm run build` e saída em `dist`.

Para abrir as matrículas, configure `VITE_CHECKOUT_URL` com a URL HTTPS pública do checkout ou formulário em **Settings → Environment Variables**. Para testar localmente, copie `.env.example` para `.env.local` e preencha a variável. O valor é público e faz parte do build. Depois de mudar a variável na Vercel, gere um novo deploy.

Sem a variável, a página exibe “Inscrições em breve” e permite consultar os módulos. Confira o destino do botão e as condições de pagamento antes de abrir as inscrições.
