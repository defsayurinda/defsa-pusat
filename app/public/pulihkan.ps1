# PULIHKAN: pintu masuk pemulihan setup kerja Defsa di laptop Windows baru.
#
#   irm https://defsayurinda.github.io/defsa-pusat/pulihkan.ps1 | iex
#
# Yang dilakukan: memasang Git (winget), mengambil repo privat defsa-claude-setup (login GitHub di jendela resmi),
# lalu menjalankan PULIHKAN.ps1 di repo itu. Skrip ini tidak menyimpan dan tidak meminta kata sandi.
#
# Pilihan, diisi sebelum perintah di atas:
#   $env:DEFSA_KERJA = "D:\Kuliah\Semster 7"   folder kerja lain (bawaan: Downloads\Semster 7)
#   $env:DEFSA_INTI  = "1"                     hanya alat inti, tanpa aplikasi besar (Blender, QGIS, CAD)
#   $env:DEFSA_COBA  = "1"                     tampilkan rencana saja, tidak memasang apa pun
& {
    $ErrorActionPreference = "Stop"
    $repo = "https://github.com/defsayurinda/defsa-claude-setup.git"
    $kerja = if ($env:DEFSA_KERJA) { $env:DEFSA_KERJA } else { Join-Path $env:USERPROFILE "Downloads\Semster 7" }
    $setup = Join-Path $kerja "Portofolio\defsa-claude-setup"
    $coba = $env:DEFSA_COBA -eq "1"
    $lengkap = $env:DEFSA_INTI -ne "1"

    Write-Host "Folder kerja : $kerja"
    Write-Host "Mode         : $(if ($coba) { 'coba (tidak memasang apa pun)' } elseif ($lengkap) { 'lengkap' } else { 'inti' })"

    if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
        if ($coba) { Write-Host "Rencana: winget install Git.Git" }
        else {
            if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
                Write-Host "winget belum ada. Pasang 'App Installer' dari Microsoft Store, lalu ulangi." -ForegroundColor Yellow
                return
            }
            winget install --id Git.Git -e --silent --accept-package-agreements --accept-source-agreements
            $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
        }
    }

    $ErrorActionPreference = "Continue"   # git menulis kemajuan ke stderr; keberhasilan dinilai dari kode keluar
    if (Test-Path (Join-Path $setup ".git")) {
        Write-Host "Repo setup sudah ada: $setup"
        if (-not $coba) { git -C $setup pull --ff-only }
    }
    elseif ($coba) { Write-Host "Rencana: git clone $repo -> $setup" }
    else {
        Write-Host "Mengambil repo setup. Masuk ke GitHub bila jendela login muncul."
        git clone $repo $setup
    }
    if (-not $coba -and $LASTEXITCODE -ne 0) {
        Write-Host "Repo setup tidak bisa diambil. Pastikan masuk dengan akun GitHub defsayurinda, lalu ulangi." -ForegroundColor Yellow
        return
    }

    $skrip = Join-Path $setup "PULIHKAN.ps1"
    if (-not (Test-Path $skrip)) { Write-Host "Rencana: jalankan PULIHKAN.ps1 setelah repo terambil."; return }
    $arg = @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", $skrip, "-Kerja", $kerja)
    if ($lengkap) { $arg += "-Lengkap" }
    if ($coba) { $arg += "-Coba" }
    powershell @arg
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Ada langkah yang gagal. Baca pesan di atas, lalu jalankan perintah yang sama lagi." -ForegroundColor Yellow
        return
    }
    if ($coba) { Write-Host "Mode coba selesai. Tidak ada yang dipasang."; return }
    Write-Host ""
    Write-Host "Selesai. Buka aplikasi Claude, masuk, buka folder proyek, lalu ketik: lanjut"
}
