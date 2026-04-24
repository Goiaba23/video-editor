# Remotion Video Editor

Pipeline de edição de vídeo com Remotion.

## Comandos

```bash
# Preview local
npm start

# Build vídeo final
npm run build

# Deploy no Netlify
npm run deploy
```

## Deploy no Netlify

1. Criar conta em [netlify.com](https://netlify.com)
2. Conectar repositório GitHub
3. Deploy automático a cada push

Ou via CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Estrutura

- `src/MainVideo.tsx` - Composição principal
- `src/Root.tsx` - Entry point
- `src/index.ts` - Registro
- `transcricao.txt` - Texto transcrito