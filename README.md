# Meu Vício

Aplicativo pessoal de carteira de investimentos, Android primeiro, construído em Expo/React Native com SQLite local.

## Princípios
- Dados financeiros ficam no dispositivo; nunca são enviados ao catálogo público.
- O catálogo contém somente regras públicas de produtos, com fonte e data de verificação.
- Taxas CDI ausentes não são tratadas como rendimento zero.
- O motor calcula cada faixa separadamente e grava um único rendimento consolidado por investimento/data.
- Aporte e retirada são eventos datados; não há aportes recorrentes automáticos.
- A interface exibe o nome **Meu Vício**.

## Dados públicos
- Banco Central SGS, série 12: CDI diário.
- Catálogo público versionado em `catalog/catalog.json`, publicado via GitHub Pages.

## Segurança de cálculo
O motor exige cobertura de todas as datas úteis do período. Feriados bancários ainda precisam de calendário explícito; enquanto não houver cobertura, o cálculo deve permanecer incompleto em vez de inventar rendimento.
