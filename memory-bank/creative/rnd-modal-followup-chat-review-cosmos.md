# R&D: modal follow-up chat/review + Cosmos coverage

## Problem

Нужно стабилизировать проверку modal UX и contracts после расширения modal family, включая chat/review flows и input semantics.

## Options

### 1) Проверять только через ручной runtime flow в приложении

**Плюсы:**
- Проверка “как у пользователя”.

**Минусы:**
- Долго, трудно повторять, сложно локализовать источник регрессии.

### 2) Cosmos fixtures + fixture tests как основной regression baseline (chosen)

**Плюсы:**
- Быстрый и детерминированный smoke-check.
- Четкая матрица состояний (empty/loading/error/custom).
- Легко ревьюить визуальные изменения.

**Минусы:**
- Нужно поддерживать fixtures и тесты в актуальном состоянии.

### 3) Только интеграционные тесты без fixtures

**Плюсы:**
- Меньше fixture-файлов.

**Минусы:**
- Сложнее visual QA, хуже для дизайнерского контроля.

## Evaluation Criteria

- Скорость повторной проверки.
- Надежность (CI/offline).
- Прозрачность для ревью UI.
- Стоимость поддержки.

## Comparison Summary

- Option 1 полезен как финальный manual step, но не масштабируется как primary.
- Option 3 полезен для callback chain, но не заменяет visual matrix.
- Option 2 дает лучший баланс и уже встроен в текущие процессы.

## Recommendation

Принять **Option 2** как базовый режим:

- каждый modal получает fixture matrix;
- каждый fixture bundle получает minimal fixture tests;
- интеграционные тесты добавляются для ключевых callback chains.

## Trade-offs Accepted

- Принимаем рост количества тестовых/fixture файлов.
- Принимаем необходимость отдельного агрегированного smoke-runner для удобного запуска.

## Implementation Notes

- Для стабильности тестов избегать broad barrel imports в test-runtime зонах.
- Для `TextInput`-счетчиков вводить explicit test “placeholder not counted”.
- В fixtures по возможности избегать внешних URL-картинок (перевести на локальные mock assets).
