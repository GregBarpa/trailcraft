<#
.SYNOPSIS
    Une las partes del paquete de dependencias y comprueba su suma.

.DESCRIPTION
    Descarga todas las partes TrailCraft-deps.zip.partN y el archivo
    TrailCraft-deps.zip.sha256 en una misma carpeta. Al ejecutar este
    asistente, une las partes en orden, calcula el SHA-256 y lo compara si
    el archivo de suma está presente. También acepta que le pases una parte
    o su carpeta como argumento.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\unir-dependencias.ps1

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\unir-dependencias.ps1 -Dir "C:\Users\yo\Downloads"
#>
[CmdletBinding()]
param(
    [string]$Dir = "",
    [string]$Out = "",
    [switch]$Force
)

$ErrorActionPreference = "Stop"

if (-not $Dir) { $Dir = $PSScriptRoot }
if (Test-Path -LiteralPath $Dir -PathType Leaf) {
    $Dir = Split-Path -Parent $Dir
}
$Dir = (Resolve-Path -LiteralPath $Dir).Path

$partes = Get-ChildItem -LiteralPath $Dir -File -Filter "TrailCraft-deps.zip.part*" |
    Sort-Object { [int](($_.Name -split "\.part")[-1]) }

if (-not $partes) {
    throw "No se han encontrado las partes en $Dir. Descarga todas las partes en esa carpeta o arrastra una parte sobre unir-dependencias.bat."
}

for ($i = 0; $i -lt $partes.Count; $i++) {
    $esperada = $i + 1
    $actual = [int](($partes[$i].Name -split "\.part")[-1])
    if ($actual -ne $esperada) {
        throw "Falta la parte $esperada o están desordenadas."
    }
}

if (-not $Out) { $Out = Join-Path $Dir "TrailCraft-deps.zip" }
if ((Test-Path -LiteralPath $Out) -and -not $Force) {
    throw "Ya existe $Out. Borra ese ZIP si quedó incompleto o vuelve a ejecutar el asistente con -Force."
}

$buffer = New-Object byte[] (8MB)
$salida = [System.IO.File]::Create($Out)

try {
    foreach ($parte in $partes) {
        $entrada = [System.IO.File]::OpenRead($parte.FullName)
        try {
            while (($leido = $entrada.Read($buffer, 0, $buffer.Length)) -gt 0) {
                $salida.Write($buffer, 0, $leido)
            }
        }
        finally {
            $entrada.Dispose()
        }
    }
}
finally {
    $salida.Dispose()
}

$hash = (Get-FileHash -LiteralPath $Out -Algorithm SHA256).Hash.ToLower()
$archivoSuma = Join-Path $Dir "TrailCraft-deps.zip.sha256"

if (Test-Path -LiteralPath $archivoSuma) {
    $esperado = ((Get-Content -LiteralPath $archivoSuma -TotalCount 1) -split "\s+")[0].ToLower()
    if ($esperado -ne $hash) {
        Remove-Item -LiteralPath $Out -Force
        throw "La suma no coincide. Se ha borrado el ZIP unido; vuelve a descargar las partes."
    }
    Write-Host "SHA-256 correcto." -ForegroundColor Green
}
else {
    Write-Host "No hay archivo .sha256. Suma calculada: $hash" -ForegroundColor Yellow
}

Write-Host "ZIP listo: $Out" -ForegroundColor Green
Write-Host "Instálalo desde el menú de mantenimiento del programa."
