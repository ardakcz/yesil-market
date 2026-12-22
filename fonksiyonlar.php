<?php
// Ortak güvenlik ve oturum yardımcıları (Yeşil Market)
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function e(string $metin): string {
    return htmlspecialchars($metin, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function csrf_token(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function csrf_dogrula(?string $token): void {
    if (!$token || !hash_equals($_SESSION['csrf_token'] ?? '', $token)) {
        http_response_code(403);
        exit('Geçersiz güvenlik belirteci (CSRF).');
    }
}

function teslimat_hesapla(float $urunToplam): array {
    $teslimat = ($urunToplam > 0 && $urunToplam < 500) ? 50.0 : 0.0;
    return [
        'urun_toplam' => $urunToplam,
        'teslimat_ucreti' => $teslimat,
        'genel_toplam' => $urunToplam + $teslimat,
    ];
}
