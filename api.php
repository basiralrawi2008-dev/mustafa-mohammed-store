<?php
/* Mustafa Mohammed Company site — cPanel / paylaşımlı hosting arka ucu (PHP 7.4+).
   server.js ile aynı API'yi sunar: /api/content, /api/login, /api/upload, /api/translate, /api/events, /api/password, /api/backups, /api/ping, /api/event.
   .htaccess içindeki kural /api/... isteklerini bu dosyaya yönlendirir.
   İlk çalıştırmada data/ILK-SIFRE.txt oluşur (web'den erişilemez): cPanel Dosya Yöneticisi'nden okuyun, girişten sonra silin. */

declare(strict_types=1);
error_reporting(E_ALL & ~E_DEPRECATED & ~E_NOTICE);
ini_set('display_errors', '0');

const ROOT = __DIR__;
const DATA = __DIR__ . '/data';
const UP = DATA . '/uploads';
const BK = DATA . '/backups';
const ADMIN = DATA . '/admin.php.json';
const TOKENS = DATA . '/tokens.json';
const TRIES = DATA . '/tries.json';
const TOKEN_TTL = 12 * 3600;

foreach ([DATA, UP, BK] as $d) { if (!is_dir($d)) @mkdir($d, 0755, true); }

header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Referrer-Policy: strict-origin-when-cross-origin');

function send(int $code, $body = null): void {
  http_response_code($code);
  if ($code === 204) exit;
  header('Content-Type: application/json; charset=utf-8');
  echo is_string($body) ? $body : json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}
function body(int $limit): array {
  $raw = file_get_contents('php://input', false, null, 0, $limit + 1);
  if ($raw === false) return [];
  if (strlen($raw) > $limit) send(413, ['error' => 'too large']);
  $j = json_decode($raw, true);
  return is_array($j) ? $j : [];
}
function readJson(string $f, $def) { if (!is_file($f)) return $def; $j = json_decode((string)file_get_contents($f), true); return $j === null ? $def : $j; }
function writeJson(string $f, $v): void { $tmp = $f . '.tmp'; file_put_contents($tmp, json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)); rename($tmp, $f); }
function clientIp(): string { return $_SERVER['REMOTE_ADDR'] ?? '0'; }

/* ---------- yönetici şifresi ---------- */
function admin(): array {
  if (!is_file(ADMIN)) {
    $pw = 'mm-' . bin2hex(random_bytes(4));
    writeJson(ADMIN, ['hash' => password_hash($pw, PASSWORD_DEFAULT), 'mustChange' => true]);
    file_put_contents(DATA . '/ILK-SIFRE.txt', "Ilk yonetici sifresi / First admin password:\n" . $pw . "\n\nGiris yaptiktan sonra Panel > Hesap'tan degistirin ve bu dosyayi silin.\nAfter signing in, change it under Panel > Account and delete this file.\n");
  }
  return readJson(ADMIN, []);
}
function token(): string {
  $h = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
  if (!$h && function_exists('getallheaders')) { foreach (getallheaders() as $k => $v) { if (strtolower($k) === 'authorization') $h = $v; } }
  $t = preg_replace('/^Bearer\s+/i', '', (string)$h);
  if (!$t || $t === 'null') $t = $_SERVER['HTTP_X_AUTH_TOKEN'] ?? '';
  return (string)$t;
}
function authed(): bool {
  $t = token(); if (strlen($t) < 20) return false;
  $all = readJson(TOKENS, []); $k = hash('sha256', $t); $now = time();
  if (!isset($all[$k]) || $all[$k] < $now) return false;
  $all[$k] = $now + TOKEN_TTL;
  foreach ($all as $kk => $exp) { if ($exp < $now) unset($all[$kk]); }
  writeJson(TOKENS, $all);
  return true;
}

/* ---------- çeviri ---------- */
function http_get(string $url, ?string $post = null, array $headers = []): array {
  if (function_exists('curl_init')) {
    $c = curl_init($url);
    curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_FOLLOWLOCATION => true, CURLOPT_USERAGENT => 'Mozilla/5.0 (mm-site)']);
    if ($post !== null) { curl_setopt($c, CURLOPT_POST, true); curl_setopt($c, CURLOPT_POSTFIELDS, $post); }
    if ($headers) curl_setopt($c, CURLOPT_HTTPHEADER, $headers);
    $r = curl_exec($c); $code = (int)curl_getinfo($c, CURLINFO_HTTP_CODE); curl_close($c);
    return [$code, (string)$r];
  }
  $ctx = stream_context_create(['http' => ['method' => $post === null ? 'GET' : 'POST', 'header' => implode("\r\n", array_merge(['User-Agent: Mozilla/5.0 (mm-site)'], $headers)), 'content' => $post ?? '', 'timeout' => 20, 'ignore_errors' => true]]);
  $r = @file_get_contents($url, false, $ctx); $code = 0;
  foreach ($http_response_header ?? [] as $h) { if (preg_match('#^HTTP/\S+\s+(\d+)#', $h, $m)) $code = (int)$m[1]; }
  return [$code, (string)$r];
}
function translate(array $b): string {
  $text = (string)($b['text'] ?? ''); if (trim($text) === '') return '';
  $ok = ['ar', 'en', 'ckb'];
  $from = in_array($b['from'] ?? '', $ok, true) ? $b['from'] : 'ar';
  $to = in_array($b['to'] ?? '', $ok, true) ? $b['to'] : 'en';
  $prov = $b['provider'] ?? 'google';
  if ($prov === 'libre' && !empty($b['libreUrl']) && preg_match('#^https?://#', $b['libreUrl'])) {
    [$c, $r] = http_get(rtrim($b['libreUrl'], '/') . '/translate', json_encode(['q' => $text, 'source' => $from, 'target' => $to, 'format' => 'text', 'api_key' => $b['libreKey'] ?? null]), ['Content-Type: application/json']);
    $j = json_decode($r, true); if ($c >= 400 || !isset($j['translatedText'])) throw new Exception('libre error'); return $j['translatedText'];
  }
  $out = [];
  foreach (explode("\n", $text) as $p) {
    if (trim($p) === '') { $out[] = $p; continue; }
    if ($prov === 'mymemory') {
      [$c, $r] = http_get('https://api.mymemory.translated.net/get?langpair=' . $from . '|' . $to . '&q=' . rawurlencode($p));
      $j = json_decode($r, true); $out[] = $j['responseData']['translatedText'] ?? $p; continue;
    }
    [$c, $r] = http_get('https://translate.googleapis.com/translate_a/single?client=gtx&sl=' . $from . '&tl=' . $to . '&dt=t&q=' . rawurlencode($p));
    if ($c !== 200) throw new Exception('google ' . $c);
    $j = json_decode($r, true); $s = '';
    foreach (($j[0] ?? []) as $seg) $s .= $seg[0] ?? '';
    $out[] = $s;
  }
  return implode("\n", $out);
}

/* ---------- yönlendirme ---------- */
$p = trim((string)($_GET['r'] ?? ''), '/');
if ($p === '') { $u = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH); $i = strpos((string)$u, '/api/'); if ($i !== false) $p = substr((string)$u, $i + 5); }
$m = $_SERVER['REQUEST_METHOD'] ?? 'GET';
admin(); /* ilk istekte başlangıç şifresini oluşturur (data/ILK-SIFRE.txt) */

try {
  if ($p === 'ping') send(200, ['ok' => true, 'server' => 'php', 'mustChange' => (bool)(admin()['mustChange'] ?? false)]);
  if ($p === 'content' && $m === 'GET') {
    $f = DATA . '/content.json';
    send(200, is_file($f) ? (string)file_get_contents($f) : '{}');
  }
  if ($p === 'login' && $m === 'POST') {
    $tries = readJson(TRIES, []); $ip = clientIp(); $now = time();
    $tr = $tries[$ip] ?? ['n' => 0, 't' => $now];
    if ($now - $tr['t'] > 60) $tr = ['n' => 0, 't' => $now];
    if ($tr['n'] >= 6) send(429, ['error' => 'too many attempts, wait a minute']);
    $b = body(10000); $a = admin();
    if (!empty($b['password']) && password_verify((string)$b['password'], (string)($a['hash'] ?? ''))) {
      $t = bin2hex(random_bytes(24)); $all = readJson(TOKENS, []); $all[hash('sha256', $t)] = $now + TOKEN_TTL; writeJson(TOKENS, $all);
      unset($tries[$ip]); writeJson(TRIES, $tries);
      send(200, ['token' => $t, 'mustChange' => (bool)($a['mustChange'] ?? false)]);
    }
    $tr['n']++; $tries[$ip] = $tr; writeJson(TRIES, $tries);
    send(401, ['error' => 'wrong password']);
  }
  if ($p === 'event' && $m === 'POST') {
    $ev = body(4000); $ev['t'] = (int)round(microtime(true) * 1000);
    $line = substr(json_encode($ev, JSON_UNESCAPED_UNICODE), 0, 1000);
    file_put_contents(DATA . '/events.jsonl', $line . "\n", FILE_APPEND | LOCK_EX);
    send(204);
  }
  if (!authed()) send(401, ['error' => 'login required']);

  if ($p === 'content' && $m === 'PUT') {
    $b = body(30000000);
    if (!isset($b['company'])) send(400, ['error' => 'invalid content']);
    $f = DATA . '/content.json';
    if (is_file($f)) {
      copy($f, BK . '/content-' . gmdate('Y-m-d\TH-i-s') . '-' . substr(bin2hex(random_bytes(2)), 0, 3) . '.json');
      $all = glob(BK . '/*.json') ?: []; sort($all);
      foreach (array_slice($all, 0, max(0, count($all) - 40)) as $old) @unlink($old);
    }
    writeJson($f, $b);
    send(200, ['ok' => true, 'savedAt' => (int)round(microtime(true) * 1000)]);
  }
  if ($p === 'upload' && $m === 'POST') {
    $b = body(45000000);
    if (!preg_match('#^data:(image|video)/(png|jpe?g|webp|gif|mp4);base64,(.+)$#s', (string)($b['data'] ?? ''), $mm)) send(400, ['error' => 'only png, jpg, webp, gif or mp4']);
    $bin = base64_decode($mm[3], true);
    $isVid = $mm[2] === 'mp4';
    if ($bin === false) send(400, ['error' => 'bad data']);
    if ($isVid && substr($bin, 4, 4) !== 'ftyp') send(400, ['error' => 'not an mp4 video']);
    if (!$isVid && @getimagesizefromstring($bin) === false) send(400, ['error' => 'not an image']);
    $mm[1] = $mm[2];
    $name = base_convert((string)time(), 10, 36) . bin2hex(random_bytes(4)) . '.' . str_replace('jpeg', 'jpg', $mm[1]);
    file_put_contents(UP . '/' . $name, $bin);
    send(200, ['url' => 'data/uploads/' . $name]);
  }
  if ($p === 'translate' && $m === 'POST') send(200, ['text' => translate(body(200000))]);
  if ($p === 'events' && $m === 'GET') {
    $f = DATA . '/events.jsonl'; $out = [];
    if (is_file($f)) { foreach (array_slice(file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [], -5000) as $l) { $j = json_decode($l, true); if ($j) $out[] = $j; } }
    send(200, $out);
  }
  if ($p === 'password' && $m === 'POST') {
    $b = body(10000); $a = admin();
    if (!password_verify((string)($b['old'] ?? ''), (string)($a['hash'] ?? ''))) send(403, ['error' => 'current password is wrong']);
    if (strlen((string)($b['next'] ?? '')) < 8) send(400, ['error' => 'min 8 characters']);
    writeJson(ADMIN, ['hash' => password_hash((string)$b['next'], PASSWORD_DEFAULT), 'mustChange' => false]);
    writeJson(TOKENS, []); @unlink(DATA . '/ILK-SIFRE.txt');
    send(200, ['ok' => true]);
  }
  if ($p === 'backups' && $m === 'GET') { $l = array_map('basename', glob(BK . '/*.json') ?: []); rsort($l); send(200, $l); }
  send(404, ['error' => 'not found']);
} catch (Throwable $e) {
  send(500, ['error' => $e->getMessage()]);
}
