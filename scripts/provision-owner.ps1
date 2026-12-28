# Run interactively from the project root. No password is passed on the command line.
$ErrorActionPreference = 'Stop'
$email = Read-Host 'Owner email'
$hostname = Read-Host 'Enter the exact Neon development hostname from the dashboard to confirm the target'
$first = Read-Host 'New owner password (12 to 128 characters)' -AsSecureString
$second = Read-Host 'Confirm password' -AsSecureString
try {
    $password = [System.Net.NetworkCredential]::new('', $first).Password
    if ($password -cne [System.Net.NetworkCredential]::new('', $second).Password) {
        throw 'Passwords do not match.'
    }
    $OutputEncoding = [System.Text.UTF8Encoding]::new($false)
    @{ email = $email; hostname = $hostname; password = $password } |
        ConvertTo-Json -Compress | node "$PSScriptRoot/provision-owner.mjs"
    if ($LASTEXITCODE -ne 0) { throw 'Owner setup did not complete.' }
} finally {
    $password = $null
    $first.Dispose()
    $second.Dispose()
}
