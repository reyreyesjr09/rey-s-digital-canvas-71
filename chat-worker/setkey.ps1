# Stores the Gemini key from your clipboard as the Worker secret GEMINI_API_KEY.
# Copy the key from Google AI Studio first, then run:  npm run setkey
# The key is never printed in full (only its first 3 characters and length). The clipboard is cleared afterward.
$k = Get-Clipboard -Raw
if ($null -eq $k -or $k.Trim().Length -eq 0) {
  Write-Host "Clipboard is empty. Copy your Gemini key first, then run this again." -ForegroundColor Yellow
  exit 1
}
$k = $k.Trim()
$shape = "starts with '" + $k.Substring(0, [Math]::Min(3, $k.Length)) + "', length " + $k.Length
if ($k -notmatch '^[A-Za-z0-9._-]{20,200}$') {
  Write-Host "The clipboard does not look like an API key ($shape)." -ForegroundColor Yellow
  Write-Host "A key is one line of letters, numbers, dots, dashes or underscores, with no spaces." -ForegroundColor Yellow
  Write-Host "Copy the key again from AI Studio, then run this again." -ForegroundColor Yellow
  exit 1
}
Write-Host "Key found ($shape). Uploading to Cloudflare..." -ForegroundColor Green
$k | npx wrangler secret put GEMINI_API_KEY
Set-Clipboard -Value $null
Write-Host "Done. Your clipboard has been cleared." -ForegroundColor Green
