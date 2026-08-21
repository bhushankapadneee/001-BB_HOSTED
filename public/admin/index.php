<?php
declare(strict_types=1);
require __DIR__.'/_core/bootstrap.php'; require_admin();
$cards=[
 'upcoming'=>['Upcoming Events','/admin/upcoming-events.php','SELECT COUNT(*) FROM upcoming_events'],
 'successful'=>['Successful Gallery Events','/admin/successful-event-gallery.php','SELECT COUNT(*) FROM successful_events'],
 'jobs'=>['Open Job Positions','/admin/job-openings.php',"SELECT COUNT(*) FROM job_openings WHERE opening_status='Open' AND is_published=1"],
 'enquiries'=>['New Website Enquiries','/admin/enquiries.php','SELECT COUNT(*) FROM enquiries'],
 'applications'=>['Career Applications','/admin/career-applications.php','SELECT COUNT(*) FROM career_applications'],
];
$counts=[];$recentEnquiries=[];$recentApplications=[];$nearest=null;
try{$pdo=db();foreach($cards as $key=>$c)$counts[$key]=(int)$pdo->query($c[2])->fetchColumn();$recentEnquiries=$pdo->query('SELECT id,first_name,email,interest,created_at FROM enquiries ORDER BY id DESC LIMIT 5')->fetchAll();$recentApplications=$pdo->query('SELECT id,full_name,email,job_title,created_at FROM career_applications ORDER BY id DESC LIMIT 5')->fetchAll();$nearest=$pdo->query("SELECT title,start_date,venue_name FROM upcoming_events WHERE publish_status='Published' AND start_date>=CURDATE() ORDER BY start_date ASC LIMIT 1")->fetch()?:null;}catch(Throwable $e){$counts=array_fill_keys(array_keys($cards),0);}
page_start('Dashboard','Website content, enquiries and recruitment at a glance.');
echo '<div class="metric-grid">';foreach($cards as $key=>[$label,$href])echo '<a class="metric-card" href="'.e($href).'"><span>'.e($label).'</span><strong>'.(int)($counts[$key]??0).'</strong><b>Manage →</b></a>';echo '</div>';
if($nearest) echo '<section class="panel"><span class="eyebrow">Nearest upcoming event</span><h2>'.e($nearest['title']).'</h2><p>'.e(date('d M Y',strtotime($nearest['start_date']))).' · '.e($nearest['venue_name']).'</p></section>';
echo '<div class="dashboard-grid"><section class="panel"><div class="panel-heading"><div><span class="eyebrow">Inbox</span><h2>Latest enquiries</h2></div><a href="/admin/enquiries.php">View all</a></div><div class="activity-list">';foreach($recentEnquiries as $r)echo '<a href="/admin/enquiries.php#enquiry-'.(int)$r['id'].'"><span><strong>'.e($r['first_name']).'</strong><small>'.e($r['interest']?:$r['email']).'</small></span><time>'.e(date('d M',strtotime($r['created_at']))).'</time></a>';echo '</div></section><section class="panel"><div class="panel-heading"><div><span class="eyebrow">Recruitment</span><h2>Latest applications</h2></div><a href="/admin/career-applications.php">View all</a></div><div class="activity-list">';foreach($recentApplications as $r)echo '<a href="/admin/career-applications.php#application-'.(int)$r['id'].'"><span><strong>'.e($r['full_name']).'</strong><small>'.e($r['job_title']?:$r['email']).'</small></span><time>'.e(date('d M',strtotime($r['created_at']))).'</time></a>';echo '</div></section></div>';page_end();
