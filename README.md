# 📖 Bíblia 365 · Zion

PWA com um plano para ler a Bíblia em um ano, uma leitura por dia. É feito em HTML, CSS e JavaScript puro, sem build, dependências npm ou backend.

## Funcionalidades

- **Dois modos de plano**
  - *Com a igreja*: o Dia 1 é 1º de janeiro.
  - *No meu ritmo*: o Dia 1 é a data em que a pessoa começa.
  - A data de início pode ser ajustada em **Configurações** (engrenagem na tela inicial).
- **Leitura do dia**, com link para a Bíblia Online (ACF). Trechos com vários capítulos têm um botão para cada um.
- **Plano para alcançar**: quando há atrasos, mostra um resumo; ao expandir, sugere prazos e a lista de leituras do dia.
- **Ciclos anuais**: ao terminar o plano, um botão inicia o novo ciclo e guarda o anterior no histórico. Recorde, XP e conquistas são mantidos; a sequência continua se não houver dia sem leitura.
- **Plano mensal**, com marcação em lote das pendentes.
- **Tópicos**: 34 temas em 4 categorias (Emoções, Caráter, Vida e Fé), definidos em `topicos.json`.
- **Progresso**: percentual, capítulos lidos, previsão de término, seções da Bíblia e mapa de 365 dias.
- **Gamificação**: XP, 5 níveis, sequência de dias e 12 conquistas.
- **Lembrete diário** por arquivo `.ics`, adicionado ao calendário do celular.
- **Backup, restauração e compartilhamento** do progresso.
- **PWA**: instalável, com uso offline (inclusive fontes) e aviso de nova versão.
- **Proteção dos dados**: dados e backups são validados. Se o progresso salvo não puder ser lido, o app guarda uma cópia, não sobrescreve nada e pergunta como continuar.
- **Acessibilidade**: foco controlado nos diálogos, alvos de toque maiores e contraste reforçado.

## Estrutura

```
.
├── index.html      # interface, estilos, lógica e plano de leitura
├── sw.js           # service worker (rede primeiro, cache como reserva)
├── manifest.json   # metadados de instalação
├── topicos.json    # categorias, tópicos e versículos
├── icon-192.png
├── icon-512.png
├── inter.woff2
├── playfair.woff2
├── playfair-italic.woff2
└── FONTES-LICENCA.txt
```

## Executar localmente

O service worker e o carregamento dos tópicos precisam de um servidor HTTP. Abrir o arquivo direto (`file://`) não é suficiente.

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Envie os arquivos para a raiz do repositório, com os nomes exatos da estrutura acima.
2. Abra **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Acesse a URL informada pelo GitHub.

## Instalar no celular

- **Android (Chrome):** menu ⋮ → *Instalar app* ou *Adicionar à tela inicial*.
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.

## Atualizações

- O app compara o `index.html` e o `topicos.json` publicados com os que carregou. Se houver diferença, mostra **Nova versão disponível**.
- Mudanças apenas em ícones, `manifest.json` ou `sw.js` não disparam esse aviso.
- Ao mudar a lista `ASSETS` ou a estratégia de cache, incremente `CACHE` em `sw.js`.
- Todos os itens de `ASSETS` precisam existir. Se um faltar, a instalação do service worker falha.

## Editar os tópicos

Cada tópico em `topicos.json` segue este formato:

```json
{
  "id": "paz",
  "titulo": "Paz",
  "icone": "☮️",
  "categoria": "fe",
  "apoio": false,
  "refs": [
    { "ref": "jo 14:27", "texto": "Texto do versículo" }
  ]
}
```

- `id`: deve ser único.
- `categoria`: deve corresponder a um `id` em `categorias`.
- `ref`: usa o formato `sigla capítulo:versículo` ou `sigla capítulo:início-fim`. Referências fora desse formato são ignoradas.
- `apoio: true`: mostra o aviso de acolhimento com o CVV (188).

## Dados e privacidade

- O progresso fica no `localStorage` do aparelho (chave `b365v3`). O app não envia esses dados a um servidor.
- Há migração automática da versão anterior (`b365v2`).
- Limpar os dados do navegador apaga o progresso. Faça backups em **Configurações → Fazer backup**. O backup inclui o histórico dos ciclos. **Zerar progresso** apaga também o histórico e as conquistas.
- As fontes (Inter e Playfair Display, subconjunto latino) ficam no próprio repositório. O app não depende do Google Fonts.

## Pontuação

| Ação | XP |
|---|---|
| Leitura concluída | 10 |
| Bônus por marcar na data prevista no plano | +5 |

| Nível | A partir de |
|---|---|
| Semente | 0 XP |
| Discípulo | 600 XP |
| Profeta | 1.500 XP |
| Apóstolo | 3.000 XP |
| Guardião | 4.500 XP |

## Limitações conhecidas

- No modo *Com a igreja*, o botão do novo ciclo aparece a partir de 1º de janeiro. O histórico mostra o total de leituras de cada ciclo, sem o detalhe por dia na tela.
- Não há sincronização entre aparelhos.
- Anos bissextos têm 366 dias, e o plano tem 365.

## Créditos

- Zion Church · zionchurch.org.br
- Fontes Inter e Playfair Display: SIL Open Font License (ver `FONTES-LICENCA.txt`).
- Textos dos tópicos: João Ferreira de Almeida, indicados em `topicos.json` como domínio público.
- Links de leitura: Bíblia Online.
