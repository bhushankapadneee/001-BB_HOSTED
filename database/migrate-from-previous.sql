-- Backup your database before running this migration.
DROP TABLE IF EXISTS reviews;
ALTER TABLE upcoming_events ADD COLUMN IF NOT EXISTS duration_label VARCHAR(120) NOT NULL DEFAULT '' AFTER end_time, ADD COLUMN IF NOT EXISTS publish_status ENUM('Draft','Published') NOT NULL DEFAULT 'Draft' AFTER registration_url;
UPDATE upcoming_events SET publish_status=IF(is_published=1,'Published','Draft') WHERE publish_status='Draft';
ALTER TABLE successful_events ADD COLUMN IF NOT EXISTS category VARCHAR(120) NOT NULL DEFAULT '' AFTER main_image, ADD COLUMN IF NOT EXISTS publish_status ENUM('Draft','Published') NOT NULL DEFAULT 'Draft' AFTER category;
UPDATE successful_events SET publish_status=IF(is_published=1,'Published','Draft') WHERE publish_status='Draft';
ALTER TABLE job_openings ADD COLUMN IF NOT EXISTS required_skills TEXT NULL AFTER full_description, ADD COLUMN IF NOT EXISTS number_of_openings INT UNSIGNED NULL AFTER required_skills;
ALTER TABLE job_openings MODIFY opening_status ENUM('Open','Closed','Draft') NOT NULL DEFAULT 'Draft';
UPDATE job_openings SET opening_status='Draft' WHERE opening_status NOT IN ('Open','Closed','Draft');
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS source_page VARCHAR(255) NOT NULL DEFAULT '' AFTER message;
ALTER TABLE career_applications ADD COLUMN IF NOT EXISTS experience VARCHAR(120) NOT NULL DEFAULT '' AFTER job_title, ADD COLUMN IF NOT EXISTS skills TEXT NULL AFTER experience, ADD COLUMN IF NOT EXISTS cover_note TEXT NULL AFTER skills;

ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS last_name VARCHAR(60) NOT NULL DEFAULT '' AFTER first_name;
ALTER TABLE career_applications ADD COLUMN IF NOT EXISTS first_name VARCHAR(60) NOT NULL DEFAULT '' AFTER id, ADD COLUMN IF NOT EXISTS last_name VARCHAR(60) NOT NULL DEFAULT '' AFTER first_name;
UPDATE career_applications SET first_name=TRIM(SUBSTRING_INDEX(full_name,' ',1)), last_name=TRIM(SUBSTRING(full_name,CHAR_LENGTH(SUBSTRING_INDEX(full_name,' ',1))+1)) WHERE first_name='' AND full_name<>'';

INSERT IGNORE INTO successful_events (title,slug,event_date,venue_name,short_description,main_image,category,publish_status,is_featured) VALUES
('Auditorium Mall Activation','auditorium-mall-activation','2025-10-12','Auditorium Mall','A high-footfall mall activation designed for family-friendly engagement and live robotics demonstrations.','/field-project/auditorium-mall.jpg','Mall Activation','Published',1),
('CP67 Mall Activation','cp67-mall-activation','2025-11-09','CP67 Mall','A modular mall experience suited to medium-sized shopping centres with consistent weekday and weekend traffic.','/field-project/cp67-mall.jpg','Mall Activation','Published',0),
('Kopa Mall Activation','kopa-mall-activation','2025-12-07','Kopa Mall','A community-focused activation designed to attract local families and student groups with hands-on robotics experiences.','/field-project/kopa-mall.jpg','Mall Activation','Published',0),
('RCity Mall Activation','rcity-mall-activation','2026-01-18','R City Mall','An activation built for large regional malls with broad demographic reach and strong weekend visitor numbers.','/field-project/Rcity-mall.jpg','Mall Activation','Published',0);


-- Additional delivered Botbruz events. Placeholder image can be replaced from Admin.
INSERT IGNORE INTO successful_events (title,slug,event_date,venue_name,city,state,short_description,main_image,category,publish_status,is_featured) VALUES
('Nexus Westend Mall','nexus-westend-mall','2024-01-01','Nexus Westend Mall','Aundh, Pune','','A hands-on robotics experience bringing interactive technology into the mall.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Aero Mall','aero-mall','2025-01-01','Aero Mall','Pune','','An interactive robotics zone designed for hands-on visitor engagement.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Elpro City Square Mall','elpro-city-square-mall','2026-01-01','Elpro City Square Mall','Pune','','A robotics experience zone bringing hands-on technology into the retail space.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Capital Mall','capital-mall','2025-01-01','Capital Mall','Vasai','','An end-to-end interactive robotics installation built for visitor engagement.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Pavilion Mall','pavilion-mall','2025-01-01','Pavilion Mall','Pune','','A bespoke robotics zone creating an immersive hands-on technology experience.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Inorbit Mall','inorbit-mall-vadodara','2025-01-01','Inorbit Mall','Vadodara','','An interactive robotics experience designed for hands-on visitor engagement.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Phoenix Marketcity','phoenix-marketcity','2025-01-01','Phoenix Marketcity','Viman Nagar, Pune','','A premium robotics installation combining hands-on learning and interactive technology.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Parul University','parul-university','2026-01-01','Parul University','Vadodara','','A dedicated university robotics zone for hands-on learning and technology exploration.','/field-project/Rcity-mall.jpg','Robotics Zone','Published',0),
('Forum Mall','forum-mall-bengaluru','2026-01-01','Forum Mall','Bengaluru','','An interactive robotics zone designed for engaging hands-on experiences.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Nexus City Centre','nexus-city-centre-mysore','2026-01-01','Nexus City Centre','Mysore','','A hands-on robotics experience created for mall visitors.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Tapadia Mall','tapadia-mall-amravati','2026-01-01','Tapadia Mall','Amravati','','A robotics-focused interactive zone built for technology engagement.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Esplanade Mall Delhi','esplanade-mall-delhi','2026-01-01','Esplanade Mall','Delhi','','An interactive robotics zone bringing hands-on technology to mall visitors.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0),
('Esplanade Mall Bhubaneswar','esplanade-mall-bhubaneswar','2026-01-01','Esplanade Mall','Bhubaneswar','','A tailored robotics installation designed for hands-on technology engagement.','/field-project/Rcity-mall.jpg','Robotics / Interactive Experience','Published',0);
