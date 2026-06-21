$body = @{ 
    name = 'CI Test'
    email = 'ci-test@example.com'
    password = 'Test@123'
    phone = '+1000000000'
    address = 'CI Lab'
}
$json = $body | ConvertTo-Json

Write-Output "---- Register ----"
try {
    $resp = Invoke-WebRequest -Uri 'http://localhost:8080/api/auth/register' -Method Post -Body $json -ContentType 'application/json' -UseBasicParsing -ErrorAction SilentlyContinue
    if ($resp -and $resp.Content) { $resp.Content | Write-Output } else { Write-Output 'register-no-content' }
} catch {
    Write-Output 'register-failed'
    $e = $_.Exception
    if ($e.Response -ne $null) {
        $sr = New-Object System.IO.StreamReader($e.Response.GetResponseStream())
        $sr.ReadToEnd() | Write-Output
    } else {
        $_ | Format-List -Force
    }
    exit 1
}

Write-Output "---- Login ----"
$login = @{ email = $body.email; password = $body.password } | ConvertTo-Json
try {
    $lresp = Invoke-WebRequest -Uri 'http://localhost:8080/api/auth/login' -Method Post -Body $login -ContentType 'application/json' -UseBasicParsing -ErrorAction SilentlyContinue
    if ($lresp -and $lresp.Content) { $lresp.Content | Write-Output } else { Write-Output 'login-no-content' }
} catch {
    Write-Output 'login-failed'
    $_ | Format-List -Force
    exit 1
}

$token = $null
try {
    $jsonLogin = $lresp.Content | ConvertFrom-Json
    $token = $jsonLogin.data.token
} catch {
    Write-Output 'could-not-parse-login-token'
}
Write-Output "---- Categories (public) ----"
try {
    $cats = Invoke-RestMethod -Uri 'http://localhost:8080/api/categories' -Method Get
    $cats | ConvertTo-Json -Depth 5 | Write-Output
} catch {
    Write-Output 'categories-failed'
    $_ | Format-List -Force
}

Write-Output "---- Vehicles (public) ----"
try {
    $vehicles = Invoke-RestMethod -Uri 'http://localhost:8080/api/vehicles' -Method Get
    $vehicles | ConvertTo-Json -Depth 5 | Write-Output
} catch {
    Write-Output 'vehicles-failed'
    $_ | Format-List -Force
}

Write-Output "---- Smoke tests completed ----"
