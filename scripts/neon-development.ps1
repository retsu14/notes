param([Parameter(Mandatory)][string]$DevelopmentHost)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
[Windows.Forms.Application]::EnableVisualStyles()
$window = [Windows.Forms.Form]::new()
$window.Text = 'Notebook | Neon development setup'
$window.StartPosition = 'CenterScreen'
$window.ClientSize = [Drawing.Size]::new(545, 385)
$window.Font = [Drawing.Font]::new('Segoe UI',10)
$window.TopMost = $true
function Add-SetupField([string]$Label, [int]$Y, [bool]$Masked) {
    $caption = [Windows.Forms.Label]::new()
    $caption.SetBounds(20,$Y,505,23)
    $caption.Text = $Label
    $box = [Windows.Forms.TextBox]::new()
    $box.SetBounds(20,($Y+24),505,28)
    $box.UseSystemPasswordChar = $Masked
    $window.Controls.AddRange(@($caption,$box))
    return $box
}
$connection = Add-SetupField 'Rotated Neon development URL (pooled, SSL and channel binding)' 14 $true
$email = Add-SetupField 'Your sole admin email' 80 $false
$password = Add-SetupField 'Admin password (12 to 128 characters)' 146 $true
$confirm = Add-SetupField 'Confirm password' 212 $true
$notice = [Windows.Forms.Label]::new()
$notice.SetBounds(20,278,505,45)
$notice.Text = "Apply migrations and set up the owner on $DevelopmentHost"
$go = [Windows.Forms.Button]::new()
$go.SetBounds(305,332,220,36)
$go.Text = 'Set up and start Notebook'
$go.Add_Click({
    if ($password.Text.Length -lt 12 -or $password.Text.Length -gt 128 -or $password.Text -cne $confirm.Text) {
        $notice.Text = 'Check password length and confirmation.'
    } else { $window.DialogResult = [Windows.Forms.DialogResult]::OK }
})
$window.Controls.AddRange(@($notice,$go))
try {
    if ($window.ShowDialog() -eq [Windows.Forms.DialogResult]::OK) {
        $OutputEncoding = [Text.UTF8Encoding]::new($false)
        @{email=$email.Text;password=$password.Text;connection=$connection.Text} |
            ConvertTo-Json -Compress | node "$PSScriptRoot/neon-development.mjs" $DevelopmentHost
    }
} finally {
    $window.Dispose()
}
