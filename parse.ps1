$content = Get-Content .\brands_output.json -Encoding UTF8
$data = ConvertFrom-Json $content
$json = ConvertTo-Json $data -Depth 10
$json | Out-File .\parsed.json -Encoding UTF8
