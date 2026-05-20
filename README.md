# 🚀 AI Project Starter Template

Базовый шаблон для начала новых проектов с интегрированной адаптивной системой AI-промптов и лучшими практиками разработки.

**Поддерживаемые IDE:** Cursor, Windsurf, Antigravity, Claude Desktop, VS Code (Cline/Roo-Cline), Kilocode, Codex

## 📋 Что включено

### 1. Адаптивная система AI-промптов

- **6-шаговый фреймворк** для интеллектуальной обработки запросов
- **3 режима мышления**: Fast, Deliberate, Creative
- **Автоматическое определение** сложности задач
- **Интеграция с MCP** (Model Context Protocol)

### 2. Конфигурации

- **MCP Context7** - полная конфигурация с 7 инструментами
- **Sequential Thinking** - настройки последовательного мышления
- **MCP Server** - готовая конфигурация сервера
- **Test Scenarios** - тестовые сценарии для проверки

### 3. Тестовые скрипты

- `test-mcp-server.js` - проверка MCP Context7
- `test-parallel-search.js` - проверка Parallel Search интеграции

## 📁 Структура проекта

```
prj/
├── .cursor/                         # Cursor IDE правила
│   └── rules/
│       ├── karpathy-guidelines.mdc
│       └── adaptive-ai-system.mdc
├── .windsurf/                       # Windsurf IDE правила
│   └── rules/
│       ├── karpathy-guidelines.md
│       └── adaptive-ai-system.md
├── .antigravity/                    # Antigravity IDE правила
│   └── rules/
│       ├── karpathy-guidelines.md
│       └── adaptive-ai-system.md
├── .vscode/                         # VS Code / Cline настройки
│   └── settings.json               # Конфигурация Cline
├── .kilocode/                       # Kilocode IDE правила
│   └── rules/
│       ├── karpathy-guidelines.md
│       └── adaptive-ai-system.md
├── .codex/                          # Codex IDE правила
│   └── rules/
│       ├── karpathy-guidelines.md
│       └── adaptive-ai-system.md
├── CLAUDE.md                        # Karpathy Guidelines для Claude
├── ADAPTIVE-AI.md                   # Adaptive AI System для Claude
├── adaptive-ai-prompt-system.md    # Полная документация системы (1244 строки)
├── README.md                        # Этот файл
├── .gitignore                       # Git ignore правила
├── config/                          # Конфигурационные файлы
│   ├── mcp-context7.json           # Конфигурация MCP Context7
│   ├── sequential-thinking.json    # Конфигурация Sequential Thinking
│   ├── mcp-server-config.json      # Конфигурация MCP сервера
│   ├── test-scenarios.json         # Тестовые сценарии
│   ├── validation-report.md        # Отчет о валидации
│   └── README.md                   # Документация конфигураций
├── test-mcp-server.js              # Тест MCP сервера
└── test-parallel-search.js         # Тест Parallel Search
```

## 🎯 Как использовать этот шаблон

### ⚠️ ВАЖНО: Удалять папки НЕ нужно!

**Все конфигурационные папки (.cursor, .windsurf, .vscode и т.д.) должны оставаться в проекте.**

Каждая IDE автоматически использует только свою папку и игнорирует остальные:

- **Cursor** читает только `.cursor/rules/`
- **Windsurf** читает только `.windsurf/rules/`
- **VS Code** читает только `.vscode/settings.json`
- **Claude Desktop** читает только `CLAUDE.md` и `ADAPTIVE-AI.md`
- И так далее для каждой IDE

**Преимущества такого подхода:**

- ✅ Можно переключаться между IDE без настройки
- ✅ Команда может использовать разные IDE
- ✅ Все правила синхронизированы
- ✅ Не нужно ничего настраивать при клонировании

### Вариант 1: Использование как есть (рекомендуется)

```bash
# Клонируйте или скопируйте проект
git clone https://github.com/amatjkay/adaptive-ai-starter.git my-project
cd my-project

# Откройте в любой IDE - правила применятся автоматически
# Cursor, Windsurf, VS Code, Claude Desktop - все работает из коробки!
```

### Вариант 2: Копирование для нового проекта

```bash
# Скопируйте всю директорию
cp -r c:/dev/projects/prj c:/dev/projects/my-new-project

# Перейдите в новый проект
cd c:/dev/projects/my-new-project

# Инициализируйте git (если нужно)
git init
git add .
git commit -m "Initial commit from AI Project Starter Template"
```

### Вариант 3: Выборочное копирование (если нужна только одна IDE)

**Только если вы уверены, что будете использовать только одну IDE:**

```bash
# Для Cursor
cp -r .cursor/ CLAUDE.md ADAPTIVE-AI.md config/ my-project/

# Для Windsurf
cp -r .windsurf/ CLAUDE.md ADAPTIVE-AI.md config/ my-project/

# Для VS Code / Cline
cp -r .vscode/ CLAUDE.md ADAPTIVE-AI.md config/ my-project/

# Для Claude Desktop
cp CLAUDE.md ADAPTIVE-AI.md config/ my-project/
```

**Но лучше скопировать все папки - они не мешают и весят мало!**

## 🧠 Адаптивная система AI-промптов

### Шесть шагов системы:

1. **Анализ запроса** (внутренний)
    - Определение цели, контекста, сложности
    - Классификация типа задачи

2. **Решение об уточнениях**
    - Задает вопросы только когда критично
    - Максимум 4 вопроса за раз

3. **Адаптивное мышление**
    - Fast Thinking для простых задач
    - Deliberate Thinking для сложных
    - Creative Thinking для творческих

4. **Работа с предположениями**
    - Явное указание предположений
    - Никогда не выдумывает факты

5. **Правила вывода**
    - Структура зависит от сложности
    - Минимальные изменения для простых задач

6. **Проверка качества**
    - Валидация перед отправкой
    - Соответствие требованиям

### Режимы мышления:

| Режим                   | Для чего                     | Шаги       | Показывает рассуждения |
| ----------------------- | ---------------------------- | ---------- | ---------------------- |
| **Fast Thinking**       | Простые/фактические задачи   | 1, 2, 5, 6 | Нет                    |
| **Deliberate Thinking** | Сложные/аналитические задачи | Все 6      | Да                     |
| **Creative Thinking**   | Творческие задачи            | 1, 2, 5, 6 | Нет                    |

## 🔧 Настройка MCP сервера

### Для Claude Desktop

Скопируйте конфигурацию в настройки Claude Desktop:

**Windows:** `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
    "mcpServers": {
        "context7-adaptive-ai": {
            "command": "npx",
            "args": ["-y", "@modelcontextprotocol/server-fetch"],
            "env": {
                "MCP_SERVER_NAME": "context7-adaptive-ai",
                "MCP_SERVER_VERSION": "1.0.0"
            }
        }
    }
}
```

### Для VS Code (Cline/Roo-Cline)

Конфигурация уже включена в `.vscode/settings.json`:

```json
{
    "cline.customInstructions": [
        {
            "name": "Karpathy Guidelines",
            "path": "${workspaceFolder}/CLAUDE.md",
            "enabled": true
        },
        {
            "name": "Adaptive AI System",
            "path": "${workspaceFolder}/ADAPTIVE-AI.md",
            "enabled": true
        }
    ],
    "cline.mcpServers": {
        "context7-adaptive-ai": {
            "command": "npx",
            "args": ["-y", "@modelcontextprotocol/server-fetch"],
            "env": {
                "MCP_SERVER_NAME": "context7-adaptive-ai",
                "MCP_SERVER_VERSION": "1.0.0"
            }
        }
    }
}
```

**Как использовать:**

1. Откройте проект в VS Code
2. Установите расширение [Cline](https://marketplace.visualstudio.com/items?itemName=saoudrizwan.claude-dev) или [Roo-Cline](https://marketplace.visualstudio.com/items?itemName=RooVeterinaryInc.roo-cline)
3. Настройки применятся автоматически
4. Правила из `CLAUDE.md` и `ADAPTIVE-AI.md` будут активны

## 🧪 Тестирование

### Проверка MCP Context7

```bash
node test-mcp-server.js
```

Проверяет:

- ✅ Окружение (Node.js 18+)
- ✅ Наличие конфигурационных файлов
- ✅ Валидность JSON
- ✅ Структуру конфигураций
- ✅ Документацию

### Проверка Parallel Search

```bash
node test-parallel-search.js
```

Проверяет:

- ✅ Конфигурацию MCP серверов
- ✅ Доступность Parallel Search API
- ✅ Интеграцию компонентов

## 📚 Документация

### Основные файлы:

- **`adaptive-ai-prompt-system.md`** - полная документация системы (1244 строки)
    - Введение и принципы
    - 6 шагов системы
    - Типология задач
    - Практические рекомендации
    - Справочный раздел

- **`config/README.md`** - документация конфигураций (607 строк)
    - Описание всех конфигурационных файлов
    - Инструкции по установке
    - Примеры использования
    - Настройка параметров

- **`INTEGRATION-SUMMARY.md`** - отчет об интеграции
    - Статистика изменений
    - Созданные компоненты
    - Следующие шаги

## 🎓 Примеры использования

### Пример 1: Простой вопрос

```
Вопрос: "Сколько байт в килобайте?"
Режим: Fast Thinking
Ответ: "1 килобайт = 1024 байта"
```

### Пример 2: Сложная задача

```
Вопрос: "Как спроектировать масштабируемую архитектуру?"
Режим: Deliberate Thinking
Ответ: [Детальный анализ с архитектурой, компонентами,
        стратегиями масштабирования, примерами кода]
```

### Пример 3: Требуется уточнение

```
Вопрос: "Как улучшить производительность?"
Система задает 3-4 уточняющих вопроса о стеке,
проблемах и масштабе, затем дает детальные рекомендации
```

## 🔑 Ключевые принципы

### Адаптивность

- Подход зависит от сложности задачи
- Автоматическое определение режима мышления

### Избирательность

- Вопросы только когда критично необходимо
- Разумные предположения из контекста

### Эффективность

- Экономия времени на простых задачах
- Глубокий анализ сложных проблем

## 🛠️ Кастомизация

### Изменение параметров

**mcp-context7.json:**

```json
{
    "question_rules": {
        "max_questions": 4 // Измените максимум вопросов
    },
    "response_depth": {
        "simple": "minimal",
        "moderate": "balanced",
        "complex": "detailed"
    }
}
```

**sequential-thinking.json:**

```json
{
    "thinking_process": {
        "adaptive_depth": true,
        "show_reasoning": "conditional" // always/conditional/never
    }
}
```

## 📊 Метрики качества

Система работает правильно если:

- ✅ Точные ответы без лишних вопросов для простых задач
- ✅ Детальный анализ с уточнениями для сложных задач
- ✅ Автоматическое определение сложности
- ✅ Соответствие глубины ответа сложности задачи

## 🤝 Интеграция с другими системами

Эта система совместима с:

- **Karpathy Guidelines** - принципы качественного кода
- **Claude Code** - через MCP интеграцию
- **Cursor IDE** - через .cursor/rules
- **VS Code** - через Cline/Roo-Cline

## ❓ FAQ (Часто задаваемые вопросы)

### Нужно ли удалять папки других IDE?

**НЕТ!** Все папки должны оставаться в проекте.

Каждая IDE использует только свою конфигурацию и игнорирует остальные. Это позволяет:

- Переключаться между IDE без настройки
- Работать в команде с разными IDE
- Клонировать проект и сразу начать работу

**Размер всех конфигураций:** ~50 KB (меньше одной картинки)

### Какую IDE выбрать?

Все IDE поддерживают одинаковые правила. Выбирайте по предпочтениям:

- **Cursor** - самая популярная, отличная интеграция с AI
- **Windsurf** - быстрая, легковесная
- **VS Code + Cline** - если уже используете VS Code
- **Claude Desktop** - для работы напрямую с Claude
- **Antigravity, Kilocode, Codex** - альтернативы с похожим функционалом

### Как проверить, что правила работают?

1. Откройте проект в вашей IDE
2. Задайте AI вопрос: "Какие правила у тебя активны?"
3. AI должен упомянуть Karpathy Guidelines и Adaptive AI System

### Можно ли изменить правила?

Да! Отредактируйте файлы в соответствующей папке:

- Cursor: `.cursor/rules/*.mdc`
- Windsurf: `.windsurf/rules/*.md`
- VS Code: `.vscode/settings.json`
- И т.д.

Изменения применятся автоматически при следующем запросе к AI.

### Работает ли это в существующих проектах?

Да! Просто скопируйте нужные папки в корень вашего проекта:

```bash
# Скопируйте все конфигурации
cp -r /path/to/adaptive-ai-starter/.cursor .
cp -r /path/to/adaptive-ai-starter/.windsurf .
cp -r /path/to/adaptive-ai-starter/.vscode .
cp /path/to/adaptive-ai-starter/CLAUDE.md .
cp /path/to/adaptive-ai-starter/ADAPTIVE-AI.md .
cp -r /path/to/adaptive-ai-starter/config .
```

### Что делать, если правила не применяются?

**Для Cursor:**

- Проверьте, что файлы в `.cursor/rules/` имеют расширение `.mdc`
- Убедитесь, что `alwaysApply: true` в начале файла

**Для Windsurf/Antigravity:**

- Файлы должны быть в `.windsurf/rules/` или `.antigravity/rules/`
- Расширение должно быть `.md`

**Для VS Code + Cline:**

- Убедитесь, что расширение Cline установлено
- Проверьте `.vscode/settings.json`

**Для Claude Desktop:**

- Файлы `CLAUDE.md` и `ADAPTIVE-AI.md` должны быть в корне проекта
- Claude автоматически читает их при открытии проекта

### Можно ли использовать только часть системы?

Да! Система модульная:

- Только Karpathy Guidelines - удалите `adaptive-ai-system.*` файлы
- Только Adaptive AI - удалите `karpathy-guidelines.*` файлы
- Без MCP - удалите папку `config/`

Но рекомендуется использовать все компоненты вместе для максимальной эффективности.

## 📝 Лицензия

MIT License - свободно используйте для любых проектов

## 🚀 Начало работы

1. **Скопируйте этот шаблон** для нового проекта
2. **Настройте MCP сервер** (если используете Claude/Cline)
3. **Запустите тесты** для проверки
4. **Начните разработку** с готовой инфраструктурой!

---

**Версия:** 1.0.0  
**Дата создания:** 2026-05-20  
**Основано на:** Адаптивная система AI-промптов + Karpathy Guidelines

**Готово к использованию!** 🎉

## 🎨 Поддержка IDE

Проект включает конфигурации для всех популярных AI-powered IDE:

| IDE                 | Конфигурация                  | Автоприменение                   | Формат   |
| ------------------- | ----------------------------- | -------------------------------- | -------- |
| **Cursor**          | `.cursor/rules/*.mdc`         | ✅ Да (alwaysApply: true)        | MDC      |
| **Windsurf**        | `.windsurf/rules/*.md`        | ✅ Да                            | Markdown |
| **Antigravity**     | `.antigravity/rules/*.md`     | ✅ Да                            | Markdown |
| **Claude Desktop**  | `CLAUDE.md`, `ADAPTIVE-AI.md` | ✅ Да (автоматически читает)     | Markdown |
| **VS Code (Cline)** | `.vscode/settings.json`       | ✅ Да (через customInstructions) | JSON     |
| **Kilocode**        | `.kilocode/rules/*.md`        | ✅ Да                            | Markdown |
| **Codex**           | `.codex/rules/*.md`           | ✅ Да                            | Markdown |
| **VS Code (Cline)** | `.vscode/settings.json`       | ✅ Да (через customInstructions) | JSON     |
| **Kilocode**        | `.kilocode/rules/*.md`        | ✅ Да                            | Markdown |

**Все правила включают:**

- ✅ Karpathy Guidelines (4 принципа)
- ✅ Adaptive AI System (6 шагов)
- ✅ Sequential Thinking (для сложных задач)
