<?php
// Apache rewrites the document and local release files here. Keep asset requests out of the counters.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');

function stopRequest(int $status): void {
    http_response_code($status);
    exit;
}

// Per-address rolling windows. Only REMOTE_ADDR is trusted. The web server must resolve any CDN proxy.
function limitRequest(string $action, float $now): array {
    $id = hash('sha256', $_SERVER['REMOTE_ADDR']);
    $dir = sys_get_temp_dir() . '/gtm-' . substr(hash('sha256', __DIR__), 0, 20);
    if (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir)) stopRequest(503);
    if (is_link($dir) || (DIRECTORY_SEPARATOR === '/' && (fileperms($dir) & 0077))) stopRequest(503);

    // Fixed number of files. Hold the lock only while pruning and updating one shard.
    $fp = fopen($dir . '/' . substr($id, 0, 2) . '.json', 'c+');
    if (!$fp || !flock($fp, LOCK_EX)) stopRequest(503);
    $raw = stream_get_contents($fp);
    $rows = $raw === '' ? [] : json_decode($raw, true);
    if (!is_array($rows)) stopRequest(503);
    $until = $rows[$id]['until'] ?? 0;
    if ($until > $now) {
        fclose($fp);
        return ['wait' => (int)ceil($until - $now)];
    }
    foreach ($rows as $key => $row) {
        if ($row['expires'] <= $now) unset($rows[$key]);
    }
    $s = $rows[$id] ?? ['hits' => [], 'files' => [], 'level' => 0, 'until' => 0];
    $recent = static fn($t) => $t > $now - 60;
    $s['hits'] = array_values(array_filter($s['hits'], $recent));
    $s['files'] = array_values(array_filter($s['files'], $recent));
    $s['hits'][] = $now;
    if ($action === 'file') $s['files'][] = $now;
    $burst = count(array_filter($s['hits'], static fn($t) => $t > $now - 4));
    $wait = 0;
    if ($burst >= 10 || count($s['hits']) > 40 || count($s['files']) > 6) {
        $wait = min(86400, 30 * (2 ** $s['level']));
        $s['level'] = min(12, $s['level'] + 1);
        $s['until'] = $now + $wait;
        $s['hits'] = $s['files'] = [];
    }
    $s['expires'] = $s['level'] ? $s['until'] + 86400 : $now + 60;
    $rows[$id] = $s;
    $out = json_encode($rows, JSON_THROW_ON_ERROR);
    rewind($fp);
    if (!ftruncate($fp, 0) || fwrite($fp, $out) !== strlen($out) || !fflush($fp)) stopRequest(503);
    fclose($fp);
    return ['wait' => $wait, 'burst' => $burst, 'until' => $s['until']];
}

function page(string $state): void {
    header('Content-Type: text/html; charset=UTF-8');
    $html = file_get_contents(__DIR__ . '/index.html');
    if (!$html) stopRequest(503);
    echo str_replace('<head>', '<head><meta name="gtm-check" content="' . htmlspecialchars($state, ENT_QUOTES) . '">', $html);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
if (!in_array($method, ['GET', 'HEAD', 'POST'], true)) stopRequest(405);
$action = isset($_GET['file']) ? 'file' : ($method === 'POST' ? 'verify' : 'page');
$now = microtime(true);
$rate = limitRequest($action, $now);
if ($rate['wait']) {
    header('Retry-After: ' . $rate['wait']);
    http_response_code(429);
    if ($action === 'page') page('wait:' . $rate['wait']);
    exit;
}

if ($action === 'file' && ($method === 'POST' || !isset($_COOKIE['GTMCheck']))) stopRequest(403);
if (!session_start([
    'name' => 'GTMCheck', 'use_strict_mode' => 1, 'use_only_cookies' => 1,
    'cookie_httponly' => true, 'cookie_samesite' => 'Lax', 'cookie_path' => '/',
    'cookie_secure' => !in_array($_SERVER['SERVER_NAME'], ['localhost', '127.0.0.1', '::1'], true),
    'cache_limiter' => '', 'gc_maxlifetime' => 1800,
])) stopRequest(503);

$valid = ($_SESSION['verified'] ?? 0) > max($now - 1800, $rate['until']);
if ($action === 'file') {
    session_write_close();
    if (!$valid) stopRequest(403);
    $digest = $_GET['file'];
    if (!is_string($digest) || !preg_match('/^[a-f0-9]{64}$/D', $digest)) stopRequest(404);
    $path = __DIR__ . '/downloads/' . $digest . '.bin';
    if (!is_file($path) || is_link($path)) stopRequest(404);
    header('Content-Type: application/octet-stream');
    header('Content-Length: ' . filesize($path));
    if ($method === 'GET') readfile($path);
    exit;
}

if ($action === 'verify') {
    $nonce = $_SERVER['HTTP_X_GTM_CHECK'] ?? '';
    $challenge = $_SESSION['checks'][$nonce] ?? null;
    if (!$challenge
        || $challenge['start'] <= $rate['until'] || $now - $challenge['start'] < 1
        || $now - $challenge['start'] > 300) stopRequest(403);
    if ($challenge['answer'] !== '' && ($_POST['answer'] ?? '') !== $challenge['answer']) {
        if (++$_SESSION['checks'][$nonce]['fails'] >= 3) unset($_SESSION['checks'][$nonce]);
        stopRequest(422);
    }
    unset($_SESSION['checks'][$nonce]);
    $_SESSION['verified'] = $now;
    session_write_close();
    stopRequest(204);
}

$extra = $rate['burst'] >= 5 || (!$valid && ($rate['until'] > 0 ||
    preg_match('/headless|crawler|spider|bot\b|curl\/|wget\//i', $_SERVER['HTTP_USER_AGENT'] ?? '')));
if ($valid && !$extra) page('ok');
unset($_SESSION['verified']);
$a = random_int(2, 9);
$b = random_int(2, 9);
$nonce = bin2hex(random_bytes(16));
// Allow a few tabs to finish independently without retaining an easier, earlier question.
$checks = array_filter($_SESSION['checks'] ?? [], static fn($c) =>
    $c['start'] > $now - 300 && (!$extra || $c['answer'] !== ''));
$_SESSION['checks'] = array_slice($checks, -3, null, true);
$_SESSION['checks'][$nonce] = ['start' => $now, 'fails' => 0,
    'answer' => $extra ? (string)($a + $b) : ''];
session_write_close();
page($extra ? "$nonce:$a:$b" : $nonce);
