<?php
// Star ratings (0-6) from the website, the Remote Loader and the PC installer.
// Stored as JSON lines outside the site. The private ratings repository fetches them with a key.
// No name, address or IP is stored in a rating.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');

const EXPORT_KEY_SHA256 = '6dc883678cafcc1fecc36d1d8eee88b7c2b9834c16897df8f13d8bd7e6cd3d3e';
const PER_DAY = 5;            // ratings per address
const MAX_BYTES = 5_000_000;  // the store never grows past this

function stopRequest(int $status): void {
    http_response_code($status);
    exit;
}

// Beside the web root where the host allows it, otherwise a folder Apache refuses to serve.
function store(): string {
    $env = getenv('GTM_RATINGS_DIR');  // local tests
    foreach ($env ? [$env] : [dirname(__DIR__) . '/gtm-ratings', __DIR__ . '/.gtm-ratings'] as $dir) {
        if (!is_dir($dir) && !@mkdir($dir, 0700)) continue;
        if (!is_writable($dir)) continue;
        if (!is_file("$dir/.htaccess")) file_put_contents("$dir/.htaccess", "Require all denied\n");
        return $dir;
    }
    stopRequest(503);
}

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'GET') {
    $key = $_SERVER['HTTP_X_GTM_KEY'] ?? '';
    if ($key === '' || !hash_equals(EXPORT_KEY_SHA256, hash('sha256', $key))) stopRequest(404);
    header('Content-Type: text/plain; charset=UTF-8');
    $file = store() . '/ratings.jsonl';
    if (is_file($file)) readfile($file);
    exit;
}
if ($method !== 'POST') stopRequest(405);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 500) stopRequest(413);

$field = static fn(string $name) => is_string($_POST[$name] ?? null) ? $_POST[$name] : '';
$stars = $field('stars');
$source = $field('source');
if (!preg_match('/^[0-6]$/D', $stars) || !in_array($source, ['website', 'loader', 'installer'], true)) stopRequest(400);
$version = preg_match('/^[0-9A-Za-z.\-]{1,20}$/D', $field('version')) ? $field('version') : '';
$lang = preg_match('/^[a-z]{2}$/D', $field('lang')) ? $field('lang') : '';

$dir = store();
// Daily limit. The hashed addresses are thrown away when the day changes.
$fp = fopen("$dir/limit.json", 'c+');
if (!$fp || !flock($fp, LOCK_EX)) stopRequest(503);
$today = gmdate('Y-m-d');
$limit = json_decode((string)stream_get_contents($fp), true);
if (!is_array($limit) || ($limit['day'] ?? '') !== $today) {
    $limit = ['day' => $today, 'salt' => bin2hex(random_bytes(16)), 'hits' => []];
}
$id = hash('sha256', $limit['salt'] . ($_SERVER['REMOTE_ADDR'] ?? ''));
$hits = ($limit['hits'][$id] ?? 0) + 1;
if ($hits > PER_DAY || count($limit['hits']) > 20000) stopRequest(429);
$limit['hits'][$id] = $hits;

$file = "$dir/ratings.jsonl";
if (is_file($file) && filesize($file) > MAX_BYTES) stopRequest(503);
$line = json_encode([
    'id' => bin2hex(random_bytes(8)), 'date' => $today, 'stars' => (int)$stars,
    'source' => $source, 'version' => $version, 'lang' => $lang,
]) . "\n";
if (file_put_contents($file, $line, FILE_APPEND | LOCK_EX) !== strlen($line)) stopRequest(503);
rewind($fp);
ftruncate($fp, 0);
fwrite($fp, json_encode($limit));
fclose($fp);
stopRequest(204);
