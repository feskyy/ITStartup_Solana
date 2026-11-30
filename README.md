<div align="center">

<img src="docs/assets/logo.svg" width="100" alt="Liquidity Vault"/>

# Liquidity Vault

### Децентрализованная платформа управления ликвидностью на Solana

![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=for-the-badge&logo=solana)
![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust)
![Anchor](https://img.shields.io/badge/Anchor-0.31.1-512DA8?style=for-the-badge)
![Raydium](https://img.shields.io/badge/Raydium-CLMM-8C6FF7?style=for-the-badge)

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript)
![Phantom](https://img.shields.io/badge/Phantom-Wallet-AB9FF2?style=flat-square)

[О проекте](#о-проекте) ·
[Возможности](#возможности) ·
[Запуск](#запуск) ·
[Отчёты](#этапы-разработки)

</div>

## О проекте

**Liquidity Vault** — DeFi-приложение для управления
цифровыми активами и концентрированной ликвидностью
в экосистеме Solana.

Пользователи вносят токены в общее хранилище,
получают пропорциональные доли и могут выводить активы.
Администратор управляет ликвидностью через Raydium CLMM.

Проект реализован в рамках университетского курса
по технологии блокчейн Solana.

## Интерфейс

![Liquidity Vault](docs/screenshots/home.png)

## Возможности

### Пользователь

- Подключение кошелька Phantom.
- Просмотр баланса и долей.
- Депозит и вывод токенов.
- Подтверждение транзакций через Solana Explorer.

### Администратор

- Обмен токенов через Raydium CLMM.
- Открытие и закрытие LP-позиций.
- Сбор торговых комиссий.
- Обратный обмен и синхронизация Vault.

| Deposit | Withdraw |
|---|---|
| ![Deposit](docs/screenshots/deposit.png) | ![Withdraw](docs/screenshots/withdraw.png) |

| Swap | Liquidity Position |
|---|---|
| ![Swap](docs/screenshots/swap.png) | ![Position](docs/screenshots/liquidity-position.png) |

![Admin Center](docs/screenshots/admin-center.png)

## Архитектура

```mermaid
flowchart LR
    U["Пользователь"] --> W["Phantom"]
    W <--> F["React"]
    F <--> V["Anchor Vault"]
    V --> P["PDA / SPL Token"]
    V -->|CPI| R["Raydium CLMM"]
```

## Технологический стек

| Компонент | Технологии |
|---|---|
| Blockchain | Solana, Rust, Anchor |
| DeFi | Raydium CLMM, SPL Token |
| Frontend | React, TypeScript, Vite |
| Wallet | Phantom |

## Запуск

Требования: Node.js 20.19+ или 22.12+,
Yarn Classic и расширение Phantom.

```bash
git clone -b week15-demo https://github.com/feskyy/ITStartup_Solana.git
cd ITStartup_Solana/app
yarn install --frozen-lockfile
yarn dev
```

Откройте http://localhost:5173

Подключите Phantom в режиме Solana Devnet.
Для транзакций необходимы тестовые SOL и токены проекта.

Смарт-контракт уже развёрнут в Devnet.
Повторный deploy не требуется.

## Solana Devnet

- [Смарт-контракт](https://explorer.solana.com/address/AQ1t23jJHzxzT1YR1n5ygPeamaEjg3kEYG7tyitDyapm?cluster=devnet)
- [Vault](https://explorer.solana.com/address/8BhjDWjuCJ1XbMKssyjx59B53rufTZh99PQpHziDhZjG?cluster=devnet)
- [Raydium CLMM Pool](https://explorer.solana.com/address/4tAPx2mdfGQCWmx3EV4qCkbWK52PbzWVNFpxLkfs25nP?cluster=devnet)

## Этапы разработки

| Неделя | Реализация | Отчёт |
|---|---|---|
| 8 | Архитектура Vault | [Отчёт](docs/DEVELOPMENT_REPORT.md) |
| 9 | Депозит и выпуск долей | [Отчёт](docs/DEVELOPMENT_REPORT.md#3-депозит-неделя-9) |
| 10 | Вывод активов | [Отчёт](docs/DEVELOPMENT_REPORT.md#4-вывод-неделя-10) |
| 11 | SPL-токены и CLMM-пул | [Результаты](week11-addresses.json) |
| 12 | Raydium Swap | [Результаты](week12-results.json) |
| 13 | Управление LP-позициями | [Результаты](week13-results.json) |
| 14 | Веб-приложение | [Результаты](week14-results.json) |
| 15 | Редизайн и подготовка защиты | [Результаты репетиции](week15-results.json) |

## Документация

- [Полный технический отчёт](docs/DEVELOPMENT_REPORT.md)
- [Документация веб-приложения](app/README.md)

## Статус проекта

Функциональный MVP в Solana Devnet.
Полный цикл стратегии проверен реальными тестовыми
транзакциями до редизайна интерфейса.

Проект не проходил независимый аудит безопасности
и не предназначен для использования реальных средств.

---

<div align="center">

**Liquidity Vault — Built on Solana**

</div>
