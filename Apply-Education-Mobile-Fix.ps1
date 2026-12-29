$ErrorActionPreference = "Stop"

$cssPath = Join-Path (Get-Location) "src/pages/HomePage.module.css"

if (-not (Test-Path -LiteralPath $cssPath)) {
    throw "Could not find src/pages/HomePage.module.css. Run this script from the megat-portfolio project root."
}

$css = Get-Content -LiteralPath $cssPath -Raw
$marker = "/* EDUCATION MOBILE OVERLAP FIX */"

if ($css.Contains($marker)) {
    Write-Host "Education mobile fix is already present. No changes made." -ForegroundColor Yellow
    exit 0
}

$fix = @"

/* EDUCATION MOBILE OVERLAP FIX */
@media (max-width: 720px) {
  .educationCard {
    min-height: auto;
  }

  .educationCard h3,
  .educationCard p {
    max-width: 100%;
  }

  .educationResult {
    position: static;
    display: flex;
    justify-content: flex-end;
    margin-top: 14px;
  }
}
"@

Add-Content -LiteralPath $cssPath -Value $fix -Encoding utf8
Write-Host "Education mobile layout fix applied." -ForegroundColor Green
Write-Host "The CGPA result will now appear below the university name on mobile screens."
