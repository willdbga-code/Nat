# Fitlab: Natalia Newton — Sistema de Hipertrofia Glútea 3D

Plataforma interativa de treinamento personalizada para **Natalia Newton** (aluna intermediária/avançada, 2+ anos de treino regular), com foco em **hipertrofia volumosa de glúteos**, **ênfase no ventre alto do glúteo máximo** e **glúteo mínimo (fibras anteriores e posteriores)**.

## Estrutura do Projeto

- `index.html` — Página principal com design inspirado na identidade visual da `fitlab.nl` (engenharia reversa via REA).
- `css/styles.css` — Tokens visuais, tipografia (`Mdthermo` e `ReplicaLL`), temas claro/escuro e layout responsivo.
- `js/data.js` — Prescrição completa dos treinos **A / B / C (3x/semana)**, periodização de **10 semanas**, justificativa científica de **3 vs 4 séries**, guias técnicos e referências bibliográficas.
- `js/app.js` — Controle interativo de fases do mesociclo, registro de cargas/reps (`localStorage`), cronômetro de descanso, modal técnico e exportação JSON.
- `assets/imagens/` — 8 ilustrações biomecânicas de execução dos exercícios-chave.
- `assets/fonts/` — Fontes locais para renderização fiel offline.

## Como executar localmente

Abra `index.html` em um servidor estático local (por exemplo):

```bash
python -m http.server 8765
```

Ou publique diretamente via **GitHub Pages** (branch `main`, pasta `/root`) ou **Vercel**.
