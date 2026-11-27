# Vortex — Catálogo de Jogos

Interface web desenvolvida durante o curso Técnico em Desenvolvimento de Sistemas (**SENAI**) para explorar um catálogo de jogos com dashboard, filtro por categoria, busca, favoritos persistidos e modal de detalhes.

**Site publicado:** https://nocyambr.github.io/Vortex/

## Funcionalidades

- **Dashboard com resumo** (total de jogos no catálogo, favoritos salvos, jogados recentemente e horas estimadas).
- **Catálogo filtrável** por barra de busca e botões de categoria (`Ação`, `RPG`, `Estratégia`, `Aventura`, `FPS`, `Indie`, etc.).
- **Favoritos e histórico persistidos** automaticamente no `localStorage`.
- **Modal de detalhes** com informações de nota, jogadores e duração média, além do botão `INICIAR JOGADA` e notificações via `react-toastify`.

## Tecnologias

- React 19
- Vite
- Lucide React
- React Toastify

## Como executar localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```
