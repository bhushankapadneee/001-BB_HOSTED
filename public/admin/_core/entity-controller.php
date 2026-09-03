<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
require_admin();
$all = require dirname(__DIR__) . '/config/entities.php';
if (empty($entityKey) || !isset($all[$entityKey])) { http_response_code(404); exit('Unknown section.'); }
$cfg = $all[$entityKey];
$pdo = db();
$table = $cfg['table'];
$id = max(0, (int)($_GET['id'] ?? 0));
$action = (string)($_GET['action'] ?? 'list');
$error = '';

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    verify_csrf();
    $postAction = (string)($_POST['action'] ?? 'save');
    $recordId = max(0, (int)($_POST['id'] ?? 0));
    try {
        if ($postAction === 'delete') {
            if ($entityKey === 'successful_events') {
                $gallery = $pdo->prepare('SELECT image_path FROM successful_event_images WHERE successful_event_id=?');
                $gallery->execute([$recordId]);
                foreach ($gallery->fetchAll() as $image) remove_upload($image['image_path'] ?? null);
            }
            $oldImage = null;
            if (!empty($cfg['image'])) {
                $query = $pdo->prepare("SELECT `{$cfg['image']['field']}` FROM `$table` WHERE id=?");
                $query->execute([$recordId]);
                $oldImage = $query->fetchColumn() ?: null;
            }
            $query = $pdo->prepare("DELETE FROM `$table` WHERE id=?");
            $query->execute([$recordId]);
            remove_upload($oldImage);
            flash('success', 'Item deleted.');
            header('Location: ' . $_SERVER['PHP_SELF']);
            exit;
        }

        $data = [];
        foreach ($cfg['fields'] as $name => $field) {
            $type = $field['type'] ?? 'text';
            if ($type === 'file') continue;
            $value = $type === 'checkbox' ? (isset($_POST[$name]) ? 1 : 0) : trim((string)($_POST[$name] ?? ''));
            if (($field['required'] ?? false) && $value === '') throw new RuntimeException($field['label'] . ' is required.');
            if (isset($field['max']) && is_string($value) && $type !== 'number') { $length = function_exists('mb_strlen') ? mb_strlen($value) : strlen($value); if ($length > (int)$field['max']) throw new RuntimeException($field['label'] . ' is too long.'); }
            if ($type === 'select' && !in_array($value, $field['options'], true)) $value = $field['options'][0];
            if ((in_array($type, ['date','time'], true) || $type === 'number') && $value === '') $value = null;
            if ($type === 'email' && $value !== '' && !filter_var($value, FILTER_VALIDATE_EMAIL)) throw new RuntimeException('Enter a valid ' . $field['label'] . '.');
            if ($type === 'url' && $value !== '' && !filter_var($value, FILTER_VALIDATE_URL)) throw new RuntimeException('Enter a valid ' . $field['label'] . '.');
            $data[$name] = $value;
        }
        if (array_key_exists('slug', $data)) $data['slug'] = slugify((string)($data['slug'] ?: ($data['title'] ?? '')));

        $oldImage = null;
        if (!empty($cfg['image']) && $recordId) {
            $query = $pdo->prepare("SELECT `{$cfg['image']['field']}` FROM `$table` WHERE id=?");
            $query->execute([$recordId]);
            $oldImage = $query->fetchColumn() ?: null;
        }
        $newImage = null;
        if (!empty($cfg['image'])) {
            $newImage = upload_image($cfg['image']['field'], $cfg['image']['folder']);
            if ($newImage) $data[$cfg['image']['field']] = $newImage;
        }

        if ($recordId) {
            $set = implode(',', array_map(fn($key) => "`$key`=?", array_keys($data)));
            $query = $pdo->prepare("UPDATE `$table` SET $set WHERE id=?");
            $query->execute([...array_values($data), $recordId]);
        } else {
            $columns = implode(',', array_map(fn($key) => "`$key`", array_keys($data)));
            $marks = implode(',', array_fill(0, count($data), '?'));
            $query = $pdo->prepare("INSERT INTO `$table` ($columns) VALUES ($marks)");
            $query->execute(array_values($data));
        }
        if ($newImage && $oldImage) remove_upload($oldImage);
        flash('success', $recordId ? 'Item updated.' : 'Item created.');
        header('Location: ' . $_SERVER['PHP_SELF']);
        exit;
    } catch (Throwable $exception) {
        $error = $exception instanceof RuntimeException ? $exception->getMessage() : 'The item could not be saved. Check that the slug is unique and try again.';
        $id = $recordId;
        $action = 'edit';
    }
}

$record = [];
if ($action === 'edit' && $id) {
    $query = $pdo->prepare("SELECT * FROM `$table` WHERE id=?");
    $query->execute([$id]);
    $record = $query->fetch() ?: [];
    if (!$record) { http_response_code(404); exit('Item not found.'); }
}

if ($action === 'new' || $action === 'edit') {
    page_start(($id ? 'Edit ' : 'Add ') . $cfg['title'], $id ? 'Update the existing website content below.' : 'Create a new item for the public website.');
    if ($error) echo '<div class="alert alert--error" role="alert">'.e($error).'</div>';
    echo '<form class="panel entity-form" method="post" enctype="multipart/form-data"><input type="hidden" name="csrf" value="'.e(csrf_token()).'"><input type="hidden" name="id" value="'.$id.'"><input type="hidden" name="action" value="save"><div class="form-grid">';
    foreach ($cfg['fields'] as $name => $field) {
        $type = $field['type'] ?? 'text';
        $value = $_POST[$name] ?? ($record[$name] ?? ($field['default'] ?? ''));
        $wide = in_array($type, ['textarea','file'], true) ? ' field--wide' : '';
        echo '<div class="field'.$wide.'">';
        if ($type === 'checkbox') {
            echo '<label class="check"><input type="checkbox" name="'.e($name).'" value="1" '.($value?'checked':'').'><span><strong>'.e($field['label']).'</strong><small>Enable this option on the public website.</small></span></label>';
        } else {
            echo '<label for="'.e($name).'">'.e($field['label']).'</label>';
            if ($type === 'textarea') {
                echo '<textarea id="'.e($name).'" name="'.e($name).'" '.(($field['required']??false)?'required':'').' maxlength="'.(int)($field['max']??10000).'">'.e((string)$value).'</textarea>';
            } elseif ($type === 'select') {
                echo '<select id="'.e($name).'" name="'.e($name).'">';
                foreach ($field['options'] as $option) echo '<option '.($value===$option?'selected':'').'>'.e($option).'</option>';
                echo '</select>';
            } elseif ($type === 'file') {
                if (!empty($record[$name])) echo '<img class="image-preview" src="'.e($record[$name]).'" alt="Current image">';
                echo '<input id="'.e($name).'" name="'.e($name).'" type="file" accept="image/jpeg,image/png,image/webp"><small>JPG, PNG or WebP · maximum 5 MB.</small>';
            } else {
                $maxLength = isset($field['max']) && $type !== 'number' ? ' maxlength="'.(int)$field['max'].'"' : '';
                $min = isset($field['min']) ? ' min="'.e((string)$field['min']).'"' : '';
                $max = isset($field['max']) && $type === 'number' ? ' max="'.e((string)$field['max']).'"' : '';
                echo '<input id="'.e($name).'" name="'.e($name).'" type="'.e($type).'" value="'.e((string)$value).'" '.(($field['required']??false)?'required':'').$min.$max.$maxLength.'>';
            }
        }
        echo '</div>';
    }
    echo '</div><div class="form-actions"><button class="button button--primary">Save changes</button><a class="button button--secondary" href="'.e($_SERVER['PHP_SELF']).'">Cancel</a></div></form>';
    page_end();
    return;
}

$order = $entityKey === 'upcoming_events' ? 'start_date ASC,id DESC' : ($entityKey === 'successful_events' ? 'event_date DESC,id DESC' : 'id DESC');
$rows = $pdo->query("SELECT * FROM `$table` ORDER BY $order")->fetchAll();
page_start($cfg['title'], 'Manage the content currently connected to the public website.');
echo '<div class="page-actions"><a class="button button--primary" href="?action=new">+ Add new</a></div>';
if (!$rows) {
    echo '<div class="panel empty-state"><h2>No items yet</h2><p>Add the first item when you are ready.</p></div>';
} else {
    echo '<div class="table-wrap"><table><thead><tr><th>Item</th><th>Status</th><th>Updated</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>';
    foreach ($rows as $row) {
        $status = isset($row['publish_status']) ? (string)$row['publish_status'] : (!empty($row['is_published']) ? (string)($row['opening_status'] ?? 'Published') : 'Draft');
        echo '<tr><td data-label="Item"><div class="item-cell">';
        if (!empty($cfg['image']) && !empty($row[$cfg['image']['field']])) echo '<img class="table-thumb" src="'.e($row[$cfg['image']['field']]).'" alt="">';
        echo '<div><strong>'.e((string)$row[$cfg['label']]).'</strong>';
        if (!empty($row['publish_status'])) echo '<small>'.e($row['publish_status']).'</small>';
        if (!empty($row['opening_status'])) echo '<small>'.e($row['opening_status']).'</small>';
        $live = $status === 'Published' || $status === 'Open';
        echo '</div></div></td><td data-label="Status"><span class="badge '.($live?'badge--live':'').'">'.$status.'</span></td><td data-label="Updated">'.e(date('d M Y', strtotime((string)$row['updated_at']))).'</td><td data-label="Actions"><div class="row-actions"><a class="button button--secondary button--small" href="?action=edit&id='.(int)$row['id'].'">Edit</a>';
        if ($entityKey === 'successful_events') echo '<a class="button button--secondary button--small" href="/admin/successful-event-gallery.php?event='.(int)$row['id'].'">Gallery images</a>';
        echo '<form method="post"><input type="hidden" name="csrf" value="'.e(csrf_token()).'"><input type="hidden" name="action" value="delete"><input type="hidden" name="id" value="'.(int)$row['id'].'"><button class="button button--danger button--small" data-confirm="Delete this item permanently?">Delete</button></form></div></td></tr>';
    }
    echo '</tbody></table></div>';
}
page_end();
