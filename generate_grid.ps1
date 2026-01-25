
$ErrorActionPreference = "Stop"
$path = "c:\Users\fesst\OneDrive\Рабочий стол\ресурспаки\vehicles.html"
$outPath = "c:\Users\fesst\OneDrive\Рабочий стол\ресурспаки\grid_output.txt"

if (-not (Test-Path $path)) {
    Write-Error "File not found: $path"
}

$content = Get-Content $path -Raw
# Extract TRs, skipping header (first match)
$matches = [regex]::Matches($content, "(?s)<tr>(.*?)</tr>")

$gridHtml = '<div class="vehicles-grid-container">' + "`r`n"

$isHeader = $true
foreach ($match in $matches) {
    if ($isHeader) {
        $isHeader = $false
        continue
    }

    $tr = $match.Groups[1].Value

    # Extract Image
    $imgUrl = ""
    if ($tr -match 'src="([^"]+)"') {
        $imgUrl = $matches[0].Groups[1].Value
    }

    # Extract Real Name (vehicle-name) - use single quotes for regex string to avoid variable expansion
    $realName = "Unknown"
    if ($tr -match 'class="vehicle-name">([^<]+)</div>') {
        $realName = $matches[0].Groups[1].Value.Trim()
    }

    # Extract Game Name
    $gameName = "Unknown"
    if ($tr -match 'class="vehicle-game-name">([^<]+)</div>') {
        $gameName = $matches[0].Groups[1].Value.Trim()
    }

    # Extract ID
    $vehId = ""
    if ($tr -match 'class="vehicle-id">([^<]+)</span>') {
        $vehId = $matches[0].Groups[1].Value.Trim()
    }

    # Extract Shop
    $shopName = ""
    if ($tr -match 'class="vehicle-shop">([^<]+)</span>') {
        $shopName = $matches[0].Groups[1].Value.Trim()
    }

    # Build Image HTML
    $imageHtml = ""
    if ([string]::IsNullOrEmpty($imgUrl)) {
        $imageHtml = '<div class="vehicle-card-image-container" style="background: #14151a; display: flex; align-items: center; justify-content: center;"><span style="color: #333; font-size: 2rem;">🚗</span></div>'
    } else {
        $imageHtml = '<div class="vehicle-card-image-container"><img src="' + $imgUrl + '" class="vehicle-card-image" alt="' + $realName + '"></div>'
    }

    # Build Card using formatting to avoid messy quotes
    $card = '    <div class="vehicle-card">
        {0}
        <div class="vehicle-card-content">
            <h3 class="vehicle-card-title">{1}</h3>
            <div class="vehicle-card-id">ID: {2}</div>
            <div class="vehicle-tags">
                <span class="vehicle-tag model">{3}</span>
                <span class="vehicle-tag shop">{4}</span>
            </div>
            <div class="vehicle-card-footer">
                <span class="vehicle-price-info">Цена не указана в CSV</span>
            </div>
        </div>
    </div>' -f $imageHtml, $gameName, $vehId, $realName, $shopName

    $gridHtml += $card + "`r`n"
}

$gridHtml += '</div>'
Set-Content $outPath $gridHtml -Encoding UTF8
Write-Host "Done. Generated grid."
