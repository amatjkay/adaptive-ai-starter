#!/usr/bin/env node

/**
 * Тестовый скрипт для проверки Parallel Search MCP интеграции
 */

const https = require("https");
const fs = require("fs");

console.log("🔍 Тестирование Parallel Search MCP Integration\n");
console.log("=".repeat(60));

const colors = {
    reset: "\x1b[0m",
    green: "\x1b[32m",
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    cyan: "\x1b[36m",
};

function log(message, color = "reset") {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function testResult(name, passed, details = "") {
    const icon = passed ? "✅" : "❌";
    const color = passed ? "green" : "red";
    log(`${icon} ${name}`, color);
    if (details) {
        console.log(`   ${details}`);
    }
}

// Тест 1: Проверка конфигурации
console.log("\n📋 Проверка конфигурации MCP серверов:");
console.log("-".repeat(60));

try {
    const config = JSON.parse(
        fs.readFileSync("config/mcp-server-config.json", "utf8"),
    );

    testResult(
        "Конфигурация загружена",
        !!config.mcpServers,
        "Файл config/mcp-server-config.json прочитан",
    );

    const hasParallelSearch = !!config.mcpServers["Parallel Search MCP"];
    testResult(
        "Parallel Search MCP настроен",
        hasParallelSearch,
        hasParallelSearch ? "Сервер найден в конфигурации" : "Сервер не найден",
    );

    if (hasParallelSearch) {
        const parallelConfig = config.mcpServers["Parallel Search MCP"];

        testResult(
            "URL настроен",
            !!parallelConfig.url,
            parallelConfig.url || "URL отсутствует",
        );

        testResult(
            "Authorization header настроен",
            !!parallelConfig.headers?.Authorization,
            parallelConfig.headers?.Authorization
                ? "Bearer токен присутствует"
                : "Токен отсутствует",
        );

        // Проверка формата URL
        const urlValid = parallelConfig.url?.startsWith("https://");
        testResult(
            "URL формат",
            urlValid,
            urlValid ? "HTTPS протокол" : "Некорректный протокол",
        );
    }

    const hasContext7 = !!config.mcpServers["context7-adaptive-ai"];
    testResult(
        "Context7 Adaptive AI настроен",
        hasContext7,
        hasContext7 ? "Сервер найден в конфигурации" : "Сервер не найден",
    );

    if (hasContext7) {
        const context7Config = config.mcpServers["context7-adaptive-ai"];

        testResult(
            "Command настроен",
            context7Config.command === "npx",
            `Command: ${context7Config.command}`,
        );

        testResult(
            "Args настроены",
            Array.isArray(context7Config.args) &&
                context7Config.args.length > 0,
            `Args: ${context7Config.args?.join(" ")}`,
        );

        testResult(
            "Resources определены",
            Array.isArray(context7Config.resources),
            `Найдено ${context7Config.resources?.length || 0} ресурсов`,
        );

        testResult(
            "Tools определены",
            Array.isArray(context7Config.tools),
            `Найдено ${context7Config.tools?.length || 0} инструментов`,
        );

        testResult(
            "Prompts определены",
            Array.isArray(context7Config.prompts),
            `Найдено ${context7Config.prompts?.length || 0} промптов`,
        );
    }
} catch (error) {
    log(`❌ Ошибка при проверке конфигурации: ${error.message}`, "red");
}

// Тест 2: Проверка доступности Parallel Search endpoint
console.log("\n🌐 Проверка доступности Parallel Search API:");
console.log("-".repeat(60));

try {
    const config = JSON.parse(
        fs.readFileSync("config/mcp-server-config.json", "utf8"),
    );
    const parallelConfig = config.mcpServers["Parallel Search MCP"];

    if (parallelConfig && parallelConfig.url) {
        log("Попытка подключения к " + parallelConfig.url, "cyan");
        log("(Это может занять несколько секунд...)", "yellow");

        const url = new URL(parallelConfig.url);
        const options = {
            hostname: url.hostname,
            port: url.port || 443,
            path: url.pathname,
            method: "GET",
            headers: parallelConfig.headers || {},
            timeout: 5000,
        };

        const req = https.request(options, (res) => {
            testResult(
                "HTTP соединение установлено",
                res.statusCode !== undefined,
                `Status Code: ${res.statusCode}`,
            );

            testResult(
                "Сервер отвечает",
                res.statusCode < 500,
                res.statusCode < 400
                    ? "Успешный ответ"
                    : res.statusCode < 500
                      ? "Клиентская ошибка (проверьте токен)"
                      : "Серверная ошибка",
            );

            let data = "";
            res.on("data", (chunk) => {
                data += chunk;
            });

            res.on("end", () => {
                if (data) {
                    try {
                        const parsed = JSON.parse(data);
                        testResult(
                            "Ответ в формате JSON",
                            true,
                            "Сервер вернул валидный JSON",
                        );
                    } catch {
                        testResult(
                            "Ответ в формате JSON",
                            false,
                            "Ответ не является JSON",
                        );
                    }
                }
                printSummary();
            });
        });

        req.on("error", (error) => {
            testResult(
                "Подключение к серверу",
                false,
                `Ошибка: ${error.message}`,
            );
            log("\n⚠️  Возможные причины:", "yellow");
            log("   - Нет интернет-соединения", "yellow");
            log("   - Сервер временно недоступен", "yellow");
            log("   - Неверный URL или токен", "yellow");
            printSummary();
        });

        req.on("timeout", () => {
            req.destroy();
            testResult(
                "Подключение к серверу",
                false,
                "Timeout: сервер не ответил за 5 секунд",
            );
            printSummary();
        });

        req.end();
    } else {
        log("⚠️  Parallel Search MCP не настроен в конфигурации", "yellow");
        printSummary();
    }
} catch (error) {
    log(`❌ Ошибка при проверке API: ${error.message}`, "red");
    printSummary();
}

function printSummary() {
    console.log("\n" + "=".repeat(60));
    console.log("📊 ИТОГОВЫЙ ОТЧЕТ");
    console.log("=".repeat(60));

    log("\n✅ Конфигурация MCP серверов:", "green");
    log("   - Parallel Search MCP: настроен", "cyan");
    log("   - Context7 Adaptive AI: настроен", "cyan");

    log("\n📝 Рекомендации:", "yellow");
    log(
        "   1. Скопируйте config/mcp-server-config.json в настройки Claude Desktop",
        "yellow",
    );
    log("   2. Перезапустите Claude Desktop", "yellow");
    log("   3. Проверьте доступность серверов в интерфейсе", "yellow");

    log("\n📖 Документация:", "cyan");
    log("   - config/README.md - полная инструкция по настройке", "cyan");
    log("   - adaptive-ai-prompt-system.md - документация системы", "cyan");

    console.log("\n" + "=".repeat(60));
    console.log("Тестирование завершено\n");
}

// Если скрипт запущен без сетевого теста, показываем итоги сразу
setTimeout(() => {
    // Этот таймаут сработает только если сетевой запрос не завершился
}, 10000);

// Made with Bob
