<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/config/runtime.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=60, s-maxage=120, stale-while-revalidate=300');

function content_out(int $status, array $body): never {
    $json = json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    if ($json === false) {
        http_response_code(500);
        echo '{"ok":false,"message":"Content is temporarily unavailable."}';
        exit;
    }

    $etag = '"' . hash('sha256', $json) . '"';
    header('ETag: ' . $etag);

    if ($status === 200 && trim((string)($_SERVER['HTTP_IF_NONE_MATCH'] ?? '')) === $etag) {
        http_response_code(304);
        exit;
    }

    http_response_code($status);
    echo $json;
    exit;
}

$type = (string)($_GET['type'] ?? '');
$allowed = ['upcoming-events', 'successful-events', 'job-openings'];
if (!in_array($type, $allowed, true)) {
    content_out(400, ['ok' => false, 'message' => 'Unknown content type.']);
}

$cacheKey = 'botbruz_content_' . str_replace('-', '_', $type) . '_v2';
if (function_exists('apcu_fetch')) {
    $cached = apcu_fetch($cacheKey, $hit);
    if ($hit && is_array($cached)) {
        content_out(200, $cached);
    }
}

try {
    $db = botbruz_db();

    $queries = [
        'upcoming-events' => "SELECT id,title,short_description,full_description,cover_image,start_date,NULL AS end_date,start_time,end_time,duration_label,venue_name,full_address,city,state,event_type,registration_url,publish_status,is_featured FROM upcoming_events WHERE publish_status='Published' AND start_date>=CURDATE() ORDER BY start_date ASC,is_featured DESC,id DESC LIMIT 50",
        'successful-events' => "SELECT id,title,event_date,venue_name,city,state,short_description,main_image,category,is_featured FROM successful_events WHERE publish_status='Published' ORDER BY is_featured DESC,event_date DESC,id DESC LIMIT 60",
        'job-openings' => "SELECT id,title,department,location,employment_type,experience_requirement,short_summary,full_description,required_skills,number_of_openings,application_deadline,application_url,opening_status,is_featured FROM job_openings WHERE is_published=1 AND opening_status='Open' AND (application_deadline IS NULL OR application_deadline>=CURDATE()) ORDER BY is_featured DESC,id DESC LIMIT 50",
    ];

    $items = $db->query($queries[$type])->fetchAll();

    if ($type === 'successful-events' && $items) {
        $ids = array_map('intval', array_column($items, 'id'));
        $marks = implode(',', array_fill(0, count($ids), '?'));
        $query = $db->prepare("SELECT successful_event_id,image_path,alt_text FROM successful_event_images WHERE successful_event_id IN ($marks) ORDER BY display_order,id");
        $query->execute($ids);

        $images = [];
        foreach ($query as $image) {
            $images[(int)$image['successful_event_id']][] = [
                'src' => $image['image_path'],
                'alt' => $image['alt_text'],
            ];
        }

        foreach ($items as &$item) {
            $item['gallery'] = $images[(int)$item['id']] ?? [];
        }
        unset($item);
    }

    $payload = ['ok' => true, 'items' => $items];
    if (function_exists('apcu_store')) {
        @apcu_store($cacheKey, $payload, 30);
    }

    content_out(200, $payload);
} catch (Throwable $error) {
    content_out(500, ['ok' => false, 'message' => 'Content is temporarily unavailable.']);
}
