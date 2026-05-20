# PowerShell скрипт для создания GitHub репозитория
# Использует GitHub CLI (gh) - должен быть установлен и авторизован

Write-Host "🚀 Создание GitHub репозитория adaptive-ai-starter" -ForegroundColor Cyan
Write-Host ""

# Проверка наличия GitHub CLI
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Host "❌ GitHub CLI не установлен!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Установите GitHub CLI:" -ForegroundColor Yellow
    Write-Host "  winget install GitHub.cli" -ForegroundColor White
    Write-Host "  или скачайте с https://cli.github.com/" -ForegroundColor White
    Write-Host ""
    Write-Host "После установки выполните:" -ForegroundColor Yellow
    Write-Host "  gh auth login" -ForegroundColor White
    exit 1
}

# Проверка авторизации
Write-Host "Проверка авторизации в GitHub..." -ForegroundColor Yellow
$authStatus = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Не авторизованы в GitHub!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Выполните:" -ForegroundColor Yellow
    Write-Host "  gh auth login" -ForegroundColor White
    exit 1
}

Write-Host "✅ Авторизация успешна" -ForegroundColor Green
Write-Host ""

# Создание репозитория
Write-Host "Создание репозитория..." -ForegroundColor Yellow
$repoName = "adaptive-ai-starter"
$description = "🚀 Universal AI Project Starter Template with Adaptive AI System, Karpathy Guidelines, and Sequential Thinking. Supports Cursor, Windsurf, Antigravity, Claude Desktop, and VS Code."

gh repo create $repoName `
    --public `
    --description $description `
    --source=. `
    --remote=origin `
    --push

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Репозиторий успешно создан!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🔗 Ссылка на репозиторий:" -ForegroundColor Cyan
    
    # Получаем username
    $username = gh api user --jq .login
    $repoUrl = "https://github.com/$username/$repoName"
    
    Write-Host "   $repoUrl" -ForegroundColor White
    Write-Host ""
    Write-Host "📝 Следующие шаги:" -ForegroundColor Yellow
    Write-Host "   1. Откройте репозиторий в браузере" -ForegroundColor White
    Write-Host "   2. Добавьте topics в настройках:" -ForegroundColor White
    Write-Host "      ai, template, cursor, windsurf, claude, karpathy-guidelines" -ForegroundColor Gray
    Write-Host "   3. Включите 'Template repository' в Settings" -ForegroundColor White
    Write-Host ""
    Write-Host "🎉 Готово!" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "❌ Ошибка при создании репозитория" -ForegroundColor Red
    Write-Host "Проверьте, что репозиторий с таким именем еще не существует" -ForegroundColor Yellow
}

# Made with Bob
