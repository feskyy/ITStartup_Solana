<div align="center">

<img src="docs/assets/logo.svg" alt="Liquidity Vault" width="110"/>

# Liquidity Vault

### Децентрализованная платформа управления ликвидностью

Управление цифровыми активами, концентрированной
ликвидностью и долями пользователей в экосистеме Solana.

![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=for-the-badge&logo=solana&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)
![Anchor](https://img.shields.io/badge/Anchor-0.31.1-512DA8?style=for-the-badge)
![Raydium](https://img.shields.io/badge/Raydium-CLMM-8C6FF7?style=for-the-badge)

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Phantom](https://img.shields.io/badge/Phantom-Wallet-AB9FF2?style=for-the-badge)

![Status](https://img.shields.io/badge/Статус-Функциональный_MVP-22C55E?style=flat-square)
![Network](https://img.shields.io/badge/Сеть-Solana_Devnet-9945FF?style=flat-square)

[О проекте](#о-проекте) ·
[Возможности](#возможности-платформы) ·
[Интерфейс](#демонстрация-интерфейса) ·
[Архитектура](#архитектура-системы) ·
[Запуск](#быстрый-запуск) ·
[Документация](#документация)

</div>

---

## О проекте

**Liquidity Vault** — децентрализованное приложение
для управления цифровыми активами и предоставления
концентрированной ликвидности в блокчейне Solana.

Платформа объединяет смарт-контракт на Rust,
протокол Raydium CLMM и современный веб-интерфейс
с интеграцией кошелька Phantom.

Пользователи могут вносить токены в общее хранилище,
получать доли Vault и выводить активы в соответствии
со своей долей.

Администратор управляет стратегией ликвидности:
выполняет обмен токенов, открывает позиции Raydium,
собирает торговые комиссии и возвращает активы
в хранилище.

Все основные финансовые операции выполняются
через смарт-контракт в сети Solana Devnet.

## Проблема

Управление ликвидностью в DeFi требует понимания
блокчейн-транзакций, механизмов AMM, диапазонов цен,
комиссий и рисков изменения стоимости активов.

Пользователю приходится самостоятельно работать
с несколькими инструментами и отслеживать состояние
своих позиций.

Основные сложности:

- Высокий порог входа в DeFi.
- Сложность управления CLMM-позициями.
- Необходимость контроля диапазонов цен.
- Риск проскальзывания при обмене токенов.
- Сложность расчёта долей и стоимости активов.
- Необходимость постоянного контроля состояния стратегии.

## Решение

Liquidity Vault объединяет основные операции
управления ликвидностью в одном приложении.

Пользователь взаимодействует с хранилищем через
привычный интерфейс кошелька, а управление
CLMM-стратегией выполняется администратором
через специализированную панель.

Смарт-контракт обеспечивает хранение активов,
выпуск долей, проверку полномочий и выполнение
операций с Raydium.

## Возможности платформы

### Пользовательский интерфейс

| Возможность | Описание |
|---|---|
| Phantom Wallet | Подключение кошелька и подписание транзакций |
| Home | Обзор состояния Vault и портфеля |
| Deposit | Внесение Token A в хранилище |
| Withdraw | Погашение долей и получение активов |
| Share Accounting | Расчёт количества и стоимости долей |
| Activity | Раздел активности приложения |
| Profile | Информация о подключённом кошельке |
| Explorer | Просмотр подтверждённых транзакций |

### Административная панель

| Возможность | Описание |
|---|---|
| Admin Center | Отдельный интерфейс управления стратегией |
| Swap | Обмен Token A и Token B через Raydium |
| Quote | Предварительный расчёт результата обмена |
| Slippage Protection | Ограничение допустимого проскальзывания |
| Open Position | Открытие концентрированной LP-позиции |
| Collect Fees | Сбор накопленных торговых комиссий |
| Close Position | Закрытие позиции и возврат ликвидности |
| Reverse Swap | Обратный обмен Token B в Token A |
| Sync Vault | Синхронизация внутреннего учёта |
| Strategy Status | Контроль состояния стратегии |

## Пользовательский интерфейс

Интерфейс Liquidity Vault выполнен в современной
тёмной стилистике, вдохновлённой Web3-кошельками.

Основные принципы дизайна:

- Минималистичная визуальная система.
- Отдельные страницы для финансовых операций.
- Фиксированная боковая навигация на компьютерах.
- Нижняя навигация на мобильных устройствах.
- Разделение пользовательских и административных функций.
- Отображение реальных данных Solana Devnet.
- Подтверждение финансовых операций через Phantom.

Интерфейс адаптирован для компьютеров,
планшетов и мобильных устройств.

## Демонстрация интерфейса

### Главная страница

Обзор хранилища, состояния стратегии и активов пользователя.

<div align="center">
  <img src="docs/screenshots/home.png" width="100%" alt="Главная страница Liquidity Vault"/>
</div>

### Пользовательские операции

| Депозит | Вывод средств |
|---|---|
| ![Deposit](docs/screenshots/deposit.png) | ![Withdraw](docs/screenshots/withdraw.png) |

### Управление ликвидностью

| Обмен токенов | CLMM-позиция |
|---|---|
| ![Swap](docs/screenshots/swap.png) | ![Position](docs/screenshots/liquidity-position.png) |

### Административная панель

Централизованный интерфейс управления стратегией Vault.

<div align="center">
  <img src="docs/screenshots/admin-center.png" width="100%" alt="Admin Center"/>
</div>

---

## Архитектура системы

```mermaid
flowchart TD
    U["Пользователь"]
    A["Администратор"]
    W["Phantom Wallet"]
    F["React + TypeScript"]
    R["Solana RPC"]
    V["Anchor Vault Program"]
    S["Vault State"]
    P["Strategy State"]
    T["SPL Token Accounts"]
    M["Share Mint"]
    C["Raydium CLMM"]
    L["Liquidity Position NFT"]

    U --> W
    A --> W
    W <--> F
    F <--> R
    R <--> V

    V --> S
    V --> P
    V --> T
    V --> M
    V -->|CPI| C
    C --> L
```

### Уровни архитектуры

| Уровень | Назначение |
|---|---|
| Presentation Layer | Веб-интерфейс пользователя и администратора |
| Wallet Layer | Подключение Phantom и подписание транзакций |
| Application Layer | Расчёты, подготовка транзакций и обработка ошибок |
| Blockchain Layer | Смарт-контракт Anchor и состояние Vault |
| Liquidity Layer | Интеграция с Raydium CLMM |
| Storage Layer | PDA-аккаунты и SPL Token Accounts |

## Смарт-контракт

Смарт-контракт реализован на Rust
с использованием фреймворка Anchor.

Основные инструкции:

| Инструкция | Назначение |
|---|---|
| initialize_vault | Инициализация хранилища |
| create_user_card | Создание аккаунта пользователя |
| deposit | Внесение токенов и выпуск долей |
| withdraw | Погашение долей и вывод токенов |
| close_user_card | Закрытие пользовательского аккаунта |
| initialize_strategy | Инициализация стратегии |
| swap | Обмен токенов через Raydium |
| open_position | Открытие CLMM-позиции |
| collect_fees | Сбор комиссий |
| close_position | Закрытие CLMM-позиции |
| sync_vault | Восстановление актуального учёта |
| set_paused | Управление режимом паузы |

### Аккаунты и PDA

Для управления состоянием и активами используются
Program Derived Addresses.

| Аккаунт | Назначение |
|---|---|
| VaultState | Основное состояние хранилища |
| StrategyState | Состояние CLMM-стратегии |
| Vault Token A | Хранение основного актива |
| Vault Token B | Хранение второго актива |
| Share Mint | Выпуск токенов долей |
| User Card | Индивидуальное состояние пользователя |
| Position NFT | Представление позиции Raydium |

Активы хранилища находятся под управлением
PDA смарт-контракта, а не непосредственно
на личном кошельке администратора.

## Экономическая модель

Доля пользователя представляет его пропорциональное
участие в активах хранилища.

### Депозит

При ненулевом количестве существующих долей:

$$
Shares_{minted} =
\left\lfloor
\frac{Deposit \times TotalShares}{TotalTokens}
\right\rfloor
$$

При первоначальном депозите доли выпускаются
в соотношении 1:1.

### Вывод средств

$$
Tokens_{withdrawn} =
\left\lfloor
\frac{Shares_{burned} \times TotalTokens}{TotalShares}
\right\rfloor
$$

### Стоимость доли

$$
SharePrice = \frac{TotalTokens}{TotalShares}
$$

Стоимость доли может увеличиваться или уменьшаться
в зависимости от результатов стратегии.

Во время активной стратегии операции с долями
блокируются до возврата активов и синхронизации учёта.

Платформа не гарантирует доходность.

## Жизненный цикл стратегии

```mermaid
flowchart TD
    A["Депозит Token A"]
    B["Выпуск долей Vault"]
    C["Swap A → B"]
    D["Открытие CLMM-позиции"]
    E["Торговые операции в пуле"]
    F["Сбор комиссий"]
    G["Закрытие позиции"]
    H["Обратный обмен B → A"]
    I["Синхронизация Vault"]
    J["Вывод средств"]

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I --> J
```

Стратегия использует фиксированный пул Raydium
с двумя тестовыми токенами.

Администратор определяет диапазон цен,
в котором предоставляется концентрированная
ликвидность.

После завершения стратегии активы возвращаются
в Vault, а внутренний учёт синхронизируется
с фактическим балансом.

## Технологический стек

### Blockchain

| Технология | Назначение |
|---|---|
| Solana | Блокчейн-платформа |
| Rust | Разработка смарт-контракта |
| Anchor 0.31.1 | Фреймворк Solana |
| SPL Token | Управление токенами и долями |
| Raydium CLMM | Концентрированная ликвидность |
| Raydium SDK V2 | Расчёты и взаимодействие с пулом |

### Frontend

| Технология | Назначение |
|---|---|
| React 19 | Пользовательский интерфейс |
| TypeScript | Типизация приложения |
| Vite 7 | Сборка и локальная разработка |
| Solana Web3.js | Взаимодействие с блокчейном |
| Phantom | Подключение кошелька |
| Lucide | Система иконок |
| CSS | Адаптивная визуальная система |

### Development

- Git и GitHub.
- Yarn Classic.
- Node.js.
- Solana CLI.
- Anchor CLI.
- ESLint.
- WSL / Ubuntu.

## Быстрый запуск

### Требования

- Node.js 20.19+ или 22.12+.
- Yarn Classic.
- Браузер с установленным Phantom.
- Доступ к Solana Devnet.
- Тестовые SOL для оплаты транзакций.
- Тестовые токены данного проекта.

### 1. Клонирование репозитория

```bash
git clone -b week15-demo https://github.com/feskyy/ITStartup_Solana.git

cd ITStartup_Solana
```

### 2. Установка зависимостей

```bash
yarn install --frozen-lockfile

cd app

yarn install --frozen-lockfile
```

### 3. Запуск приложения

```bash
yarn dev
```

Откройте в браузере:

**http://localhost:5173**

### 4. Подключение кошелька

1. Установите расширение Phantom.
2. Включите режим тестовых сетей.
3. Выберите Solana Devnet.
4. Нажмите Connect Wallet в приложении.
5. Подтвердите подключение.

Для выполнения депозита необходим именно
Token A данного проекта.

Тестовые SOL не заменяют Token A.
Получение тестовых токенов организуется
владельцем проекта.

Повторное развёртывание смарт-контракта
для демонстрации не требуется.

### Production Build

Из каталога `app`:

```bash
npm run build
```

Результат сборки сохраняется в каталоге `app/dist`.

Локальный сервер Vite использует RPC-прокси.
Production-сборка использует прямой RPC.

Работа публичного хостинга и доступность RPC
из production-окружения отдельно не проверялись.

## Развёртывание в Solana Devnet

| Параметр | Значение |
|---|---|
| Network | Solana Devnet |
| Commitment | Confirmed |
| Token Decimals | 6 |
| Anchor | 0.31.1 |
| Raydium SDK | 0.2.87-alpha |

### Program ID

```text
AQ1t23jJHzxzT1YR1n5ygPeamaEjg3kEYG7tyitDyapm
```

[Открыть программу в Solana Explorer](https://explorer.solana.com/address/AQ1t23jJHzxzT1YR1n5ygPeamaEjg3kEYG7tyitDyapm?cluster=devnet)

### Vault PDA

```text
8BhjDWjuCJ1XbMKssyjx59B53rufTZh99PQpHziDhZjG
```

[Открыть Vault в Solana Explorer](https://explorer.solana.com/address/8BhjDWjuCJ1XbMKssyjx59B53rufTZh99PQpHziDhZjG?cluster=devnet)

### Raydium CLMM Pool

```text
4tAPx2mdfGQCWmx3EV4qCkbWK52PbzWVNFpxLkfs25nP
```

[Открыть пул в Solana Explorer](https://explorer.solana.com/address/4tAPx2mdfGQCWmx3EV4qCkbWK52PbzWVNFpxLkfs25nP?cluster=devnet)

### Token A

```text
CCRTcoXihFnKNXepJk2eCA87qJNz8HWSgVMV19ctT1r
```

### Token B

```text
A2dsMy371WJkZyuVBWUg9BscPz9SRcDG8f77C5YUDXX5
```

### Share Mint

```text
4xKsKBMZs1xGe8bhhX8Wx3rSWHsBL3W7kM6QAZDnVUji
```

Полная конфигурация тестовых токенов и пула:
[week11-addresses.json](week11-addresses.json).

## Тестирование и подтверждение работы

Основные операции платформы проверены
реальными транзакциями в Solana Devnet.

30 ноября 2026 года проведена первая
функциональная репетиция полного цикла стратегии.

| Показатель | Результат |
|---|---:|
| Транзакции через веб-интерфейс | 8 |
| Независимые обмены в Raydium | 4 |
| Всего транзакций | 12 |
| Функциональные этапы | 11 из 11 |
| Сбор комиссий | Выполнен |
| Закрытие LP-позиции | Выполнено |
| Синхронизация Vault | Выполнена |

### Подтверждённые транзакции

| Операция | Solana Explorer |
|---|---|
| Deposit | [Транзакция](https://explorer.solana.com/tx/4JGCDmpN5SwbhSte5TpiL2xiFCSxbSvFg3QuEMkERatnjS64u11TcZQAecbEn6DGwVk8R5sXaSVs35VcgbkcUXiw?cluster=devnet) |
| Swap | [Транзакция](https://explorer.solana.com/tx/43puFDFgAhxQqwunXD5GJHGveVXdK8VY1B2FAQCsCKYyQf4Ya7FtLBwmK5oEheoic2GoYQe43qSXXHrc3z1Yz3WJ?cluster=devnet) |
| Open Position | [Транзакция](https://explorer.solana.com/tx/4CNj7ZW56TdG7b7EJbk7ZmpZGLkWnP8f6JsHp4XM1xDShpmZahHdXdQbhmUzYCZe3tfqCha37559ydLP1f7o5FFb?cluster=devnet) |
| Collect Fees | [Транзакция](https://explorer.solana.com/tx/v1LhT8zmGhKYW9rrBmM1GtkmFX8m74Af34YNenn5haXYh1hbPDB2sCnAAQqTzniR9hzerhhwQjiQKeLWXHDXDT6?cluster=devnet) |
| Close Position | [Транзакция](https://explorer.solana.com/tx/51Nq5j3shHaRUtPWBaQqpREWB3aEmSLkocMyXcVhaHe5kj7gWwqC2MYTgLGz59LhRMRLsSkyHF4dSapmpYWjhPMn?cluster=devnet) |
| Reverse Swap | [Транзакция](https://explorer.solana.com/tx/2Qye3zVCJ6yhLFcn7XHLej5AMsgaGeNNPLVBynpF1r8WFNB5hY7cXa9yxA9afd99BEiAs8sncvEXnFLcyTGegmjJ?cluster=devnet) |
| Sync Vault | [Транзакция](https://explorer.solana.com/tx/5hyC9tmeycVhwjMLxmwuSZ9HJZ66MrUi469QkNxgHcG9jrqJjpHXjpmEQ4b152J37cvMCeYh3wgeksiTE9UTxVLj?cluster=devnet) |
| Withdraw | [Транзакция](https://explorer.solana.com/tx/319m4EdcyUQRcX4LS54eNibAeAZ96tkX6qcLUGpYWVZPFutcYjfUwfvwTVCMY2XK2up2xYHNpe4E3y14dGFLnvuM?cluster=devnet) |

### Финансовый результат тестовой стратегии

| Показатель | Значение |
|---|---:|
| Активы перед стратегией | 114.859496 Token A |
| Активы после стратегии | 114.810197 Token A |
| Собранные комиссии Token A | 0.000326 |
| Собранные комиссии Token B | 0.000326 |
| Итоговый PnL | -0.049299 Token A |
| ROI | -0.04292% |

Результат стратегии отрицательный.
Торговые комиссии не компенсировали совокупные
потери тестового цикла.

Комиссии сети Solana в расчёт PnL не включены.

### Итоговое состояние Vault

Снимок после завершения первой репетиции:

| Параметр | Значение |
|---|---:|
| Token A | 109.819693 |
| Token B | 0 |
| Total Shares | 110.028642 |
| inMarket | false |
| needsSync | false |
| paused | false |

Это исторический снимок состояния,
а не текущие данные в реальном времени.

Полные результаты:
[week15-results.json](week15-results.json).

После репетиции выполнен редизайн интерфейса.
Production Build обновлённой версии проходит успешно.
Повторный полный транзакционный цикл после
редизайна пока не выполнен.

## Безопасность

В проекте реализованы следующие механизмы:

- Управление активами через PDA.
- Проверка полномочий администратора.
- Подписание пользовательских операций через Phantom.
- Проверка PDA seeds и bump.
- Контроль минимального результата обмена.
- Защита от недопустимого проскальзывания.
- Блокировка операций с долями во время стратегии.
- Синхронизация учёта после возврата активов.
- Проверка состояния Vault перед операциями.
- Исключение файлов кошельков из Git.

Приватные ключи и seed-фразы не должны
храниться в исходном коде или репозитории.

## Ограничения

Liquidity Vault является учебным функциональным MVP.

Текущая реализация имеет следующие ограничения:

- Работа только в Solana Devnet.
- Фиксированный набор тестовых токенов.
- Фиксированный пул Raydium.
- Управление стратегией администратором.
- Отсутствие автоматической ребалансировки.
- Отсутствие полноценного независимого аудита безопасности.
- Отсутствие гарантированной доходности.
- Отсутствие проверенного публичного production-хостинга.
- Использование ручных CPI-адаптеров Raydium.
- Свободные балансы Vault не включают активы
  внутри открытой LP-позиции.
- Цена доли недоступна при заблокированном учёте.
- Шесть известных ошибок ESLint, связанных
  с типизацией существующих SDK-адаптеров.

Не использовать приложение для управления
реальными средствами в Solana Mainnet.

## Структура проекта

```text
ITStartup_Solana/
├── app/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   └── types/
│   └── README.md
├── programs/
│   └── simple_vault/
├── scripts/
├── tests/
├── docs/
│   ├── assets/
│   │   └── logo.svg
│   ├── screenshots/
│   └── DEVELOPMENT_REPORT.md
├── Anchor.toml
├── Cargo.toml
├── package.json
├── week11-addresses.json
├── week12-results.json
├── week13-results.json
├── week14-results.json
├── week15-results.json
└── README.md
```

## История разработки

| Этап | Результат |
|---|---|
| Week 8 | Основная архитектура Vault |
| Week 9 | Депозит и выпуск долей |
| Week 10 | Вывод активов |
| Week 11 | Тестовые токены и Raydium CLMM |
| Week 12 | Интеграция Swap |
| Week 13 | Управление CLMM-позициями |
| Week 14 | Веб-приложение и Phantom |
| Week 15 | Редизайн, тестирование и подготовка защиты |

## Дальнейшее развитие

- [x] Смарт-контракт Vault.
- [x] Депозит и вывод активов.
- [x] Выпуск и погашение долей.
- [x] Интеграция Raydium CLMM.
- [x] Открытие и закрытие LP-позиций.
- [x] Сбор торговых комиссий.
- [x] Интеграция Phantom Wallet.
- [x] Адаптивный пользовательский интерфейс.
- [x] Отдельный Admin Center.
- [ ] Автоматическая ребалансировка.
- [ ] Поддержка нескольких пулов.
- [ ] Расширенная аналитика доходности.
- [ ] Индексация истории транзакций.
- [ ] Независимый аудит безопасности.
- [ ] Публичное развёртывание приложения.
- [ ] Подготовка к Mainnet.

## Документация

| Документ | Содержание |
|---|---|
| [Технический отчёт](docs/DEVELOPMENT_REPORT.md) | Полная история разработки до Week 14 |
| [Frontend Documentation](app/README.md) | Запуск и использование веб-приложения |
| [Week 11](week11-addresses.json) | Конфигурация токенов и пула |
| [Week 12](week12-results.json) | Результаты обменов |
| [Week 13](week13-results.json) | Результаты управления позициями |
| [Week 14](week14-results.json) | Тестирование веб-интерфейса |
| [Week 15](week15-results.json) | Результаты функциональной репетиции |

## Автор

Проект разработан в рамках университетского
курса по технологии блокчейн Solana.

Репозиторий:
[feskyy/ITStartup_Solana](https://github.com/feskyy/ITStartup_Solana)

---

<div align="center">

<img src="docs/assets/logo.svg" width="45" alt="Liquidity Vault"/>

**Liquidity Vault**

Управление ликвидностью в экосистеме Solana.

**Built on Solana · Powered by Raydium**

</div>
