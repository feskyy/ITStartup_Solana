<div align="center">

<img src="docs/assets/logo.svg" width="90" alt="Liquidity Vault"/>

# Liquidity Vault

DeFi-платформа управления ликвидностью на Solana.

![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF)
![Anchor](https://img.shields.io/badge/Rust-Anchor-black)
![Raydium](https://img.shields.io/badge/Raydium-CLMM-8C6FF7)
![React](https://img.shields.io/badge/React-TypeScript-61DAFB)

</div>

## О проекте

Внесение и вывод токенов, управление долями пользователей,
обмен активов и управление ликвидностью через Raydium CLMM.
Подключение через Phantom Wallet.

## Демонстрация

![Liquidity Vault](docs/screenshots/home.png)

[Все скриншоты](docs/screenshots/)

## Запуск

```bash
git clone -b week15-demo https://github.com/feskyy/ITStartup_Solana.git
cd ITStartup_Solana/app
yarn install --frozen-lockfile
yarn dev
```

Открыть http://localhost:5173 и подключить Phantom в Devnet.
Требуются Node.js 20.19+ или 22.12+, Yarn, тестовые SOL и токены проекта.

## Этапы разработки

| Неделя | Реализация | Коммит |
|:---:|---|---|
| 8 | Смарт-контракт Vault | [95eef17](https://github.com/feskyy/ITStartup_Solana/commit/95eef17) |
| 9 | Депозит и share-токены | [ea97070](https://github.com/feskyy/ITStartup_Solana/commit/ea97070) |
| 10 | Вывод активов | [5db7f28](https://github.com/feskyy/ITStartup_Solana/commit/5db7f28) |
| 11 | SPL-токены и CLMM-пул | [332d884](https://github.com/feskyy/ITStartup_Solana/commit/332d884) |
| 12 | Raydium Swap | [4d23042](https://github.com/feskyy/ITStartup_Solana/commit/4d23042) |
| 13 | Управление LP-позициями | [581238b](https://github.com/feskyy/ITStartup_Solana/commit/581238b) |
| 14 | Веб-приложение | [369c270](https://github.com/feskyy/ITStartup_Solana/commit/369c270) |
| 15 | Тестирование и редизайн | [3eb9a9a](https://github.com/feskyy/ITStartup_Solana/commit/3eb9a9a) / [9b66ea4](https://github.com/feskyy/ITStartup_Solana/commit/9b66ea4) |

[Технический отчёт](docs/DEVELOPMENT_REPORT.md) ·
[Результаты тестирования](week15-results.json)

Учебный проект в Solana Devnet.
