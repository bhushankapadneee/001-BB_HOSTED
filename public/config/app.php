<?php
declare(strict_types=1);
return [
 'name'=>'Botbruz',
 'site_url'=>getenv('BOTBRUZ_SITE_URL') ?: 'https://botbruz.in',
 'delivery_email'=>getenv('BOTBRUZ_DELIVERY_EMAIL') ?: 'bhushankapadne002@gmail.com',
 'mail_from'=>getenv('BOTBRUZ_MAIL_FROM') ?: 'no-reply@botbruz.in',
 'max_image_bytes'=>5*1024*1024,
 'max_resume_bytes'=>5*1024*1024,
];
