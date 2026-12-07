(() => {
  'use strict';

  // React 18 UMD versiyasi burda islenir, build step-e ehtiyac qalmasin deye bele qurduq
  const { createElement: h, useState, useEffect, useRef, useMemo } = React;

  // Terjumeler burda saxlanilir, default dil ingiliscedi (en). Yeni dil elave etmek lazim olsa bura artir
  const I18N = {
    en: {
      page_title: 'UNEC | Azerbaijan State University of Economics',
      skip_link: 'Skip to main content',
      hub_prototype: 'Redesigned Prototype',
      hub_report: 'Audit, Checklist, Testing & Comparison',
      hub_slides: 'Final Presentation (Slides)',
      student_portal: 'Student Portal',
      faculty_portal: 'Faculty Portal',
      hotline: 'Hotline: 18 46',
      theme_light: 'Light',
      theme_dark: 'Dark',
      msg_theme_dark: 'Dark theme enabled.',
      msg_theme_light: 'Light theme enabled.',
      a11y_btn: 'Accessibility',
      a11y_text_size: 'Text size:',
      a11y_normal: '100% (Normal)',
      a11y_large: '115% (Large)',
      a11y_xlarge: '130% (Extra Large)',
      a11y_contrast: 'High Contrast',
      a11y_spacing: 'Wide Text Spacing',
      a11y_motion: 'Reduce Motion',
      a11y_reset: 'Reset',
      brand_subtitle: 'Azerbaijan State University of Economics',
      nav_menu: 'Menu',
      nav_university: 'University',
      nav_mission: 'Mission, Vision & Values',
      nav_stats: 'UNEC in Numbers',
      nav_strategy: 'UNEC-100 Development Strategy',
      nav_digital: 'Digital UNEC',
      nav_academics: 'Academics & Admissions',
      nav_faculties: 'Faculties & Schools',
      nav_bachelor: 'Undergraduate Admissions',
      nav_master: 'Graduate & MBA Programs',
      nav_dual: 'Dual Degree Programs',
      nav_news: 'News',
      nav_audit_slider: 'Audit Slider',
      nav_videos: 'Student Videos',
      nav_announcements: 'Announcements',
      nav_contact: 'Contact',
      search_label: 'Search website',
      search_placeholder: 'Search faculties, news...',
      search_btn: 'Search',
      search_clear: 'Clear search',
      hero_eyebrow: 'EXCELLENCE IN ECONOMICS, INNOVATION & LEADERSHIP',
      hero_title: 'Azerbaijan State University of Economics (UNEC)',
      hero_lead: 'Conducting high-quality research, delivering world-class education, and advancing inclusive academic opportunities grounded in universal values.',
      hero_cta_faculties: 'Explore Faculties',
      hero_cta_announcements: 'Admissions & Announcements',
      callout1_title: 'Studying at UNEC',
      callout1_desc: 'Discover 13 faculties and specialized schools offering programs in Azerbaijani, English, Turkish, and Russian.',
      callout1_link: 'Browse Academic Programs →',
      callout2_title: 'Dual Degrees & Global Mobility',
      callout2_desc: 'Earn internationally recognized diplomas across 9 dual-degree partnerships with leading universities.',
      callout2_link: 'Explore Dual Degrees →',
      stats_heading: 'UNEC Key Figures',
      stat_faculties: 'Faculties',
      stat_departments: 'Departments',
      stat_dual: 'Dual degree programs',
      stat_staff: 'Academic staff',
      stat_students: 'Students',
      news_title: 'In Focus: Research & University News',
      news_desc: 'Featured academic stories, international conferences, and research highlights from UNEC.',
      audit_slider_title: 'Previous Site Audit: 8 Critical Problems Solved',
      audit_slider_desc: 'Slide through the exact accessibility and usability issues found on the original unec.edu.az/az platform and how they were fixed here.',
      audit_before_label: 'BEFORE (unec.edu.az/az)',
      audit_after_label: 'AFTER (Redesigned UNEC)',
      audit_slide_of: (i, total) => `Issue ${i} / ${total}`,
      msg_audit_changed: (title, i, total) => `Issue ${i} of ${total}: ${title}.`,
      videos_title: 'Student Voices — UNEC Video Gallery',
      videos_desc: 'Watch real testimonials from UNEC local and international students, with full accessible transcripts.',
      video_prev: '← Previous',
      video_next: 'Next →',
      testi_btn: 'Read Video Transcript',
      faculties_title: 'Faculties & Academic Centers',
      faculties_desc: 'Filter by academic area or visit the respective faculty portal for curriculum details.',
      filter_all: 'All (13)',
      filter_econ: 'Economics & Business',
      filter_tech: 'Digital & Engineering',
      filter_intl: 'International Programs',
      filter_grad: 'Graduate & MBA',
      badge_intl: 'International',
      badge_tech: 'Technology',
      badge_econ: 'Economics',
      badge_eng: 'Engineering',
      badge_design: 'Design',
      badge_biz: 'Business',
      badge_special: 'Special Program',
      badge_grad: 'Graduate',
      badge_mba: 'MBA',
      badge_ext: 'Continuing Ed',
      events_title: 'Announcements & Upcoming Events',
      events_desc: 'Internship programs, academic resources, and international conferences.',
      badge_announcement: 'Announcement',
      partners_title: 'International Partners',
      partners_desc: 'Global universities and institutions collaborating with UNEC.',
      modal_close: 'Close',
      footer_title: 'UNEC — Azerbaijan State University of Economics',
      footer_desc: 'Accessible digital campus prototype engineered to WCAG 2.2 AA standards by Team 11.',
      footer_col1: 'Media & Students',
      footer_foreign: 'International Admissions',
      footer_orgs: 'Student Organizations',
      footer_col2: 'Campuses',
      footer_b1: 'Main Campus',
      footer_b2: 'Campus II',
      footer_b3: 'Campus III',
      footer_b4: 'Campus IV',
      footer_col3: 'Contact',
      footer_general: 'General Office: (+994 12) 437-10-86',
      footer_rector: 'Rector Reception: +994 12 492 59 03',
      footer_original: 'Official Site: unec.edu.az/az',
      footer_copy: '© 2026 UNEC — Digital Accessibility Project (Team 11)',
      msg_search_results: (q, n) => `${n} result(s) found for "${q}".`,
      msg_search_cleared: 'Search filter cleared.',
      msg_faculties_shown: (n) => `Showing ${n} faculties or schools.`,
      msg_video_changed: (name, i, total) => `Showing video ${i} of ${total}: ${name}.`,
      msg_a11y_open: 'Accessibility toolbar opened.',
      msg_a11y_closed: 'Accessibility toolbar closed.',
      msg_scale: (p) => `Text size set to ${p} percent.`,
      msg_contrast_on: 'High contrast mode enabled.',
      msg_contrast_off: 'High contrast mode disabled.',
      msg_spacing_on: 'Wide text spacing enabled.',
      msg_spacing_off: 'Standard text spacing restored.',
      msg_motion_on: 'Reduced motion enabled.',
      msg_motion_off: 'Standard motion restored.',
      msg_reset: 'All accessibility settings reset.',
      msg_lang: (l) => `Language changed to ${l}.`
    },
    az: {
      page_title: 'UNEC | Azərbaycan Dövlət İqtisad Universiteti',
      skip_link: 'Əsas məzmuna keç',
      hub_prototype: 'Yenidən Dizayn (Prototip)',
      hub_report: 'Audit, Checklist, Test & Müqayisə',
      hub_slides: 'Final Təqdimat (Slaydlar)',
      student_portal: 'Tələbə kabineti',
      faculty_portal: 'Müəllim kabineti',
      hotline: 'Qaynar xətt: 18 46',
      theme_light: 'Ağ',
      theme_dark: 'Qara',
      msg_theme_dark: 'Qara tema aktivləşdirildi.',
      msg_theme_light: 'Ağ tema aktivləşdirildi.',
      a11y_btn: 'Əlçatanlıq',
      a11y_text_size: 'Mətn ölçüsü:',
      a11y_normal: '100% (Normal)',
      a11y_large: '115% (Böyük)',
      a11y_xlarge: '130% (Çox böyük)',
      a11y_contrast: 'Yüksək Kontrast',
      a11y_spacing: 'Geniş Mətn Aralığı',
      a11y_motion: 'Hərəkəti Azalt',
      a11y_reset: 'Sıfırla',
      brand_subtitle: 'Azərbaycan Dövlət İqtisad Universiteti',
      nav_menu: 'Menyu',
      nav_university: 'Universitet',
      nav_mission: 'Missiya, vizyon və dəyərlərimiz',
      nav_stats: 'Rəqəmlərlə UNEC',
      nav_strategy: 'UNEC-100 İnkişaf Strategiyası',
      nav_digital: 'Rəqəmsal UNEC',
      nav_academics: 'Təhsil və Qəbul',
      nav_faculties: 'Fakültələr və Məktəblər',
      nav_bachelor: 'Bakalavriat qəbulu',
      nav_master: 'Magistratura və MBA',
      nav_dual: 'İkili diplom proqramları',
      nav_news: 'Xəbərlər',
      nav_audit_slider: 'Audit Slayderi',
      nav_videos: 'Tələbə Videoları',
      nav_announcements: 'Elanlar',
      nav_contact: 'Əlaqə',
      search_label: 'Saytda axtarış sözü',
      search_placeholder: 'Fakültə, xəbər axtar...',
      search_btn: 'Axtar',
      search_clear: 'Axtarışı təmizlə',
      hero_eyebrow: 'İQTİSADİYYAT, İNNOVASİYA VƏ LİDERLİKDƏ MÜTƏRƏQQİ TƏHSİL',
      hero_title: 'Azərbaycan Dövlət İqtisad Universiteti (UNEC)',
      hero_lead: 'Ölkə və insanlıq naminə universal dəyərlərə əsaslanaraq, yüksək keyfiyyətli tədqiqatlar aparmaq, təhsil vermək və inklüziv sosial xidmətlər göstərmək.',
      hero_cta_faculties: 'Fakültələri araşdır',
      hero_cta_announcements: 'Qəbul və Elanlar',
      callout1_title: 'UNEC-də Təhsil',
      callout1_desc: 'Azərbaycan, ingilis, türk və rus dillərində tədris olunan 13 fakültə və ixtisaslaşmış məktəbi kəşf edin.',
      callout1_link: 'Tədris Proqramlarına Bax →',
      callout2_title: 'İkili Diplom və Qlobal İmkanlar',
      callout2_desc: 'Aparıcı xarici universitetlərlə 9 ikili diplom proqramı çərçivəsində beynəlxalq diplom əldə edin.',
      callout2_link: 'İkili Diplom Proqramları →',
      stats_heading: 'UNEC Əsas Göstəriciləri',
      stat_faculties: 'Fakültələr',
      stat_departments: 'Kafedralar',
      stat_dual: 'İkili diplom proqramı',
      stat_staff: 'Professor-müəllim heyəti',
      stat_students: 'Tələbə sayı',
      news_title: 'Fokusda: Tədqiqat və Universitet Xəbərləri',
      news_desc: 'UNEC-dən seçilmiş akademik xəbərlər, beynəlxalq konfranslar və elmi tədqiqatlar.',
      audit_slider_title: 'Əvvəlki Saytın Auditi: Həll Edilmiş 8 Kritik Problem',
      audit_slider_desc: 'Orijinal unec.edu.az/az saytında aşkar edilmiş əsas əlçatanlıq və istifadə rahatlığı problemlərini və bu versiyadakı həlləri slayderlə izləyin.',
      audit_before_label: 'ƏVVƏL (unec.edu.az/az)',
      audit_after_label: 'SONRA (Yenidən Dizayn)',
      audit_slide_of: (i, total) => `Problem ${i} / ${total}`,
      msg_audit_changed: (title, i, total) => `${total} problemdən ${i}-ci: ${title}.`,
      videos_title: 'Tələbələrimizin Fikirləri — Video Qalereya',
      videos_desc: 'Yerli və beynəlxalq UNEC tələbələrinin real video müsahibələri və tam mətn transkriptləri.',
      video_prev: '← Əvvəlki',
      video_next: 'Növbəti →',
      testi_btn: 'Video Transkripti Oxu',
      faculties_title: 'Fakültələr və Tədris Mərkəzləri',
      faculties_desc: 'İstiqamətə görə süzgəcdən keçirin və ya ətraflı məlumat üçün müvafiq fakültə səhifəsinə keçin.',
      filter_all: 'Hamısı (13)',
      filter_econ: 'İqtisadiyyat və Biznes',
      filter_tech: 'Rəqəmsal və Mühəndislik',
      filter_intl: 'Beynəlxalq Proqramlar',
      filter_grad: 'Magistratura və MBA',
      badge_intl: 'Beynəlxalq',
      badge_tech: 'Texnologiya',
      badge_econ: 'İqtisadiyyat',
      badge_eng: 'Mühəndislik',
      badge_design: 'Dizayn',
      badge_biz: 'Biznes',
      badge_special: 'Xüsusi Proqram',
      badge_grad: 'Magistratura',
      badge_mba: 'MBA',
      badge_ext: 'Əlavə Təhsil',
      events_title: 'Elanlar və Qarşıdakı Tədbirlər',
      events_desc: 'Təcrübə proqramları, akademik resurslar və beynəlxalq tədbirlər.',
      badge_announcement: 'Elan',
      partners_title: 'Beynəlxalq Tərəfdaşlar',
      partners_desc: 'UNEC ilə əməkdaşlıq edən qlobal universitetlər və təşkilatlar.',
      modal_close: 'Bağla',
      footer_title: 'UNEC — Azərbaycan Dövlət İqtisad Universiteti',
      footer_desc: 'Team 11 tərəfindən WCAG 2.2 AA standartlarına uyğun hazırlanmış əlçatan rəqəmsal kampus prototipi.',
      footer_col1: 'Media və Tələbə',
      footer_foreign: 'Əcnəbilərin qəbulu',
      footer_orgs: 'Tələbə Təşkilatları',
      footer_col2: 'Tədris Binaları',
      footer_b1: 'Əsas tədris binası',
      footer_b2: 'II tədris binası',
      footer_b3: 'III tədris binası',
      footer_b4: 'IV tədris binası',
      footer_col3: 'Əlaqə',
      footer_general: 'Ümumi şöbə: (+994 12) 437-10-86',
      footer_rector: 'Rektorun qəbulu: +994 12 492 59 03',
      footer_original: 'Rəsmi sayt: unec.edu.az/az',
      footer_copy: '© 2026 UNEC — Rəqəmsal Əlçatanlıq Layihəsi (Team 11)',
      msg_search_results: (q, n) => `"${q}" sorğusu üzrə ${n} nəticə tapıldı.`,
      msg_search_cleared: 'Axtarış filtri təmizləndi.',
      msg_faculties_shown: (n) => `${n} fakültə və ya məktəb göstərilir.`,
      msg_video_changed: (name, i, total) => `${total} videodan ${i}-ci göstərilir: ${name}.`,
      msg_a11y_open: 'Əlçatanlıq paneli açıldı.',
      msg_a11y_closed: 'Əlçatanlıq paneli bağlandı.',
      msg_scale: (p) => `Mətn ölçüsü ${p} faizə ayarlandı.`,
      msg_contrast_on: 'Yüksək kontrast rejimi aktivləşdirildi.',
      msg_contrast_off: 'Yüksək kontrast rejimi söndürüldü.',
      msg_spacing_on: 'Geniş mətn aralığı aktivləşdirildi.',
      msg_spacing_off: 'Standart mətn aralığı bərpa edildi.',
      msg_motion_on: 'Hərəkət azaldılması aktivləşdirildi.',
      msg_motion_off: 'Standart keçidlər bərpa edildi.',
      msg_reset: 'Bütün əlçatanlıq ayarları sıfırlandı.',
      msg_lang: (l) => `Dil seçimi: ${l}.`
    },
    ru: {
      page_title: 'UNEC | Азербайджанский Государственный Экономический Университет',
      skip_link: 'Перейти к основному содержанию',
      hub_prototype: 'Обновлённый прототип',
      hub_report: 'Аудит, Чек-лист, Тесты и Сравнение',
      hub_slides: 'Финальная презентация',
      student_portal: 'Кабинет студента',
      faculty_portal: 'Кабинет преподавателя',
      hotline: 'Горячая линия: 18 46',
      theme_light: 'Светлая',
      theme_dark: 'Тёмная',
      msg_theme_dark: 'Тёмная тема включена.',
      msg_theme_light: 'Светлая тема включена.',
      a11y_btn: 'Доступность',
      a11y_text_size: 'Размер текста:',
      a11y_normal: '100% (Обычный)',
      a11y_large: '115% (Крупный)',
      a11y_xlarge: '130% (Очень крупный)',
      a11y_contrast: 'Высокий контраст',
      a11y_spacing: 'Широкий интервал',
      a11y_motion: 'Уменьшить анимацию',
      a11y_reset: 'Сбросить',
      brand_subtitle: 'Азербайджанский Государственный Экономический Университет',
      nav_menu: 'Меню',
      nav_university: 'Университет',
      nav_mission: 'Миссия, видение и ценности',
      nav_stats: 'UNEC в цифрах',
      nav_strategy: 'Стратегия развития UNEC-100',
      nav_digital: 'Цифровой UNEC',
      nav_academics: 'Образование и приём',
      nav_faculties: 'Факультеты и школы',
      nav_bachelor: 'Бакалавриат',
      nav_master: 'Магистратура и MBA',
      nav_dual: 'Программы двойного диплома',
      nav_news: 'Новости',
      nav_audit_slider: 'Слайдер аудита',
      nav_videos: 'Видео студентов',
      nav_announcements: 'Объявления',
      nav_contact: 'Контакты',
      search_label: 'Поиск по сайту',
      search_placeholder: 'Поиск факультетов, новостей...',
      search_btn: 'Найти',
      search_clear: 'Очистить поиск',
      hero_eyebrow: 'ПЕРЕДОВОЕ ОБРАЗОВАНИЕ В ЭКОНОМИКЕ И ИННОВАЦИЯХ',
      hero_title: 'Азербайджанский Государственный Экономический Университет (UNEC)',
      hero_lead: 'Проведение качественных научных исследований, предоставление образования и инклюзивных социальных услуг на основе универсальных ценностей.',
      hero_cta_faculties: 'Смотреть факультеты',
      hero_cta_announcements: 'Объявления и приём',
      callout1_title: 'Обучение в UNEC',
      callout1_desc: '13 факультетов и школ с обучением на азербайджанском, английском, турецком и русском языках.',
      callout1_link: 'Смотреть программы →',
      callout2_title: 'Двойные дипломы и мобильность',
      callout2_desc: 'Получите международный диплом в рамках 9 программ двойного диплома с ведущими вузами.',
      callout2_link: 'Программы двойного диплома →',
      stats_heading: 'Ключевые показатели UNEC',
      stat_faculties: 'Факультеты',
      stat_departments: 'Кафедры',
      stat_dual: 'Программы двойного диплома',
      stat_staff: 'Профессорско-преподавательский состав',
      stat_students: 'Студенты',
      news_title: 'В фокусе: Исследования и новости UNEC',
      news_desc: 'Ключевые академические события, конференции и научные публикации.',
      audit_slider_title: 'Аудит старого сайта: 8 решённых проблем',
      audit_slider_desc: 'Пролистайте ключевые проблемы доступности на оригинальном сайте unec.edu.az/az и их решения в новой версии.',
      audit_before_label: 'ДО (unec.edu.az/az)',
      audit_after_label: 'ПОСЛЕ (Новый UNEC)',
      audit_slide_of: (i, total) => `Проблема ${i} / ${total}`,
      msg_audit_changed: (title, i, total) => `Проблема ${i} из ${total}: ${title}.`,
      videos_title: 'Голоса студентов — Видеогалерея UNEC',
      videos_desc: 'Реальные видеоотзывы студентов UNEC с полными текстовыми транскриптами.',
      video_prev: '← Назад',
      video_next: 'Вперёд →',
      testi_btn: 'Читать транскрипт видео',
      faculties_title: 'Факультеты и учебные центры',
      faculties_desc: 'Фильтруйте по направлению или перейдите на страницу факультета.',
      filter_all: 'Все (13)',
      filter_econ: 'Экономика и бизнес',
      filter_tech: 'Цифровые технологии и инженерия',
      filter_intl: 'Международные программы',
      filter_grad: 'Магистратура и MBA',
      badge_intl: 'Международный',
      badge_tech: 'Технологии',
      badge_econ: 'Экономика',
      badge_eng: 'Инженерия',
      badge_design: 'Дизайн',
      badge_biz: 'Бизнес',
      badge_special: 'Спецпрограмма',
      badge_grad: 'Магистратура',
      badge_mba: 'MBA',
      badge_ext: 'Доп. образование',
      events_title: 'Объявления и предстоящие события',
      events_desc: 'Стажировки, академические ресурсы и международные конференции.',
      badge_announcement: 'Объявление',
      partners_title: 'Международные партнёры',
      partners_desc: 'Университеты и организации, сотрудничающие с UNEC.',
      modal_close: 'Закрыть',
      footer_title: 'UNEC — Азербайджанский Государственный Экономический Университет',
      footer_desc: 'Доступный цифровой кампус, разработанный Team 11 по стандарту WCAG 2.2 AA.',
      footer_col1: 'Медиа и студенты',
      footer_foreign: 'Приём иностранных студентов',
      footer_orgs: 'Студенческие организации',
      footer_col2: 'Учебные корпуса',
      footer_b1: 'Главный корпус',
      footer_b2: 'Корпус II',
      footer_b3: 'Корпус III',
      footer_b4: 'Корпус IV',
      footer_col3: 'Контакты',
      footer_general: 'Общий отдел: (+994 12) 437-10-86',
      footer_rector: 'Приёмная ректора: +994 12 492 59 03',
      footer_original: 'Официальный сайт: unec.edu.az/az',
      footer_copy: '© 2026 UNEC — Проект цифровой доступности (Team 11)',
      msg_search_results: (q, n) => `Найдено результатов по запросу "${q}": ${n}.`,
      msg_search_cleared: 'Фильтр поиска сброшен.',
      msg_faculties_shown: (n) => `Показано факультетов: ${n}.`,
      msg_video_changed: (name, i, total) => `Видео ${i} из ${total}: ${name}.`,
      msg_a11y_open: 'Панель доступности открыта.',
      msg_a11y_closed: 'Панель доступности закрыта.',
      msg_scale: (p) => `Размер текста установлен на ${p}%.`,
      msg_contrast_on: 'Высокий контраст включён.',
      msg_contrast_off: 'Высокий контраст выключен.',
      msg_spacing_on: 'Широкий интервал текста включён.',
      msg_spacing_off: 'Стандартный интервал восстановлен.',
      msg_motion_on: 'Уменьшение анимации включено.',
      msg_motion_off: 'Стандартная анимация восстановлена.',
      msg_reset: 'Настройки доступности сброшены.',
      msg_lang: (l) => `Язык изменён: ${l}.`
    },
    tr: {
      page_title: 'UNEC | Azerbaycan Devlet Ekonomi Üniversitesi',
      skip_link: 'Ana içeriğe geç',
      hub_prototype: 'Yeniden Tasarım (Prototip)',
      hub_report: 'Denetim, Kontrol Listesi, Test ve Karşılaştırma',
      hub_slides: 'Final Sunumu',
      student_portal: 'Öğrenci Portalı',
      faculty_portal: 'Akademisyen Portalı',
      hotline: 'Danışma Hattı: 18 46',
      theme_light: 'Açık',
      theme_dark: 'Koyu',
      msg_theme_dark: 'Koyu tema etkinleştirildi.',
      msg_theme_light: 'Açık tema etkinleştirildi.',
      a11y_btn: 'Erişilebilirlik',
      a11y_text_size: 'Metin boyutu:',
      a11y_normal: '100% (Normal)',
      a11y_large: '115% (Büyük)',
      a11y_xlarge: '130% (Çok Büyük)',
      a11y_contrast: 'Yüksek Kontrast',
      a11y_spacing: 'Geniş Metin Aralığı',
      a11y_motion: 'Hareketi Azalt',
      a11y_reset: 'Sıfırla',
      brand_subtitle: 'Azerbaycan Devlet Ekonomi Üniversitesi',
      nav_menu: 'Menü',
      nav_university: 'Üniversite',
      nav_mission: 'Misyon, Vizyon ve Değerler',
      nav_stats: 'Rakamlarla UNEC',
      nav_strategy: 'UNEC-100 Gelişim Stratejisi',
      nav_digital: 'Dijital UNEC',
      nav_academics: 'Eğitim ve Kabul',
      nav_faculties: 'Fakülteler ve Okullar',
      nav_bachelor: 'Lisans Kabulü',
      nav_master: 'Yüksek Lisans ve MBA',
      nav_dual: 'Çift Diploma Programları',
      nav_news: 'Haberler',
      nav_audit_slider: 'Denetim Slaydı',
      nav_videos: 'Öğrenci Videoları',
      nav_announcements: 'Duyurular',
      nav_contact: 'İletişim',
      search_label: 'Sitede ara',
      search_placeholder: 'Fakülte, haber ara...',
      search_btn: 'Ara',
      search_clear: 'Aramayı temizle',
      hero_eyebrow: 'EKONOMİ, İNOVASYON VE LİDERLİKTE MÜKEMMELİYET',
      hero_title: 'Azerbaycan Devlet Ekonomi Üniversitesi (UNEC)',
      hero_lead: 'Evrensel değerlere dayanarak yüksek kaliteli araştırmalar yürütmek, eğitim vermek ve kapsayıcı sosyal hizmetler sunmak.',
      hero_cta_faculties: 'Fakülteleri İncele',
      hero_cta_announcements: 'Duyurular ve Başvuru',
      callout1_title: 'UNEC’te Eğitim',
      callout1_desc: 'Azerbaycanca, İngilizce, Türkçe ve Rusça eğitim veren 13 fakülte ve yüksekokulu keşfedin.',
      callout1_link: 'Programları İncele →',
      callout2_title: 'Çift Diploma ve Küresel Değişim',
      callout2_desc: 'Önde gelen üniversitelerle 9 çift diploma programı kapsamında uluslararası diploma kazanın.',
      callout2_link: 'Çift Diploma Programları →',
      stats_heading: 'UNEC Temel Göstergeleri',
      stat_faculties: 'Fakülte',
      stat_departments: 'Bölüm',
      stat_dual: 'Çift diploma programı',
      stat_staff: 'Akademik kadro',
      stat_students: 'Öğrenci sayısı',
      news_title: 'Odakta: Araştırma ve Üniversite Haberleri',
      news_desc: 'UNEC’ten öne çıkan akademik haberler, konferanslar ve araştırmalar.',
      audit_slider_title: 'Önceki Site Denetimi: Çözülen 8 Kritik Sorun',
      audit_slider_desc: 'Orijinal unec.edu.az/az sitesinde tespit edilen erişilebilirlik sorunlarını ve bu tasarımdaki çözümlerini inceleyin.',
      audit_before_label: 'ÖNCE (unec.edu.az/az)',
      audit_after_label: 'SONRA (Yeni UNEC)',
      audit_slide_of: (i, total) => `Sorun ${i} / ${total}`,
      msg_audit_changed: (title, i, total) => `${total} sorundan ${i}.: ${title}.`,
      videos_title: 'Öğrenci Görüşleri — UNEC Video Galerisi',
      videos_desc: 'Yerel ve uluslararası UNEC öğrencilerinin gerçek video röportajları ve tam metin dökümleri.',
      video_prev: '← Önceki',
      video_next: 'Sonraki →',
      testi_btn: 'Video Dökümünü Oku',
      faculties_title: 'Fakülteler ve Eğitim Merkezleri',
      faculties_desc: 'Alana göre filtreleyin veya detaylı bilgi için ilgili fakülte sayfasına gidin.',
      filter_all: 'Tümü (13)',
      filter_econ: 'Ekonomi ve İşletme',
      filter_tech: 'Dijital ve Mühendislik',
      filter_intl: 'Uluslararası Programlar',
      filter_grad: 'Lisansüstü ve MBA',
      badge_intl: 'Uluslararası',
      badge_tech: 'Teknoloji',
      badge_econ: 'Ekonomi',
      badge_eng: 'Mühendislik',
      badge_design: 'Tasarım',
      badge_biz: 'İşletme',
      badge_special: 'Özel Program',
      badge_grad: 'Yüksek Lisans',
      badge_mba: 'MBA',
      badge_ext: 'Sürekli Eğitim',
      events_title: 'Duyurular ve Yaklaşan Etkinlikler',
      events_desc: 'Staj programları, akademik kaynaklar ve uluslararası konferanslar.',
      badge_announcement: 'Duyuru',
      partners_title: 'Uluslararası Ortaklar',
      partners_desc: 'UNEC ile iş birliği yapan küresel üniversiteler ve kurumlar.',
      modal_close: 'Kapat',
      footer_title: 'UNEC — Azerbaycan Devlet Ekonomi Üniversitesi',
      footer_desc: 'Team 11 tarafından WCAG 2.2 AA standartlarına uygun geliştirilen erişilebilir dijital kampüs prototipi.',
      footer_col1: 'Medya ve Öğrenciler',
      footer_foreign: 'Yabancı Uyruklu Kabulü',
      footer_orgs: 'Öğrenci Toplulukları',
      footer_col2: 'Yerleşkeler',
      footer_b1: 'Ana Yerleşke',
      footer_b2: 'II. Yerleşke',
      footer_b3: 'III. Yerleşke',
      footer_b4: 'IV. Yerleşke',
      footer_col3: 'İletişim',
      footer_general: 'Genel Sekreterlik: (+994 12) 437-10-86',
      footer_rector: 'Rektörlük: +994 12 492 59 03',
      footer_original: 'Resmi Site: unec.edu.az/az',
      footer_copy: '© 2026 UNEC — Dijital Erişilebilirlik Projesi (Team 11)',
      msg_search_results: (q, n) => `"${q}" araması için ${n} sonuç bulundu.`,
      msg_search_cleared: 'Arama filtresi temizlendi.',
      msg_faculties_shown: (n) => `${n} fakülte veya okul gösteriliyor.`,
      msg_video_changed: (name, i, total) => `${total} videodan ${i}. gösteriliyor: ${name}.`,
      msg_a11y_open: 'Erişilebilirlik paneli açıldı.',
      msg_a11y_closed: 'Erişilebilirlik paneli kapatıldı.',
      msg_scale: (p) => `Metin boyutu yüzde ${p} olarak ayarlandı.`,
      msg_contrast_on: 'Yüksek kontrast modu etkinleştirildi.',
      msg_contrast_off: 'Yüksek kontrast modu kapatıldı.',
      msg_spacing_on: 'Geniş metin aralığı etkinleştirildi.',
      msg_spacing_off: 'Standart metin aralığı geri yüklendi.',
      msg_motion_on: 'Hareket azaltma etkinleştirildi.',
      msg_motion_off: 'Standart geçişler geri yüklendi.',
      msg_reset: 'Tüm erişilebilirlik ayarları sıfırlandı.',
      msg_lang: (l) => `Dil seçildi: ${l}.`
    }
  };

  const STATS_DATA = [
    { id: 'faculties', target: 14, suffix: '', labelKey: 'stat_faculties' },
    { id: 'departments', target: 17, suffix: '', labelKey: 'stat_departments' },
    { id: 'dual', target: 9, suffix: '', labelKey: 'stat_dual' },
    { id: 'staff', target: 738, suffix: '+', labelKey: 'stat_staff' },
    { id: 'students', target: 20000, suffix: '', formatComma: true, labelKey: 'stat_students' }
  ];

  // Evvelki UNEC saytinin (unec.edu.az/az) auditden cixan 8 esas problemi - slayder bunu gosterir
  const AUDIT_SLIDES_DATA = [
    {
      id: 'p1',
      wcag: 'WCAG 1.1.1 Non-text Content (Level A)',
      title: {
        en: '65 of 98 Images Had No Text Description',
        az: '98 Şəkildən 65-də Açıqlama Mətni Yox İdi',
        ru: 'У 65 из 98 изображений не было текстового описания',
        tr: '98 Görselin 65’inde Açıklama Metni Yoktu'
      },
      before: {
        en: 'News cards, announcements, slider banners, and partner logos on unec.edu.az/az lacked descriptive text, leaving screen readers unable to explain what the images showed.',
        az: 'unec.edu.az/az saytındakı xəbərlər, elanlar, slayd şəkilləri və tərəfdaş loqoları üçün izahlı mətn yazılmadığına görə görmə məhdudiyyətli istifadəçilərin ekran oxuyucu proqramları şəkillərin nə olduğunu səsləndirə bilmirdi.',
        ru: 'Карточки новостей, объявления и логотипы партнёров не имели описания, из-за чего программы чтения с экрана не могли озвучить, что изображено на картинках.',
        tr: 'Haber kartları, duyurular ve ortak logolarında açıklayıcı metin bulunmadığı için ekran okuyucular görsellerin ne anlattığını seslendiremiyordu.'
      },
      after: {
        en: 'Every logo and image now has a clear text description, and news and announcement titles are presented as readable text.',
        az: 'Hər bir loqo və şəkil üçün aydın təsvir əlavə edilib, xəbər və elan başlıqları isə oxunaqlı mətn şəklində təqdim olunub.',
        ru: 'Для каждого логотипа и изображения добавлено понятное описание, а новости и объявления оформлены в виде обычного читаемого текста.',
        tr: 'Tüm logolar ve görseller için açıklayıcı metinler eklendi; haber ve duyurular okunabilir metin olarak sunuldu.'
      }
    },
    {
      id: 'p2',
      wcag: 'WCAG 2.4.4 Link Purpose (Level A)',
      title: {
        en: '53 Links Contained Only Icons or Images',
        az: '53 Keçiddə Yalnız İkon və ya Şəkil Var İdi',
        ru: '53 ссылки состояли только из иконок или картинок',
        tr: '53 Bağlantı Yalnızca İkon veya Görsel İçeriyordu'
      },
      before: {
        en: '53 links had no visible or spoken label, causing screen readers to read out raw web addresses instead of explaining where the link goes.',
        az: 'Saytdakı 53 keçid (link) üzərində heç bir yazı olmadığı üçün ekran oxuyucu proqramlar istifadəçiyə hara gedəcəyini deyil, sadəcə uzun veb ünvanı oxuyurdu.',
        ru: 'У 53 ссылок не было текстового названия, поэтому программы чтения с экрана зачитывали длинные веб-адреса вместо понятного назначения.',
        tr: '53 bağlantıda açıklayıcı yazı olmadığı için ekran okuyucular bağlantının nereye gittiğini söylemek yerine uzun web adresini okuyordu.'
      },
      after: {
        en: 'Every navigation, partner, and article link now has a clear, meaningful label explaining its destination.',
        az: 'Bütün menyu, tərəfdaş və xəbər keçidlərinə istifadəçinin hara yönləndiriləcəyini aydın bildirən mətnlər əlavə edilib.',
        ru: 'Каждая ссылка в меню, блоке партнёров и новостях получила понятное текстовое название.',
        tr: 'Tüm menü, ortak ve haber bağlantılarına kullanıcının nereye gideceğini açıkça belirten anlamlı metinler eklendi.'
      }
    },
    {
      id: 'p3',
      wcag: 'WCAG 2.1.1 Keyboard Access (Level A)',
      title: {
        en: 'Keyboard Users Could Not Open Menu or Search',
        az: 'Klaviatura İstifadəçiləri Menyu və Axtarışı Aça Bilmirdi',
        ru: 'Пользователи клавиатуры не могли открыть меню и поиск',
        tr: 'Klavye Kullanıcıları Menü ve Aramayı Açamıyordu'
      },
      before: {
        en: 'Mobile menu and search controls were built with hidden toggles, making them completely unreachable using only the Tab key.',
        az: 'Mobil menyu və axtarış düymələri gizli mexanizmlərlə qurulduğu üçün siçansız (yalnız klaviatura ilə) istifadə edənlər Tab düyməsi ilə onları aça bilmirdi.',
        ru: 'Мобильное меню и поиск работали через скрытые переключатели, поэтому их нельзя было открыть с помощью клавиши Tab.',
        tr: 'Mobil menü ve arama butonları gizli mekanizmalarla yapıldığı için yalnızca klavye kullananlar Tab tuşuyla bunlara ulaşamıyordu.'
      },
      after: {
        en: 'Controls now work seamlessly with a keyboard: users can navigate with Tab, close with Escape, and see a clear focus outline.',
        az: 'Düymələr tam klaviatura dəstəyi ilə yenidən qurulub: Tab ilə seçmək, Escape ilə bağlamaq və aktiv elementin üzərində aydın çərçivə görmək mümkündür.',
        ru: 'Все кнопки полностью поддерживают управление с клавиатуры: переход по Tab, закрытие по Escape и чёткая рамка выделения.',
        tr: 'Kontroller klavyeyle tam uyumlu hale getirildi: Tab ile gezinme, Escape ile kapatma ve belirgin odak çerçevesi eklendi.'
      }
    },
    {
      id: 'p4',
      wcag: 'WCAG 2.4.1 Bypass Blocks (Level A)',
      title: {
        en: 'Missing Page Sections and Skip-to-Content Button',
        az: 'Səhifə Bölmələri və "Əsas Məzmuna Keç" Düyməsi Yox İdi',
        ru: 'Отсутствовали разделы страницы и кнопка быстрого перехода',
        tr: 'Sayfa Bölümleri ve "İçeriğe Atla" Düğmesi Yoktu'
      },
      before: {
        en: 'The original site did not separate navigation and main content areas, forcing keyboard users to step through dozens of menu links on every page.',
        az: 'Orijinal saytda menyu və əsas məzmun bölmələri aydın ayrılmamışdı, buna görə klaviatura istifadəçiləri hər səhifədə bütün menyunu tək-tək keçməli olurdu.',
        ru: 'На исходном сайте не были выделены области меню и основного текста, из-за чего пользователям клавиатуры приходилось каждый раз проходить все ссылки шапки.',
        tr: 'Orijinal sitede menü ve ana içerik alanları ayrılmadığı için klavye kullanıcıları her sayfada tüm üst menü bağlantılarını tek tek geçmek zorunda kalıyordu.'
      },
      after: {
        en: 'All page regions (header, navigation, main content, footer) are clearly structured, with a Skip-to-Content button for quick access.',
        az: 'Səhifənin bütün əsas hissələri (başlıq, menyu, əsas məzmun, alt hissə) aydın ayrılıb və birbaşa əsas məzmuna keçid düyməsi əlavə edilib.',
        ru: 'Основные части страницы (шапка, меню, основной контент, подвал) чётко разделены, добавлена кнопка быстрого перехода к содержанию.',
        tr: 'Sayfanın tüm ana bölümleri (üst alan, menü, ana içerik, alt alan) netleştirildi ve doğrudan içeriğe atlama düğmesi eklendi.'
      }
    },
    {
      id: 'p5',
      wcag: 'WCAG 1.3.1 Info & Relationships (Level A)',
      title: {
        en: 'Broken Heading Order (No Main Heading)',
        az: 'Pozulmuş Başlıq Ardıcıllığı (Əsas Başlıq Yox İdi)',
        ru: 'Нарушенный порядок заголовков (не было главного заголовка)',
        tr: 'Bozuk Başlık Sıralaması (Ana Başlık Yoktu)'
      },
      before: {
        en: 'The page had no main heading, contained empty headings, and skipped heading levels, making it hard for screen readers to follow the page structure.',
        az: 'Səhifədə əsas başlıq yox idi, bəzi başlıqlar boş qalmışdı və səviyyələr arasında kəskin atlamalar var idi — bu da ekran oxuyucuların səhifə strukturunu anlamasını pozurdu.',
        ru: 'На странице отсутствовал главный заголовок, встречались пустые заголовки и пропуски уровней, что мешало ориентации по структуре.',
        tr: 'Sayfada ana başlık yoktu, boş başlıklar vardı ve başlık seviyeleri atlanıyordu; bu da ekran okuyucuların sayfa yapısını anlamasını zorlaştırıyordu.'
      },
      after: {
        en: 'One clear main heading at the top is followed by properly ordered section and card headings throughout the page.',
        az: 'Səhifənin girişində tək əsas başlıq, ardınca isə bölmələr və kartlar üçün düzgün, ardıcıl başlıq sırası qurulub.',
        ru: 'В начале страницы задан единый главный заголовок, а далее выстроена последовательная иерархия заголовков разделов и карточек.',
        tr: 'Sayfa girişinde tek bir ana başlık, ardından bölümler ve kartlar için düzenli ve sıralı başlık yapısı oluşturuldu.'
      }
    },
    {
      id: 'p6',
      wcag: 'WCAG 3.3.2 Labels or Instructions (Level A)',
      title: {
        en: 'Unlabeled Search Fields',
        az: 'Aydın Etiketi Olmayan Axtarış Sahələri',
        ru: 'Поля поиска без понятных подписей',
        tr: 'Etiketsiz Arama Alanları'
      },
      before: {
        en: 'Search inputs only showed temporary hint text without a proper label, so assistive tools could not clearly identify the field.',
        az: 'Axtarış xanalarının içində yalnız solğun "axtar" yazısı var idi, lakin köməkçi proqramlar üçün rəsmi ad etiketi verilməmişdi.',
        ru: 'Поля поиска содержали только текст-подсказку без привязанной подписи, поэтому вспомогательные программы не могли определить их назначение.',
        tr: 'Arama kutularında yalnızca geçici ipucu yazısı vardı, yardımcı araçların tanıyacağı resmi bir etiket bulunmuyordu.'
      },
      after: {
        en: 'Search fields now have properly linked labels and automatically announce search result counts to assistive technologies.',
        az: 'Axtarış sahəsinə düzgün ad etiketi bağlanıb və axtarış zamanı tapılan nəticələrin sayı istifadəçiyə avtomatik səsləndirilir.',
        ru: 'К полям поиска привязаны корректные подписи, а количество найденных результатов озвучивается автоматически.',
        tr: 'Arama alanlarına doğru etiketler bağlandı ve arama sonuçlarının sayısı kullanıcıya otomatik olarak duyuruluyor.'
      }
    },
    {
      id: 'p7',
      wcag: 'WCAG 1.4.3 Contrast Minimum (Level AA)',
      title: {
        en: 'Low-Contrast Footer & No Personalization Tools',
        az: 'Aşağı Kontrastlı Alt Hissə və Fərdiləşdirmə Alətinin Olmaması',
        ru: 'Низкий контраст внизу страницы и отсутствие настроек',
        tr: 'Düşük Kontrastlı Alt Alan ve Kişiselleştirme Eksikliği'
      },
      before: {
        en: 'Footer text used faint colors below the 4.5:1 readability standard, and users had no way to adjust text size or contrast.',
        az: 'Saytın alt hissəsindəki yazılar çox solğun rəngdə olduğu üçün oxumaq çətin idi (tələb olunan 4.5:1 kontrast həddindən aşağı) və mətni böyütmək üçün alət yox idi.',
        ru: 'Текст в нижней части сайта был слишком бледным и не соответствовал стандарту контрастности 4.5:1, а настроек шрифта и контраста не было.',
        tr: 'Sayfanın alt kısmındaki yazılar 4.5:1 okunabilirlik sınırının altında soluk renklerdeydi ve yazı boyutunu büyütme aracı yoktu.'
      },
      after: {
        en: 'High readability (7.5:1–17.7:1 contrast) across the entire site, plus a live Accessibility Toolbar (text scaling, high contrast, wide spacing, reduce motion).',
        az: 'Bütün saytda yüksək oxunaqlıq (7.5:1–17.7:1 kontrast) təmin edilib və canlı Əlçatanlıq Paneli (mətn böyütmə, yüksək kontrast, geniş aralıq, hərəkəti azaltma) əlavə olunub.',
        ru: 'Обеспечен высокий контраст (7.5:1–17.7:1) по всему сайту и добавлена панель доступности (масштаб текста, высокий контраст, интервалы, снижение анимации).',
        tr: 'Tüm sitede yüksek okunabilirlik (7.5:1–17.7:1 kontrast) sağlandı ve canlı Erişilebilirlik Paneli (metin büyütme, yüksek kontrast, geniş aralık, hareket azaltma) eklendi.'
      }
    },
    {
      id: 'p8',
      wcag: 'WCAG 1.2.2 Captions & 4.1.2 Name/Role',
      title: {
        en: 'Counters Reading "0" & Videos Without Transcripts',
        az: 'İlk Açılışda "0" Görünən Sayğaclar və Mətni Olmayan Videolar',
        ru: 'Счётчики со значением «0» и видео без текста',
        tr: 'Başlangıçta "0" Okunan Sayaçlar ve Metinsiz Videolar'
      },
      before: {
        en: 'Key statistics were read as "0" by screen readers before animation finished, and student opinion videos had no captions or written transcripts.',
        az: 'Fakültə və tələbə sayı kimi vacib göstəricilər ekran oxuyuculara "0" kimi oxunurdu, tələbə videolarının isə yazılı mətni (transkripti) yox idi.',
        ru: 'Ключевые показатели считывались программами чтения с экрана как «0», а у видеороликов студентов не было текстовой расшифровки.',
        tr: 'Fakülte ve öğrenci sayısı gibi önemli veriler ekran okuyuculara "0" olarak aktarılıyor, öğrenci videolarının ise yazılı dökümü bulunmuyordu.'
      },
      after: {
        en: 'Animated counters announce the exact final numbers, and all 4 UNEC student videos include full written transcripts.',
        az: 'Bütün statistika sayğacları ekran oxuyucular üçün düzgün rəqəmləri səsləndirir və 4 UNEC tələbə videosunun hər biri üçün tam yazılı transkript pəncərəsi əlavə edilib.',
        ru: 'Счётчики озвучивают точные итоговые цифры, а ко всем 4 видео студентов UNEC добавлены полные текстовые транскрипты.',
        tr: 'Sayaçlar ekran okuyuculara doğru sayıları iletiyor ve tüm 4 UNEC öğrenci videosu için tam yazılı döküm penceresi eklendi.'
      }
    }
  ];

  const VIDEO_SLIDES_DATA = [
    {
      id: 'v1',
      name: 'Fatimə Əsgərova',
      country: { en: 'Azerbaijan', az: 'Azərbaycan', ru: 'Азербайджан', tr: 'Azerbaycan' },
      cover: 'assets/videos/fatima.webp',
      videoUrl: 'https://unec.edu.az/storage/OpinionVideo/01K4A9B1V4722AR945H9WJ3A4H.mp4',
      quote: {
        en: '"The theoretical and practical knowledge I gained at UNEC empowered me to participate confidently in international projects."',
        az: '"UNEC-də qazandığım nəzəri və praktiki biliklər beynəlxalq layihələrdə sərbəst iştirak etməyimə imkan yaratdı."',
        ru: '«Теоретические и практические знания, полученные в UNEC, позволили мне уверенно участвовать в международных проектах.»',
        tr: '"UNEC’te edindiğim teorik ve pratik bilgiler uluslararası projelerde özgüvenle yer almamı sağladı."'
      },
      modalTitle: { en: 'Fatimə Əsgərova — Video Transcript', az: 'Fatimə Əsgərova — Video Transkripti', ru: 'Фатима Аскерова — Транскрипт видео', tr: 'Fatimə Əsgərova — Video Dökümü' },
      modalBody: {
        en: 'Hello, I am Fatimə Əsgərova. As a UNEC student, I benefited from the modern library, digital resources, and career support services. I encourage all students to take advantage of these opportunities.',
        az: 'Salam, mən Fatimə Əsgərova. UNEC tələbəsi olaraq universitetin yaratdığı müasir kitabxana, rəqəmsal resurslar və karyera dəstəyindən yararlanmışam. Bütün tələbələrə bu imkanlardan istifadə etməyi tövsiyə edirəm.',
        ru: 'Здравствуйте, я Фатима Аскерова. Будучи студенткой UNEC, я активно пользовалась современной библиотекой, цифровыми ресурсами и поддержкой карьерного центра.',
        tr: 'Merhaba, ben Fatimə Əsgərova. UNEC öğrencisi olarak modern kütüphane, dijital kaynaklar ve kariyer destek hizmetlerinden yararlandım.'
      }
    },
    {
      id: 'v2',
      name: 'Səkinə Mahmudova',
      country: { en: 'Azerbaijan', az: 'Azərbaycan', ru: 'Азербайджан', tr: 'Azerbaycan' },
      cover: 'assets/videos/sakina.png',
      videoUrl: 'https://unec.edu.az/storage/OpinionVideo/01KFJ4CMFZ33325YBXZEZ7REZT.mp4',
      quote: {
        en: '"UNEC combines strong academic mentorship with real-world economic research and student leadership."',
        az: '"UNEC güclü akademik mentorluğu real iqtisadi tədqiqatlar və tələbə liderliyi ilə birləşdirir."',
        ru: '«UNEC объединяет сильное академическое наставничество с реальными экономическими исследованиями.»',
        tr: '"UNEC güçlü akademik mentorluğu gerçek ekonomi araştırmaları ve öğrenci liderliği ile birleştiriyor."'
      },
      modalTitle: { en: 'Səkinə Mahmudova — Video Transcript', az: 'Səkinə Mahmudova — Video Transkripti', ru: 'Сакина Махмудова — Транскрипт видео', tr: 'Səkinə Mahmudova — Video Dökümü' },
      modalBody: {
        en: 'I am Səkinə Mahmudova. Studying at UNEC gave me direct access to research seminars, international conferences, and an active student community.',
        az: 'Mən Səkinə Mahmudova. UNEC-də təhsil mənə elmi seminarlar, beynəlxalq konfranslar və fəal tələbə icmasında iştirak imkanı yaratdı.',
        ru: 'Я Сакина Махмудова. Обучение в UNEC открыло мне доступ к научным семинарам и международным конференциям.',
        tr: 'Ben Səkinə Mahmudova. UNEC’te eğitimim bana araştırma seminerleri ve uluslararası konferanslara katılım fırsatı sundu.'
      }
    },
    {
      id: 'v3',
      name: 'Ting Li',
      country: { en: 'China (International Student)', az: 'Çin (Beynəlxalq tələbə)', ru: 'Китай (Иностранный студент)', tr: 'Çin (Uluslararası Öğrenci)' },
      cover: 'assets/videos/tingli.webp',
      videoUrl: 'https://unec.edu.az/storage/OpinionVideo/01KA831X68B8M81S9J507JX8WM.mp4',
      quote: {
        en: '"The international environment and supportive faculty made studying in Baku comfortable and rewarding."',
        az: '"Beynəlxalq mühit və müəllimlərin dəstəyi Bakıda təhsil almaq təcrübəmi çox rahat və səmərəli etdi."',
        ru: '«Международная среда и поддержка преподавателей сделали обучение в Баку комфортным и продуктивным.»',
        tr: '"Uluslararası ortam ve akademisyenlerin desteği Bakü’de eğitimimi çok verimli hale getirdi."'
      },
      modalTitle: { en: 'Ting Li — Video Transcript', az: 'Ting Li — Video Transkripti', ru: 'Тин Ли — Транскрипт видео', tr: 'Ting Li — Video Dökümü' },
      modalBody: {
        en: 'I came from China to study at UNEC. The inclusive environment for international students and dual-degree opportunities contributed greatly to my academic growth.',
        az: 'Mən Çindən UNEC-ə təhsil almağa gəlmişəm. Universitetdə beynəlxalq tələbələr üçün yaradılan inklüziv mühit və ikili diplom imkanları akademik inkişafıma böyük töhfə verdi.',
        ru: 'Я приехал из Китая учиться в UNEC. Инклюзивная среда для иностранных студентов и программы двойного диплома помогли моему академическому росту.',
        tr: 'Çin’den UNEC’te okumak için geldim. Uluslararası öğrenciler için sunulan kapsayıcı ortam ve çift diploma imkanları gelişimime büyük katkı sağladı.'
      }
    },
    {
      id: 'v4',
      name: 'Lia Simanjuntak',
      country: { en: 'Italy / International Exchange', az: 'İtaliya / Beynəlxalq mübadilə', ru: 'Италия / Международный обмен', tr: 'İtalya / Uluslararası Değişim' },
      cover: 'assets/videos/lia.webp',
      videoUrl: 'https://unec.edu.az/storage/OpinionVideo/01K6293FJ7D0G7JY35FMBF2D66.mp4',
      quote: {
        en: '"UNEC’s global partnerships and English-taught courses created an unforgettable academic exchange experience."',
        az: '"UNEC-in qlobal tərəfdaşlıqları və ingilisdilli dərsləri unudulmaz akademik mübadilə təcrübəsi yaratdı."',
        ru: '«Глобальные партнёрства UNEC и курсы на английском языке подарили незабываемый опыт академического обмена.»',
        tr: '"UNEC’in küresel ortaklıkları ve İngilizce dersleri unutulmaz bir akademik değişim deneyimi sundu."'
      },
      modalTitle: { en: 'Lia Simanjuntak — Video Transcript', az: 'Lia Simanjuntak — Video Transkripti', ru: 'Лиа Симанджунтак — Транскрипт видео', tr: 'Lia Simanjuntak — Video Dökümü' },
      modalBody: {
        en: 'Hello, I am Lia Simanjuntak. Participating in international programs at UNEC allowed me to collaborate with peers from diverse backgrounds and explore Baku.',
        az: 'Salam, mən Lia Simanjuntak. UNEC-in beynəlxalq proqramlarında iştirak mənə müxtəlif ölkələrdən olan tələbələrlə əməkdaşlıq etmək imkanı verdi.',
        ru: 'Здравствуйте, я Лиа Симанджунтак. Участие в международных программах UNEC позволило мне сотрудничать со студентами из разных стран.',
        tr: 'Merhaba, ben Lia Simanjuntak. UNEC uluslararası programlarına katılmak farklı kültürlerden öğrencilerle iş birliği yapmamı sağladı.'
      }
    }
  ];

  const FACULTIES_DATA = [
    {
      id: 'ise',
      category: 'international',
      badgeKey: 'badge_intl',
      url: 'https://ise.unec.edu.az/',
      title: { en: 'International School of Economics (ISE)', az: 'Beynəlxalq İqtisadiyyat Məktəbi (ISE)', ru: 'Международная школа экономики (ISE)', tr: 'Uluslararası Ekonomi Okulu (ISE)' },
      desc: { en: 'English-taught undergraduate programs offering dual degrees and international exchange.', az: 'Tədrisi tam ingilis dilində aparılan, ikili diplom və mübadilə imkanları təqdim edən fakültə.', ru: 'Программы бакалавриата на английском языке с возможностью двойного диплома и обмена.', tr: 'İngilizce eğitim veren, çift diploma ve uluslararası değişim sunan fakülte.' },
      cta: { en: 'Explore International School of Economics', az: 'Beynəlxalq İqtisadiyyat Məktəbi haqqında ətraflı', ru: 'Подробнее о Международной школе экономики', tr: 'Uluslararası Ekonomi Okulunu İncele' }
    },
    {
      id: 'digital',
      category: 'tech',
      badgeKey: 'badge_tech',
      url: 'https://regemsal.unec.edu.az/',
      title: { en: 'Faculty of Digital Economy', az: 'Rəqəmsal İqtisadiyyat Fakültəsi', ru: 'Факультет цифровой экономики', tr: 'Dijital Ekonomi Fakültesi' },
      desc: { en: 'Information technology, data analytics, cybersecurity, and digital management programs.', az: 'İnformasiya texnologiyaları, data analitikası, kibertəhlükəsizlik və rəqəmsal idarəetmə ixtisasları.', ru: 'Информационные технологии, аналитика данных, кибербезопасность и цифровое управление.', tr: 'Bilgi teknolojileri, veri analitiği, siber güvenlik ve dijital yönetim programları.' },
      cta: { en: 'Explore Faculty of Digital Economy', az: 'Rəqəmsal İqtisadiyyat Fakültəsi haqqında ətraflı', ru: 'Подробнее о факультете цифровой экономики', tr: 'Dijital Ekonomi Fakültesini İncele' }
    },
    {
      id: 'finance',
      category: 'economics',
      badgeKey: 'badge_econ',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'Faculty of Finance and Accounting', az: 'Maliyyə və Mühasibat Fakültəsi', ru: 'Факультет финансов и бухгалтерского учёта', tr: 'Finans ve Muhasebe Fakültesi' },
      desc: { en: 'Modern undergraduate training in finance, accounting, auditing, and banking.', az: 'Maliyyə, mühasibat uçotu, audit və bank işi üzrə müasir bakalavr hazırlığı.', ru: 'Современная подготовка в области финансов, учёта, аудита и банковского дела.', tr: 'Finans, muhasebe, denetim ve bankacılık alanlarında modern lisans eğitimi.' },
      cta: { en: 'Explore Faculty of Finance and Accounting', az: 'Maliyyə və Mühasibat Fakültəsi haqqında ətraflı', ru: 'Подробнее о факультете финансов', tr: 'Finans ve Muhasebe Fakültesini İncele' }
    },
    {
      id: 'econ',
      category: 'economics',
      badgeKey: 'badge_econ',
      url: 'https://ecom.unec.edu.az/',
      title: { en: 'Faculty of Economics and Management', az: 'İqtisadiyyat və İdarəetmə Fakültəsi', ru: 'Факультет экономики и управления', tr: 'Ekonomi ve Yönetim Fakültesi' },
      desc: { en: 'Macroeconomics, public administration, and sustainable economic development.', az: 'Makroiqtisadiyyat, dövlət və bələdiyyə idarəetməsi və davamlı inkişaf proqramları.', ru: 'Макроэкономика, государственное управление и устойчивое экономическое развитие.', tr: 'Makroekonomi, kamu yönetimi ve sürdürülebilir ekonomik kalkınma programları.' },
      cta: { en: 'Explore Faculty of Economics and Management', az: 'İqtisadiyyat və İdarəetmə Fakültəsi haqqında ətraflı', ru: 'Подробнее о факультете экономики и управления', tr: 'Ekonomi ve Yönetim Fakültesini İncele' }
    },
    {
      id: 'eng',
      category: 'tech',
      badgeKey: 'badge_eng',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'Faculty of Engineering', az: 'Mühəndislik Fakültəsi', ru: 'Инженерный факультет', tr: 'Mühendislik Fakültesi' },
      desc: { en: 'Food engineering, industrial engineering, materials science, and environmental engineering.', az: 'Qida mühəndisliyi, sənaye mühəndisliyi, materialşünaslıq və ekologiya mühəndisliyi.', ru: 'Пищевая инженерия, промышленная инженерия, материаловедение и экологическая инженерия.', tr: 'Gıda mühendisliği, endüstri mühendisliği, malzeme bilimi ve çevre mühendisliği.' },
      cta: { en: 'Explore Faculty of Engineering', az: 'Mühəndislik Fakültəsi haqqında ətraflı', ru: 'Подробнее об инженерном факультете', tr: 'Mühendislik Fakültesini İncele' }
    },
    {
      id: 'design',
      category: 'tech',
      badgeKey: 'badge_design',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'UNEC School of Design', az: 'UNEC Dizayn Məktəbi', ru: 'Школа дизайна UNEC', tr: 'UNEC Tasarım Okulu' },
      desc: { en: 'Creative academic environment for graphic, interior, and industrial design.', az: 'Qrafik dizayn, interyer dizaynı və sənaye dizaynı üzrə yaradıcı tədris mühiti.', ru: 'Творческая среда обучения графическому, интерьерному и промышленному дизайну.', tr: 'Grafik, iç mekan ve endüstriyel tasarım için yaratıcı akademik ortam.' },
      cta: { en: 'Explore UNEC School of Design', az: 'UNEC Dizayn Məktəbi haqqında ətraflı', ru: 'Подробнее о школе дизайна UNEC', tr: 'UNEC Tasarım Okulunu İncele' }
    },
    {
      id: 'business',
      category: 'economics',
      badgeKey: 'badge_biz',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'Faculty of Business and Management', az: 'Biznes və Menecment Fakültəsi', ru: 'Факультет бизнеса и менеджмента', tr: 'İşletme ve Yönetim Fakültesi' },
      desc: { en: 'Marketing, management, business administration, and entrepreneurship.', az: 'Marketinq, menecment, biznesin idarə edilməsi və sahibkarlıq ixtisasları.', ru: 'Маркетинг, менеджмент, бизнес-администрирование и предпринимательство.', tr: 'Pazarlama, yönetim, işletme ve girişimcilik programları.' },
      cta: { en: 'Explore Faculty of Business and Management', az: 'Biznes və Menecment Fakültəsi haqqında ətraflı', ru: 'Подробнее о факультете бизнеса', tr: 'İşletme ve Yönetim Fakültesini İncele' }
    },
    {
      id: 'tudifak',
      category: 'international',
      badgeKey: 'badge_intl',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'Turkish World Faculty of Economics (TUDİFAK)', az: 'Türk Dünyası İqtisad Fakültəsi (TUDİFAK)', ru: 'Факультет экономики тюркского мира (TUDİFAK)', tr: 'Türk Dünyası İktisat Fakültesi (TUDİFAK)' },
      desc: { en: 'Turkish-taught programs in economics, finance, and international trade.', az: 'Türk dili əsaslı iqtisadiyyat, maliyyə və beynəlxalq ticarət proqramları.', ru: 'Программы на турецком языке по экономике, финансам и международной торговле.', tr: 'Türkçe eğitim veren ekonomi, finans ve uluslararası ticaret programları.' },
      cta: { en: 'Explore TUDİFAK', az: 'TUDİFAK haqqında ətraflı', ru: 'Подробнее о TUDİFAK', tr: 'TUDİFAK’ı İncele' }
    },
    {
      id: 'russian',
      category: 'international',
      badgeKey: 'badge_intl',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'Russian School of Economics', az: 'Rus İqtisad Məktəbi', ru: 'Русская экономическая школа', tr: 'Rus Ekonomi Okulu' },
      desc: { en: 'Economics and business programs delivered in Russian.', az: 'Rus dilində tədris olunan iqtisadiyyat və biznes proqramları.', ru: 'Программы по экономике и бизнесу на русском языке.', tr: 'Rusça eğitim verilen ekonomi ve işletme programları.' },
      cta: { en: 'Explore Russian School of Economics', az: 'Rus İqtisad Məktəbi haqqında ətraflı', ru: 'Подробнее о Русской экономической школе', tr: 'Rus Ekonomi Okulunu İncele' }
    },
    {
      id: 'sabah',
      category: 'international',
      badgeKey: 'badge_special',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'SABAH Center', az: 'SABAH Mərkəzi', ru: 'Центр SABAH', tr: 'SABAH Merkezi' },
      desc: { en: 'Intensive and innovative academic groups for high-achieving students.', az: 'Yüksək akademik göstəricili tələbələr üçün intensiv və innovativ tədris qrupları.', ru: 'Интенсивные и инновационные группы для студентов с высокими показателями.', tr: 'Yüksek akademik başarıya sahip öğrenciler için yoğun ve yenilikçi gruplar.' },
      cta: { en: 'Explore SABAH Center', az: 'SABAH Mərkəzi haqqında ətraflı', ru: 'Подробнее о центре SABAH', tr: 'SABAH Merkezini İncele' }
    },
    {
      id: 'grad',
      category: 'grad',
      badgeKey: 'badge_grad',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'UNEC Graduate School', az: 'UNEC Magistratura Məktəbi', ru: 'Магистратура UNEC', tr: 'UNEC Lisansüstü Okulu' },
      desc: { en: 'Research-oriented master programs and academic career development.', az: 'Elmi-tədqiqat yönümlü magistratura proqramları və akademik karyera dəstəyi.', ru: 'Научно-ориентированные магистерские программы и академическая карьера.', tr: 'Araştırma odaklı yüksek lisans programları ve akademik kariyer desteği.' },
      cta: { en: 'Explore UNEC Graduate School', az: 'UNEC Magistratura Məktəbi haqqında ətraflı', ru: 'Подробнее о магистратуре UNEC', tr: 'UNEC Lisansüstü Okulunu İncele' }
    },
    {
      id: 'mba',
      category: 'grad',
      badgeKey: 'badge_mba',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'UNEC Business School (MBA)', az: 'UNEC Biznes Məktəbi (MBA)', ru: 'Бизнес-школа UNEC (MBA)', tr: 'UNEC İşletme Okulu (MBA)' },
      desc: { en: 'International-standard MBA programs for professionals and executives.', az: 'Peşəkarlar və rəhbər kadrlar üçün beynəlxalq standartlı MBA proqramları.', ru: 'Программы MBA международного стандарта для специалистов и руководителей.', tr: 'Profesyoneller ve yöneticiler için uluslararası standartlarda MBA programları.' },
      cta: { en: 'Explore UNEC Business School', az: 'UNEC Biznes Məktəbi haqqında ətraflı', ru: 'Подробнее о Бизнес-школе UNEC', tr: 'UNEC İşletme Okulunu İncele' }
    },
    {
      id: 'parttime',
      category: 'grad',
      badgeKey: 'badge_ext',
      url: 'https://unec.edu.az/fakulteler',
      title: { en: 'Center for Part-Time and Continuing Education', az: 'Qiyabi və Əlavə Təhsil Mərkəzi', ru: 'Центр заочного и дополнительного образования', tr: 'Açıköğretim ve Sürekli Eğitim Merkezi' },
      desc: { en: 'Flexible part-time undergraduate and second higher education pathways.', az: 'Çevik qrafiklə qiyabi bakalavr və təkrar ali təhsil imkanları.', ru: 'Гибкое заочное обучение и программы второго высшего образования.', tr: 'Esnek programlı açıköğretim lisans ve ikinci üniversite imkanları.' },
      cta: { en: 'Explore Continuing Education Center', az: 'Qiyabi və Əlavə Təhsil Mərkəzi haqqında ətraflı', ru: 'Подробнее о центре заочного образования', tr: 'Sürekli Eğitim Merkezini İncele' }
    }
  ];

  const NEWS_DATA = [
    {
      id: 'n1',
      url: 'https://unec.edu.az/az/news/rektor-unec-in-iddiasi-tehsilde-suni-intellekt-uzre-regional-huba-cevrilmekdir',
      meta: { en: 'Featured • AI & Higher Education', az: 'Fokus • Süni İntellekt və Təhsil', ru: 'В фокусе • ИИ и образование', tr: 'Odak • Yapay Zeka ve Eğitim' },
      title: { en: 'Rector: UNEC aims to become a regional hub for artificial intelligence in education', az: 'Rektor: UNEC-in iddiası təhsildə süni intellekt üzrə regional huba çevrilməkdir', ru: 'Ректор: UNEC стремится стать региональным хабом по ИИ в образовании', tr: 'Rektör: UNEC eğitimde yapay zeka alanında bölgesel merkez olmayı hedefliyor' },
      desc: { en: 'At the international conference hosted by UNEC, global experts and university leaders examined how artificial intelligence is reshaping university curricula, research integrity, and personalized learning.', az: 'UNEC-in təşkil etdiyi beynəlxalq konfransda yerli və xarici ekspertlər süni intellektin ali təhsildə tədris proqramlarını və tədqiqatları necə dəyişdirdiyini müzakirə ediblər.', ru: 'На международной конференции в UNEC эксперты обсудили новые возможности и вызовы ИИ в высшем образовании.', tr: 'UNEC ev sahipliğindeki uluslararası konferansta yapay zekanın yükseköğretimdeki fırsatları ele alındı.' },
      cta: { en: 'Read full article on Rector keynote', az: 'Rektorun çıxışı ilə bağlı xəbəri tam oxu', ru: 'Читать статью о выступлении ректора', tr: 'Rektörün konuşmasıyla ilgili haberi oku' }
    },
    {
      id: 'n2',
      url: 'https://unec.edu.az/az/news/suni-intellekt-ve-tehsilin-geleceyi-unec-in-beynelxalq-konfransinda-4-vorksop',
      meta: { en: 'News • International Conference', az: 'Xəbər • Beynəlxalq Konfrans', ru: 'Новости • Международная конференция', tr: 'Haber • Uluslararası Konferans' },
      title: { en: 'AI and the future of education: 4 workshops held at UNEC conference', az: 'Süni intellekt və təhsilin gələcəyi: UNEC-in beynəlxalq konfransında 4 vorkşop', ru: 'ИИ и будущее образования: 4 воркшопа на конференции UNEC', tr: 'Yapay zeka ve eğitimin geleceği: UNEC konferansında 4 çalıştay' },
      desc: { en: 'Local and international specialists led practical sessions on teaching transformation and fair assessment.', az: 'Yerli və xarici ekspertlərin iştirakı ilə tədrisin transformasiyası və ədalətli qiymətləndirmə mövzularında praktiki sessiyalar keçirilib.', ru: 'Местные и зарубежные специалисты провели практические сессии по трансформации обучения и оценке знаний.', tr: 'Yerli ve yabancı uzmanlar öğretim dönüşümü ve adil değerlendirme üzerine pratik oturumlar düzenledi.' },
      cta: { en: 'Read full article on conference workshops', az: 'Konfrans vorkşopları haqqında xəbəri oxu', ru: 'Читать о воркшопах конференции', tr: 'Konferans çalıştayları haberini oku' }
    },
    {
      id: 'n3',
      url: 'https://unec.edu.az/az/news/unec-de-azerbaycanin-iqtisadiyyatinda-sahelerarasi-elaqelere-dair-elmi-seminar-kecirilib',
      meta: { en: 'News • Research Seminar', az: 'Xəbər • Elmi Seminar', ru: 'Новости • Научный семинар', tr: 'Haber • Bilimsel Seminer' },
      title: { en: 'Scientific seminar on intersectoral relations in Azerbaijan’s economy held at UNEC', az: 'UNEC-də Azərbaycanın iqtisadiyyatında sahələrarası əlaqələrə dair elmi seminar keçirilib', ru: 'В UNEC прошёл научный семинар по межотраслевым связям в экономике Азербайджана', tr: 'UNEC’te Azerbaycan ekonomisinde sektörler arası ilişkiler konulu seminer düzenlendi' },
      desc: { en: 'Researchers and doctoral candidates presented new models for economic diversification.', az: 'Tədqiqatçılar və doktorantlar iqtisadiyyatın şaxələndirilməsi üzrə yeni modelləri təqdim ediblər.', ru: 'Исследователи и докторанты представили новые модели диверсификации экономики.', tr: 'Araştırmacılar ve doktora öğrencileri ekonomik çeşitlendirme modellerini sundu.' },
      cta: { en: 'Read full article on research seminar', az: 'Elmi seminar xəbərini tam oxu', ru: 'Читать статью о научном семинаре', tr: 'Bilimsel seminer haberini oku' }
    }
  ];

  const EVENTS_DATA = [
    {
      id: 'e1',
      day: '02',
      month: { en: 'Nov 2026', az: 'Noy 2026', ru: 'Ноя 2026', tr: 'Kas 2026' },
      ariaDate: '2 November 2026',
      title: { en: 'Conference on Sustainable Economic Development', az: 'Davamlı iqtisadi inkişafa həsr olunan konfrans', ru: 'Конференция по устойчивому экономическому развитию', tr: 'Sürdürülebilir Ekonomik Kalkınma Konferansı' },
      meta: { en: 'Turkmen State Institute of Economics and Management', az: 'Türkmən Dövlət İqtisadiyyat və Menecment İnstitutu', ru: 'Туркменский государственный институт экономики и управления', tr: 'Türkmen Devlet Ekonomi ve Yönetim Enstitüsü' }
    },
    {
      id: 'e2',
      day: '07',
      month: { en: 'Sep 2026', az: 'Sen 2026', ru: 'Сен 2026', tr: 'Eyl 2026' },
      ariaDate: '7 September 2026',
      title: { en: 'International Conference on Sustainable Development Goals', az: 'Dayanıqlı İnkişaf Məqsədlərinə həsr olunan beynəlxalq konfrans', ru: 'Международная конференция по Целям устойчивого развития', tr: 'Sürdürülebilir Kalkınma Hedefleri Uluslararası Konferansı' },
      meta: { en: 'Almaty • International Academic Platform', az: 'Almatı • Beynəlxalq akademik platforma', ru: 'Алматы • Международная академическая платформа', tr: 'Almatı • Uluslararası Akademik Platform' }
    }
  ];

  const ANNOUNCEMENTS_DATA = [
    {
      id: 'a1',
      url: 'https://unec.edu.az/az/elan/alim-ve-tedqiqatcilar-ucun-venture-scientist-proqrami',
      title: { en: '"Venture Scientist" program for researchers and scholars', az: 'Alim və tədqiqatçılar üçün "Venture Scientist" proqramı', ru: 'Программа «Venture Scientist» для учёных и исследователей', tr: 'Araştırmacılar için "Venture Scientist" programı' },
      desc: { en: 'Registration is open for commercializing scientific ideas and startup initiatives.', az: 'Elmi ideyaların kommersiyalaşdırılması və startap təşəbbüsləri üçün qeydiyyat açıqdır.', ru: 'Открыта регистрация для коммерциализации научных идей и стартап-инициатив.', tr: 'Bilimsel fikirlerin ticarileştirilmesi ve girişim inisiyatifleri için kayıtlar açık.' },
      cta: { en: 'View Venture Scientist announcement', az: 'Venture Scientist elanına keçid', ru: 'Перейти к объявлению Venture Scientist', tr: 'Venture Scientist duyurusunu görüntüle' }
    },
    {
      id: 'a2',
      url: 'https://unec.edu.az/az/elan/unec-de-turcademy-akademik-elektron-kitab-platformasina-giris-imkani-yaradilib',
      title: { en: 'Access to "Turcademy" academic e-book platform at UNEC', az: 'UNEC-də "Turcademy" elektron kitab platformasına giriş', ru: 'Доступ к платформе электронных книг «Turcademy» в UNEC', tr: 'UNEC’te "Turcademy" akademik e-kitap platformuna erişim' },
      desc: { en: 'Thousands of academic e-books are now accessible for students and faculty.', az: 'Tələbə və müəllimlər üçün minlərlə akademik elektron kitab əlçatan edilib.', ru: 'Тысячи академических электронных книг теперь доступны студентам и преподавателям.', tr: 'Binlerce akademik e-kitap artık öğrenci ve akademisyenlerin erişimine açık.' },
      cta: { en: 'Read Turcademy access guide', az: 'Turcademy giriş təlimatını oxu', ru: 'Читать инструкцию Turcademy', tr: 'Turcademy erişim rehberini oku' }
    }
  ];

  const PARTNERS_DATA = [
    { name: 'Sorbonne Université', url: 'https://www.sorbonne-universite.fr/en', logo: 'assets/logos/sorbonne.png', alt: 'Sorbonne Université logo', w: 44, h: 44 },
    { name: 'World Trade Organization', url: 'https://www.wto.org/', logo: 'assets/logos/wto.png', alt: 'World Trade Organization (WTO) logo', w: 44, h: 44 },
    { name: 'World Bank', url: 'https://www.worldbank.org/ext/en/home', logo: 'assets/logos/worldbank.png', alt: 'World Bank Group logo', w: 44, h: 44 },
    { name: 'IMT Business School', url: 'https://www.imt.edu/', logo: 'assets/logos/imt.png', alt: 'IMT Business School logo', w: 58, h: 44 },
    { name: 'TOBB ETÜ', url: 'https://www.tobb.org.tr/', logo: 'assets/logos/tobb.png', alt: 'TOBB ETÜ logo', w: 44, h: 44 },
    { name: 'Shanghai University', url: 'https://www.shu.edu.cn/', logo: 'assets/logos/shu.png', alt: 'Shanghai University logo', w: 44, h: 44 },
    { name: 'University of Dunaújváros', url: 'https://www.uniduna.hu/en/', logo: 'assets/logos/uniduna.png', alt: 'University of Dunaújváros logo', w: 44, h: 44 },
    { name: 'Plekhanov University', url: 'https://www.rea.ru/', logo: 'assets/logos/plekhanov.png', alt: 'Plekhanov Russian University of Economics logo', w: 44, h: 44 }
  ];

  const useInView = (options = { threshold: 0.12 }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el || visible) return;
      if (typeof IntersectionObserver === 'undefined') {
        setVisible(true);
        return;
      }
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      }, options);
      observer.observe(el);
      return () => observer.disconnect();
    }, [visible]);

    return [ref, visible];
  };

  // Saytin asagi hissesine dusende reqemler yavas-yavas sayir, reduce motion aciqdisa birbasa yazir
  const useCountUp = (target, active, reducedMotion) => {
    const [value, setValue] = useState(reducedMotion ? target : 0);

    useEffect(() => {
      if (!active) return;
      if (reducedMotion) {
        setValue(target);
        return;
      }
      let frameId;
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) frameId = requestAnimationFrame(step);
      };
      frameId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(frameId);
    }, [target, active, reducedMotion]);

    return value;
  };

  const useScrollProgress = () => {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
      const onScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return progress;
  };

  const StatCard = ({ stat, active, reducedMotion, t }) => {
    const count = useCountUp(stat.target, active, reducedMotion);
    const formatted = stat.formatComma ? count.toLocaleString('en-US') : String(count);
    const finalFormatted = stat.formatComma ? stat.target.toLocaleString('en-US') : String(stat.target);
    return h(
      'li',
      { className: 'stat-card' },
      h('span', { className: 'stat-number', 'aria-label': `${finalFormatted}${stat.suffix}` }, `${formatted}${stat.suffix}`),
      h('span', { className: 'stat-label' }, t(stat.labelKey))
    );
  };

  const App = () => {
    const initialLang = (() => {
      const saved = localStorage.getItem('unec_lang');
      return saved && I18N[saved] ? saved : 'en';
    })();

    // Tema ve elcatanliq ayarlari localStorage-da qalir ki sehife yenilenende itmesin
    const [lang, setLang] = useState(initialLang);
    const [theme, setTheme] = useState(() => (localStorage.getItem('unec_theme') === 'dark' ? 'dark' : 'light'));
    const [a11yOpen, setA11yOpen] = useState(false);
    const [scale, setScale] = useState(() => localStorage.getItem('unec_scale') || '1');
    const [contrast, setContrast] = useState(() => localStorage.getItem('unec_contrast') === 'true');
    const [spacing, setSpacing] = useState(() => localStorage.getItem('unec_spacing') === 'true');
    const [reducedMotion, setReducedMotion] = useState(() => localStorage.getItem('unec_motion') === 'true');

    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [facultyFilter, setFacultyFilter] = useState('all');
    const [auditIndex, setAuditIndex] = useState(0);
    const [videoIndex, setVideoIndex] = useState(0);
    const [searchInput, setSearchInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [modalData, setModalData] = useState(null);
    const [announcement, setAnnouncement] = useState('');

    const navRef = useRef(null);
    const searchInputRef = useRef(null);
    const modalCloseRef = useRef(null);
    const lastTriggerRef = useRef(null);
    const scrollProgress = useScrollProgress();

    const [statsRef, statsVisible] = useInView({ threshold: 0.2 });
    const [auditRef, auditVisible] = useInView({ threshold: 0.1 });
    const [newsRef, newsVisible] = useInView({ threshold: 0.08 });
    const [videosRef, videosVisible] = useInView({ threshold: 0.1 });
    const [facultiesRef, facultiesVisible] = useInView({ threshold: 0.08 });
    const [eventsRef, eventsVisible] = useInView({ threshold: 0.1 });
    const [partnersRef, partnersVisible] = useInView({ threshold: 0.1 });

    const t = (key, ...args) => {
      const dict = I18N[lang] || I18N.en;
      const val = dict[key] !== undefined ? dict[key] : I18N.en[key];
      return typeof val === 'function' ? val(...args) : val;
    };

    const announce = (msg) => {
      setAnnouncement('');
      window.setTimeout(() => setAnnouncement(msg), 25);
    };

    useEffect(() => {
      localStorage.setItem('unec_lang', lang);
      document.documentElement.lang = lang;
      document.title = t('page_title');
    }, [lang]);

    useEffect(() => {
      document.documentElement.classList.toggle('theme-dark', theme === 'dark');
      localStorage.setItem('unec_theme', theme);
    }, [theme]);

    useEffect(() => {
      document.documentElement.style.setProperty('--text-scale', scale);
      document.documentElement.classList.toggle('a11y-high-contrast', contrast);
      document.documentElement.classList.toggle('a11y-spacing', spacing);
      document.documentElement.classList.toggle('a11y-reduced-motion', reducedMotion);
      localStorage.setItem('unec_scale', scale);
      localStorage.setItem('unec_contrast', String(contrast));
      localStorage.setItem('unec_spacing', String(spacing));
      localStorage.setItem('unec_motion', String(reducedMotion));
    }, [scale, contrast, spacing, reducedMotion]);

    useEffect(() => {
      const onDocClick = (e) => {
        if (navRef.current && !navRef.current.contains(e.target)) {
          setOpenDropdown(null);
        }
      };
      const onKeyDown = (e) => {
        if (e.key !== 'Escape') return;
        setOpenDropdown(null);
        if (modalData) {
          setModalData(null);
          lastTriggerRef.current?.focus();
        }
      };
      document.addEventListener('click', onDocClick);
      document.addEventListener('keydown', onKeyDown);
      return () => {
        document.removeEventListener('click', onDocClick);
        document.removeEventListener('keydown', onKeyDown);
      };
    }, [modalData]);

    useEffect(() => {
      if (modalData) {
        modalCloseRef.current?.focus();
      }
    }, [modalData]);

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredFaculties = useMemo(() => {
      return FACULTIES_DATA.filter((f) => {
        const catMatch = facultyFilter === 'all' || f.category === facultyFilter;
        if (!normalizedQuery) return catMatch;
        const text = `${f.title[lang]} ${f.desc[lang]} ${t(f.badgeKey)}`.toLowerCase();
        return text.includes(normalizedQuery);
      });
    }, [facultyFilter, normalizedQuery, lang]);

    const filteredNews = useMemo(() => {
      if (!normalizedQuery) return NEWS_DATA;
      return NEWS_DATA.filter((n) =>
        `${n.meta[lang]} ${n.title[lang]} ${n.desc[lang]}`.toLowerCase().includes(normalizedQuery)
      );
    }, [normalizedQuery, lang]);

    const filteredEvents = useMemo(() => {
      if (!normalizedQuery) return EVENTS_DATA;
      return EVENTS_DATA.filter((ev) =>
        `${ev.title[lang]} ${ev.meta[lang]}`.toLowerCase().includes(normalizedQuery)
      );
    }, [normalizedQuery, lang]);

    const filteredAnnouncements = useMemo(() => {
      if (!normalizedQuery) return ANNOUNCEMENTS_DATA;
      return ANNOUNCEMENTS_DATA.filter((a) =>
        `${a.title[lang]} ${a.desc[lang]}`.toLowerCase().includes(normalizedQuery)
      );
    }, [normalizedQuery, lang]);

    const totalSearchMatches =
      filteredFaculties.length +
      filteredNews.length +
      filteredEvents.length +
      filteredAnnouncements.length;

    const handleSearchSubmit = (e) => {
      e.preventDefault();
      const trimmed = searchInput.trim();
      setSearchQuery(trimmed);
      if (!trimmed) {
        announce(t('msg_search_cleared'));
        return;
      }
      setFacultyFilter('all');
      document.getElementById('main-content')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    };

    useEffect(() => {
      if (normalizedQuery) {
        announce(t('msg_search_results', searchQuery, totalSearchMatches));
      }
    }, [normalizedQuery, totalSearchMatches]);

    const clearSearch = () => {
      setSearchInput('');
      setSearchQuery('');
      announce(t('msg_search_cleared'));
      searchInputRef.current?.focus();
    };

    const resetA11y = () => {
      setScale('1');
      setContrast(false);
      setSpacing(false);
      setReducedMotion(false);
      announce(t('msg_reset'));
    };

    const selectAuditSlide = (idx) => {
      const next = (idx + AUDIT_SLIDES_DATA.length) % AUDIT_SLIDES_DATA.length;
      setAuditIndex(next);
      announce(t('msg_audit_changed', AUDIT_SLIDES_DATA[next].title[lang], next + 1, AUDIT_SLIDES_DATA.length));
    };

    const selectVideo = (idx) => {
      const next = (idx + VIDEO_SLIDES_DATA.length) % VIDEO_SLIDES_DATA.length;
      setVideoIndex(next);
      announce(t('msg_video_changed', VIDEO_SLIDES_DATA[next].name, next + 1, VIDEO_SLIDES_DATA.length));
    };

    const activeAudit = AUDIT_SLIDES_DATA[auditIndex];
    const activeVideo = VIDEO_SLIDES_DATA[videoIndex];
    const featuredNews = filteredNews[0];
    const secondaryNews = filteredNews.slice(1);

    return h(
      React.Fragment,
      null,
      h('a', { className: 'skip-link', href: '#main-content' }, t('skip_link')),
      h('div', { id: 'a11y-announcer', className: 'sr-only', 'aria-live': 'polite', 'aria-atomic': 'true' }, announcement),

      h(
        'div',
        { className: 'utility-bar' },
        h(
          'div',
          { className: 'container utility-inner' },
          h(
            'div',
            { className: 'utility-group' },
            h('a', { className: 'utility-link', href: 'https://kabinet.unec.edu.az/', target: '_blank', rel: 'noopener noreferrer' }, t('student_portal')),
            h('a', { className: 'utility-link', href: 'https://muallim.unec.edu.az/', target: '_blank', rel: 'noopener noreferrer' }, t('faculty_portal')),
            h('a', { className: 'utility-link', href: 'tel:1846' }, t('hotline'))
          ),
          h(
            'div',
            { className: 'utility-group' },
            h(
              'ul',
              { className: 'lang-list', 'aria-label': 'Language selection' },
              [
                { code: 'en', label: 'English', text: 'EN' },
                { code: 'az', label: 'Azərbaycan dili', text: 'AZ' },
                { code: 'ru', label: 'Русский', text: 'RU' },
                { code: 'tr', label: 'Türkçe', text: 'TR' }
              ].map((item) =>
                h(
                  'li',
                  { key: item.code },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'lang-btn',
                      'aria-label': item.label,
                      'aria-current': lang === item.code ? 'true' : undefined,
                      onClick: () => {
                        setLang(item.code);
                        announce(t('msg_lang', item.label));
                      }
                    },
                    item.text
                  )
                )
              )
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'theme-toggle-btn',
                'aria-pressed': String(theme === 'dark'),
                'aria-label': theme === 'dark' ? t('theme_dark') : t('theme_light'),
                onClick: () => {
                  const next = theme === 'dark' ? 'light' : 'dark';
                  setTheme(next);
                  announce(t(next === 'dark' ? 'msg_theme_dark' : 'msg_theme_light'));
                }
              },
              h('span', { 'aria-hidden': 'true' }, theme === 'dark' ? '🌙' : '☀️'),
              ' ',
              theme === 'dark' ? t('theme_dark') : t('theme_light')
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'a11y-toggle-btn',
                'aria-expanded': String(a11yOpen),
                'aria-controls': 'a11y-toolbar',
                onClick: () => {
                  const next = !a11yOpen;
                  setA11yOpen(next);
                  announce(next ? t('msg_a11y_open') : t('msg_a11y_closed'));
                }
              },
              h('span', { 'aria-hidden': 'true' }, '♿'),
              ' ',
              t('a11y_btn')
            )
          )
        )
      ),

      h(
        'section',
        {
          id: 'a11y-toolbar',
          className: `a11y-toolbar-wrap ${a11yOpen ? 'is-open' : ''}`,
          'aria-label': 'Accessibility Tools',
          'aria-hidden': String(!a11yOpen)
        },
        h(
          'div',
          { className: 'a11y-toolbar-inner' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'a11y-controls' },
              h('span', { className: 'card-meta' }, t('a11y_text_size')),
              [
                { value: '1', key: 'a11y_normal' },
                { value: '1.15', key: 'a11y_large' },
                { value: '1.3', key: 'a11y_xlarge' }
              ].map((opt) =>
                h(
                  'button',
                  {
                    key: opt.value,
                    type: 'button',
                    className: 'a11y-control-btn',
                    'aria-pressed': String(scale === opt.value),
                    tabIndex: a11yOpen ? 0 : -1,
                    onClick: () => {
                      setScale(opt.value);
                      announce(t('msg_scale', Math.round(Number(opt.value) * 100)));
                    }
                  },
                  t(opt.key)
                )
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'a11y-control-btn',
                  'aria-pressed': String(contrast),
                  tabIndex: a11yOpen ? 0 : -1,
                  onClick: () => {
                    const next = !contrast;
                    setContrast(next);
                    announce(t(next ? 'msg_contrast_on' : 'msg_contrast_off'));
                  }
                },
                t('a11y_contrast')
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'a11y-control-btn',
                  'aria-pressed': String(spacing),
                  tabIndex: a11yOpen ? 0 : -1,
                  onClick: () => {
                    const next = !spacing;
                    setSpacing(next);
                    announce(t(next ? 'msg_spacing_on' : 'msg_spacing_off'));
                  }
                },
                t('a11y_spacing')
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'a11y-control-btn',
                  'aria-pressed': String(reducedMotion),
                  tabIndex: a11yOpen ? 0 : -1,
                  onClick: () => {
                    const next = !reducedMotion;
                    setReducedMotion(next);
                    announce(t(next ? 'msg_motion_on' : 'msg_motion_off'));
                  }
                },
                t('a11y_motion')
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'a11y-control-btn',
                  tabIndex: a11yOpen ? 0 : -1,
                  onClick: resetA11y
                },
                t('a11y_reset')
              )
            )
          )
        )
      ),

      h(
        'header',
        { className: 'site-header', ref: navRef },
        h(
          'div',
          { className: 'scroll-progress-track', 'aria-hidden': 'true' },
          h('div', { className: 'scroll-progress-bar', style: { width: `${scrollProgress}%` } })
        ),
        h(
          'div',
          { className: 'container header-main' },
          h(
            'a',
            { className: 'brand', href: '#main-content', 'aria-label': 'UNEC — Azerbaijan State University of Economics Home' },
            h('img', { className: 'brand-logo-img', src: 'assets/logos/unec-logo.png', alt: 'UNEC official logo', width: 107, height: 44 }),
            h('span', { className: 'brand-text' }, h('span', { className: 'brand-subtitle' }, t('brand_subtitle')))
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'nav-toggle',
              'aria-expanded': String(mobileNavOpen),
              'aria-controls': 'primary-nav',
              onClick: () => setMobileNavOpen((prev) => !prev)
            },
            h('span', { 'aria-hidden': 'true' }, '☰'),
            ' ',
            t('nav_menu')
          ),
          h(
            'nav',
            { id: 'primary-nav', className: `primary-nav ${mobileNavOpen ? 'is-open' : ''}`, 'aria-label': 'Primary navigation' },
            h(
              'ul',
              { className: 'nav-list' },
              h(
                'li',
                { className: 'nav-item' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'nav-dropdown-btn',
                    'aria-expanded': String(openDropdown === 'univ'),
                    'aria-controls': 'menu-universitet',
                    onClick: () => setOpenDropdown((p) => (p === 'univ' ? null : 'univ'))
                  },
                  t('nav_university'),
                  ' ',
                  h('span', { className: 'nav-chevron', 'aria-hidden': 'true' }, '▾')
                ),
                h(
                  'ul',
                  { id: 'menu-universitet', className: 'dropdown-menu', hidden: openDropdown !== 'univ' },
                  h('li', null, h('a', { href: '#missiya', onClick: () => setOpenDropdown(null) }, t('nav_mission'))),
                  h('li', null, h('a', { href: '#statistika', onClick: () => setOpenDropdown(null) }, t('nav_stats'))),
                  h('li', null, h('a', { href: 'https://unec.edu.az/inkisaf-strategiyamiz', target: '_blank', rel: 'noopener noreferrer' }, t('nav_strategy'))),
                  h('li', null, h('a', { href: 'https://unec.edu.az/reqemsal-unec', target: '_blank', rel: 'noopener noreferrer' }, t('nav_digital')))
                )
              ),
              h(
                'li',
                { className: 'nav-item' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'nav-dropdown-btn',
                    'aria-expanded': String(openDropdown === 'acad'),
                    'aria-controls': 'menu-tehsil',
                    onClick: () => setOpenDropdown((p) => (p === 'acad' ? null : 'acad'))
                  },
                  t('nav_academics'),
                  ' ',
                  h('span', { className: 'nav-chevron', 'aria-hidden': 'true' }, '▾')
                ),
                h(
                  'ul',
                  { id: 'menu-tehsil', className: 'dropdown-menu', hidden: openDropdown !== 'acad' },
                  h('li', null, h('a', { href: '#fakulteler', onClick: () => setOpenDropdown(null) }, t('nav_faculties'))),
                  h('li', null, h('a', { href: 'https://unec.edu.az/bakalavriat', target: '_blank', rel: 'noopener noreferrer' }, t('nav_bachelor'))),
                  h('li', null, h('a', { href: 'https://unec.edu.az/magistratura', target: '_blank', rel: 'noopener noreferrer' }, t('nav_master'))),
                  h('li', null, h('a', { href: 'https://unec.edu.az/ikili-diplom-proqramlari', target: '_blank', rel: 'noopener noreferrer' }, t('nav_dual')))
                )
              ),
              h('li', { className: 'nav-item' }, h('a', { className: 'nav-link', href: '#audit-slider' }, t('nav_audit_slider'))),
              h('li', { className: 'nav-item' }, h('a', { className: 'nav-link', href: '#xeberler' }, t('nav_news'))),
              h('li', { className: 'nav-item' }, h('a', { className: 'nav-link', href: '#videolar' }, t('nav_videos'))),
              h('li', { className: 'nav-item' }, h('a', { className: 'nav-link', href: '#elanlar' }, t('nav_announcements')))
            ),
            h(
              'form',
              { className: 'site-search', role: 'search', 'aria-label': 'Search website', onSubmit: handleSearchSubmit },
              h('label', { className: 'sr-only', htmlFor: 'site-search-input' }, t('search_label')),
              h('input', {
                id: 'site-search-input',
                ref: searchInputRef,
                className: 'search-input',
                type: 'search',
                value: searchInput,
                placeholder: t('search_placeholder'),
                onChange: (e) => setSearchInput(e.target.value)
              }),
              h('button', { type: 'submit', className: 'btn btn-primary' }, t('search_btn'))
            )
          )
        )
      ),

      h(
        'main',
        { id: 'main-content', tabIndex: -1 },
        normalizedQuery
          ? h(
              'div',
              { className: 'container', style: { paddingTop: '20px' } },
              h(
                'div',
                { className: 'search-status', role: 'status' },
                h('span', null, t('msg_search_results', searchQuery, totalSearchMatches)),
                h('button', { type: 'button', className: 'btn btn-secondary', onClick: clearSearch }, t('search_clear'))
              )
            )
          : null,

        h(
          'section',
          { id: 'missiya', className: 'hero', 'aria-labelledby': 'hero-heading' },
          h(
            'div',
            { className: 'container hero-grid' },
            h(
              'div',
              { className: 'hero-animate' },
              h('span', { className: 'hero-eyebrow' }, t('hero_eyebrow')),
              h('h1', { id: 'hero-heading' }, t('hero_title')),
              h('p', { className: 'hero-lead' }, t('hero_lead')),
              h(
                'div',
                { className: 'hero-actions' },
                h('a', { className: 'btn btn-gold', href: '#fakulteler' }, t('hero_cta_faculties')),
                h('a', { className: 'btn btn-secondary', href: '#elanlar' }, t('hero_cta_announcements'))
              )
            ),
            h(
              'aside',
              { className: 'ada-callout-stack hero-quick-animate', 'aria-label': 'Featured Academic Highlights' },
              h(
                'article',
                { className: 'ada-callout-card' },
                h('h2', null, t('callout1_title')),
                h('p', null, t('callout1_desc')),
                h('a', { className: 'ada-callout-link', href: '#fakulteler' }, t('callout1_link'))
              ),
              h(
                'article',
                { className: 'ada-callout-card' },
                h('h2', null, t('callout2_title')),
                h('p', null, t('callout2_desc')),
                h('a', { className: 'ada-callout-link', href: 'https://unec.edu.az/ikili-diplom-proqramlari', target: '_blank', rel: 'noopener noreferrer' }, t('callout2_link'))
              )
            )
          )
        ),

        h(
          'section',
          { id: 'statistika', className: 'stats-section', 'aria-labelledby': 'stats-heading', ref: statsRef },
          h(
            'div',
            { className: `container reveal ${statsVisible ? 'is-visible' : ''}` },
            h('h2', { id: 'stats-heading', className: 'sr-only' }, t('stats_heading')),
            h(
              'ul',
              { className: 'stats-grid' },
              STATS_DATA.map((stat) => h(StatCard, { key: stat.id, stat, active: statsVisible, reducedMotion, t }))
            )
          )
        ),

        h(
          'section',
          { id: 'audit-slider', className: 'section section-alt', 'aria-labelledby': 'audit-slider-heading', ref: auditRef },
          h(
            'div',
            { className: `container reveal ${auditVisible ? 'is-visible' : ''}` },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h('h2', { id: 'audit-slider-heading' }, t('audit_slider_title')),
                h('p', { className: 'section-desc' }, t('audit_slider_desc'))
              )
            ),
            h(
              'div',
              { className: 'video-slider-shell' },
              h(
                'div',
                { key: activeAudit.id, className: reducedMotion ? '' : 'card-enter' },
                h(
                  'div',
                  { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px' } },
                  h('span', { className: 'video-student-badge' }, activeAudit.wcag),
                  h('span', { style: { fontWeight: 700, color: 'var(--accent-gold)' } }, t('audit_slide_of', auditIndex + 1, AUDIT_SLIDES_DATA.length))
                ),
                h('h3', { className: 'audit-slide-title' }, activeAudit.title[lang]),
                h(
                  'div',
                  { className: 'audit-compare-grid', style: { marginTop: '16px' } },
                  h(
                    'div',
                    { className: 'audit-panel audit-panel-before' },
                    h('span', { className: 'audit-panel-label' }, t('audit_before_label')),
                    h('p', { style: { margin: 0, color: '#f3f4f6' } }, activeAudit.before[lang])
                  ),
                  h(
                    'div',
                    { className: 'audit-panel audit-panel-after' },
                    h('span', { className: 'audit-panel-label' }, t('audit_after_label')),
                    h('p', { style: { margin: 0, color: '#f3f4f6' } }, activeAudit.after[lang])
                  )
                )
              ),
              h(
                'div',
                { className: 'video-slider-controls' },
                h(
                  'div',
                  { className: 'audit-dots-row', role: 'group', 'aria-label': 'Select audit problem slide' },
                  AUDIT_SLIDES_DATA.map((item, idx) =>
                    h(
                      'button',
                      {
                        key: item.id,
                        type: 'button',
                        className: 'video-thumb-btn',
                        'aria-current': idx === auditIndex ? 'true' : undefined,
                        onClick: () => selectAuditSlide(idx)
                      },
                      h('span', { className: 'video-thumb-name' }, `${idx + 1}. ${item.title[lang]}`)
                    )
                  )
                ),
                h(
                  'div',
                  { style: { display: 'flex', gap: '8px' } },
                  h('button', { type: 'button', className: 'btn btn-secondary', onClick: () => selectAuditSlide(auditIndex - 1) }, t('video_prev')),
                  h('button', { type: 'button', className: 'btn btn-gold', onClick: () => selectAuditSlide(auditIndex + 1) }, t('video_next'))
                )
              )
            )
          )
        ),

        h(
          'section',
          { id: 'xeberler', className: 'section', 'aria-labelledby': 'news-heading', ref: newsRef },
          h(
            'div',
            { className: `container reveal ${newsVisible ? 'is-visible' : ''}` },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h('h2', { id: 'news-heading' }, t('news_title')),
                h('p', { className: 'section-desc' }, t('news_desc'))
              )
            ),
            h(
              'div',
              { className: 'harvard-editorial-grid' },
              featuredNews
                ? h(
                    'article',
                    { className: 'harvard-feature-card' },
                    h(
                      'div',
                      { style: { display: 'grid', gap: '12px' } },
                      h('span', { className: 'badge' }, featuredNews.meta[lang]),
                      h('h3', null, featuredNews.title[lang]),
                      h('p', null, featuredNews.desc[lang])
                    ),
                    h('a', { className: 'card-link', href: featuredNews.url, target: '_blank', rel: 'noopener noreferrer' }, featuredNews.cta[lang])
                  )
                : null,
              h(
                'div',
                { className: 'harvard-story-list' },
                secondaryNews.map((item) =>
                  h(
                    'article',
                    { key: item.id, className: 'harvard-story-item' },
                    h('span', { className: 'card-meta' }, item.meta[lang]),
                    h('h3', null, item.title[lang]),
                    h('p', null, item.desc[lang]),
                    h('a', { className: 'card-link', href: item.url, target: '_blank', rel: 'noopener noreferrer' }, item.cta[lang])
                  )
                )
              )
            )
          )
        ),

        h(
          'section',
          { id: 'videolar', className: 'section section-alt', 'aria-labelledby': 'videos-heading', ref: videosRef },
          h(
            'div',
            { className: `container reveal ${videosVisible ? 'is-visible' : ''}` },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h('h2', { id: 'videos-heading' }, t('videos_title')),
                h('p', { className: 'section-desc' }, t('videos_desc'))
              )
            ),
            h(
              'div',
              { className: 'video-slider-shell' },
              h(
                'div',
                { className: 'video-slider-main' },
                h(
                  'div',
                  { className: 'video-player-box' },
                  h('video', {
                    key: activeVideo.id,
                    className: 'video-player-el',
                    controls: true,
                    preload: 'metadata',
                    poster: activeVideo.cover,
                    src: activeVideo.videoUrl,
                    'aria-label': `${activeVideo.name} — ${activeVideo.country[lang]}`
                  })
                ),
                h(
                  'div',
                  { className: 'video-info-box' },
                  h('span', { className: 'video-student-badge' }, `${activeVideo.name} • ${activeVideo.country[lang]}`),
                  h('blockquote', { className: 'video-quote' }, activeVideo.quote[lang]),
                  h(
                    'div',
                    { style: { display: 'flex', flexWrap: 'wrap', gap: '10px' } },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'btn btn-gold',
                        onClick: (e) => {
                          lastTriggerRef.current = e.currentTarget;
                          setModalData({ title: activeVideo.modalTitle[lang], body: activeVideo.modalBody[lang] });
                        }
                      },
                      t('testi_btn')
                    ),
                    h(
                      'button',
                      { type: 'button', className: 'btn btn-secondary', onClick: () => selectVideo(videoIndex - 1) },
                      t('video_prev')
                    ),
                    h(
                      'button',
                      { type: 'button', className: 'btn btn-secondary', onClick: () => selectVideo(videoIndex + 1) },
                      t('video_next')
                    )
                  )
                )
              ),
              h(
                'div',
                { className: 'video-slider-controls' },
                h(
                  'div',
                  { className: 'video-thumbs-row', role: 'group', 'aria-label': 'Select student video' },
                  VIDEO_SLIDES_DATA.map((v, idx) =>
                    h(
                      'button',
                      {
                        key: v.id,
                        type: 'button',
                        className: 'video-thumb-btn',
                        'aria-current': idx === videoIndex ? 'true' : undefined,
                        onClick: () => selectVideo(idx)
                      },
                      h('img', { className: 'video-thumb-img', src: v.cover, alt: v.name, width: 44, height: 44 }),
                      h('span', { className: 'video-thumb-name' }, v.name)
                    )
                  )
                )
              )
            )
          )
        ),

        h(
          'section',
          { id: 'fakulteler', className: 'section', 'aria-labelledby': 'faculties-heading', ref: facultiesRef },
          h(
            'div',
            { className: `container reveal ${facultiesVisible ? 'is-visible' : ''}` },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h('h2', { id: 'faculties-heading' }, t('faculties_title')),
                h('p', { className: 'section-desc' }, t('faculties_desc'))
              )
            ),
            h(
              'div',
              { className: 'filter-bar', role: 'group', 'aria-label': 'Faculty categories' },
              [
                { id: 'all', key: 'filter_all' },
                { id: 'economics', key: 'filter_econ' },
                { id: 'tech', key: 'filter_tech' },
                { id: 'international', key: 'filter_intl' },
                { id: 'grad', key: 'filter_grad' }
              ].map((tab) =>
                h(
                  'button',
                  {
                    key: tab.id,
                    type: 'button',
                    className: 'filter-btn',
                    'aria-pressed': String(facultyFilter === tab.id),
                    onClick: () => {
                      setFacultyFilter(tab.id);
                      const count = tab.id === 'all' ? FACULTIES_DATA.length : FACULTIES_DATA.filter((f) => f.category === tab.id).length;
                      announce(t('msg_faculties_shown', count));
                    }
                  },
                  t(tab.key)
                )
              )
            ),
            h(
              'div',
              { className: 'cards-grid' },
              filteredFaculties.map((f, idx) =>
                h(
                  'article',
                  {
                    key: `${f.id}-${facultyFilter}`,
                    className: 'card card-enter',
                    style: { animationDelay: `${Math.min(idx, 8) * 45}ms` }
                  },
                  h(
                    'div',
                    null,
                    h('span', { className: 'badge' }, t(f.badgeKey)),
                    h('h3', null, f.title[lang]),
                    h('p', null, f.desc[lang])
                  ),
                  h('a', { className: 'card-link', href: f.url, target: '_blank', rel: 'noopener noreferrer' }, f.cta[lang])
                )
              )
            )
          )
        ),

        h(
          'section',
          { id: 'elanlar', className: 'section section-alt', 'aria-labelledby': 'events-heading', ref: eventsRef },
          h(
            'div',
            { className: `container reveal ${eventsVisible ? 'is-visible' : ''}` },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h('h2', { id: 'events-heading' }, t('events_title')),
                h('p', { className: 'section-desc' }, t('events_desc'))
              )
            ),
            h(
              'ul',
              { className: 'event-list' },
              filteredEvents.map((ev) =>
                h(
                  'li',
                  { key: ev.id, className: 'event-item' },
                  h(
                    'div',
                    { className: 'event-date', 'aria-label': ev.ariaDate },
                    h('span', { className: 'event-day' }, ev.day),
                    h('span', { className: 'event-month' }, ev.month[lang])
                  ),
                  h(
                    'div',
                    null,
                    h('h3', { style: { margin: '0 0 4px', fontSize: '1rem' } }, ev.title[lang]),
                    h('p', { className: 'card-meta', style: { margin: 0 } }, ev.meta[lang])
                  )
                )
              ),
              filteredAnnouncements.map((ann) =>
                h(
                  'li',
                  { key: ann.id, className: 'card' },
                  h(
                    'div',
                    null,
                    h('span', { className: 'badge' }, t('badge_announcement')),
                    h('h3', null, ann.title[lang]),
                    h('p', null, ann.desc[lang])
                  ),
                  h('a', { className: 'card-link', href: ann.url, target: '_blank', rel: 'noopener noreferrer' }, ann.cta[lang])
                )
              )
            )
          )
        ),

        h(
          'section',
          { className: 'section', 'aria-labelledby': 'partners-heading', ref: partnersRef },
          h(
            'div',
            { className: `container reveal ${partnersVisible ? 'is-visible' : ''}` },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h('h2', { id: 'partners-heading' }, t('partners_title')),
                h('p', { className: 'section-desc' }, t('partners_desc'))
              )
            ),
            h(
              'ul',
              { className: 'partners-grid' },
              PARTNERS_DATA.map((p) =>
                h(
                  'li',
                  { key: p.name },
                  h(
                    'a',
                    { className: 'partner-link', href: p.url, target: '_blank', rel: 'noopener noreferrer' },
                    h('img', { className: 'partner-logo-img', src: p.logo, alt: p.alt, width: p.w, height: p.h }),
                    h('span', null, p.name)
                  )
                )
              )
            )
          )
        ),

        h(
          'aside',
          { className: 'project-hub-bar', 'aria-label': 'Team 11 Project Navigation' },
          h(
            'div',
            { className: 'container project-hub-inner' },
            h(
              'div',
              null,
              h('strong', null, 'Team 11 (Qrup 11) — Digital Accessibility: '),
              h('span', null, 'Esmira Abbasova, Fəridə Cabbarova, Humay Piriyeva, Aysu Mamedova, Aslı Bağırova')
            ),
            h(
              'nav',
              { className: 'project-hub-links', 'aria-label': 'Project Deliverables' },
              h('a', { className: 'hub-pill active', href: 'index.html', 'aria-current': 'page' }, t('hub_prototype')),
              h('a', { className: 'hub-pill', href: 'project-report.html' }, t('hub_report')),
              h('a', { className: 'hub-pill', href: 'presentation.html' }, t('hub_slides'))
            )
          )
        )
      ),

      modalData
        ? h(
            'div',
            {
              className: 'modal-backdrop',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-labelledby': 'modal-title',
              onClick: (e) => {
                if (e.target === e.currentTarget) {
                  setModalData(null);
                  lastTriggerRef.current?.focus();
                }
              }
            },
            h(
              'div',
              { className: 'modal-dialog' },
              h(
                'div',
                { className: 'modal-header' },
                h('h2', { id: 'modal-title', style: { margin: 0, fontSize: '1.25rem' } }, modalData.title),
                h(
                  'button',
                  {
                    type: 'button',
                    ref: modalCloseRef,
                    className: 'btn btn-secondary',
                    'aria-label': 'Close modal',
                    onClick: () => {
                      setModalData(null);
                      lastTriggerRef.current?.focus();
                    }
                  },
                  t('modal_close'),
                  ' ✕'
                )
              ),
              h('p', { style: { margin: 0 } }, modalData.body)
            )
          )
        : null,

      h(
        'footer',
        { id: 'elaqe', className: 'site-footer' },
        h(
          'div',
          { className: 'container' },
          h(
            'div',
            { className: 'footer-grid' },
            h(
              'div',
              null,
              h('h2', null, t('footer_title')),
              h('p', { style: { color: 'var(--text-on-dark-muted)', maxWidth: '42ch' } }, t('footer_desc'))
            ),
            h(
              'div',
              null,
              h('h3', null, t('footer_col1')),
              h(
                'ul',
                { className: 'footer-links' },
                h('li', null, h('a', { href: '#xeberler' }, t('nav_news'))),
                h('li', null, h('a', { href: '#elanlar' }, t('nav_announcements'))),
                h('li', null, h('a', { href: 'https://unec.edu.az/ecnebilerin-qebulu', target: '_blank', rel: 'noopener noreferrer' }, t('footer_foreign'))),
                h('li', null, h('a', { href: 'https://unec.edu.az/telebe-teskilatlari', target: '_blank', rel: 'noopener noreferrer' }, t('footer_orgs')))
              )
            ),
            h(
              'div',
              null,
              h('h3', null, t('footer_col2')),
              h(
                'ul',
                { className: 'footer-links' },
                h('li', null, h('a', { href: 'https://unec.edu.az/filiallar-ve-korpuslar', target: '_blank', rel: 'noopener noreferrer' }, t('footer_b1'))),
                h('li', null, h('a', { href: 'https://unec.edu.az/filiallar-ve-korpuslar', target: '_blank', rel: 'noopener noreferrer' }, t('footer_b2'))),
                h('li', null, h('a', { href: 'https://unec.edu.az/filiallar-ve-korpuslar', target: '_blank', rel: 'noopener noreferrer' }, t('footer_b3'))),
                h('li', null, h('a', { href: 'https://unec.edu.az/filiallar-ve-korpuslar', target: '_blank', rel: 'noopener noreferrer' }, t('footer_b4')))
              )
            ),
            h(
              'div',
              null,
              h('h3', null, t('footer_col3')),
              h(
                'ul',
                { className: 'footer-links' },
                h('li', null, h('a', { href: 'tel:1846' }, t('hotline'))),
                h('li', null, h('a', { href: 'tel:+994124371086' }, t('footer_general'))),
                h('li', null, h('a', { href: 'tel:+994124925903' }, t('footer_rector'))),
                h('li', null, h('a', { href: 'https://unec.edu.az/az', target: '_blank', rel: 'noopener noreferrer' }, t('footer_original')))
              )
            )
          ),
          h(
            'div',
            { className: 'footer-bottom' },
            h('span', null, t('footer_copy')),
            h(
              'div',
              { style: { display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' } },
              h('a', { href: 'project-report.html', style: { color: 'var(--accent-gold)', fontWeight: 600, textDecoration: 'underline' } }, t('hub_report')),
              h('a', { href: 'presentation.html', style: { color: 'var(--accent-gold)', fontWeight: 600, textDecoration: 'underline' } }, t('hub_slides'))
            ),
            h('span', null, 'Esmira Abbasova • Fəridə Cabbarova • Humay Piriyeva • Aysu Mamedova • Aslı Bağırova')
          )
        )
      )
    );
  };

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
