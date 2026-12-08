
$root = $PSScriptRoot

$services = @(
    @{
        Name = "Backend"
        Folder = "backend"
        Command = "node server.js"
    },
    @{
        Name = "Python ML"
        Folder = "ml-service"
        Command = "py app.py"
    },
    @{
        Name = "React"
        Folder = "frontend"
        Command = "npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort"
    }
)

foreach ($service in $services) {
    $folder = Join-Path $root $service.Folder

    Start-Process -FilePath "cmd.exe" `
        -WorkingDirectory $folder `
        -ArgumentList "/k", $service.Command
}

Write-Host "Waiting for Flavour Mind AI Dashboard..."

$ready = $false

for ($i = 0; $i -lt 40; $i++) {
    try {
        $response = Invoke-WebRequest `
            -Uri "http://127.0.0.1:5173/" `
            -UseBasicParsing `
            -TimeoutSec 2

        if ($response.StatusCode -eq 200) {
            $ready = $true
            break
        }
    }
    catch {
        Start-Sleep -Seconds 2
    }
}

if ($ready) {
    Start-Process "http://127.0.0.1:5173/dashboard"
}
else {
    Write-Host "Dashboard not ready. Check server windows."
}
