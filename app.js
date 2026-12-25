/**
 * 하나님의 기쁨이들 | Global Next-Gen Prayer Hub
 * Core Application Logic & Bilingual Engine
 */

// ==========================================
// 1. i18n Translation Dictionary (한 / EN)
// ==========================================
const translations = {
  ko: {
    brand_title: "어라이즈 넥스트젠",
    brand_subtitle: "Arise Next-Gen Prayer Hub",
    nav_meeting: "기도모임 안내",
    nav_routine: "30분 루틴",
    nav_kids_zone: "🌱 믿음의 후대관",
    nav_prayer_guide: "공동 기도문",
    nav_prayer_wall: "기도 정원",
    nav_testimonies: "은혜의 간증",
    nav_worship: "찬양 라운지",
    nav_worship_studio: "🎬 찬양 자막 스튜디오",
    kids_badge: "NEXT-GEN OF FAITH · 열방 믿음의 후대관",
    kids_title: "말씀과 그림으로 만나는 <span class=\"gradient-text-kids\">믿음의 후대 복음 동화</span>",
    kids_subtitle: "창세기 1장부터 3장까지: 하나님의 심히 큰 기쁨(창 1:31)부터 생명 언약, 뱀의 유혹과 핑계, 창 3:15 여자의 후손과 창 3:21 피의 언약(가죽옷)으로 이어지는 7단계 구원의 여정",
    hero_badge: "월 1회 30분 | 전 세계가 함께하는 다음 세대 중보기도",
    hero_title: "일어나 빛을 발하라!<br><span class=\"gradient-text\">열방의 후대를 기도로 품다</span>",
    hero_subtitle: "복음으로 만난 다민족 제자들과 전도자가 한자리에 모여<br>하나님의 모든 관심인 모든 족속 복음화와<br>다음 세대에 이 복음을 전달하기 위해 간절히 기도하는 플랫폼입니다.",
    hero_scripture_text: "\"또 네가 많은 증인 앞에서 내게 들은 바를 충성된 사람들에게 부탁하라 그들이 또 다른 사람들을 가르칠 수 있으리라\"",
    hero_scripture_ref: "디모데후서 2:2 (2 Timothy 2:2)",
    countdown_tag: "다음 모임 D-Day",
    time_days: "일 (Days)",
    time_hours: "시간 (Hours)",
    time_mins: "분 (Mins)",
    time_secs: "초 (Secs)",
    btn_join_room: "온라인 기도모임 입장하기 (Zoom)",
    btn_copy_link: "초대 링크 & ID 복사",
    portal_badge: "EXPLORE & JOIN",
    portal_title: "어라이즈 넥스트젠 주요 사역 & 메뉴",
    portal_sub: "원하시는 항목을 선택하시면 해당 전용 페이지로 바로 전환됩니다.",
    portal_card_routine_desc: "찬양, 말씀, 4대 집중 중보기도, 순서 & 광고 등 4단계 모임 순서 및 공식 순서지 실시간 연동",
    portal_card_sermons_desc: "일자별 30분 기도모임 설교 메시지와 줌(Zoom) 녹화 영상 아카이브 다시보기",
    portal_card_kids_desc: "창세기 구원 복음 전자 동화책(7단계), 애니메이션 찬양, 전도 챈트 및 퀴즈",
    portal_card_guide_desc: "성도들과 전도자가 한마음으로 고백하는 4대 공식 기도문 전문 및 슬라이드 발표 모드",
    portal_card_wall_desc: "열방 각 나라 성도들이 올린 다음 세대 기도제목을 품고 함께 손잡아 기도하는 24시 네트워크",
    portal_card_testi_desc: "하나님의 역사와 응답을 누린 다민족 제자들과 전도자의 생생한 은혜의 고백 나눔",
    portal_card_worship_desc: "전 세계 성도들이 함께 부르는 다국어 찬양 연속 재생 플레이어 및 워십 스튜디오",
    routine_badge: "타이트하고 깊은 은혜",
    routine_title: "30분 집중 기도모임 황금 루틴",
    routine_desc: "시차와 국경을 넘어 짧은 시간 가장 강력하게 성령 안에서 하나 되는 4단계 순서입니다.",
    routine_step1_title: "웰컴 & 글로벌 찬양 (~5분)",
    routine_step1_desc: "전 세계 성도들이 함께 아는 익숙한 찬양 1곡으로 마음의 문을 열고 주님의 임재를 구합니다.",
    routine_step2_title: "후대 복음 말씀 (5분)",
    routine_step2_desc: "성경 본문 중심의 핵심 복음 메시지 나눔 (영어-한국어 자막 슬라이드 제공).",
    routine_step3_title: "4대 집중 중보기도 (15분)",
    routine_step3_desc: "① 메시지 기도 ② 나를 위한 기도 ③ 모든 민족을 위한 기도 ④ 후대를 위한 기도. 각자의 모국어로 함께 기도합시다!",
    routine_step4_title: "순서 & 광고",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "다민족 제자의 현장 응답 간증 및 모든 민족과 후대를 위한 주요 광고 안내로 마칩니다.",
    core_prayer_heading: "📌 이달의 3대 핵심 기도제목 (This Month's Focus)",
    focus_1_title: "열방의 후대들에게 구원의 빛이 비추어지도록",
    focus_1_desc: "세속화와 영적 혼란 속에 있는 각 나라의 청소년, 청년들이 복음 안에서 참된 정체성을 발견하게 하옵소서.",
    focus_2_title: "다민족 제자들의 모국에 후대 사역자가 세워지도록",
    focus_2_desc: "복음을 받은 다민족 제자들이 자기 나라와 가문의 후대들을 양육할 사역자로 굳건히 서게 하옵소서.",
    focus_3_title: "복음 전하는 전도자들의 건강과 성령 충만을 위해",
    focus_3_desc: "후대를 살리기 위해 현장에서 쉬지 않고 복음을 전파하는 전도자들에게 영육 간의 강건함과 성령 충만, 지혜를 더하옵소서.",
    prayer_badge: "24시간 중보 네트워크",
    prayer_title: "글로벌 기도 정원 (Prayer Wall)",
    prayer_desc: "각 나라 지체들이 올린 후대 기도제목입니다. [아멘 🙏]을 눌러 함께 기도해 주세요.",
    btn_post_prayer: "후대 기도제목 올리기",
    filter_all: "전체보기",
    filter_nextgen: "👶 후대/청소년",
    filter_missions: "🌍 열방 선교",
    filter_evangelism: "✝️ 전도와 제자",
    testimony_badge: "하나님이 하신 일",
    testimony_title: "은혜의 현장 간증 (Grace Feed)",
    testimony_desc: "다민족 제자들과 현장에서 일어난 감사의 열매와 복음 응답을 나눕니다.",
    btn_post_testimony: "간증 나누기",
    worship_badge: "Global Praise & Worship · 온 열방의 찬양",
    worship_title: "Global Worship Lounge · 열방 워십 라운지",
    worship_desc: "전 세계 모든 민족과 다음 세대가 함께 찬양하며 하나님의 임재를 누리는 글로벌 워십 공간입니다. (A global praise hub where all nations and the next generation worship together in one voice.)",
    lyrics_snippet_1: "\"Way maker, Miracle worker, Promise keeper, Light in the darkness, my God, that is who You are.\" (길을 만드시고 기적을 행하시는 주님)",
    lyrics_snippet_2: "\"주의 은혜가 네게 넘쳐나길 원하네. 천 대까지 네 자손에게 복이 있기를.\" (후대를 향한 민수기 6장 제사장적 축복)",
    lyrics_snippet_3: "\"온 땅이여 주를 찬양하라, 위대하신 우리 하나님을 노래하라.\" (만유의 주 예수 그리스도 찬양)",
    footer_desc: "열방의 다음세대와 후대를 위해 복음의 전도자와 세계 성도들이 기도로 하나 되는 곳입니다.",
    footer_schedule_title: "정기 기도모임 안내",
    footer_schedule_text: "• 일시: 2026년 11월 1일 (일) 19:50 퀸즈랜드 (호주) / 18:50 서울 (KST)<br>• 방식: 온라인 화상회의 (Zoom / Google Meet)<br>• 언어: 한국어 & 영어 (Bilingual Session)",
    footer_action_title: "빠른 연결",
    global_times_title: "🌍 참여 열방 현지 시각 (Meeting Time by Nation)",
    nations_label: "함께 기도하는 열방 :",
    btn_join_room_short: "기도모임 접속",
    btn_settings_short: "관리 및 설정",
    modal_prayer_title: "🙏 후대를 위한 기도제목 작성",
    modal_lbl_name: "이름 또는 닉네임 (Name / Nickname)",
    modal_lbl_flag: "국가 / 국기 (Country)",
    modal_lbl_category: "기도 분야 (Category)",
    modal_lbl_content: "기도 제목 (Prayer Request - 한국어 or English)",
    btn_cancel: "취소",
    btn_submit_prayer: "기도 올리기",
    modal_testimony_title: "🌟 은혜의 간증 나누기",
    modal_lbl_title: "간증 제목 (Title)",
    modal_lbl_testimony_content: "은혜 내용 (Testimony Content)",
    btn_submit_testimony: "간증 등록",
    modal_settings_title: "기도모임 일정 및 링크 설정",
    settings_info_text: "모임을 인도하시는 호주 퀸즈랜드(AEST / UTC+10) 현지 시각 기준으로 일시를 입력하시면, 참여하는 각국 성도들의 현지 시각 및 한국 시각으로 자동 변환되어 안내됩니다.",
    lbl_next_meeting_date: "다음 모임 일시 (🇦🇺 호주 퀸즈랜드 시각 기준 / AEST)",
    lbl_zoom_link: "Zoom / Google Meet 회의 링크 URL",
    lbl_meeting_id: "회의 ID & 암호 안내 (Meeting ID & Passcode)",
    btn_save_settings: "💾 전 세계 성도들에게 즉시 반영 및 저장",
    amen_btn_label: "아멘 🙏",
    toast_prayer_added: "기도제목이 성공적으로 등록되었습니다. 함께 기도합니다! 🙏",
    toast_testimony_added: "은혜로운 간증이 등록되었습니다! 할렐루야 ✨",
    toast_copied: "모임 링크 및 안내문이 클립보드에 복사되었습니다! 📋",
    toast_settings_saved: "기도모임 정보가 성공적으로 저장되었습니다! ⚙️",
    toast_amen_clicked: "함께 중보기도에 동참하셨습니다. 아멘! ❤️",
    local_time_prefix: "귀하의 현지 시각: ",
    country_filter_title: "🌍 8개국 열방별 기도보기",
    country_filter_all: "🌐 전체 열방",
    btn_edit_routine: "이번 모임 순서 & 내용 등록",
    routine_time_step1: "00 ~ 05 min (5분)",
    routine_time_step2: "05 ~ 10 min (5분)",
    routine_time_step3: "10 ~ 25 min (15분)",
    routine_time_step4: "25 ~ 30 min (5분)",
    modal_routine_title: "30분 기도모임 순서 & 세부 내용 작성",
    routine_modal_info: "매월 모임의 4단계 순서별 실제 프로그램(찬양곡, 5분 말씀 본문/요약, 15분 집중 기도제목, 5분 마무리 간증/축복)을 입력하여 성도들에게 안내합니다.",
    lbl_routine_step1_song: "지정 찬양 곡명 (Song Title)",
    lbl_routine_step1_link: "유튜브 찬양 영상 링크 (선택)",
    lbl_routine_step1_desc: "찬양 안내 및 묵상 가사",
    lbl_routine_step2_scripture: "본문 성경구절 (Scripture)",
    lbl_routine_step2_title: "설교 / 나눔 제목 (Title)",
    lbl_routine_step2_content: "핵심 말씀 요약 / 3포인트 나눔 (5분 내용)",
    lbl_routine_step3_title: "집중 기도 주제 (Focus Topic)",
    lbl_routine_step3_content: "3대 기도제목 상세 내용 (Prayer Topics)",
    lbl_routine_step4_speaker: "간증자 / 축도 안내 (Speaker / Blessing)",
    lbl_routine_step4_content: "마무리 순서 및 축복 기도문",
    btn_save_routine: "루틴 내용 저장하기",
    btn_edit_sheet: "구글 시트에서 편집",
    toast_routine_saved: "30분 기도모임 루틴 내용이 성공적으로 저장되었습니다! 📋",
    toast_sheet_synced: "구글 스프레드시트의 최신 내용이 동기화되었습니다! 📊",
    toast_sheet_sync_failed: "구글 시트 동기화에 실패했습니다. 링크 및 공개 설정을 확인해 주세요. ⚠️",
    routine_step3_sub: "나 자신 · 모든 민족 · 후대",
    routine_btn_text3: "이번 모임 집중 기도제목 보기",
    routine_detail_badge3: "🔥 3대 집중 기도 가이드",
    routine_form_badge_step3: "🔥 3단계: 3대 집중 중보기도 (15분) - 나 자신 · 모든 민족 · 후대",
    prayer_guide_tag: "공동 기도문 • Official Prayer Guide",
    prayer_guide_heading: "함께 기도합시다 (Let Us Pray Together)",
    prayer_guide_sub: "어라이즈 넥스트젠 모임 때 성도들과 전도자가 한마음으로 고백하는 3대 공식 기도문입니다.",
    btn_prayer_presentation: "기도문 전문 발표 모드",
    btn_copy_prayer_guide: "줌 채팅용 복사",
    btn_open_pdf: "🖨️ 인쇄 / PDF 보기",
    pillar_1_cat: "내면과 믿음의 기초",
    pillar_1_title: "1. 나를 위한 기도",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "내 자신과 후대 모든 민족이",
    pillar_1_quote_sub: "For Myself, the Next Generation, and All Nations",
    p1_b1_title: "1. 하나님이 만드신 원래의 나를 회복하도록",
    p1_b1_sub: "1. To restore the original self created by God",
    p1_b2_title: "2. 원죄-절대절망 인간의 상태를 당연하게 인정하므로 복음 아니고는 살길 없는 나를 발견 하도록",
    p1_b2_sub: "2. To acknowledge our state of original sin and absolute despair, discovering that without the Gospel there is no way to live",
    pillar_2_cat: "열방과 세계 현장",
    pillar_2_title: "2. 모든 민족을 위한 기도",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "모든 민족이 그리스도 앞에 무릎 꿇도록",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "이곳에 모인 나라들과 세계 모든 나라를 위하여",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "전쟁 속에서 고통받는 나라들과 사람들을 위하여",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "다음 세대와 미래",
    pillar_3_title: "3. 후대를 위한 기도",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "후대가 복음을 알도록",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "복음이 정말 좋은 것임을 알도록",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "학업과 모든 일이 모든 민족을 살리는 준비임을 알도록",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    modal_guide_title: "공식 기도문 (Let Us Pray Together)",
    slide_badge_1: "슬라이드 1 / 3 • 나를 위한 기도",
    slide_badge_2: "슬라이드 2 / 3 • 모든 민족을 위한 기도",
    slide_badge_3: "슬라이드 3 / 3 • 후대를 위한 기도",
    btn_prev_slide: "이전 슬라이드",
    btn_next_slide: "다음 슬라이드",
    toast_prayer_guide_copied: "공동 기도문이 클립보드에 복사되었습니다! 줌 채팅창에 붙여넣어 공유하세요. 📋",
    kids_tab_storybook: "📖 인터랙티브 동화책 (Storybook)",
    kids_tab_roleplay: "🎭 역할놀이 입체 낭독극 (Role-Play)",
    kids_tab_video: "🎬 만화로 보는 말씀요약 영상 (Video)",
    kids_lang_bilingual: "🌐 한·영 함께",
    kids_btn_read_aloud: "🔊 소리내어 읽기",
    kids_btn_stop_reading: "⏹️ 낭독 중지",
    kids_btn_bgm: "🎵 배경음악",
    kids_btn_fullscreen: "📺 발표/전체화면",
    kids_btn_pptx: "📊 PPTX 다운로드",
    kids_btn_autoplay: "▶️ 자동 넘김",
    kids_btn_pause: "⏸️ 일시 정지",
    kids_btn_prev_page: "◀ 이전 장",
    kids_btn_next_page: "다음 장 ▶",
    kids_btn_video_download: "📥 720p HD 애니메이션 비디오 다운로드",
    routine_btn_toggle_praise: "이번 모임 찬양 보기",
    routine_btn_toggle_message: "성경 본문 & 5분 요약 보기",
    routine_btn_toggle_prayer: "이번 모임 집중 기도제목 보기",
    routine_btn_toggle_closing: "순서 & 광고 보기",
    routine_btn_edit_admin: "순서 편집 (3인 관리자)",
    routine_btn_zoom_guide: "⚡ 줌 찬양 끊김 해결 가이드",
    routine_btn_worship_library: "🎶 찬양 보관함 (10곡)",
    routine_btn_word_ppt: "🖥️ 말씀 PPT 발표",
    routine_btn_word_pdf: "📄 PDF 인쇄",
    routine_btn_word_pptx_down: "📊 PPTX 다운로드",
    routine_btn_notice_ppt: "🖥️ 순서 & 광고 발표",
    routine_btn_notice_pdf: "📄 PDF 인쇄",
    routine_btn_notice_pptx_down: "📊 PPTX 다운로드",
    nav_sermons: "📖 말씀 & 줌 영상",
    sermon_archive_badge: "📖 말씀 & 줌 예배 다시보기",
    sermon_archive_title: "일자별 말씀 & 줌 예배 동영상",
    sermon_archive_desc: "과거와 현재의 30분 기도모임 말씀과 줌(Zoom) 예배 녹화 영상을 일자별로 정리하여 모든 성도들이 언제든 찾아보고 묵상할 수 있습니다.",
    btn_add_new_sermon: "새 말씀 & 줌 영상 올리기",
    routine_btn_watch_zoom: "🎬 줌 예배 영상 보기",
    routine_btn_past_sermons: "📚 일자별 말씀 아카이브",
    worship_filter_weekly: "⭐ 이번 주 추천 (Weekly Featured)",
    worship_filter_all: "🎶 전체 찬양 보관함 (All Library)",
    worship_filter_hymn: "✝️ 클래식 찬송가 (Classic Hymns)",
    worship_filter_global: "🌍 글로벌 다민족 찬양 (Global Praise)",
    worship_filter_confession: "🕊️ 은혜와 결단 (Grace & Faith)",
    worship_btn_watch_subtitles: "🎬 한/영 자막 감상 (Bilingual Subtitles)",
    worship_btn_assign_meeting: "📌 모임 찬양 지정 (Set as Meeting Praise)",
    worship_btn_download_mp4: "📥 Download 1080p MP4 (한/영 자막 영상)",
    worship_btn_download_mp3: "📥 Download High-Quality MP3 (고음질 음원)",
    btn_close: "닫기",
    btn_confirm: "확인했습니다 👍",
    btn_original_view: "원문 보기",
    btn_translation_view: "번역 보기"
  },
  en: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "Global Prayer Hub",
    nav_meeting: "Meeting Info",
    nav_routine: "30-Min Routine",
    nav_kids_zone: "🌱 Next-Gen of Faith",
    nav_prayer_guide: "Prayer Guide",
    nav_prayer_wall: "Prayer Wall",
    nav_testimonies: "Grace & Stories",
    nav_worship: "Worship Lounge",
    nav_worship_studio: "🎬 Subtitle Studio",
    kids_badge: "NEXT-GEN OF FAITH · Global Next-Gen Faith Hub",
    kids_title: "Next-Gen Gospel Storybook in <span class=\"gradient-text-kids\">Words & Pictures</span>",
    kids_subtitle: "From Genesis 1 to 3: The 7-step journey of salvation from God's exceeding joy (Gen 1:31) to the Life Covenant, the Serpent's Lie, the Seed of the Woman (Gen 3:15), and the Blood Covenant (Gen 3:21).",
    hero_badge: "Once a Month • 30 Mins | Global Intercession for Next-Gen",
    hero_title: "Arise, Shine!<br><span class=\"gradient-text\">Embracing the Next Generation in Prayer</span>",
    hero_subtitle: "A prayer platform where disciples of all nations and evangelists gather to earnestly pray for world evangelization—God's ultimate heart—and passing the Gospel to the next generation.",
    hero_scripture_text: "\"And the things you have heard me say in the presence of many witnesses entrust to reliable people who will also be qualified to teach others.\"",
    hero_scripture_ref: "2 Timothy 2:2",
    countdown_tag: "Next Meeting Countdown",
    time_days: "Days",
    time_hours: "Hours",
    time_mins: "Mins",
    time_secs: "Secs",
    btn_join_room: "Join 30-Min Prayer Room (Zoom)",
    btn_copy_link: "Copy Invite Link & ID",
    portal_badge: "EXPLORE & JOIN",
    portal_title: "Arise Next-Gen Main Ministry & Menus",
    portal_sub: "Select any menu to navigate directly to its dedicated page view.",
    portal_card_routine_desc: "4-step routine: Praise, Word, 4-focus intercession, order & announcements",
    portal_card_sermons_desc: "Archive of monthly prayer sermons and Zoom worship recording videos by date",
    portal_card_kids_desc: "7-step Genesis gospel storybook, praise animation, evangelism chants & quizzes",
    portal_card_guide_desc: "4 official prayer guides confessed in one voice with slide presentation mode",
    portal_card_wall_desc: "24/7 global intercession network praying for next-generation prayer requests",
    portal_card_testi_desc: "Living testimonies and fruits of grace from multi-ethnic disciples and evangelists",
    portal_card_worship_desc: "Continuous streaming worship lounge sung by all nations & worship studio",
    routine_badge: "Tight & Spirit-Filled",
    routine_title: "The 30-Minute Golden Prayer Routine",
    routine_desc: "A powerful 4-step sequence designed to transcend time zones and unite our hearts deeply in the Holy Spirit.",
    routine_step1_title: "Welcome & Global Praise (5m)",
    routine_step1_desc: "Open our hearts with 1 globally known worship song to seek the Holy Spirit's presence together.",
    routine_step2_title: "Gospel Word for Next-Gen (5m)",
    routine_step2_desc: "Core Gospel message rooted in scripture (with Korean-English bilingual slides provided).",
    routine_step3_title: "4 Core Intercessory Prayers (15m)",
    routine_step3_desc: "① Message Prayer ② Prayer for Myself ③ Prayer for All Nations ④ Prayer for Next Generation. Cry out in your own tongue!",
    routine_step4_title: "Order & Announcements",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "Hear field responses from multi-ethnic disciples and key announcements for all nations.",
    core_prayer_heading: "📌 This Month's 3 Core Prayer Topics",
    focus_1_title: "That the Light of Christ May Shine on the Next-Gen",
    focus_1_desc: "May youth and young adults trapped in secularism and confusion find their true identity in the Gospel.",
    focus_2_title: "Disciples to be Raised in Multi-Ethnic Believers' Homelands",
    focus_2_desc: "May multi-ethnic disciples who embraced Christ stand as faithful leaders to nurture the next generation in their nations.",
    focus_3_title: "For the Health and Spiritual Fullness of Evangelists",
    focus_3_desc: "Grant spiritual fullness, physical health, divine wisdom, and strength to those preaching the Gospel tirelessly.",
    prayer_badge: "24/7 Intercession Network",
    prayer_title: "Global Prayer Wall (Next-Gen)",
    prayer_desc: "Prayer requests from international believers. Click [Amen 🙏] to join in intercession.",
    btn_post_prayer: "Share Prayer Request",
    filter_all: "All Prayers",
    filter_nextgen: "👶 Next-Gen / Youth",
    filter_missions: "🌍 Global Missions",
    filter_evangelism: "✝️ Evangelism & Disciples",
    testimony_badge: "What God Has Done",
    testimony_title: "Grace & Field Testimonies",
    testimony_desc: "Heartwarming fruits of faith, gospel answers, and field testimonies with multi-ethnic disciples.",
    btn_post_testimony: "Share Testimony",
    worship_badge: "Global Praise & Worship",
    worship_title: "Global Worship Lounge",
    worship_desc: "A global praise hub where all nations and the next generation worship together in one voice.",
    lyrics_snippet_1: "\"Way maker, Miracle worker, Promise keeper, Light in the darkness, my God, that is who You are.\"",
    lyrics_snippet_2: "\"The Lord bless you and keep you, make His face shine upon you and be gracious to you.\" (Numbers 6 Blessing)",
    lyrics_snippet_3: "\"The King of Kings and Lord of Lords, how great is our God, sing with me, how great is our God.\"",
    footer_desc: "A united prayer hub connecting gospel evangelists and international saints for the next generation.",
    footer_schedule_title: "Monthly Meeting Info",
    footer_schedule_text: "• When: Sun, Nov 1, 2026, 19:50 QLD (Australia) / 18:50 Seoul (KST)<br>• Platform: Online Video Conference (Zoom / Google Meet)<br>• Language: Korean & English (Bilingual Session)",
    footer_action_title: "Quick Links",
    global_times_title: "🌍 Meeting Time by Participating Nation",
    nations_label: "Participating Nations :",
    btn_join_room_short: "Join Meeting",
    btn_settings_short: "Settings",
    modal_prayer_title: "🙏 Submit a Prayer for the Next Generation",
    modal_lbl_name: "Name / Nickname",
    modal_lbl_flag: "Country",
    modal_lbl_category: "Category",
    modal_lbl_content: "Prayer Request (Korean or English)",
    btn_cancel: "Cancel",
    btn_submit_prayer: "Submit Prayer",
    modal_testimony_title: "🌟 Share Your Grace & Testimony",
    modal_lbl_title: "Testimony Title",
    modal_lbl_testimony_content: "Content",
    btn_submit_testimony: "Post Testimony",
    modal_settings_title: "Meeting Schedule & Link Settings",
    settings_info_text: "Please enter the meeting time based on Queensland, Australia (AEST / UTC+10) where the leader resides. It will be automatically converted to each nation's local time and Korea time.",
    lbl_next_meeting_date: "Next Meeting Date & Time (🇦🇺 Queensland Base / AEST)",
    lbl_zoom_link: "Zoom / Google Meet URL",
    lbl_meeting_id: "Meeting ID & Passcode Info",
    btn_save_settings: "💾 Save & Sync Globally",
    amen_btn_label: "Amen 🙏",
    toast_prayer_added: "Your prayer has been posted. We pray together with you! 🙏",
    toast_testimony_added: "Your testimony has been registered. Glory to God! ✨",
    toast_copied: "Meeting invitation & link copied to clipboard! 📋",
    toast_settings_saved: "Meeting settings successfully saved! ⚙️",
    toast_amen_clicked: "You joined in prayer. Amen! ❤️",
    local_time_prefix: "Your Local Time: ",
    country_filter_title: "🌍 Filter by 8 Nations",
    country_filter_all: "🌐 All Nations",
    btn_edit_routine: "Edit Meeting Program & Content",
    routine_time_step1: "00 ~ 05 min (5 mins)",
    routine_time_step2: "05 ~ 10 min (5 mins)",
    routine_time_step3: "10 ~ 25 min (15 mins)",
    routine_time_step4: "25 ~ 30 min (5 mins)",
    modal_routine_title: "Edit 30-Min Prayer Routine Program",
    routine_modal_info: "Post and update the actual program for each of the 4 steps (Praise, 5m Gospel Message, 15m Intercession, 5m Closing & Blessing) for all global attendees.",
    lbl_routine_step1_song: "Song Title",
    lbl_routine_step1_link: "YouTube Music Link (Optional)",
    lbl_routine_step1_desc: "Praise Guide & Lyrics Meditation",
    lbl_routine_step2_scripture: "Scripture Reference",
    lbl_routine_step2_title: "Sermon / Sharing Title",
    lbl_routine_step2_content: "Gospel Word Summary / 3 Core Points (5m)",
    lbl_routine_step3_title: "Intercessory Prayer Theme",
    lbl_routine_step3_content: "3 Core Prayer Topics & Details",
    lbl_routine_step4_speaker: "Testimony Speaker / Blessing Guide",
    lbl_routine_step4_content: "Closing Order & Blessing Prayer",
    btn_save_routine: "Save Routine Program",
    btn_edit_sheet: "Edit in Google Sheet",
    toast_routine_saved: "30-min prayer program successfully saved! 📋",
    toast_sheet_synced: "Latest routine synced from Google Sheet! 📊",
    toast_sheet_sync_failed: "Failed to sync Google Sheet. Please check the URL and sharing permissions. ⚠️",
    routine_step3_sub: "Myself • All Nations • Next-Gen",
    routine_btn_text3: "View Focus Prayer Topics",
    routine_detail_badge3: "🔥 3-Pillar Focus Prayer Guide",
    routine_form_badge_step3: "🔥 Step 3: 3 Core Intercessory Prayers (15m) - Myself · All Nations · Next-Gen",
    prayer_guide_tag: "Official Prayer Guide",
    prayer_guide_heading: "Let Us Pray Together",
    prayer_guide_sub: "The official three-pillar prayer recited united in faith during Arise Next-Gen global gatherings.",
    btn_prayer_presentation: "Presentation Mode",
    btn_copy_prayer_guide: "Copy for Zoom Chat",
    btn_open_pdf: "🖨️ Print / PDF View",
    pillar_1_cat: "Inner Faith & Foundation",
    pillar_1_title: "1. Prayer for Myself",
    pillar_1_sub: "1. 나를 위한 기도",
    pillar_1_quote: "For Myself, the Next Generation, and All Nations",
    pillar_1_quote_sub: "내 자신과 후대 모든 민족이",
    p1_b1_title: "1. To restore the original self created by God",
    p1_b1_sub: "1. 하나님이 만드신 원래의 나를 회복하도록",
    p1_b2_title: "2. To acknowledge our state of original sin and absolute despair, discovering that without the Gospel there is no way to live",
    p1_b2_sub: "2. 원죄-절대절망 인간의 상태를 당연하게 인정하므로 복음 아니고는 살길 없는 나를 발견 하도록",
    pillar_2_cat: "Global Mission Fields",
    pillar_2_title: "2. Prayer for All Nations",
    pillar_2_sub: "2. 모든 민족을 위한 기도",
    p2_b1_title: "May all nations bow before Christ.",
    p2_b1_sub: "모든 민족이 그리스도 앞에 무릎 꿇도록",
    p2_b2_title: "For the nations represented here and for every nation of the world.",
    p2_b2_sub: "이곳에 모인 나라들과 세계 모든 나라를 위하여",
    p2_b3_title: "For countries and people suffering in the midst of war.",
    p2_b3_sub: "전쟁 속에서 고통받는 나라들과 사람들을 위하여",
    pillar_3_cat: "Next Generation & Future",
    pillar_3_title: "3. Prayer for the Next Generation",
    pillar_3_sub: "3. 후대를 위한 기도",
    p3_b1_title: "May the next generation know the Gospel.",
    p3_b1_sub: "후대가 복음을 알도록",
    p3_b2_title: "May they discover that the Gospel is truly good news.",
    p3_b2_sub: "복음이 정말 좋은 것임을 알도록",
    p3_b3_title: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b3_sub: "인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록",
    p3_b4_title: "May they see their studies and every part of life as preparation to serve and save all nations.",
    p3_b4_sub: "학업과 모든 일이 모든 민족을 살리는 준비임을 알도록",
    modal_guide_title: "Official Prayer Guide (Let Us Pray Together)",
    slide_badge_1: "Slide 1 / 3 • Prayer for Myself",
    slide_badge_2: "Slide 2 / 3 • Prayer for All Nations",
    slide_badge_3: "Slide 3 / 3 • Prayer for Next-Gen",
    btn_prev_slide: "Previous Slide",
    btn_next_slide: "Next Slide",
    toast_prayer_guide_copied: "Prayer Guide copied to clipboard! Paste it into your Zoom chat. 📋",
    kids_tab_storybook: "📖 Interactive Storybook",
    kids_tab_roleplay: "🎭 Role-Play Drama",
    kids_tab_video: "🎬 Cartoon Gospel Summary Video",
    kids_lang_bilingual: "🌐 Bilingual View",
    kids_btn_read_aloud: "🔊 Read Aloud",
    kids_btn_stop_reading: "⏹️ Stop Reading",
    kids_btn_bgm: "🎵 Background Music",
    kids_btn_fullscreen: "📺 Presentation / Fullscreen",
    kids_btn_pptx: "📊 Download PPTX",
    kids_btn_autoplay: "▶️ Auto Turn",
    kids_btn_pause: "⏸️ Pause",
    kids_btn_prev_page: "◀ Previous Page",
    kids_btn_next_page: "Next Page ▶",
    kids_btn_video_download: "📥 Download 720p HD Animation Video",
    routine_btn_toggle_praise: "View Meeting Praise",
    routine_btn_toggle_message: "View Scripture & Summary",
    routine_btn_toggle_prayer: "View Focused Prayer Topics",
    routine_btn_toggle_closing: "View Order & Announcements",
    routine_btn_edit_admin: "Edit Program (Admin)",
    routine_btn_zoom_guide: "⚡ Zoom Audio Fix Guide",
    routine_btn_worship_library: "🎶 Praise Library (10 Songs)",
    routine_btn_word_ppt: "🖥️ Word Message Slides",
    routine_btn_word_pdf: "📄 PDF Print",
    routine_btn_word_pptx_down: "📊 Download PPTX",
    routine_btn_notice_ppt: "🖥️ Order & Notice Slides",
    routine_btn_notice_pdf: "📄 PDF Print",
    routine_btn_notice_pptx_down: "📊 Download PPTX",
    nav_sermons: "📖 Word & Zoom Video",
    sermon_archive_badge: "📖 Word & Zoom Worship Replay",
    sermon_archive_title: "Date-by-Date Word & Zoom Worship Videos",
    sermon_archive_desc: "Past and present 30-minute prayer gathering word messages and Zoom worship recordings, organized by date for all disciples to search and meditate anytime.",
    btn_add_new_sermon: "Post New Word & Zoom Video",
    routine_btn_watch_zoom: "🎬 Watch Zoom Worship Video",
    routine_btn_past_sermons: "📚 Date-Organized Archive",
    worship_filter_weekly: "⭐ Weekly Featured",
    worship_filter_all: "🎶 All Praise Library",
    worship_filter_hymn: "✝️ Classic Hymns",
    worship_filter_global: "🌍 Global Multi-Ethnic",
    worship_filter_confession: "🕊️ Grace & Confession",
    worship_btn_watch_subtitles: "🎬 Watch Bilingual Subtitles",
    worship_btn_assign_meeting: "📌 Set as Meeting Praise",
    worship_btn_download_mp4: "📥 Download 1080p MP4 (Video)",
    worship_btn_download_mp3: "📥 Download High-Quality MP3",
    btn_close: "Close",
    btn_confirm: "Got It 👍",
    btn_original_view: "View Original",
    btn_translation_view: "View Translation"
  },
  th: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "เครือข่ายอธิษฐานเพื่อคนรุ่นหลังทั่วโลก",
    nav_meeting: "ข้อมูลการประชุม",
    nav_routine: "ขั้นตอน 30 นาที",
    nav_prayer_guide: "บทอธิษฐานร่วมกัน",
    nav_prayer_wall: "สวนแห่งการอธิษฐาน",
    nav_testimonies: "คำพยานพระคุณ",
    nav_worship: "ห้องนมัสการ",
    nav_worship_studio: "🎬 สตูดิโอเนื้อเพลง",
    hero_badge: "เดือนละ 1 ครั้ง • 30 นาที | ร่วมอธิษฐานเพื่อคนรุ่นหลังทั่วโลก",
    hero_title: "จงลุกขึ้น ส่องสว่าง!<br><span class=\"gradient-text\">โอบกอดคนรุ่นหลังแห่งประชาชาติด้วยการอธิษฐาน</span>",
    hero_subtitle: "ห้องชั้นบนอันศักดิ์สิทธิ์ที่ผู้ประกาศข่าวประเสริฐและผู้เชื่อจากทุกชาติมารวมกันเดือนละครั้ง เพื่ออธิษฐานเผื่อคนรุ่นหลังและผู้เหลือรอด",
    hero_scripture_text: "\"สิ่งซึ่งท่านได้ยินจากข้าพเจ้าต่อหน้าพยานหลายๆ คน จงมอบไว้แก่บรรดาคนที่สัตย์ซื่อ ผู้สามารถสอนคนอื่นได้ด้วย\"",
    hero_scripture_ref: "2 ทิโมธี 2:2",
    countdown_tag: "นับถอยหลังสู่การอธิษฐาน",
    time_days: "วัน",
    time_hours: "ชั่วโมง",
    time_mins: "นาที",
    time_secs: "วินาที",
    btn_join_room: "เข้าร่วมห้องอธิษฐาน (Zoom)",
    btn_copy_link: "คัดลอกลิงก์และรหัสเชิญ",
    routine_badge: "กระชับและเปี่ยมด้วยพระวิญญาณ",
    routine_title: "ขั้นตอนทองคำในการอธิษฐาน 30 นาที",
    routine_desc: "4 ขั้นตอนอันทรงพลังที่ก้าวข้ามเขตเวลาและรวมหัวใจของเราเป็นหนึ่งเดียวในพระวิญญาณบริสุทธิ์",
    routine_step1_title: "ต้อนรับและสรรเสริญระดับโลก",
    routine_step1_desc: "เปิดใจด้วยเพลงสรรเสริญระดับสากล 1 เพลงเพื่อแสวงหาการทรงสถิตของพระวิญญาณบริสุทธิ์",
    routine_step2_title: "พระวจนะข่าวประเสริฐเพื่อคนรุ่นหลัง",
    routine_step2_desc: "ข้อความสั้น 7 นาทีจากพระคัมภีร์หลัก (พร้อมสไลด์ประกอบสองภาษา)",
    routine_step3_title: "3 หัวข้ออธิษฐานวิงวอนอย่างจดจ่อ",
    routine_step3_desc: "① ความรอดของคนรุ่นหลัง ② พันธกิจในแต่ละประเทศ ③ ผู้ประกาศข่าวประเสริฐ ส่งเสียงร้องในภาษาของตนเอง!",
    routine_step4_title: "ลำดับพิธีและการประกาศ",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "ฟังคำพยานสั้นๆ เกี่ยวกับพระราชกิจของพระเจ้า จากนั้นอธิษฐานอวยพรและจบด้วยคำอธิษฐานขององค์พระผู้เป็นเจ้า",
    core_prayer_heading: "📌 3 หัวข้ออธิษฐานหลักประจำเดือนนี้",
    focus_1_title: "ขอให้ความสว่างของพระคริสต์ส่องไปยังคนรุ่นหลัง",
    focus_1_desc: "ขอให้เยาวชนที่ติดอยู่ในกระแสโลกและความสับสน ค้นพบตัวตนที่แท้จริงและสันติสุขในพระกิตติคุณ",
    focus_2_title: "ขอให้เกิดสาวกผู้นำในบ้านเกิดของผู้เชื่อแต่ละคน",
    focus_2_desc: "ขอให้ผู้เชื่อที่รับพระคริสต์ยืนหยัดเป็นผู้นำที่สัตย์ซื่อเพื่อดูแลคนรุ่นหลังในประเทศของตน",
    focus_3_title: "ขอพระวิญญาณบริสุทธิ์ทรงสถิตและเสริมกำลังผู้ประกาศข่าวประเสริฐ",
    focus_3_desc: "ขอพระวิญญาณบริสุทธิ์ประทานกำลัง สุขภาพ และสติปัญญาแก่ผู้ประกาศข่าวประเสริฐที่ทุ่มเทอย่างไม่เหน็ดเหนื่อย",
    prayer_badge: "เครือข่ายอธิษฐาน 24 ชั่วโมง",
    prayer_title: "สวนอธิษฐานเพื่อคนรุ่นหลัง (Prayer Wall)",
    prayer_desc: "หัวข้ออธิษฐานจากผู้เชื่อทั่วโลก กด [เอเมน 🙏] เพื่อร่วมอธิษฐานไปด้วยกัน",
    btn_post_prayer: "แบ่งปันหัวข้ออธิษฐาน",
    filter_all: "ทั้งหมด",
    filter_nextgen: "👶 คนรุ่นหลัง/เยาวชน",
    filter_missions: "🌍 พันธกิจโลก",
    filter_evangelism: "✝️ การประกาศและสาวก",
    testimony_badge: "สิ่งที่พระเจ้าทรงกระทำ",
    testimony_title: "คำพยานและผลแห่งพระคุณ (Grace Feed)",
    testimony_desc: "ผลอันอบอุ่นแห่งความเชื่อ การตอบคำอธิษฐาน และคำพยานจากพันธกิจระดับโลก",
    btn_post_testimony: "แบ่งปันคำพยาน",
    worship_badge: "สรรเสริญเป็นเสียงเดียวกัน",
    worship_title: "ห้องนมัสการระดับโลก (Worship Lounge)",
    worship_desc: "บทเพลงสรรเสริญที่คัดสรรมาเพื่อร้องในการประชุมรายเดือนหรือเพื่อการใคร่ครวญส่วนตัว",
    lyrics_snippet_1: "\"Way maker, Miracle worker, Promise keeper, Light in the darkness, my God, that is who You are.\"",
    lyrics_snippet_2: "\"ขอพระเจ้าทรงอวยพระพรท่าน และพิทักษ์รักษาท่าน ขอพระพักตร์ของพระองค์ทอแสงเหนือท่าน\" (กันดารวิถี 6)",
    lyrics_snippet_3: "\"จงสรรเสริญพระเจ้าผู้ยิ่งใหญ่ ร้องเพลงร่วมกับข้าพเจ้าว่าพระเจ้าของเรายิ่งใหญ่เพียงใด\"",
    footer_desc: "ศูนย์รวมการอธิษฐานที่เชื่อมโยงผู้ประกาศข่าวประเสริฐและวิสุทธิชนทั่วโลกเพื่อคนรุ่นหลัง",
    footer_schedule_title: "ข้อมูลการประชุมอธิษฐาน",
    footer_schedule_text: "• เวลา: วันอังคารแรกของทุกเดือน 19:00 (เวลาไทย 30 นาที)<br>• รูปแบบ: ออนไลน์ (Zoom / Google Meet)<br>• ภาษา: สองภาษา (เกาหลีและอังกฤษ)",
    footer_action_title: "ลิงก์ด่วน",
    global_times_title: "🌍 เวลาท้องถิ่นของประเทศที่เข้าร่วม",
    nations_label: "ประเทศที่ร่วมอธิษฐาน :",
    btn_join_room_short: "เข้าห้องอธิษฐาน",
    btn_settings_short: "การตั้งค่า",
    modal_prayer_title: "🙏 ส่งหัวข้ออธิษฐานเพื่อคนรุ่นหลัง",
    modal_lbl_name: "ชื่อ / ชื่อเล่น",
    modal_lbl_flag: "ประเทศ",
    modal_lbl_category: "หมวดหมู่",
    modal_lbl_content: "เนื้อหาคำอธิษฐาน",
    btn_cancel: "ยกเลิก",
    btn_submit_prayer: "ส่งคำอธิษฐาน",
    modal_testimony_title: "🌟 แบ่งปันพระคุณและคำพยาน",
    modal_lbl_title: "หัวข้อคำพยาน",
    modal_lbl_testimony_content: "เนื้อหาคำพยาน",
    btn_submit_testimony: "ลงทะเบียนคำพยาน",
    modal_settings_title: "ตั้งค่ากำหนดการและลิงก์",
    settings_info_text: "ผู้ประกาศข่าวประเสริฐสามารถปรับปรุงเวลาการประชุมและลิงก์ Zoom ได้ที่นี่",
    lbl_next_meeting_date: "วันและเวลาการประชุมถัดไป",
    lbl_zoom_link: "ลิงก์การประชุม Zoom / Meet",
    lbl_meeting_id: "รหัสการประชุมและรหัสผ่าน",
    btn_save_settings: "บันทึกการตั้งค่า",
    amen_btn_label: "เอเมน 🙏",
    toast_prayer_added: "ลงทะเบียนคำอธิษฐานเรียบร้อยแล้ว เราอธิษฐานร่วมกับท่าน! 🙏",
    toast_testimony_added: "ลงทะเบียนคำพยานแห่งพระคุณเรียบร้อยแล้ว ฮาเลลูยา ✨",
    toast_copied: "คัดลอกลิงก์เชิญไปยังคลิปบอร์ดแล้ว! 📋",
    toast_settings_saved: "บันทึกข้อมูลการประชุมเรียบร้อยแล้ว! ⚙️",
    toast_amen_clicked: "ท่านได้เข้าร่วมการอธิษฐาน เอเมน! ❤️",
    local_time_prefix: "เวลาท้องถิ่นของคุณ: ",
    country_filter_title: "🌍 กรองตาม 8 ประเทศ",
    country_filter_all: "🌐 ทุกประชาชาติ",
    routine_step3_sub: "เพื่อตนเอง • เพื่อทุกชนชาติ • เพื่อคนรุ่นหลัง",
    routine_btn_text3: "ดูหัวข้อการอธิษฐานมุ่งเน้น",
    routine_detail_badge3: "🔥 คู่มือการอธิษฐาน 3 เสาหลัก",
    routine_form_badge_step3: "🔥 ขั้นตอนที่ 3: การอธิษฐานวิงวอน 3 ด้าน (15 นาที) - ตนเอง · ทุกชนชาติ · คนรุ่นหลัง",
    prayer_guide_tag: "บทอธิษฐานร่วมกัน • Official Prayer Guide",
    prayer_guide_heading: "มาร่วมอธิษฐานด้วยกัน (Let Us Pray Together)",
    prayer_guide_sub: "บทอธิษฐาน 3 เสาหลักอย่างเป็นทางการที่ธรรมิกชนและผู้ประกาศข่าวประเสริฐสารภาพด้วยใจเดียวกันในการประชุม Arise Next-Gen",
    btn_prayer_presentation: "โหมดนำเสนอบทอธิษฐาน",
    btn_copy_prayer_guide: "คัดลอกสำหรับแชท Zoom",
    btn_open_pdf: "เอกสาร PDF ต้นฉบับ",
    pillar_1_cat: "รากฐานภายในและความเชื่อ",
    pillar_1_title: "1. การอธิษฐานเพื่อตนเอง",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "“ฉันสำคัญที่สุด (ต้องเริ่มต้นที่ตนเอง)”",
    pillar_1_quote_sub: "“I must begin with myself.”",
    p1_b1_title: "ขอให้ข้าพเจ้าเป็นข่าวประเสริฐ (ให้ข่าวประเสริฐเป็นจริงในชีวิต)",
    p1_b1_sub: "May the Gospel become real and evident in my life.",
    p1_b2_title: "ไม่ใช่พระคริสต์ที่ดูไร้พลัง แต่ขอให้ได้ชื่นชมยินดีในพระคริสต์ผู้ทรงฤทธานุภาพตามพระคัมภีร์",
    p1_b2_sub: "May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.",
    p1_b3_title: "ขอให้มีความเชื่อที่มั่นคงสม่ำเสมอเหมือนดาเนียล ไม่หวั่นไหวไปตามความขึ้นๆ ลงๆ ฝ่ายวิญญาณ",
    p1_b3_sub: "May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.",
    pillar_2_cat: "ทุ่งพันธกิจและประชาชาติ",
    pillar_2_title: "2. การอธิษฐานเพื่อทุกชนชาติ",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "ขอให้ทุกชนชาติคุกเข่าลงต่อพระพักตร์พระคริสต์",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "เพื่อประชาชาติทั้งหลายที่มารวมกันที่นี่และทุกประเทศทั่วโลก",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "เพื่อประเทศและผู้คนที่ทนทุกข์อยู่ท่ามกลางสงคราม",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "คนรุ่นหลังและอนาคต",
    pillar_3_title: "3. การอธิษฐานเพื่อคนรุ่นหลัง",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "ขอให้คนรุ่นหลังได้รู้จักข่าวประเสริฐ",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "ขอให้พวกเขารู้ว่าข่าวประเสริฐเป็นสิ่งที่ดีอย่างแท้จริง",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "ขอให้พวกเขารู้ว่า ไม่ว่าจะเกิดอะไรขึ้นในชีวิต หากอยู่ในพระคริสต์ก็ปลอดภัยและมั่นคง",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "ขอให้พวกเขารู้ว่าการเรียนและการงานทุกสิ่งคือการเตรียมพร้อมเพื่อช่วยกู้ทุกชนชาติ",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    together_bar_title: "มาร่วมอธิษฐานด้วยกัน",
    together_bar_sub: "Let Us Pray Together",
    together_bar_desc: "เป็นหนึ่งเดียวกันในพระวิญญาณบริสุทธิ์ ร้องทูลด้วยความเชื่อ",
    pill_myself: "เพื่อตนเอง",
    pill_myself_sub: "For myself",
    pill_nations: "เพื่อทุกชนชาติ",
    pill_nations_sub: "For all nations",
    pill_nextgen: "เพื่อคนรุ่นหลัง",
    pill_nextgen_sub: "For the next generation",
    modal_guide_title: "บทอธิษฐานอย่างเป็นทางการ (Let Us Pray Together)",
    slide_badge_1: "สไลด์ 1 / 4 • การอธิษฐานเพื่อตนเอง",
    slide_badge_2: "สไลด์ 2 / 4 • การอธิษฐานเพื่อทุกชนชาติ",
    slide_badge_3: "สไลด์ 3 / 4 • การอธิษฐานเพื่อคนรุ่นหลัง",
    slide_badge_4: "สไลด์ 4 / 4 • มาร่วมอธิษฐานด้วยกัน",
    btn_prev_slide: "สไลด์ก่อนหน้า",
    btn_next_slide: "สไลด์ถัดไป",
    toast_prayer_guide_copied: "คัดลอกบทอธิษฐานไปยังคลิปบอร์ดแล้ว! วางในแชท Zoom ได้ทันที 📋",
    nav_kids_zone: "🌱 โซนคนรุ่นหลังแห่งความเชื่อ",
    kids_badge: "NEXT-GEN OF FAITH · เครือข่ายคนรุ่นหลังแห่งความเชื่อทั่วโลก",
    kids_title: "หนังสือนิทานข่าวประเสริฐเพื่อคนรุ่นหลังด้วย <span class=\"gradient-text-kids\">พระวจนะและภาพวาด</span>",
    kids_subtitle: "การเดินทางแห่งความรอด 7 ขั้นตอนจากปฐมกาลบทที่ 1 ถึง 3: จากความชื่นชมยินดียิ่งของพระเจ้า (ปฐก. 1:31) ถึงพันธสัญญาแห่งชีวิต การล่อลวงของงู เชื้อสายของหญิง (ปฐก. 3:15) และเสื้อคลุมหนัง (ปฐก. 3:21)",
    kids_tab_storybook: "📖 หนังสือนิทานอินเทอร์แอคทีฟ (Storybook)",
    kids_tab_roleplay: "🎭 ละครสวมบทบาท (Role-Play)",
    kids_tab_video: "🎬 วิดีโอแอนิเมชันสรรเสริญ (Video)",
    kids_lang_bilingual: "🌐 สองภาษา",
    kids_btn_read_aloud: "🔊 อ่านออกเสียง",
    kids_btn_stop_reading: "⏹️ หยุดอ่าน",
    kids_btn_bgm: "🎵 ดนตรีประกอบ",
    kids_btn_fullscreen: "📺 นำเสนอ / เต็มหน้าจอ",
    kids_btn_pptx: "📊 ดาวน์โหลด PPTX",
    kids_btn_autoplay: "▶️ เปิดหน้าอัตโนมัติ",
    kids_btn_pause: "⏸️ หยุดชั่วคราว",
    kids_btn_prev_page: "◀ หน้าก่อนหน้า",
    kids_btn_next_page: "หน้าถัดไป ▶",
    kids_btn_video_download: "📥 ดาวน์โหลดวิดีโอแอนิเมชัน 720p HD",
    routine_btn_toggle_praise: "ดูบทเพลงสรรเสริญ",
    routine_btn_toggle_message: "ดูพระวจนะและข้อคิด 5 นาที",
    routine_btn_toggle_prayer: "ดูหัวข้ออธิษฐานมุ่งเน้น",
    routine_btn_toggle_closing: "ดูลำดับและประกาศ",
    routine_btn_edit_admin: "แก้ไขลำดับ (ผู้ดูแล)",
    routine_btn_zoom_guide: "⚡ คู่มือแก้ปัญหาเสียง Zoom",
    routine_btn_worship_library: "🎶 คลังบทเพลงสรรเสริญ (10 เพลง)",
    routine_btn_word_ppt: "🖥️ สไลด์พระวจนะ",
    routine_btn_word_pdf: "📄 พิมพ์ PDF",
    routine_btn_word_pptx_down: "📊 ดาวน์โหลด PPTX",
    routine_btn_notice_ppt: "🖥️ สไลด์ประกาศ",
    routine_btn_notice_pdf: "📄 พิมพ์ PDF",
    routine_btn_notice_pptx_down: "📊 ดาวน์โหลด PPTX",
    worship_filter_weekly: "⭐ แนะนำประจำสัปดาห์ (Weekly Featured)",
    worship_filter_all: "🎶 คลังเพลงทั้งหมด (All Library)",
    worship_filter_hymn: "✝️ เพลงสวดคลาสสิก (Classic Hymns)",
    worship_filter_global: "🌍 สรรเสริญนานาชาติ (Global Praise)",
    worship_filter_confession: "🕊️ พระคุณและความเชื่อ (Grace & Faith)",
    worship_btn_watch_subtitles: "🎬 รับชมพร้อมคำบรรยายสองภาษา",
    worship_btn_assign_meeting: "📌 กำหนดเป็นเพลงประจำการประชุม",
    worship_btn_download_mp4: "📥 ดาวน์โหลด 1080p MP4 (วิดีโอ)",
    worship_btn_download_mp3: "📥 ดาวน์โหลด MP3 คุณภาพสูง",
    btn_close: "ปิด",
    btn_confirm: "เข้าใจแล้ว 👍",
    btn_original_view: "ดูต้นฉบับ",
    btn_translation_view: "ดูคำแปล"
  },
  ar: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "شبكة الصلاة العالمية للجيل القادم",
    nav_meeting: "معلومات الاجتماع",
    nav_routine: "برنامج 30 دقيقة",
    nav_prayer_guide: "دليل الصلاة",
    nav_prayer_wall: "حائط الصلاة",
    nav_testimonies: "شهادات النعمة",
    nav_worship: "صالة التسبيح",
    nav_worship_studio: "🎬 استوديو الترجمة",
    hero_badge: "مرة شهرياً • 30 دقيقة | صلاة شفاعية عالمية للجيل القادم",
    hero_title: "قُومِي اسْتَنِيرِي!<br><span class=\"gradient-text\">نحتضن الجيل القادم بالصلاة بين الأمم</span>",
    hero_subtitle: "علّيّة مقدسة يجتمع فيها المبشرون والمؤمنون من جميع الأمم مرة في الشهر للصلاة بحرارة من أجل الجيل القادم والبقية.",
    hero_scripture_text: "\"وَمَا سَمِعْتَهُ مِنِّي بِشُهُودٍ كَثِيرِينَ، أَوْدِعْهُ أُنَاسًا أُمَنَاءَ، يَكُونُونَ أَكْفَاءً أَنْ يُعَلِّمُوا آخَرِينَ أَيْضًا.\"",
    hero_scripture_ref: "2 تيموثاوس 2: 2",
    countdown_tag: "العد التنازلي للاجتماع القادم",
    time_days: "أيام",
    time_hours: "ساعات",
    time_mins: "دقائق",
    time_secs: "ثواني",
    btn_join_room: "الانضمام إلى غرفة الصلاة (Zoom)",
    btn_copy_link: "نسخ رابط الدعوة والمعرف",
    routine_badge: "موجز ومملوء بالروح القدس",
    routine_title: "البرنامج الذهبي للصلاة المركزة في 30 دقيقة",
    routine_desc: "تسلسل قوي من 4 خطوات يتجاوز المناطق الزمنية ويوحد قلوبنا في الروح القدس.",
    routine_step1_title: "ترحيب وتسبيح عالمي",
    routine_step1_desc: "نفتح قلوبنا بترنيمة تسبيح عالمية لطلب حضور الروح القدس معاً.",
    routine_step2_title: "كلمة الإنجيل للجيل القادم",
    routine_step2_desc: "رسالة أساسية موجزة لمدة 7 دقائق مبنية على آيات الكتاب المقدس (مع شرائح بلغتين).",
    routine_step3_title: "3 صلوات شفاعية مركزة",
    routine_step3_desc: "① خلاص الجيل القادم ② حقول الإرسالية الوطنية ③ المبشرون بالإنجيل. اصرخوا بلغاتكم الأصلية!",
    routine_step4_title: "الترتيب والإعلانات",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "الاستماع إلى شهادة سريعة عن عمل الله في الميدان، تليها البركات المتبادلة والصلاة الربانية.",
    core_prayer_heading: "📌 مواضيع الصلاة الثلاثة الرئيسية لهذا الشهر",
    focus_1_title: "أن يشرق نور المسيح على الجيل القادم",
    focus_1_desc: "ليت الشباب العالقين في الدنيوية والارتباك يجدون هويتهم الحقيقية وسلامهم في الإنجيل.",
    focus_2_title: "إقامة تلاميذ قادة في أوطان كل المؤمنين",
    focus_2_desc: "ليقف المؤمنون الذين قبلوا المسيح كقادة أمناء لتنشئة الجيل القادم في بلدانهم.",
    focus_3_title: "من أجل الصحة والامتلاء الروحي للمبشرين",
    focus_3_desc: "امنح القوة الروحية والجسدية والحكمة لأولئك الذين يكرزون بالإنجيل دون كلل في الميادين.",
    prayer_badge: "شبكة صلاة على مدار 24 ساعة",
    prayer_title: "حائط الصلاة العالمي للجيل القادم (Prayer Wall)",
    prayer_desc: "طلبات صلاة من مؤمنين حول العالم. انقر فوق [آمين 🙏] للمشاركة في الصلاة الشفاعية.",
    btn_post_prayer: "مشاركة طلب صلاة",
    filter_all: "عرض الكل",
    filter_nextgen: "👶 الجيل القادم/الشباب",
    filter_missions: "🌍 الإرساليات العالمية",
    filter_evangelism: "✝️ التبشير والتلمذة",
    testimony_badge: "ما صنعه الرب",
    testimony_title: "شهادات حية من الميدان (Grace Feed)",
    testimony_desc: "ثمار دافئة للإيمان وإجابات الإنجيل وشهادات من حقول الإرساليات العالمية.",
    btn_post_testimony: "مشاركة شهادة",
    worship_badge: "نسبح بصوت واحد",
    worship_title: "صالة التسبيح العالمية (Worship Lounge)",
    worship_desc: "ترانيم تسبيح مختارة للترنيم خلال لقائنا الشهري أو للتأمل اليومي الشخصي.",
    lyrics_snippet_1: "\"صانع الطريق، صانع العجائب، حافظ العهود، نور في الظلمة، هذا هو إلهي.\"",
    lyrics_snippet_2: "\"يُبَارِكُكَ الرَّبُّ وَيَحْرُسُكَ. يُضِيءُ الرَّبُّ بِوَجْهِهِ عَلَيْكَ وَيَرْحَمُكَ.\" (بركة العدد 6)",
    lyrics_snippet_3: "\"ملك الملوك ورب الأرباب، ما أعظم إلهنا، رنموا معي ما أعظم إلهنا.\"",
    footer_desc: "ملتقى صلاة موحد يربط مبشري الإنجيل وقديسي العالم من أجل الجيل القادم.",
    footer_schedule_title: "معلومات الصلاة الشهرية",
    footer_schedule_text: "• الموعد: الثلاثاء الأول من كل شهر، 14:00 بتوقيت القاهرة (30 دقيقة)<br>• المنصة: اجتماع عبر الإنترنت (Zoom / Google Meet)<br>• اللغة: جلسة ثنائية اللغة",
    footer_action_title: "روابط سريعة",
    global_times_title: "🌍 التوقيت المحلي للدول المشاركة",
    nations_label: "الدول المصلية معاً :",
    btn_join_room_short: "دخول الصلاة",
    btn_settings_short: "الإعدادات",
    modal_prayer_title: "🙏 تقديم طلب صلاة للجيل القادم",
    modal_lbl_name: "الاسم / اللقب",
    modal_lbl_flag: "الدولة",
    modal_lbl_category: "الفئة",
    modal_lbl_content: "طلب الصلاة",
    btn_cancel: "إلغاء",
    btn_submit_prayer: "إرسال الصلاة",
    modal_testimony_title: "🌟 شارك نعمتك وشهادتك",
    modal_lbl_title: "عنوان الشهادة",
    modal_lbl_testimony_content: "محتوى الشهادة",
    btn_submit_testimony: "تسجيل الشهادة",
    modal_settings_title: "إعدادات موعد ورابط الصلاة",
    settings_info_text: "يمكن للمبشر تحديث موعد الاجتماع ورابط الزوم هنا لجميع الأعضاء.",
    lbl_next_meeting_date: "موعد وتاريخ الاجتماع القادم",
    lbl_zoom_link: "رابط زوم أو جوجل ميت",
    lbl_meeting_id: "معرف الاجتماع ورمز المرور",
    btn_save_settings: "حفظ الإعدادات",
    amen_btn_label: "آمين 🙏",
    toast_prayer_added: "تم تسجيل طلب الصلاة بنجاح. نصلي معك! 🙏",
    toast_testimony_added: "تمت إضافة الشهادة المباركة! هللويا ✨",
    toast_copied: "تم نسخ رابط ومعلومات الدعوة إلى الحافظة! 📋",
    toast_settings_saved: "تم حفظ معلومات الاجتماع بنجاح! ⚙️",
    toast_amen_clicked: "لقد شاركت في الصلاة الشفاعية. آمين! ❤️",
    local_time_prefix: "توقيتك المحلي: ",
    country_filter_title: "🌍 تصفية حسب الدول الثماني",
    country_filter_all: "🌐 كل الأمم",
    routine_step3_sub: "من أجل نفسي • من أجل جميع الأمم • من أجل الجيل القادم",
    routine_btn_text3: "عرض موضوعات الصلاة المركزة",
    routine_detail_badge3: "🔥 دليل الصلاة المركزة لثلاثة محاور",
    routine_form_badge_step3: "🔥 الخطوة 3: الصلاة الشفاعية المركزة (15 دقيقة) - نفسي · جميع الأمم · الجيل القادم",
    prayer_guide_tag: "دليل الصلاة المشتركة • Official Prayer Guide",
    prayer_guide_heading: "لِنُصَلِّ معاً (Let Us Pray Together)",
    prayer_guide_sub: "الصلاة الرسمية ذات المحاور الثلاثة التي يعترف بها القديسون والمبشرون بقلب واحد في اجتماعات Arise Next-Gen.",
    btn_prayer_presentation: "وضع عرض الشرائح للصلاة",
    btn_copy_prayer_guide: "نسخ لدردشة Zoom",
    btn_open_pdf: "ملف PDF الأصلي",
    pillar_1_cat: "العمق الروحي وأساس الإيمان",
    pillar_1_title: "1. الصلاة من أجل نفسي",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "“أنا الأهم (يجب أن أبدأ بنفسي)”",
    pillar_1_quote_sub: "“I must begin with myself.”",
    p1_b1_title: "أن يصبح الإنجيل حياً وواقعاً متجلياً في حياتي",
    p1_b1_sub: "May the Gospel become real and evident in my life.",
    p1_b2_title: "ألا أختبر مسيحاً عاجزاً، بل أتمتع بالمسيح القوي المُعلن في الكتاب المقدس",
    p1_b2_sub: "May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.",
    p1_b3_title: "أن يظل إيماني ثابتاً دائماً كدانيال، غير متزعزع بتقلبات الحياة الروحية",
    p1_b3_sub: "May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.",
    pillar_2_cat: "حقول الخدمة وجميع الأمم",
    pillar_2_title: "2. الصلاة من أجل جميع الأمم",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "أن تجثو كل أمة أمام المسيح مخلّصاً",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "من أجل الأمم المجتمعة هنا وجميع دول العالم",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "من أجل البلدان والشعوب التي تعاني في وسط الحروب",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "الجيل القادم والمستقبل",
    pillar_3_title: "3. الصلاة من أجل الجيل القادم",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "أن يعرف الجيل القادم الإنجيل بالحق",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "أن يدركوا أن الإنجيل هو حقاً بشرى سارة عظيمة لحياتهم",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "أن يعلموا أنه مهما حدث في الحياة، فهم في أمان وسلام طالما هم في المسيح",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "أن يدركوا أن دراستهم وكل شؤونهم هي إعداد لخدمة وخلاص جميع الأمم",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    together_bar_title: "لِنُصَلِّ معاً",
    together_bar_sub: "Let Us Pray Together",
    together_bar_desc: "متحدين في الروح القدس، نصرخ بإيمان وثقة",
    pill_myself: "من أجل نفسي",
    pill_myself_sub: "For myself",
    pill_nations: "من أجل جميع الأمم",
    pill_nations_sub: "For all nations",
    pill_nextgen: "من أجل الجيل القادم",
    pill_nextgen_sub: "For the next generation",
    modal_guide_title: "دليل الصلاة الرسمي (Let Us Pray Together)",
    slide_badge_1: "شريحة 1 / 4 • الصلاة من أجل نفسي",
    slide_badge_2: "شريحة 2 / 4 • الصلاة من أجل جميع الأمم",
    slide_badge_3: "شريحة 3 / 4 • الصلاة من أجل الجيل القادم",
    slide_badge_4: "شريحة 4 / 4 • لِنُصَلِّ معاً",
    btn_prev_slide: "الشريحة السابقة",
    btn_next_slide: "الشريحة التالية",
    toast_prayer_guide_copied: "تم نسخ دليل الصلاة إلى الحافظة! يمكنك لصقه في دردشة Zoom. 📋",
    nav_kids_zone: "🌱 ركن جيل الإيمان القادم",
    kids_badge: "NEXT-GEN OF FAITH · شبكة جيل الإيمان للأمم",
    kids_title: "قصة إنجيل جيل الإيمان عبر <span class=\"gradient-text-kids\">الكلمة والرسوم</span>",
    kids_subtitle: "رحلة الخلاص من 7 خطوات من التكوين 1 إلى 3: من فرح الله الفائق (تك 1: 31) إلى عهد الحياة، خداع الحية، نسل المرأة (تك 3: 15) وأقمصة الجلد (تك 3: 21)",
    kids_tab_storybook: "📖 كتاب القصص التفاعلي (Storybook)",
    kids_tab_roleplay: "🎭 مسرحية لعب الأدوار (Role-Play)",
    kids_tab_video: "🎬 فيديو الرسوم المتحركة للترنيم (Video)",
    kids_lang_bilingual: "🌐 ثنائي اللغة",
    kids_btn_read_aloud: "🔊 قراءة صوتية",
    kids_btn_stop_reading: "⏹️ إيقاف القراءة",
    kids_btn_bgm: "🎵 موسيقى خلفية",
    kids_btn_fullscreen: "📺 وضع العرض / ملء الشاشة",
    kids_btn_pptx: "📊 تحميل PPTX",
    kids_btn_autoplay: "▶️ تقليب تلقائي",
    kids_btn_pause: "⏸️ إيقاف مؤقت",
    kids_btn_prev_page: "◀ الصفحة السابقة",
    kids_btn_next_page: "الصفحة التالية ▶",
    kids_btn_video_download: "📥 تحميل فيديو 720p HD",
    routine_btn_toggle_praise: "عرض ترنيمة اللقاء",
    routine_btn_toggle_message: "عرض كلمة الكتاب والملخص",
    routine_btn_toggle_prayer: "عرض مواضيع الصلاة المركزة",
    routine_btn_toggle_closing: "عرض الترتيب والإعلانات",
    routine_btn_edit_admin: "تعديل البرنامج (المشرف)",
    routine_btn_zoom_guide: "⚡ دليل حل مشكلات صوت Zoom",
    routine_btn_worship_library: "🎶 مكتبة الترانيم (10 ترانيم)",
    routine_btn_word_ppt: "🖥️ شرائح الكلمة",
    routine_btn_word_pdf: "📄 طباعة PDF",
    routine_btn_word_pptx_down: "📊 تحميل PPTX",
    routine_btn_notice_ppt: "🖥️ شرائح الإعلانات",
    routine_btn_notice_pdf: "📄 طباعة PDF",
    routine_btn_notice_pptx_down: "📊 تحميل PPTX",
    worship_filter_weekly: "⭐ مختارات الأسبوع (Weekly Featured)",
    worship_filter_all: "🎶 كامل مكتبة الترانيم (All Library)",
    worship_filter_hymn: "✝️ ترانيم كلاسيكية (Classic Hymns)",
    worship_filter_global: "🌍 ترانيم الأمم (Global Praise)",
    worship_filter_confession: "🕊️ نعمة وإيمان (Grace & Faith)",
    worship_btn_watch_subtitles: "🎬 مشاهدة بالترجمة الثنائية",
    worship_btn_assign_meeting: "📌 تعيين كترنيمة اللقاء",
    worship_btn_download_mp4: "📥 تحميل فيديو 1080p MP4",
    worship_btn_download_mp3: "📥 تحميل صوت MP3 عالي الدقة",
    btn_close: "إغلاق",
    btn_confirm: "فهمت ذلك 👍",
    btn_original_view: "عرض النص الأصلي",
    btn_translation_view: "عرض الترجمة"
  },
  fr: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "Réseau Mondial de Prière pour la Prochaine Génération",
    nav_meeting: "Infos Réunion",
    nav_routine: "Routine 30 Min",
    nav_prayer_guide: "Guide de Prière",
    nav_prayer_wall: "Mur de Prière",
    nav_testimonies: "Témoignages",
    nav_worship: "Salon de Louange",
    nav_worship_studio: "🎬 Studio Sous-titres",
    hero_badge: "1 fois par mois • 30 mins | Intercession Mondiale pour la Prochaine Génération",
    hero_title: "Lève-toi, Sois Éclairée!<br><span class=\"gradient-text\">Porter la Prochaine Génération des Nations dans la Prière</span>",
    hero_subtitle: "Une chambre haute sacrée où évangélistes et croyants de toutes nations s'unissent pour prier pour la prochaine génération et les restants.",
    hero_scripture_text: "\"Et ce que tu as entendu de moi en présence de beaucoup de témoins, confie-le à des hommes fidèles, qui soient capables de l'enseigner aussi à d'autres.\"",
    hero_scripture_ref: "2 Timothée 2:2",
    countdown_tag: "Compte à rebours de la prochaine réunion",
    time_days: "Jours",
    time_hours: "Heures",
    time_mins: "Mins",
    time_secs: "Secs",
    btn_join_room: "Rejoindre la salle de prière (Zoom)",
    btn_copy_link: "Copier le lien d'invitation & ID",
    routine_badge: "Concis & Rempli de l'Esprit",
    routine_title: "La Routine Dorée de Prière en 30 Minutes",
    routine_desc: "Une séquence puissante en 4 étapes qui transcende les fuseaux horaires et unit nos cœurs dans le Saint-Esprit.",
    routine_step1_title: "Accueil & Louange Mondiale",
    routine_step1_desc: "Ouvrir nos cœurs avec 1 chant de louange mondialement connu pour rechercher ensemble la présence du Saint-Esprit.",
    routine_step2_title: "Parole de l'Évangile pour la Prochaine Génération",
    routine_step2_desc: "Un message fondamental concis de 7 minutes enraciné dans les Écritures (avec diapositives bilingues).",
    routine_step3_title: "3 Prières d'Intercession Ciblées",
    routine_step3_desc: "① Salut de la Prochaine Génération ② Champs de Mission Nationaux ③ Évangélisateurs. Priez dans votre propre langue maternelle !",
    routine_step4_title: "Ordre et Annonces",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "Écouter un court témoignage de l'action de Dieu sur le terrain, suivi de bénédictions mutuelles et du Notre Père.",
    core_prayer_heading: "📌 3 Sujets Principaux de Prière pour ce Mois",
    focus_1_title: "Que la Lumière du Christ Brille sur la Prochaine Génération",
    focus_1_desc: "Que les jeunes piégés dans la sécularisation et la confusion découvrent leur véritable identité et la paix dans l'Évangile.",
    focus_2_title: "Que des Disciples Soient Établis dans la Patrie de Chaque Croyant",
    focus_2_desc: "Que les croyants qui ont reçu le Christ se lèvent comme des leaders fidèles pour élever la prochaine génération.",
    focus_3_title: "Pour la Santé et la Plénitude Spirituelle des Évangélisateurs",
    focus_3_desc: "Accorde force spirituelle, santé et sagesse à ceux qui prêchent sans relâche sur les champs de mission.",
    prayer_badge: "Réseau d'Intercession 24h/24",
    prayer_title: "Mur Mondial de Prière (Next-Gen)",
    prayer_desc: "Demandes de prière des croyants internationaux. Cliquez sur [Amen 🙏] pour vous joindre à l'intercession.",
    btn_post_prayer: "Partager une Demande de Prière",
    filter_all: "Tout afficher",
    filter_nextgen: "👶 Next-Gen / Jeunesse",
    filter_missions: "🌍 Missions Mondiales",
    filter_evangelism: "✝️ Évangélisation & Disciples",
    testimony_badge: "Ce que Dieu a Fait",
    testimony_title: "Témoignages de Grâce sur le Terrain (Grace Feed)",
    testimony_desc: "Fruits chaleureux de la foi, réponses à l'Évangile et témoignages des champs de mission internationaux.",
    btn_post_testimony: "Partager un Témoignage",
    worship_badge: "Louer d'Une Seule Voix",
    worship_title: "Salon Mondial de Louange (Worship Lounge)",
    worship_desc: "Chants de louange sélectionnés pour notre réunion mensuelle ou pour la méditation quotidienne.",
    lyrics_snippet_1: "\"Way maker, Miracle worker, Promise keeper, Light in the darkness, my God, that is who You are.\"",
    lyrics_snippet_2: "\"Que l'Éternel te bénisse et te garde, qu'Il fasse luire Sa face sur toi et t'accorde Sa grâce.\" (Nombres 6)",
    lyrics_snippet_3: "\"Le Roi des rois et Seigneur des seigneurs, que notre Dieu est grand, chantez avec moi combien notre Dieu est grand.\"",
    footer_desc: "Un centre de prière uni reliant les évangélistes et les saints du monde entier pour la prochaine génération.",
    footer_schedule_title: "Infos Prière Mensuelle",
    footer_schedule_text: "• Quand: 1er mardi de chaque mois, 14:00 (Heure de Paris, 30 mins)<br>• Plateforme: Visioconférence (Zoom / Google Meet)<br>• Langue: Session bilingue",
    footer_action_title: "Liens Rapides",
    global_times_title: "🌍 Heure Locale des Nations Participantes",
    nations_label: "Nations en Prière :",
    btn_join_room_short: "Rejoindre la Prière",
    btn_settings_short: "Paramètres",
    modal_prayer_title: "🙏 Soumettre une Prière pour la Prochaine Génération",
    modal_lbl_name: "Nom / Pseudonyme",
    modal_lbl_flag: "Pays",
    modal_lbl_category: "Catégorie",
    modal_lbl_content: "Demande de Prière",
    btn_cancel: "Annuler",
    btn_submit_prayer: "Publier la Prière",
    modal_testimony_title: "🌟 Partagez votre Grâce & Témoignage",
    modal_lbl_title: "Titre du Témoignage",
    modal_lbl_testimony_content: "Contenu du Témoignage",
    btn_submit_testimony: "Publier le Témoignage",
    modal_settings_title: "Paramètres de la Réunion",
    settings_info_text: "L'évangéliste/hôte peut mettre à jour ici l'heure de la réunion et le lien Zoom pour tous.",
    lbl_next_meeting_date: "Date et Heure de la Prochaine Réunion",
    lbl_zoom_link: "Lien de la Réunion Zoom / Meet",
    lbl_meeting_id: "ID de Réunion & Code d'Accès",
    btn_save_settings: "Enregistrer les Paramètres",
    amen_btn_label: "Amen 🙏",
    toast_prayer_added: "Votre prière a été publiée avec succès. Nous prions avec vous ! 🙏",
    toast_testimony_added: "Votre témoignage a été enregistré ! Alléluia ✨",
    toast_copied: "L'invitation et le lien ont été copiés dans le presse-papiers ! 📋",
    toast_settings_saved: "Informations de réunion enregistrées ! ⚙️",
    toast_amen_clicked: "Vous avez rejoint l'intercession. Amen ! ❤️",
    local_time_prefix: "Votre Heure Locale : ",
    country_filter_title: "🌍 Filtrer par 8 nations",
    country_filter_all: "🌐 Toutes les nations",
    routine_step3_sub: "Moi-même • Toutes les nations • Prochaine génération",
    routine_btn_text3: "Voir les sujets de prière ciblés",
    routine_detail_badge3: "🔥 Guide de prière ciblée en 3 piliers",
    routine_form_badge_step3: "🔥 Étape 3: Intercession ciblée (15 min) - Moi-même · Toutes les nations · Prochaine génération",
    prayer_guide_tag: "Guide officiel de prière • Official Prayer Guide",
    prayer_guide_heading: "Prions ensemble (Let Us Pray Together)",
    prayer_guide_sub: "La prière officielle en 3 piliers confessée d'un commun accord lors des rassemblements Arise Next-Gen.",
    btn_prayer_presentation: "Mode Présentation",
    btn_copy_prayer_guide: "Copier pour Zoom Chat",
    btn_open_pdf: "Document PDF Original",
    pillar_1_cat: "Fondation intérieure & foi",
    pillar_1_title: "1. Prière pour moi-même",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "« Je suis le plus important (Je dois commencer par moi-même) »",
    pillar_1_quote_sub: "“I must begin with myself.”",
    p1_b1_title: "Que l'Évangile devienne réel et évident dans ma vie",
    p1_b1_sub: "May the Gospel become real and evident in my life.",
    p1_b2_title: "Que j'expérimente non pas un Christ impuissant, mais le Christ puissant révélé dans les Écritures",
    p1_b2_sub: "May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.",
    p1_b3_title: "Que ma foi demeure inébranlable comme celle de Daniel, sans être dominée par les hauts et les bas spirituels",
    p1_b3_sub: "May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.",
    pillar_2_cat: "Champs missionnaires & nations",
    pillar_2_title: "2. Prière pour toutes les nations",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "Que toutes les nations fléchissent le genou devant Christ",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "Pour les nations rassemblées ici et pour chaque nation du monde",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "Pour les pays et les populations qui souffrent au milieu des guerres",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "Prochaine génération & avenir",
    pillar_3_title: "3. Prière pour la prochaine génération",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "Que la prochaine génération connaisse l'Évangile",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "Qu'ils découvrent que l'Évangile est véritablement une bonne nouvelle",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "Qu'ils sachent que quoi qu'il arrive dans la vie, ils sont en sécurité totale lorsqu'ils sont en Christ",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "Qu'ils comprennent que leurs études et toutes leurs activités sont une préparation pour sauver toutes les nations",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    together_bar_title: "Prions ensemble",
    together_bar_sub: "Let Us Pray Together",
    together_bar_desc: "Unis dans le Saint-Esprit, crions avec foi",
    pill_myself: "Pour moi-même",
    pill_myself_sub: "For myself",
    pill_nations: "Pour toutes les nations",
    pill_nations_sub: "For all nations",
    pill_nextgen: "Pour la prochaine génération",
    pill_nextgen_sub: "For the next generation",
    modal_guide_title: "Guide officiel de prière (Let Us Pray Together)",
    slide_badge_1: "Diapositive 1 / 4 • Prière pour moi-même",
    slide_badge_2: "Diapositive 2 / 4 • Prière pour toutes les nations",
    slide_badge_3: "Diapositive 3 / 4 • Prière pour la prochaine génération",
    slide_badge_4: "Diapositive 4 / 4 • Prions ensemble",
    btn_prev_slide: "Diapositive précédente",
    btn_next_slide: "Diapositive suivante",
    toast_prayer_guide_copied: "Le guide de prière a été copié dans le presse-papiers ! Collez-le dans le chat Zoom. 📋",
    nav_kids_zone: "🌱 Espace Prochaine Génération",
    kids_badge: "NEXT-GEN OF FAITH · Réseau Mondial de la Prochaine Génération",
    kids_title: "L'Évangile de la Foi en <span class=\"gradient-text-kids\">Paroles & Illustrations</span>",
    kids_subtitle: "Le voyage du salut en 7 étapes de Genèse 1 à 3: de la très grande joie de Dieu (Gen 1:31) à l'alliance de vie, la ruse du serpent, la postérité de la femme (Gen 3:15) et les tuniques de peau (Gen 3:21)",
    kids_tab_storybook: "📖 Livre d'Histoire Interactif",
    kids_tab_roleplay: "🎭 Jeu de Rôle Théâtral",
    kids_tab_video: "🎬 Vidéo Animée de Louange",
    kids_lang_bilingual: "🌐 Bilingue",
    kids_btn_read_aloud: "🔊 Lecture à Haute Voix",
    kids_btn_stop_reading: "⏹️ Arrêter la Lecture",
    kids_btn_bgm: "🎵 Musique de Fond",
    kids_btn_fullscreen: "📺 Présentation / Plein Écran",
    kids_btn_pptx: "📊 Télécharger PPTX",
    kids_btn_autoplay: "▶️ Défilement Automatique",
    kids_btn_pause: "⏸️ Pause",
    kids_btn_prev_page: "◀ Page Précédente",
    kids_btn_next_page: "Page Suivante ▶",
    kids_btn_video_download: "📥 Télécharger Vidéo Animée 720p HD",
    routine_btn_toggle_praise: "Voir le Chant de Louange",
    routine_btn_toggle_message: "Voir la Parole & Résumé 5 Min",
    routine_btn_toggle_prayer: "Voir les Sujets de Prière Ciblés",
    routine_btn_toggle_closing: "Voir le Déroulement & Annonces",
    routine_btn_edit_admin: "Modifier le Programme (Admin)",
    routine_btn_zoom_guide: "⚡ Guide Audio Zoom",
    routine_btn_worship_library: "🎶 Bibliothèque de Louange (10 Chants)",
    routine_btn_word_ppt: "🖥️ Diaporama de la Parole",
    routine_btn_word_pdf: "📄 Imprimer PDF",
    routine_btn_word_pptx_down: "📊 Télécharger PPTX",
    routine_btn_notice_ppt: "🖥️ Diaporama des Annonces",
    routine_btn_notice_pdf: "📄 Imprimer PDF",
    routine_btn_notice_pptx_down: "📊 Télécharger PPTX",
    worship_filter_weekly: "⭐ Sélection de la Semaine",
    worship_filter_all: "🎶 Tous les Chants",
    worship_filter_hymn: "✝️ Cantiques Classiques",
    worship_filter_global: "🌍 Louange Internationale",
    worship_filter_confession: "🕊️ Grâce & Foi",
    worship_btn_watch_subtitles: "🎬 Regarder avec Sous-titres",
    worship_btn_assign_meeting: "📌 Définir comme Chant de Réunion",
    worship_btn_download_mp4: "📥 Télécharger Vidéo 1080p MP4",
    worship_btn_download_mp3: "📥 Télécharger MP3 Haute Qualité",
    btn_close: "Fermer",
    btn_confirm: "Compris 👍",
    btn_original_view: "Voir Original",
    btn_translation_view: "Voir Traduction"
  },
  zh: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "全球后代祷告网络",
    nav_meeting: "聚会指南",
    nav_routine: "30分钟流程",
    nav_prayer_guide: "共同祷告文",
    nav_prayer_wall: "祷告花园",
    nav_testimonies: "恩典见证",
    nav_worship: "赞美休息室",
    nav_worship_studio: "🎬 赞美字幕工坊",
    hero_badge: "每月一次 • 30分钟 | 全球同心为下一代代祷",
    hero_title: "兴起发光！<br><span class=\"gradient-text\">在祷告中怀抱万国的后代与下一代</span>",
    hero_subtitle: "传道者与万国信徒每月一次齐聚一堂，为下一代和后代迫切祷告的神圣马可楼。",
    hero_scripture_text: "\"你在许多见证人面前听见我所教训的，也要交托那忠心能教导别人的人。\"",
    hero_scripture_ref: "提摩太后书 2:2",
    countdown_tag: "下次祷告会倒计时",
    time_days: "天",
    time_hours: "时",
    time_mins: "分",
    time_secs: "秒",
    btn_join_room: "进入在线祷告室 (Zoom)",
    btn_copy_link: "复制邀请链接与ID",
    routine_badge: "紧凑而充满圣灵",
    routine_title: "30分钟专注祷告黄金流程",
    routine_desc: "超越时区与国界、在圣灵里深度合一的4步强有力顺序。",
    routine_step1_title: "欢迎与全球赞美",
    routine_step1_desc: "用一首全球广为人知的赞美诗敞开心扉，同心渴慕圣灵的同在。",
    routine_step2_title: "后代应许的短信息",
    routine_step2_desc: "以1-2节核心经文为中心的7分钟核心信息（提供双语字幕幻灯片）。",
    routine_step3_title: "三大集中中保祷告",
    routine_step3_desc: "① 全球后代福音化 ② 各国宣教现场 ③ 传道者与教会。用各自的母语呼求！",
    routine_step4_title: "程序与公祷",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "聆听现场宣教的小见证，随后互致祝福并以主祷文结束。",
    core_prayer_heading: "📌 本月三大核心祷告题目",
    focus_1_title: "愿基督的救恩之光照耀万国后代",
    focus_1_desc: "愿陷入世俗化和属灵混乱的青少年前来在福音里发现真正的身份与平安。",
    focus_2_title: "在每位信徒的祖国兴起后代门徒领袖",
    focus_2_desc: "愿接受福音的信徒坚立为忠心的门徒，在自己的国家和家庭中养育下一代。",
    focus_3_title: "为传道者的健康与圣灵充满代祷",
    focus_3_desc: "赐予不知疲倦在现场传扬福音的传道者身心强健、圣灵充满与属天的智慧。",
    prayer_badge: "24小时代祷网络",
    prayer_title: "全球后代祷告花园 (Prayer Wall)",
    prayer_desc: "来自世界各地信徒的祷告题目。点击 [阿们 🙏] 一同代祷。",
    btn_post_prayer: "发布后代祷告题目",
    filter_all: "查看全部",
    filter_nextgen: "👶 后代/青少年",
    filter_missions: "🌍 万国宣教",
    filter_evangelism: "✝️ 传道与门徒",
    testimony_badge: "神所行的奇事",
    testimony_title: "宣教现场恩典见证 (Grace Feed)",
    testimony_desc: "分享与万国信徒在现场经历的感恩果实和福音应允。",
    btn_post_testimony: "分享见证",
    worship_badge: "同声合一赞美",
    worship_title: "全球赞美休息室 (Worship Lounge)",
    worship_desc: "适合在月度祷告会上齐唱或日常默想的全球赞美精选。",
    lyrics_snippet_1: "\"旷野开道路，沙漠开江河，成就应许，黑暗中的光，我的神就是这样一位神。\"",
    lyrics_snippet_2: "\"愿耶和华赐福给你，保护你；愿耶和华使祂的脸光照你，赐恩给你。\" (民数记 6章)",
    lyrics_snippet_3: "\"万王之王，万主之主，我们的神何等伟大，同来歌唱我们的神何等伟大。\"",
    footer_desc: "为万国后代与下一代，福音传道者与全球信徒以祷告合一的殿堂。",
    footer_schedule_title: "定期祷告会指南",
    footer_schedule_text: "• 时间: 每月第一个星期二 20:00 (北京时间，30分钟)<br>• 方式: 在线视频会议 (Zoom / Google Meet)<br>• 语言: 双语会议 (韩语与英语)",
    footer_action_title: "快速链接",
    global_times_title: "🌍 参会各国当地时间",
    nations_label: "同心祷告万国 :",
    btn_join_room_short: "进入祷告会",
    btn_settings_short: "管理与设置",
    modal_prayer_title: "🙏 为后代填写祷告题目",
    modal_lbl_name: "姓名或昵称",
    modal_lbl_flag: "国家 / 国旗",
    modal_lbl_category: "祷告领域",
    modal_lbl_content: "祷告题目",
    btn_cancel: "取消",
    btn_submit_prayer: "发布祷告",
    modal_testimony_title: "🌟 分享恩典与见证",
    modal_lbl_title: "见证题目",
    modal_lbl_testimony_content: "见证内容",
    btn_submit_testimony: "发布见证",
    modal_settings_title: "祷告会日程与链接设置",
    settings_info_text: "传道者可在此更新下次聚会时间和Zoom链接，向所有成员发布。",
    lbl_next_meeting_date: "下次聚会日期与时间",
    lbl_zoom_link: "Zoom / Meet 会议链接",
    lbl_meeting_id: "会议ID与密码信息",
    btn_save_settings: "保存设置",
    amen_btn_label: "阿们 🙏",
    toast_prayer_added: "祷告题目已成功发布，我们同心为您代祷！🙏",
    toast_testimony_added: "恩典见证已成功发布！哈利路亚 ✨",
    toast_copied: "邀请链接与说明已复制到剪贴板！📋",
    toast_settings_saved: "聚会设置已成功保存！⚙️",
    toast_amen_clicked: "您已加入同心中保祷告。阿们！❤️",
    local_time_prefix: "您的当地时间: ",
    country_filter_title: "🌍 8国列国代祷筛选",
    country_filter_all: "🌐 全球列国",
    routine_step3_sub: "我自己 • 万国万民 • 下一代后代",
    routine_btn_text3: "查看本次聚会重点祷告题目",
    routine_detail_badge3: "🔥 3大重点祷告指南",
    routine_form_badge_step3: "🔥 第3步：3大重点代祷 (15分钟) - 我自己 · 万国万民 · 下一代后代",
    prayer_guide_tag: "共同祷告文 • Official Prayer Guide",
    prayer_guide_heading: "让我们同心祷告 (Let Us Pray Together)",
    prayer_guide_sub: "Arise Next-Gen 国际聚会时，圣徒与传道者同心合意宣告的三大官方祷告文。",
    btn_prayer_presentation: "祷告文幻灯片演示模式",
    btn_copy_prayer_guide: "复制用于Zoom聊天室",
    btn_open_pdf: "PDF 原文",
    pillar_1_cat: "内在与信仰的根基",
    pillar_1_title: "1. 为自己的祷告",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "“我是最重要的（必须从我开始）”",
    pillar_1_quote_sub: "“I must begin with myself.”",
    p1_b1_title: "愿我成为福音（愿福音在我的生命中成为真实可见的见证）",
    p1_b1_sub: "May the Gospel become real and evident in my life.",
    p1_b2_title: "不是经历感到无力的基督，而是享受圣经中所启示的有能力的基督",
    p1_b2_sub: "May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.",
    p1_b3_title: "不随灵性起伏（Up & Down）动摇，拥有如但以理般始终如一的坚定信心",
    p1_b3_sub: "May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.",
    pillar_2_cat: "万民与世界宣教现场",
    pillar_2_title: "2. 为万民的祷告",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "愿万国万民都在基督面前屈膝下拜",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "为在此聚集的各国以及全世界所有国家祷告",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "为在战争苦难中的国家与人民祷告",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "后代与未来",
    pillar_3_title: "3. 为后代的祷告",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "愿下一代后代明白并认识福音",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "愿他们明白福音是何等美好宝贵的大喜信息",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "愿他们知道无论人生遭遇何事，只要在基督里就安全无虞、安然无恙",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "愿他们明白学业与一切事情都是拯救万民的预备",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    together_bar_title: "让我们同心祷告",
    together_bar_sub: "Let Us Pray Together",
    together_bar_desc: "在圣灵里合而为一，凭信心同声呼求",
    pill_myself: "为我自己",
    pill_myself_sub: "For myself",
    pill_nations: "为万国万民",
    pill_nations_sub: "For all nations",
    pill_nextgen: "为下一代后代",
    pill_nextgen_sub: "For the next generation",
    modal_guide_title: "官方祷告文 (Let Us Pray Together)",
    slide_badge_1: "幻灯片 1 / 4 • 为自己的祷告",
    slide_badge_2: "幻灯片 2 / 4 • 为万民的祷告",
    slide_badge_3: "幻灯片 3 / 4 • 为后代的祷告",
    slide_badge_4: "幻灯片 4 / 4 • 让我们同心祷告",
    btn_prev_slide: "上一张幻灯片",
    btn_next_slide: "下一张幻灯片",
    toast_prayer_guide_copied: "共同祷告文已复制到剪贴板！可直接粘贴至 Zoom 聊天室。📋",
    nav_kids_zone: "🌱 信心后代馆",
    kids_badge: "NEXT-GEN OF FAITH · 万国信心后代网络",
    kids_title: "图文相伴的 <span class=\"gradient-text-kids\">信心后代福音绘本</span>",
    kids_subtitle: "从创世记第1章到第3章的救恩7阶段之旅：从神极大的喜乐(创1:31)到生命之约、蛇的诱惑、女人的后裔(创3:15)与皮衣(创3:21)",
    kids_tab_storybook: "📖 互动故事绘本 (Storybook)",
    kids_tab_roleplay: "🎭 角色扮演立体朗读剧",
    kids_tab_video: "🎬 赞美动画视频 (Video)",
    kids_lang_bilingual: "🌐 双语模式",
    kids_btn_read_aloud: "🔊 语音朗读",
    kids_btn_stop_reading: "⏹️ 停止朗读",
    kids_btn_bgm: "🎵 背景音乐",
    kids_btn_fullscreen: "📺 演示 / 全屏模式",
    kids_btn_pptx: "📊 下载 PPTX",
    kids_btn_autoplay: "▶️ 自动翻页",
    kids_btn_pause: "⏸️ 暂停",
    kids_btn_prev_page: "◀ 上一页",
    kids_btn_next_page: "下一页 ▶",
    kids_btn_video_download: "📥 下载 720p HD 动画视频",
    routine_btn_toggle_praise: "查看聚会赞美诗",
    routine_btn_toggle_message: "查看经文与5分钟总结",
    routine_btn_toggle_prayer: "查看集中祷告题目",
    routine_btn_toggle_closing: "查看流程与报告",
    routine_btn_edit_admin: "编辑流程 (管理员)",
    routine_btn_zoom_guide: "⚡ Zoom 音频优化指南",
    routine_btn_worship_library: "🎶 赞美诗库 (10首)",
    routine_btn_word_ppt: "🖥️ 讲道 PPT 幻灯片",
    routine_btn_word_pdf: "📄 打印 PDF",
    routine_btn_word_pptx_down: "📊 下载 PPTX",
    routine_btn_notice_ppt: "🖥️ 报告 PPT 幻灯片",
    routine_btn_notice_pdf: "📄 打印 PDF",
    routine_btn_notice_pptx_down: "📊 下载 PPTX",
    worship_filter_weekly: "⭐ 本周推荐 (Weekly Featured)",
    worship_filter_all: "🎶 全部赞美库 (All Library)",
    worship_filter_hymn: "✝️ 经典圣诗 (Classic Hymns)",
    worship_filter_global: "🌍 万国赞美 (Global Praise)",
    worship_filter_confession: "🕊️ 恩典与降服 (Grace & Faith)",
    worship_btn_watch_subtitles: "🎬 双语字幕欣赏",
    worship_btn_assign_meeting: "📌 设为聚会指定赞美",
    worship_btn_download_mp4: "📥 下载 1080p MP4 视频",
    worship_btn_download_mp3: "📥 下载高音质 MP3",
    btn_close: "关闭",
    btn_confirm: "知道了 👍",
    btn_original_view: "查看原文",
    btn_translation_view: "查看译文"
  },
  id: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "Jaringan Doa Global Generasi Penerus",
    nav_meeting: "Info Doa",
    nav_routine: "Rutin 30 Mnt",
    nav_prayer_guide: "Panduan Doa",
    nav_prayer_wall: "Taman Doa",
    nav_testimonies: "Kesaksian",
    nav_worship: "Ruang Pujian",
    nav_worship_studio: "🎬 Studio Lirik",
    hero_badge: "1 Kali Sebulan • 30 Menit | Doa Syafaat Global untuk Generasi Penerus",
    hero_title: "Bangkitlah, Menjadi Terang!<br><span class=\"gradient-text\">Merangkul Generasi Penerus Bangsa-Bangsa dalam Doa</span>",
    hero_subtitle: "Kamar atas yang kudus tempat para penginjil dan orang percaya dari segala bangsa bersatu untuk berdoa bagi generasi penerus.",
    hero_scripture_text: "\"Apa yang telah engkau dengar dari padaku di depan banyak saksi, serahkanlah itu kepada orang-orang yang dapat dipercayai, yang juga cakap mengajar orang lain.\"",
    hero_scripture_ref: "2 Timotius 2:2",
    countdown_tag: "Hitung Mundur Pertemuan Doa",
    time_days: "Hari",
    time_hours: "Jam",
    time_mins: "Menit",
    time_secs: "Detik",
    btn_join_room: "Masuk Ruang Doa (Zoom)",
    btn_copy_link: "Salin Tautan Undangan & ID",
    routine_badge: "Padat & Dipenuhi Roh Kudus",
    routine_title: "Rutin Emas Doa Fokus 30 Menit",
    routine_desc: "4 langkah berkuasa yang melampaui zona waktu dan menyatukan hati kita dalam Roh Kudus.",
    routine_step1_title: "Penyambutan & Pujian Global",
    routine_step1_desc: "Membuka hati dengan 1 lagu pujian yang dikenal secara global untuk mencari hadirat Roh Kudus bersama.",
    routine_step2_title: "Pesan Injil untuk Generasi Penerus",
    routine_step2_desc: "Pesan inti 7 menit yang berakar pada ayat firman Tuhan (dengan slide dwibahasa).",
    routine_step3_title: "3 Pokok Doa Syafaat Terfokus",
    routine_step3_desc: "① Keselamatan Generasi Penerus ② Ladang Misi Nasional ③ Para Penginjil. Berserulah dalam bahasa ibu masing-masing!",
    routine_step4_title: "Susunan Acara & Pengumuman",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "Mendengarkan kesaksian singkat karya Tuhan di ladang misi, diakhiri dengan doa berkat dan Doa Bapa Kami.",
    core_prayer_heading: "📌 3 Pokok Doa Utama Bulan Ini",
    focus_1_title: "Biarlah Terang Kristus Bersinar atas Generasi Penerus",
    focus_1_desc: "Kiranya kaum muda yang terjebak dalam sekularisme menemukan identitas sejati dan damai sejahtera dalam Injil.",
    focus_2_title: "Bangkitnya Murid Pemimpin di Tanah Air Setiap Orang Percaya",
    focus_2_desc: "Kiranya orang percaya yang menerima Kristus berdiri sebagai pemimpin setia untuk membimbing generasi penerus di bangsa mereka.",
    focus_3_title: "Untuk Kesehatan dan Kepenuhan Roh Kudus bagi Para Penginjil",
    focus_3_desc: "Berikan kekuatan rohani, kesehatan jasmani, dan hikmat kepada mereka yang memberitakan Injil tanpa kenal lelah di ladang pelayanan.",
    prayer_badge: "Jaringan Syafaat 24 Jam",
    prayer_title: "Taman Doa Global (Prayer Wall)",
    prayer_desc: "Pokok doa dari orang percaya di seluruh dunia. Klik [Amin 🙏] untuk bergabung dalam doa syafaat.",
    btn_post_prayer: "Bagikan Pokok Doa",
    filter_all: "Semua",
    filter_nextgen: "👶 Next-Gen / Remaja",
    filter_missions: "🌍 Misi Dunia",
    filter_evangelism: "✝️ Penginjilan & Murid",
    testimony_badge: "Karya Tuhan yang Ajaib",
    testimony_title: "Kesaksian Kasih Karunia (Grace Feed)",
    testimony_desc: "Buah iman yang menghangatkan hati, jawaban doa, dan kesaksian dari ladang misi global.",
    btn_post_testimony: "Bagikan Kesaksian",
    worship_badge: "Memuji dengan Satu Suara",
    worship_title: "Ruang Pujian Global (Worship Lounge)",
    worship_desc: "Lagu pujian pilihan untuk dinyanyikan dalam pertemuan bulanan atau saat teduh pribadi.",
    lyrics_snippet_1: "\"Engkau pembuat jalan, pembuat mukjizat, penjaga janji, terang dalam kegelapan, itulah Engkau Allahku.\"",
    lyrics_snippet_2: "\"Tuhan memberkati engkau dan melindungi engkau; Tuhan menyinari engkau dengan wajah-Nya dan memberi engkau kasih karunia.\" (Bilangan 6)",
    lyrics_snippet_3: "\"Raja segala raja, Tuhan segala tuhan, betapa hebatnya Allah kita, nyanyikan betapa hebatnya Allah kita.\"",
    footer_desc: "Pusat doa bersatu yang menghubungkan para penginjil dan orang kudus di seluruh dunia demi generasi penerus.",
    footer_schedule_title: "Info Doa Bulanan",
    footer_schedule_text: "• Waktu: Selasa pertama setiap bulan, 19:00 WIB (30 menit)<br>• Platform: Pertemuan Online (Zoom / Google Meet)<br>• Bahasa: Sesi Dwibahasa",
    footer_action_title: "Tautan Cepat",
    global_times_title: "🌍 Waktu Lokal Negara Peserta",
    nations_label: "Bangsa yang Berdoa Bersama :",
    btn_join_room_short: "Masuk Doa",
    btn_settings_short: "Pengaturan",
    modal_prayer_title: "🙏 Ajukan Doa untuk Generasi Penerus",
    modal_lbl_name: "Nama / Nama Panggilan",
    modal_lbl_flag: "Negara",
    modal_lbl_category: "Kategori",
    modal_lbl_content: "Pokok Doa",
    btn_cancel: "Batal",
    btn_submit_prayer: "Kirim Doa",
    modal_testimony_title: "🌟 Bagikan Kasih Karunia & Kesaksian",
    modal_lbl_title: "Judul Kesaksian",
    modal_lbl_testimony_content: "Isi Kesaksian",
    btn_submit_testimony: "Kirim Kesaksian",
    modal_settings_title: "Pengaturan Jadwal & Tautan Doa",
    settings_info_text: "Penginjil dapat memperbarui jadwal pertemuan dan tautan Zoom di sini untuk semua anggota.",
    lbl_next_meeting_date: "Waktu & Tanggal Pertemuan Berikutnya",
    lbl_zoom_link: "Tautan Zoom / Meet",
    lbl_meeting_id: "ID Pertemuan & Kata Sandi",
    btn_save_settings: "Simpan Pengaturan",
    amen_btn_label: "Amin 🙏",
    toast_prayer_added: "Pokok doa Anda telah terdaftar. Kami berdoa bersama Anda! 🙏",
    toast_testimony_added: "Kesaksian kasih karunia telah terdaftar! Haleluya ✨",
    toast_copied: "Tautan undangan dan detail telah disalin ke papan klip! 📋",
    toast_settings_saved: "Pengaturan pertemuan berhasil disimpan! ⚙️",
    toast_amen_clicked: "Anda telah bergabung dalam doa syafaat. Amin! ❤️",
    local_time_prefix: "Waktu Lokal Anda: ",
    country_filter_title: "🌍 Filter Menurut 8 Negara",
    country_filter_all: "🌐 Semua Bangsa",
    routine_step3_sub: "Diri Sendiri • Semua Bangsa • Generasi Penerus",
    routine_btn_text3: "Lihat Pokok Doa Fokus",
    routine_detail_badge3: "🔥 Panduan Doa Fokus 3 Pilar",
    routine_form_badge_step3: "🔥 Langkah 3: Doa Syafaat Fokus 3 Pilar (15 menit) - Diri Sendiri · Semua Bangsa · Generasi Penerus",
    prayer_guide_tag: "Panduan Doa Bersama • Official Prayer Guide",
    prayer_guide_heading: "Mari Berdoa Bersama (Let Us Pray Together)",
    prayer_guide_sub: "Doa resmi 3 pilar yang diakui dengan satu hati oleh jemaat dan penginjil dalam persekutuan Arise Next-Gen.",
    btn_prayer_presentation: "Mode Presentasi Doa",
    btn_copy_prayer_guide: "Salin untuk Obrolan Zoom",
    btn_open_pdf: "PDF Asli",
    pillar_1_cat: "Batin & Fondasi Iman",
    pillar_1_title: "1. Doa untuk Diri Sendiri",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "“Aku adalah yang terpenting (Aku harus mulai dari diriku sendiri)”",
    pillar_1_quote_sub: "“I must begin with myself.”",
    p1_b1_title: "Kiranya Injil menjadi nyata dan terbukti dalam hidupku",
    p1_b1_sub: "May the Gospel become real and evident in my life.",
    p1_b2_title: "Kiranya aku mengalami Kristus yang penuh kuasa seperti dalam Kitab Suci, bukan Kristus yang tak berdaya",
    p1_b2_sub: "May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.",
    p1_b3_title: "Kiranya imanku tetap teguh seperti Daniel, tidak terombang-ambing oleh pasang surut rohani",
    p1_b3_sub: "May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.",
    pillar_2_cat: "Ladang Misi & Bangsa-Bangsa",
    pillar_2_title: "2. Doa untuk Semua Bangsa",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "Kiranya semua bangsa bertekuk lutut di hadapan Kristus",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "Untuk bangsa-bangsa yang berhimpun di sini dan seluruh bangsa di dunia",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "Untuk negara-negara dan orang-orang yang menderita di tengah peperangan",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "Generasi Penerus & Masa Depan",
    pillar_3_title: "3. Doa untuk Generasi Penerus",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "Kiranya generasi penerus mengenal Injil",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "Kiranya mereka menemukan bahwa Injil sungguh-sungguh adalah kabar baik",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "Kiranya mereka tahu bahwa apa pun yang terjadi dalam hidup, mereka aman di dalam Kristus",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "Kiranya mereka melihat studi dan setiap segi hidup sebagai persiapan untuk menyelamatkan semua bangsa",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    together_bar_title: "Mari Berdoa Bersama",
    together_bar_sub: "Let Us Pray Together",
    together_bar_desc: "Bersatu dalam Roh Kudus, berseru dengan iman yang teguh",
    pill_myself: "Untuk diri sendiri",
    pill_myself_sub: "For myself",
    pill_nations: "Untuk semua bangsa",
    pill_nations_sub: "For all nations",
    pill_nextgen: "Untuk generasi penerus",
    pill_nextgen_sub: "For the next generation",
    modal_guide_title: "Panduan Doa Resmi (Let Us Pray Together)",
    slide_badge_1: "Slide 1 / 4 • Doa untuk Diri Sendiri",
    slide_badge_2: "Slide 2 / 4 • Doa untuk Semua Bangsa",
    slide_badge_3: "Slide 3 / 4 • Doa untuk Generasi Penerus",
    slide_badge_4: "Slide 4 / 4 • Mari Berdoa Bersama",
    btn_prev_slide: "Slide Sebelumnya",
    btn_next_slide: "Slide Berikutnya",
    toast_prayer_guide_copied: "Panduan doa telah disalin ke papan klip! Tempelkan di obrolan Zoom. 📋",
    nav_kids_zone: "🌱 Zona Generasi Iman",
    kids_badge: "NEXT-GEN OF FAITH · Jaringan Generasi Iman Seluruh Bangsa",
    kids_title: "Buku Cerita Injil Generasi Iman dalam <span class=\"gradient-text-kids\">Kata & Gambar</span>",
    kids_subtitle: "Perjalanan keselamatan 7 langkah dari Kejadian 1 hingga 3: dari sukacita luar biasa Allah (Kej 1:31) ke perjanjian hidup, godaan ular, keturunan perempuan (Kej 3:15) dan pakaian kulit (Kej 3:21)",
    kids_tab_storybook: "📖 Buku Cerita Interaktif",
    kids_tab_roleplay: "🎭 Sandiwara Peran (Role-Play)",
    kids_tab_video: "🎬 Video Animasi Pujian",
    kids_lang_bilingual: "🌐 Dwibahasa",
    kids_btn_read_aloud: "🔊 Baca Bersuara",
    kids_btn_stop_reading: "⏹️ Hentikan Membaca",
    kids_btn_bgm: "🎵 Musik Latar",
    kids_btn_fullscreen: "📺 Presentasi / Layar Penuh",
    kids_btn_pptx: "📊 Unduh PPTX",
    kids_btn_autoplay: "▶️ Balik Otomatis",
    kids_btn_pause: "⏸️ Jeda",
    kids_btn_prev_page: "◀ Halaman Sebelumnya",
    kids_btn_next_page: "Halaman Berikutnya ▶",
    kids_btn_video_download: "📥 Unduh Video Animasi 720p HD",
    routine_btn_toggle_praise: "Lihat Pujian Pertemuan",
    routine_btn_toggle_message: "Lihat Firman & Ringkasan 5 Menit",
    routine_btn_toggle_prayer: "Lihat Topik Doa Terfokus",
    routine_btn_toggle_closing: "Lihat Urutan & Pengumuman",
    routine_btn_edit_admin: "Edit Susunan (Admin)",
    routine_btn_zoom_guide: "⚡ Panduan Solusi Audio Zoom",
    routine_btn_worship_library: "🎶 Perpustakaan Pujian (10 Lagu)",
    routine_btn_word_ppt: "🖥️ Slide Firman PPT",
    routine_btn_word_pdf: "📄 Cetak PDF",
    routine_btn_word_pptx_down: "📊 Unduh PPTX",
    routine_btn_notice_ppt: "🖥️ Slide Pengumuman PPT",
    routine_btn_notice_pdf: "📄 Cetak PDF",
    routine_btn_notice_pptx_down: "📊 Unduh PPTX",
    worship_filter_weekly: "⭐ Pilihan Minggu Ini",
    worship_filter_all: "🎶 Semua Koleksi Pujian",
    worship_filter_hymn: "✝️ Kidung Klasik",
    worship_filter_global: "🌍 Pujian Seluruh Bangsa",
    worship_filter_confession: "🕊️ Anugerah & Iman",
    worship_btn_watch_subtitles: "🎬 Tonton dengan Subtitle Dwibahasa",
    worship_btn_assign_meeting: "📌 Tetapkan sebagai Lagu Pertemuan",
    worship_btn_download_mp4: "📥 Unduh Video 1080p MP4",
    worship_btn_download_mp3: "📥 Unduh Audio MP3 Kualitas Tinggi",
    btn_close: "Tutup",
    btn_confirm: "Dimengerti 👍",
    btn_original_view: "Lihat Asli",
    btn_translation_view: "Lihat Terjemahan"
  },
  my: {
    brand_title: "Arise Next-Gen",
    brand_subtitle: "မျိုးဆက်သစ် ကမ္ဘာလုံးဆိုင်ရာ ဆုတောင်းကွန်ရက်",
    nav_meeting: "ဆုတောင်းအစည်းအဝေး",
    nav_routine: "၃၀ မိနစ် အစီအစဉ်",
    nav_prayer_guide: "စုပေါင်းဆုတောင်းချက်",
    nav_prayer_wall: "ဆုတောင်းဥယျာဉ်",
    nav_testimonies: "သက်သေခံချက်များ",
    nav_worship: "ချီးမွမ်းခြင်း",
    nav_worship_studio: "🎬 ချီးမွမ်းစာတန်းထိုးစတူဒီယို",
    hero_badge: "တစ်လတစ်ကြိမ် • ၃၀ မိနစ် | မျိုးဆက်သစ်များအတွက် ကမ္ဘာလုံးဆိုင်ရာ ကြားဝင်ဆုတောင်းခြင်း",
    hero_title: "ထလော့၊ လင်းလော့!<br><span class=\"gradient-text\">လူမျိုးတကာတို့၏ မျိုးဆက်သစ်များကို ဆုတောင်းခြင်းဖြင့် ပွေ့ဖက်ခြင်း</span>",
    hero_subtitle: "သာသနာပြုများနှင့် နိုင်ငံတကာယုံကြည်သူများ မျိုးဆက်သစ်များနှင့် ကျန်ကြွင်းသောသူများအတွက် တစ်လတစ်ကြိမ် အတူတကွ စုဝေးဆုတောင်းသောအထက်ခန်း။",
    hero_scripture_text: "\"သက်သေအများရှေ့မှာ ငါ့ထံမှ သင်ကြားရသောအရာများကို အခြားသူတို့အား သွန်သင်နိုင်စွမ်းရှိသော သစ္စာရှိသူတို့အား အပ်နှံလော့။\"",
    hero_scripture_ref: "၂ တိမောသေ ၂:၂",
    countdown_tag: "နောက်တစ်ကြိမ်ဆုတောင်းပွဲသို့ လက်ကျန်အချိန်",
    time_days: "ရက်",
    time_hours: "နာရီ",
    time_mins: "မိနစ်",
    time_secs: "စက္ကန့်",
    btn_join_room: "ဆုတောင်းခန်းသို့ ဝင်ပါ (Zoom)",
    btn_copy_link: "ဖိတ်ကြားချက်လင့်ခ်နှင့် ID ကို ကူးယူပါ",
    routine_badge: "ထိရောက်ပြီး ဝိညာဉ်တော်နှင့် ပြည့်ဝသော",
    routine_title: "မိနစ် ၃၀ အာရုံစိုက်ဆုတောင်းခြင်း ရွှေရောင်အစီအစဉ်",
    routine_desc: "အချိန်ဇုန်များကို ကျော်လွန်၍ ကျွန်ုပ်တို့၏နှလုံးသားများကို သန့်ရှင်းသောဝိညာဉ်တော်၌ ပေါင်းစည်းစေသော အဆင့် ၄ ဆင့်။",
    routine_step1_title: "ကြိုဆိုခြင်းနှင့် ကမ္ဘာလုံးဆိုင်ရာ ချီးမွမ်းခြင်း",
    routine_step1_desc: "သန့်ရှင်းသောဝိညာဉ်တော်၏ မျက်မှောက်တော်ကို အတူတကွရှာဖွေရန် နာမည်ကြီး ချီးမွမ်းခြင်း ၁ ပုဒ်ဖြင့် စတင်ခြင်း။",
    routine_step2_title: "မျိုးဆက်သစ်များအတွက် ဧဝံဂေလိနှုတ်ကပတ်တော်",
    routine_step2_desc: "အဓိကကျမ်းချက်များအပေါ် အခြေခံထားသော ၇ မိနစ် တိုတောင်းသော သတင်းစကား။",
    routine_step3_title: "အဓိက ကြားဝင်ဆုတောင်းချက် ၃ ခု",
    routine_step3_desc: "① မျိုးဆက်သစ် ဧဝံဂေလိတရားရရှိရေး ② နိုင်ငံအသီးသီးမှ သာသနာ့လုပ်ငန်း ③ ဧဝံဂေလိဆရာများ။ မိခင်ဘာသာစကားဖြင့် အော်ဟစ်ဆုတောင်းပါ!",
    routine_step4_title: "အစီအစဉ်နှင့် ကြေညာချက်များ",
    routine_step4_title_en: "Order & Announcements",
    routine_step4_desc: "ဘုရားသခင်၏ အမှုတော်သက်သေခံချက်ကို နားထောင်ပြီး ကောင်းချီးပေးခြင်း၊ သခင်ဘုရားသင်ပေးသော ဆုတောင်းချက်ဖြင့် ပြီးဆုံးခြင်း။",
    core_prayer_heading: "📌 ဤလအတွက် အဓိက ဆုတောင်းချက် ၃ ချက်",
    focus_1_title: "ခရစ်တော်၏ ကယ်တင်ခြင်းအလင်းသည် မျိုးဆက်သစ်များအပေါ် ထွန်းလင်းပါစေ",
    focus_1_desc: "လောကီအရာများနှင့် စိတ်ရှုပ်ထွေးမှုများထဲတွင် ရှိနေသော လူငယ်များသည် ဧဝံဂေလိတရား၌ စစ်မှန်သော ငြိမ်သက်ခြင်းကို တွေ့ရှိပါစေ။",
    focus_2_title: "ယုံကြည်သူတိုင်း၏ မိခင်နိုင်ငံတွင် တပည့်တော်ခေါင်းဆောင်များ ပေါ်ထွက်လာပါစေ",
    focus_2_desc: "ခရစ်တော်ကို လက်ခံယုံကြည်သူများသည် မိမိတို့နိုင်ငံရှိ မျိုးဆက်သစ်များကို ပြုစုပျိုးထောင်မည့် ခေါင်းဆောင်များအဖြစ် ရပ်တည်နိုင်ပါစေ။",
    focus_3_title: "ဧဝံဂေလိဆရာများ၏ ကျန်းမာရေးနှင့် ဝိညာဉ်တော်ပြည့်ဝမှုအတွက်",
    focus_3_desc: "မမောမပန်း ဧဝံဂေလိတရားဟောပြောနေကြသော သာသနာပြုများအား ဝိညာဉ်ရေးနှင့် ရုပ်ပိုင်းဆိုင်ရာခွန်အား၊ ဉာဏ်ပညာ ပေးသနားတော်မူပါ။",
    prayer_badge: "၂၄ နာရီ ကြားဝင်ဆုတောင်းခြင်း ကွန်ရက်",
    prayer_title: "ကမ္ဘာလုံးဆိုင်ရာ ဆုတောင်းဥယျာဉ် (Prayer Wall)",
    prayer_desc: "ကမ္ဘာတစ်ဝှမ်းရှိ ယုံကြည်သူများထံမှ ဆုတောင်းချက်များ။ [အာမင် 🙏] ကိုနှိပ်၍ အတူတကွ ဆုတောင်းပါ။",
    btn_post_prayer: "ဆုတောင်းချက် တင်ရန်",
    filter_all: "အားလုံးကြည့်ရန်",
    filter_nextgen: "👶 မျိုးဆက်သစ်/လူငယ်",
    filter_missions: "🌍 ကမ္ဘာ့သာသနာ",
    filter_evangelism: "✝️ ဧဝံဂေလိနှင့် တပည့်တော်",
    testimony_badge: "ဘုရားသခင် ပြုတော်မူသောအမှု",
    testimony_title: "ကျေးဇူးတော် သက်သေခံချက်များ (Grace Feed)",
    testimony_desc: "နိုင်ငံတကာ ယုံကြည်သူများနှင့်အတူ ကြုံတွေ့ခဲ့ရသော ယုံကြည်ခြင်းအသီးအပွင့်များနှင့် သက်သေခံချက်များ။",
    btn_post_testimony: "သက်သေခံချက် မျှဝေရန်",
    worship_badge: "တစ်သံတည်းဖြင့် ချီးမွမ်းခြင်း",
    worship_title: "ကမ္ဘာလုံးဆိုင်ရာ ကိုးကွယ်ချီးမွမ်းခြင်း (Worship Lounge)",
    worship_desc: "လစဉ်ဆုတောင်းပွဲတွင် အတူတကွ သီဆိုရန် သို့မဟုတ် ကိုယ်တိုင်ဆင်ခြင်ရန် ရွေးချယ်ထားသော ချီးမွမ်းခြင်းများ။",
    lyrics_snippet_1: "\"လမ်းဖွင့်ပေးတော်မူသောဘုရား၊ အံ့ဩဖွယ်ရာများကို ပြုတော်မူသောအရှင်၊ မှောင်မိုက်ထဲတွင် အလင်းဖြစ်သောအကျွန်ုပ်၏ဘုရား။\"",
    lyrics_snippet_2: "\"ထာဝရဘုရားသည် သင့်ကို ကောင်းချီးပေး၍ စောင့်မတော်မူပါစေသော။ သင့်အပေါ်သို့ မျက်နှာတော်ကို လင်းစေတော်မူပါစေသော။\" (တောလည်ရာ ၆)",
    lyrics_snippet_3: "\"ဘုရင်တကာတို့၏ဘုရင်၊ သခင်တကာတို့၏သခင်၊ ငါတို့ဘုရားသည် မည်မျှကြီးမြတ်တော်မူသည်ကို ငါနှင့်အတူ သီဆိုကြလော့။\"",
    footer_desc: "မျိုးဆက်သစ်များအတွက် ဧဝံဂေလိဆရာများနှင့် ကမ္ဘာ့သန့်ရှင်းသူများကို ဆုတောင်းခြင်းဖြင့် ဆက်သွယ်ပေးသော ကွန်ရက်။",
    footer_schedule_title: "လစဉ်ဆုတောင်းပွဲ အချက်အလက်",
    footer_schedule_text: "• အချိန်: လစဉ် ပထမဆုံး အင်္ဂါနေ့ ၁၈:၃၀ (မြန်မာစံတော်ချိန်၊ မိနစ် ၃၀)<br>• ပုံစံ: အွန်လိုင်း (Zoom / Google Meet)<br>• ဘာသာစကား: နှစ်ဘာသာ (ကိုရီးယားနှင့် အင်္ဂလိပ်)",
    footer_action_title: "အမြန်လင့်ခ်များ",
    global_times_title: "🌍 ပါဝင်သောနိုင်ငံများ၏ ဒေသစံတော်ချိန်",
    nations_label: "အတူတကွ ဆုတောင်းနေသော နိုင်ငံများ :",
    btn_join_room_short: "ဆုတောင်းခန်းသို့ ဝင်ပါ",
    btn_settings_short: "ဆက်တင်များ",
    modal_prayer_title: "🙏 မျိုးဆက်သစ်များအတွက် ဆုတောင်းချက် တင်သွင်းရန်",
    modal_lbl_name: "အမည် / အမည်ပြောင်",
    modal_lbl_flag: "နိုင်ငံ",
    modal_lbl_category: "ကဏ္ဍ",
    modal_lbl_content: "ဆုတောင်းချက်",
    btn_cancel: "ပယ်ဖျက်မည်",
    btn_submit_prayer: "ဆုတောင်းချက် တင်မည်",
    modal_testimony_title: "🌟 ကျေးဇူးတော်နှင့် သက်သေခံချက်ကို မျှဝေပါ",
    modal_lbl_title: "သက်သေခံချက် ခေါင်းစဉ်",
    modal_lbl_testimony_content: "သက်သေခံချက် အကြောင်းအရာ",
    btn_submit_testimony: "သက်သေခံချက် တင်မည်",
    modal_settings_title: "အစည်းအဝေး အချိန်ဇယားနှင့် လင့်ခ် ဆက်တင်များ",
    settings_info_text: "သာသနာပြု/အစီအစဉ်မှူးသည် အသင်းသားများအတွက် အစည်းအဝေးအချိန်နှင့် Zoom လင့်ခ်ကို ဤနေရာတွင် အသစ်ပြင်ဆင်နိုင်ပါသည်။",
    lbl_next_meeting_date: "နောက်တစ်ကြိမ် အစည်းအဝေး နေ့ရက်နှင့် အချိန်",
    lbl_zoom_link: "Zoom / Meet အစည်းအဝေးလင့်ခ်",
    lbl_meeting_id: "အစည်းအဝေး ID နှင့် လျှို့ဝှက်ကုဒ်",
    btn_save_settings: "ဆက်တင်များကို သိမ်းဆည်းမည်",
    amen_btn_label: "အာမင် 🙏",
    toast_prayer_added: "ဆုတောင်းချက်ကို အောင်မြင်စွာ တင်သွင်းပြီးပါပြီ။ သင်နှင့်အတူ ဆုတောင်းပေးနေပါသည်! 🙏",
    toast_testimony_added: "ကျေးဇူးတော် သက်သေခံချက်ကို မှတ်တမ်းတင်ပြီးပါပြီ! ဟာလေလုယာ ✨",
    toast_copied: "ဖိတ်ကြားချက်လင့်ခ်ကို ကူးယူပြီးပါပြီ! 📋",
    toast_settings_saved: "အစည်းအဝေး အချက်အလက်များကို သိမ်းဆည်းပြီးပါပြီ! ⚙️",
    toast_amen_clicked: "သင်သည် ကြားဝင်ဆုတောင်းခြင်း၌ ပါဝင်ခဲ့ပါသည်။ အာမင်! ❤️",
    local_time_prefix: "သင့်ဒေသ စံတော်ချိန်: ",
    country_filter_title: "🌍 8 နိုင်ငံအလိုက် ဆုတောင်းချက်",
    country_filter_all: "🌐 နိုင်ငံအားလုံး",
    routine_step3_sub: "မိမိကိုယ်တိုင် • လူမျိုးအပေါင်းတို့ • မျိုးဆက်သစ်",
    routine_btn_text3: "အဓိက ဆုတောင်းချက် ခေါင်းစဉ်များ ကြည့်ရှုရန်",
    routine_detail_badge3: "🔥 မဏ္ဍိုင် ၃ ရပ် အဓိက ဆုတောင်းလမ်းညွှန်",
    routine_form_badge_step3: "🔥 အဆင့် ၃: မဏ္ဍိုင် ၃ ရပ် အဓိက ကြားဝင်ဆုတောင်းခြင်း (၁၅ မိနစ်) - မိမိကိုယ်တိုင် · လူမျိုးအပေါင်း · မျိုးဆက်သစ်",
    prayer_guide_tag: "တရားဝင် ဆုတောင်းချက် လမ်းညွှန် • Official Prayer Guide",
    prayer_guide_heading: "အတူတကွ ဆုတောင်းကြပါစို့ (Let Us Pray Together)",
    prayer_guide_sub: "Arise Next-Gen စုဝေးမှု၌ သန့်ရှင်းသူများနှင့် သာသနာပြုများ စိတ်နှလုံးတစ်လုံးတည်းဖြင့် ဝန်ခံသော တရားဝင် မဏ္ဍိုင် ၃ ရပ် ဆုတောင်းချက်ဖြစ်သည်။",
    btn_prayer_presentation: "ဆုတောင်းချက် စလိုက်ရှိုး တင်ဆက်မှု မုဒ်",
    btn_copy_prayer_guide: "Zoom စကားပြောခန်းအတွက် ကူးယူရန်",
    btn_open_pdf: "မူရင်း PDF ဖိုင်",
    pillar_1_cat: "အတွင်းစိတ်နှင့် ယုံကြည်ခြင်း အခြေခံ",
    pillar_1_title: "၁။ မိမိကိုယ်တိုင်အတွက် ဆုတောင်းချက်",
    pillar_1_sub: "1. Prayer for Myself",
    pillar_1_quote: "“ငါသည် အရေးကြီးဆုံးဖြစ်သည် (ငါ့ကိုယ်တိုင်မှ စတင်ရမည်)”",
    pillar_1_quote_sub: "“I must begin with myself.”",
    p1_b1_title: "ဧဝံဂေလိတရားသည် ကျွန်ုပ်၏အသက်တာတွင် လက်တွေ့ထင်ရှားသော သက်သေဖြစ်လာစေရန်",
    p1_b1_sub: "May the Gospel become real and evident in my life.",
    p1_b2_title: "အားနည်းသော ခရစ်တော်မဟုတ်ဘဲ၊ ကျမ်းစာ၌ ဖော်ပြထားသော တန်ခိုးကြီးသော ခရစ်တော်ကို ခံစားစံစားနိုင်စေရန်",
    p1_b2_sub: "May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.",
    p1_b3_title: "ဒံယေလကဲ့သို့ ဝိညာဉ်ရေးရာ အတက်အကျများကြား မယိမ်းယိုင်ဘဲ အစဉ်တည်ကြည်သော ယုံကြည်ခြင်းဖြစ်စေရန်",
    p1_b3_sub: "May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.",
    pillar_2_cat: "သာသနာ့ကွင်းပြင်နှင့် တိုင်းနိုင်ငံများ",
    pillar_2_title: "၂။ လူမျိုးအပေါင်းတို့အတွက် ဆုတောင်းချက်",
    pillar_2_sub: "2. Prayer for All Nations",
    p2_b1_title: "လူမျိုးအပေါင်းတို့သည် ခရစ်တော်၏ရှေ့တော်၌ ဒူးထောက်ပြပ်ဝပ်ကြစေရန်",
    p2_b1_sub: "May all nations bow before Christ.",
    p2_b2_title: "ဤနေရာ၌ စုဝေးသောနိုင်ငံများနှင့် ကမ္ဘာတစ်ဝန်းရှိ တိုင်းနိုင်ငံအပေါင်းတို့အတွက်",
    p2_b2_sub: "For the nations represented here and for every nation of the world.",
    p2_b3_title: "စစ်ပွဲအတွင်း ဒုက္ခဆင်းရဲခံစားနေရသော တိုင်းပြည်များနှင့် လူသားများအတွက်",
    p2_b3_sub: "For countries and people suffering in the midst of war.",
    pillar_3_cat: "မျိုးဆက်သစ်များနှင့် အနာဂတ်",
    pillar_3_title: "၃။ မျိုးဆက်သစ်များအတွက် ဆုတောင်းချက်",
    pillar_3_sub: "3. Prayer for the Next Generation",
    p3_b1_title: "မျိုးဆက်သစ်များသည် ဧဝံဂေလိတရားကို မှန်ကန်စွာ သိရှိနားလည်စေရန်",
    p3_b1_sub: "May the next generation know the Gospel.",
    p3_b2_title: "ဧဝံဂေလိတရားသည် အမှန်တကယ် ကောင်းမြတ်သော ဝမ်းမြောက်စရာသတင်းဖြစ်ကြောင်း သိမြင်စေရန်",
    p3_b2_sub: "May they discover that the Gospel is truly good news.",
    p3_b3_title: "အသက်တာ၌ မည်သို့ပင်ဖြစ်ပျက်ပါစေ ခရစ်တော်၌ရှိလျှင် လုံခြုံစိတ်ချရကြောင်း သဘောပေါက်စေရန်",
    p3_b3_sub: "May they know that whatever happens in life, they are secure when they are in Christ.",
    p3_b4_title: "ပညာသင်ကြားမှုနှင့် အမှုအရာအားလုံးသည် လူမျိုးအပေါင်းကို ကယ်တင်ရန် ပြင်ဆင်မှုဖြစ်ကြောင်း သိရှိစေရန်",
    p3_b4_sub: "May they see their studies and every part of life as preparation to serve and save all nations.",
    together_bar_title: "အတူတကွ ဆုတောင်းကြပါစို့",
    together_bar_sub: "Let Us Pray Together",
    together_bar_desc: "သန့်ရှင်းသောဝိညာဉ်တော်၌ တစ်လုံးတစ်ဝတည်းဖြစ်လျက်၊ ယုံကြည်ခြင်းဖြင့် ဟစ်ကြွေးဆုတောင်းကြပါစို့",
    pill_myself: "မိမိကိုယ်တိုင်အတွက်",
    pill_myself_sub: "For myself",
    pill_nations: "လူမျိုးအပေါင်းတို့အတွက်",
    pill_nations_sub: "For all nations",
    pill_nextgen: "မျိုးဆက်သစ်များအတွက်",
    pill_nextgen_sub: "For the next generation",
    modal_guide_title: "တရားဝင် ဆုတောင်းချက် လမ်းညွှန် (Let Us Pray Together)",
    slide_badge_1: "စလိုက် ၁ / ၄ • မိမိကိုယ်တိုင်အတွက် ဆုတောင်းချက်",
    slide_badge_2: "စလိုက် ၂ / ၄ • လူမျိုးအပေါင်းတို့အတွက် ဆုတောင်းချက်",
    slide_badge_3: "စလိုက် ၃ / 4 • မျိုးဆက်သစ်များအတွက် ဆုတောင်းချက်",
    slide_badge_4: "စလိုက် ၄ / ၄ • အတူတကွ ဆုတောင်းကြပါစို့",
    btn_prev_slide: "ယခင် စလိုက်",
    btn_next_slide: "နောက် စလိုက်",
    toast_prayer_guide_copied: "ဆုတောင်းချက်လမ်းညွှန်ကို ကလစ်ဘုတ်သို့ ကူးယူပြီးပါပြီ။ Zoom စကားပြောခန်းတွင် ကူးထည့်နိုင်ပါသည်။ 📋",
    nav_kids_zone: "🌱 ယုံကြည်ခြင်းမျိုးဆက် ဧရိယာ",
    kids_badge: "NEXT-GEN OF FAITH · လူမျိုးတကာ ယုံကြည်ခြင်းမျိုးဆက် ကွန်ရက်",
    kids_title: "နှုတ်ကပတ်တော်နှင့် ရုပ်ပုံများဖြင့် <span class=\"gradient-text-kids\">ယုံကြည်ခြင်းမျိုးဆက် ဧဝံဂေလိပုံပြင်</span>",
    kids_subtitle: "ကမ္ဘာဦးကျမ်း ၁ မှ ၃ ထိ ကယ်တင်ခြင်း ၇ ဆင့်ခရီး- ဘုရားသခင်၏ အလွန်ကြီးမားသော ဝမ်းမြောက်ခြင်း (က ၁:၃၁) မှ အသက်ပဋိညာဉ်၊ မြွေ၏လှည့်ဖြားမှု၊ မိန်းမ၏အမျိုးအနွယ် (က ၃:၁၅) နှင့် သားရေအဝတ် (က ၃:၂၁)",
    kids_tab_storybook: "📖 အပြန်အလှန် ပုံပြင်စာအုပ် (Storybook)",
    kids_tab_roleplay: "🎭 အခန်းကဏ္ဍသရုပ်ဆောင် ပြဇာတ်",
    kids_tab_video: "🎬 ဓမ္မသီချင်း အန်နီမေးရှင်း (Video)",
    kids_lang_bilingual: "🌐 နှစ်ဘာသာတွဲ",
    kids_btn_read_aloud: "🔊 အသံထွက်ဖတ်ရန်",
    kids_btn_stop_reading: "⏹️ ဖတ်ခြင်းရပ်ရန်",
    kids_btn_bgm: "🎵 နောက်ခံဂီတ",
    kids_btn_fullscreen: "📺 တင်ပြချက် / မျက်နှာပြင်ပြည့်",
    kids_btn_pptx: "📊 PPTX ဒေါင်းလုဒ်",
    kids_btn_autoplay: "▶️ စာမျက်နှာ အလိုအလျောက်လှန်ရန်",
    kids_btn_pause: "⏸️ ခေတ္တရပ်ရန်",
    kids_btn_prev_page: "◀ ယခင်စာမျက်နှာ",
    kids_btn_next_page: "နောက်စာမျက်နှာ ▶",
    kids_btn_video_download: "📥 720p HD အန်နီမေးရှင်း ဗီဒီယို ဒေါင်းလုဒ်",
    routine_btn_toggle_praise: "ဆုတောင်းအစည်းအဝေး ဓမ္မသီချင်းကြည့်ရန်",
    routine_btn_toggle_message: "ကျမ်းချက်နှင့် ၅ မိနစ် အကျဉ်းချုပ်ကြည့်ရန်",
    routine_btn_toggle_prayer: "အဓိက ဆုတောင်းခေါင်းစဉ်များ ကြည့်ရန်",
    routine_btn_toggle_closing: "အစီအစဉ်နှင့် ကြေညာချက်များ ကြည့်ရန်",
    routine_btn_edit_admin: "အစီအစဉ်ပြင်ဆင်ရန် (စီမံခန့်ခွဲသူ)",
    routine_btn_zoom_guide: "⚡ Zoom အသံဖြေရှင်းနည်း လမ်းညွှန်",
    routine_btn_worship_library: "🎶 ဓမ္မသီချင်းများ (သီချင်း ၁၀ ပုဒ်)",
    routine_btn_word_ppt: "🖥️ နှုတ်ကပတ်တော် PPT",
    routine_btn_word_pdf: "📄 PDF ပရင့်",
    routine_btn_word_pptx_down: "📊 PPTX ဒေါင်းလုဒ်",
    routine_btn_notice_ppt: "🖥️ ကြေညာချက် PPT",
    routine_btn_notice_pdf: "📄 PDF ပရင့်",
    routine_btn_notice_pptx_down: "📊 PPTX ဒေါင်းလုဒ်",
    worship_filter_weekly: "⭐ ယခုအပတ် အထူးရွေးချယ်မှု",
    worship_filter_all: "🎶 ဓမ္မသီချင်းအားလုံး (သီချင်းစုံ)",
    worship_filter_hymn: "✝️ ရိုးရာဓမ္မသီချင်းများ",
    worship_filter_global: "🌍 လူမျိုးတကာ ဓမ္မသီချင်း",
    worship_filter_confession: "🕊️ ကျေးဇူးတော်နှင့် ဆက်ကပ်ခြင်း",
    worship_btn_watch_subtitles: "🎬 နှစ်ဘာသာ စာတန်းထိုးဖြင့် ကြည့်ရှုရန်",
    worship_btn_assign_meeting: "📌 အစည်းအဝေး ဓမ္မသီချင်းအဖြစ် သတ်မှတ်ရန်",
    worship_btn_download_mp4: "📥 1080p MP4 ဗီဒီယို ဒေါင်းလုဒ်",
    worship_btn_download_mp3: "📥 အသံအရည်အသွေးမြင့် MP3 ဒေါင်းလုဒ်",
    btn_close: "ပိတ်ရန်",
    btn_confirm: "နားလည်ပါပြီ 👍",
    btn_original_view: "မူရင်းကြည့်ရန်",
    btn_translation_view: "ဘာသာပြန်ကြည့်ရန်"
  }
};

// ==========================================
// 1.5 Real-Time On-Demand Auto Translate Engine
// ==========================================
const AriseTranslateEngine = {
  // Language mappings for translation API
  langMap: {
    ko: 'ko',
    en: 'en',
    th: 'th',
    ar: 'ar',
    fr: 'fr',
    zh: 'zh-CN',
    id: 'id',
    my: 'my'
  },

  // Glossary mappings to preserve Christian/Mission spiritual terminology accuracy
  glossaryReplacements: {
    en: [
      { regex: /\b(offspring|descendants)\b/gi, replacement: "Next Generation" },
      { regex: /\ball nations\b/gi, replacement: "All Nations" },
      { regex: /\bintercession\b/gi, replacement: "Intercessory Prayer" },
      { regex: /\bevangelization\b/gi, replacement: "Evangelization" }
    ]
  },

  // Persistent translation cache (v3)
  cache: (() => {
    try {
      const stored = localStorage.getItem('arise_translation_cache_v3');
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      console.warn("Could not load translation cache:", e);
      return {};
    }
  })(),

  saveCache() {
    try {
      localStorage.setItem('arise_translation_cache_v2', JSON.stringify(this.cache));
    } catch (e) {
      console.warn("Could not save translation cache:", e);
    }
  },

  getCacheKey(text, targetLang, sourceLang = 'auto') {
    const targetCode = this.langMap[targetLang] || targetLang;
    return `${sourceLang}__${targetCode}__${text.trim()}`;
  },

  // Check if translation is cached
  hasCached(text, targetLang, sourceLang = 'auto') {
    if (!text || targetLang === 'ko') return true;
    const key = this.getCacheKey(text, targetLang, sourceLang);
    return Boolean(this.cache[key]);
  },

  getCached(text, targetLang, sourceLang = 'auto') {
    if (!text) return '';
    if (targetLang === 'ko') return text;
    const key = this.getCacheKey(text, targetLang, sourceLang);
    return this.cache[key] || text;
  },

  // Translate a single string on-demand
  async translate(text, targetLang = 'en', sourceLang = 'auto') {
    if (!text || typeof text !== 'string') return text || '';
    const cleanText = text.trim();
    if (!cleanText) return '';

    // If target is Korean and source is Korean, no translation needed
    if (targetLang === 'ko' && (sourceLang === 'ko' || sourceLang === 'auto')) {
      return text;
    }

    const targetCode = this.langMap[targetLang] || targetLang;
    const cacheKey = this.getCacheKey(cleanText, targetLang, sourceLang);

    if (this.cache[cacheKey]) {
      return this.cache[cacheKey];
    }

    try {
      // Use high-availability Google gtx endpoint
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetCode}&dt=t&q=${encodeURIComponent(cleanText)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const data = await response.json();

      let translated = '';
      if (Array.isArray(data) && Array.isArray(data[0])) {
        translated = data[0].map(item => item[0]).filter(Boolean).join('');
      }

      if (!translated) {
        translated = cleanText;
      }

      // Apply spiritual glossary replacements if target is English
      if (this.glossaryReplacements[targetLang]) {
        this.glossaryReplacements[targetLang].forEach(rule => {
          translated = translated.replace(rule.regex, rule.replacement);
        });
      }

      this.cache[cacheKey] = translated;
      this.saveCache();
      return translated;
    } catch (err) {
      console.warn(`[AriseTranslateEngine] Translation error for "${cleanText.slice(0, 20)}...":`, err);
      return text; // Graceful fallback to original text
    }
  },

  // Translate an entire routine content object
  async translateRoutine(routine, targetLang) {
    if (!routine || targetLang === 'ko') return routine;

    const translated = JSON.parse(JSON.stringify(routine));

    const tasks = [
      (async () => {
        if (routine.step1?.songTitle) {
          translated.step1.songTitle = await this.translate(routine.step1.songTitle, targetLang);
        }
        if (routine.step1?.content) {
          translated.step1.content = await this.translate(routine.step1.content, targetLang);
        }
      })(),
      (async () => {
        if (routine.step2?.title) {
          translated.step2.title = await this.translate(routine.step2.title, targetLang);
        }
        if (routine.step2?.content) {
          translated.step2.content = await this.translate(routine.step2.content, targetLang);
        }
      })(),
      (async () => {
        if (routine.step3?.title) {
          translated.step3.title = await this.translate(routine.step3.title, targetLang);
        }
        if (routine.step3?.content) {
          translated.step3.content = await this.translate(routine.step3.content, targetLang);
        }
      })(),
      (async () => {
        if (routine.step4?.speaker) {
          translated.step4.speaker = await this.translate(routine.step4.speaker, targetLang);
        }
        if (routine.step4?.content) {
          translated.step4.content = await this.translate(routine.step4.content, targetLang);
        }
      })()
    ];

    await Promise.all(tasks);
    return translated;
  }
};

// Current active language
let currentLang = localStorage.getItem('prayer_hub_lang') || 'ko';

// Track which items are toggled to original view by the user
const originalViewMap = {
  prayers: new Set(),
  testimonies: new Set(),
  routine: false
};

// ==========================================
// 2. Default Initial Seed Data (12 Global Nations)
// ==========================================
const defaultPrayers = [
  {
    id: 1,
    author: "Kwame Mensah",
    country: "🇬🇭 Ghana",
    category: "next-gen",
    content: "아크라와 서아프리카의 다음 세대들이 복음의 지도자로 일어나, 어두운 우상과 경제적 어려움을 이기고 영적 부흥을 이끌도록 기도합니다.",
    content_en: "Praying for the next generation in Accra and West Africa to rise as gospel leaders, overcoming spiritual darkness and leading revival.",
    amenCount: 46,
    date: "2026-09-15"
  },
  {
    id: 2,
    author: "Emmanuel Okonkwo",
    country: "🇳🇬 Nigeria",
    category: "missions",
    content: "나이지리아의 청소년들이 종교적 갈등과 혼란 속에서도 그리스도의 평안을 누리며, 온 아프리카를 살릴 참된 전도 제자로 자라나길 소망합니다.",
    content_en: "May youth across Nigeria enjoy the peace of Christ amid conflict and turmoil, growing into faithful disciples to reach all of Africa.",
    amenCount: 52,
    date: "2026-09-14"
  },
  {
    id: 3,
    author: "Somchai Prasert",
    country: "🇹🇭 Thailand",
    category: "next-gen",
    content: "방콕과 태국 전역의 강력한 불교 문화 속에서 자라나는 우리 후대들이 오직 유일한 구원자이신 예수 그리스도를 만나 빛의 자녀로 서게 하옵소서.",
    content_en: "May our children and youth growing up in Buddhist traditions across Thailand encounter Jesus Christ as their only Savior and stand as children of light.",
    amenCount: 39,
    date: "2026-09-14"
  },
  {
    id: 4,
    author: "Mina Youssef",
    country: "🇪🇬 Egypt",
    category: "evangelism",
    content: "카이로와 중동 땅의 다음 세대들이 핍박을 두려워하지 않고 초대교회의 뜨거운 복음의 믿음으로 아랍권 현장을 살리는 주역이 되게 하소서.",
    content_en: "May the next generation in Cairo and Egypt stand boldly in the faith of the early church without fear of persecution, reaching the Arab world.",
    amenCount: 35,
    date: "2026-09-13"
  },
  {
    id: 5,
    author: "Claire Dubois",
    country: "🇫🇷 France",
    category: "next-gen",
    content: "유럽과 파리의 극심한 세속화 속에서 방황하는 청소년들이 복음의 생명을 발견하고, 무너진 영적 성벽을 재건할 다음세대로 일어나길 기도합니다.",
    content_en: "Praying for wandering youth in Paris and Europe to discover the life of the gospel and rise as next-generation disciples to rebuild broken spiritual walls.",
    amenCount: 41,
    date: "2026-09-12"
  },
  {
    id: 6,
    author: "왕전도사 (Brother Wang)",
    country: "🇨🇳 China",
    category: "evangelism",
    content: "중국의 가정교회와 다음 세대들에게 참된 복음의 신앙이 끊어지지 않고 온전히 전수되며, 캠퍼스마다 그리스도의 신실한 제자들이 세워지게 하옵소서.",
    content_en: "May the true faith of the Gospel be faithfully passed on to the next generation across China, and faithful disciples of Christ be raised on campuses.",
    amenCount: 48,
    date: "2026-09-11"
  },
  {
    id: 7,
    author: "Budi Santoso",
    country: "🇮🇩 Indonesia",
    category: "missions",
    content: "수천 개의 섬으로 이루어진 인도네시아의 어린이와 청년들에게 복음의 빛이 전파되고, 참된 회복과 제자로 세워지는 역사가 일어나게 하소서.",
    content_en: "May the light of Christ shine across the thousands of islands in Indonesia, bringing true restoration in Christ and raising faithful disciples among the youth.",
    amenCount: 37,
    date: "2026-09-10"
  },
  {
    id: 8,
    author: "Aung San (아웅산)",
    country: "🇲🇲 Myanmar",
    category: "next-gen",
    content: "오랜 분쟁과 경제적 시련 속에 있는 미얀마의 후대들에게 하나님의 특별한 위로가 임하고, 어떤 환경도 뛰어넘는 다음세대의 믿음을 주옵소서.",
    content_en: "May God's tender comfort heal the children of Myanmar suffering from conflict, granting them steadfast faith to transcend all adversity.",
    amenCount: 44,
    date: "2026-09-09"
  },
  {
    id: 9,
    author: "김전도자 (Evangelist Kim)",
    country: "🇰🇷 Korea",
    category: "next-gen",
    content: "우리 후대들이 세상 미디어와 스마트폰의 유혹과 중독에서 벗어나, 하나님의 말씀 속에서 참된 평안과 하나님 자녀의 정체성을 굳건히 발견하게 하옵소서.",
    content_en: "May our next generation break free from media and smartphone addictions and worldly temptations, and firmly discover their true identity and peace as children of God.",
    amenCount: 65,
    date: "2026-09-08"
  },
  {
    id: 10,
    author: "Sarah & David (브리즈번/골드코스트)",
    country: "🇦🇺 Australia",
    category: "next-gen",
    content: "호주 퀸즈랜드와 다민족 캠퍼스의 다음세대들이 세속 문화 속에서 예수 그리스도의 참된 복음을 발견하고, 온 열방과 민족을 섬길 믿음의 주역으로 굳건히 서게 하옵소서.",
    content_en: "May the next generation on multi-ethnic campuses across Queensland, Australia discover the true Gospel of Jesus Christ and stand firmly as faithful leaders to bless all nations.",
    amenCount: 52,
    date: "2026-09-14"
  }
];

const defaultTestimonies = [
  {
    id: 1,
    author: "Kwame & Kofi",
    country: "🇬🇭 Ghana",
    title: "가나 청년 5명의 다음세대 성경공부 시작",
    title_en: "5 Ghanaian Youths Began Gospel Study",
    content: "한국에서 전도자님을 통해 복음을 전해 들은 후 고향 가나에 연락했습니다. 고향의 사촌과 동네 청년 5명이 줌으로 함께 모여 성경을 공부하기 시작했습니다!",
    content_en: "After hearing the gospel in Korea, I contacted home. My cousins and 5 neighborhood youths in Ghana started a weekly Zoom Bible study!",
    date: "2026-09-14"
  },
  {
    id: 2,
    author: "Niran (니란)",
    country: "🇹🇭 Thailand",
    title: "불교 가정에서 예수님을 영접한 태국 유학생",
    title_en: "Thai Student Accepted Christ",
    content: "어릴 때부터 사원에만 다녔던 제가 예수님을 그리스도로 영접하고 참 평안을 얻었습니다. 태국에 계신 부모님과 조카들을 위해 매일 기도하고 있습니다.",
    content_en: "Having only visited temples all my life, I accepted Jesus as Christ and found true peace. I am now praying daily for my family back in Thailand.",
    date: "2026-09-10"
  },
  {
    id: 3,
    author: "Thida (티다)",
    country: "🇲🇲 Myanmar",
    title: "미얀마 난민촌 아이들과의 비대면 찬양 나눔",
    title_en: "Sharing Worship with Myanmar Children",
    content: "어려운 환경에 있는 고향 미얀마의 아이들에게 스마트폰으로 'Way Maker' 찬양을 가르쳐주었습니다. 아이들의 눈빛에 희망과 복음의 빛이 깃들기 시작했습니다.",
    content_en: "I taught the song 'Way Maker' to children back in Myanmar via smartphone. Hope and the light of Christ are filling their eyes!",
    date: "2026-09-06"
  }
];

// Routine 4-Step Actual Program Content Seed Data (2027.01 기준)
const defaultRoutineContent = {
  step1: {
    songId: "here-i-am-to-worship",
    songTitle: "빛 되신 주 (Here I Am to Worship)",
    link: "https://www.youtube.com/watch?v=vKE5c_WqAqg",
    content: "전 세계 성도들과 열방의 후대가 한목소리로 고백하는 1월 지정 찬양입니다. (Official January Worship Anthem sung across all nations.)\n• 지정 찬양 (Official Worship): 빛 되신 주 | Here I Am to Worship (어노인팅 Anointing / Tim Hughes)\n• Global Subtitles: 한국어 찬양 & 영어 가사 자막 슬라이드 및 고음질 MP4/MP3 제공\n• 찬양 후 각국 지체들과의 따뜻한 환영과 다국어 인사 (샬롬, Grace and peace to you in Christ)"
  },
  step2: {
    scripture: "플랫폼 활용 가이드 (Platform Guide)",
    title: "어라이즈 넥스트젠 플랫폼 활용 방법 안내 (How to Use the Arise Next-Gen Platform)",
    title_en: "How to Use the Arise Next-Gen Global Prayer Platform",
    pdfUrl: "",
    content: `💻 2027년 1월 모임 특별 순서: 이번 달은 별도 말씀 없이 어라이즈 넥스트젠 플랫폼(www.arisenextgen.org) 활용 방법을 함께 나눕니다.
(January 2027 Special Session: Instead of a new Word message this month, we will walk through how to use the Arise Next-Gen Platform.)

1. 🎶 찬양 한·영 자막 플레이어 & MP4/MP3 다운로드 (Worship Studio & Downloads)
• 1단계 지정 찬양(빛 되신 주 등)을 줌(Zoom) 전체화면 한·영 자막으로 함께 찬양하고, 한·영 자막이 입혀진 MP4 영상과 MP3 음원을 누구나 무료로 다운로드할 수 있습니다.

2. 📖 후대 복음 말씀 아카이브 & PPT/PDF (Sermon Archive, Zoom PPT & PDF)
• 지금까지 나눈 1~3번 말씀(1. 원래인간 / 2. 원죄-절대절망에 빠진 나 / 3. 원시복음-여인의 후손)을 언제든 다시 보고, 줌 발표용 PPT 슬라이드·PPTX·A4 PDF로 활용할 수 있습니다.

3. 🕊️ 공동 기도문 가로 슬라이드 & 인쇄/PDF (Joint Prayer Guide)
• 4대 중보기도(메시지 기도·나·모든 민족·후대)를 가로 한눈에 보기 슬라이드, 줌 전체화면, PDF 및 세로 인쇄로 개인·가정·다민족 기도모임에서 바로 사용하세요.

4. 🌱 믿음의 후대관 — 복음 동화·만화 영상·유튜브 쇼츠 (Next-Gen Kids Zone)
• 어린이·후대를 위한 7단계 복음 동화책, 입체 낭독극, 한·영 만화 요약 영상, 9:16 유튜브 쇼츠(Shorts)를 바로 시청하고 공유할 수 있습니다.

5. 🙏 글로벌 기도 정원 & 은혜의 간증 (Global Prayer Wall & Grace Feed)
• 8개국 다국어 자동 번역 지원으로 각 나라의 기도제목과 현장 응답 간증을 올리고 함께 '아멘'으로 중보할 수 있습니다.`
  },
  step3: {
    title: "함께 기도합시다 (Let Us Pray Together)",
    content: `🕊️ [공동 기도문 • Official Prayer Guide]
함께 기도합시다 (Let Us Pray Together)

1. 메시지 기도 (Message Prayer)
나, 후대, 모든 민족
(Myself, the Next Generation, and All Nations)

1. 원래만드신 내가 회복되게 해 주세요.
(1. Please Restore Me to the Person You Originally Created Me to Be.)
  1) 하나님을 닮은 나 (1) Me, created in the image of God.)
  2) 안 되는게 없던 나 (2) Me, for whom nothing was impossible.)
  3) 모든것이 만족되던 나 (3) Me, who was satisfied with everything.)
  4) 모든것이 다스려지던 나 (4) Me, who had dominion over everything.)

2. 원죄-절대 절망의 우리의 상태를 당연하게 인정하므로 복음 말고 살길없는 나를 발견하게 해 주세요.
(2. Original Sin – Please Help Me Naturally Accept my State of Absolute Despair and Discover That I Have No Way to Live Except Through the Gospel.)
  1) 모든것이 안되는 나 (1) Me, for whom nothing works out.)
  2) 문제속에 살수 밖에 없는 나 (2) Me, who cannot help but live surrounded by problems.)
  3) 영적문제, 우상문제, 정신문제, 육신문제, 내세문제, 후대문제
     (3) Spiritual problems, idolatry problems, mental problems, physical problems, problems concerning the afterlife, and problems of the next generation.)

3. 절대절망을 깨뜨리신 유일한 길-여인의 후손
(3. The Only Way That Destroyed Absolute Despair – The Offspring of the Woman)
  1) 그 누구도 아담의 후손으로는 하나님 만나게 할수 없어요 (1) No descendant of Adam can ever bring anyone to God.)
  2) 그리스도만이 하나님 만나고 죄와 저주 사탄에서 빠져나오는 길입니다. (2) Christ alone is the way to meet God and escape from sin, curses, and Satan.)
  3) 이 그리스도 능력이 내 삶에 나타나게 하옵소서 (3) May the power of this Christ be manifested in my life.)

2. 나를 위한 기도 (Prayer for Myself)
“내가 제일 중요하다” | “I must begin with myself.”
• 복음이 나의 복음이 되기를 (May the Gospel become real and evident in my life)
• 무기력하게 느껴지는 그리스도가 아니라, 성경에 나타난 능력의 그리스도를 누리기를 (May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture)
• Up & Down에 흔들리지 않고 다니엘처럼 항상이 되기를 (May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs)

3. 모든 민족을 위한 기도 (Prayer for All Nations)
• 모든 민족이 그리스도 앞에 무릎 꿇도록 (May all nations bow before Christ.)
• 이곳에 모인 나라들과 세계 모든 나라를 위하여 (For the nations represented here and for every nation of the world.)
• 전쟁 속에서 고통받는 나라들과 사람들을 위하여 (For countries and people suffering in the midst of war.)

4. 후대를 위한 기도 (Prayer for the Next Generation)
• 후대가 복음을 알도록 (May the next generation know the Gospel.)
• 복음이 정말 좋은 것임을 알도록 (May they discover that the Gospel is truly good news.)
• 인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록 (May they know that whatever happens in life, they are secure when they are in Christ.)
• 학업과 모든 일이 모든 민족을 살리는 준비임을 알도록 (May they see their studies and every part of life as preparation to serve and save all nations.)

🔥 나 자신을 위하여 · 모든 민족을 위하여 · 후대를 위하여 각자의 모국어로 함께 기도합시다!`
  },
  step4: {
    speaker: "진행: 한옥주 (Host: Christine HAN) / 통역: 아이리스 (Interpreter: Iris)",
    content: "• 진행: 한옥주 | 통역: 아이리스 (Host: Christine HAN | Interpreter: Iris)\n• 다민족 제자의 5분 현장 응답 및 은혜 간증 나눔 (5-Minute Field Response & Grace Testimony by Multi-Ethnic Disciples)\n• 광고 안내: 개인(부부, 가족)이 모든 민족과 후대를 위한 기도시간, 충성된 사람과 함께 모든 민족과 후대를 위한 기도모임 (Announcements: Dedicated personal & family prayer times, and prayer meetings with faithful disciples for all nations and the next generation)\n• 주기도문으로 은혜의 30분 기도모임 폐회 (Closing of the 30-Minute Prayer Gathering with the Lord's Prayer)"
  }
};

// Meeting Settings Seed Data (호주 퀸즈랜드 7:50 PM AEST 기준 - 매월 첫 주일)
const defaultMeetingSettings = {
  // 2027년 1월 3일 (일) 호주 퀸즈랜드 7:50 PM (AEST, UTC+10) = 한국 18:50 KST (UTC+9)
  meetingDate: "2027-01-03T19:50:00+10:00",
  zoomUrl: "https://us06web.zoom.us/j/84752215344?pwd=6jMYQiKD0mfiDwKKBw41NPj77pvMMb.1",
  meetingId: "ID: 847 5221 5344 / PW: 641747"
};

// Default Date-Organized Sermons & Zoom Worship Archive (일자별 말씀 및 줌 녹화 영상)
const defaultSermons = [
  {
    id: "sermon-20261206",
    date: "2026-12-06T19:50:00+10:00",
    displayDate: "2026년 12월 6일 (일) 19:50 (AEST) / 18:50 (KST)",
    title: "원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21)",
    title_en: "The Original Gospel (Genesis 3:15, 21) – The Offspring of the Woman",
    scripture: "창세기 3:15, 21 (Genesis 3:15, 21)",
    speaker: "진행: 한옥주 / 통역: 아이리스",
    speaker_en: "Host: Christine Han / Interpreter: Iris",
    pdfUrl: "후대복음말씀_원시복음.pdf",
    summary: `절대 절망속에 빠져버린 인간을 버려두지 않으시고 하나님은 바로 구원의 문을 여셨다.
1. 아담의 후손: 원죄를 가진 아담의 후손은 절대절망에서 단 한 사람도 빠져나올수 없다. 훌륭한 철학자나 종교 지도자라도 모두 아담의 후손이기 때문에 원죄가 있어 구원자가 될수 없다.
2. 여인의 후손 (창3:15): 1) 동정녀 마리아를 통해 오셔야 하고 2) 참하나님이면서 참사람 3) 십자가에서 죽으셔야 하고 4) 부활하셔서 사탄의 머리를 깨뜨릴 권세 5) 재림주로 오실 것이다. 이 모든 것을 만족시키는 분은 인류 역사상 예수님 한 분밖에 없다.
3. 구원의 방법- 가죽옷 (창3:21): 우리 죄 대신 짐승이 피 흘려 죽고 가죽옷으로 수치를 가려주셨듯, 어린양 예수께서 십자가에서 피 흘려 죽으심으로 우리 죄의 수치를 가려주셨다.
• 기억할것: 하나님 앞에는 죄의 크기가 없다(요일3:15). 하나님 떠나있는 상태가 죄다(롬3:23). 우리가 할수 있는 건 없다(롬6:23). 오직 여인의 후손(그리스도)을 통해서만 하나님을 만날수 있다(요14:6).`,
    praise: "목마른 사슴 (As the Deer)",
    praiseLink: "https://www.youtube.com/watch?v=u97LgdHybVs",
    prayerTopic: "① 메시지 기도 (원시복음·여인의 후손·피의 가죽옷) ② 나 자신을 위한 기도 ③ 모든 민족을 위한 기도 ④ 후대를 위한 기도",
    announcements: "개인(부부, 가족)이 모든 민족과 후대를 위한 기도시간, 충성된 사람과 함께 모든 민족과 후대를 위한 기도모임",
    video: {
      hasVideo: true,
      type: "mp4",
      url: "assets/proto_gospel_cartoon.mp4",
      passcode: "5gZkTM",
      duration: "2분 47초 (720p HD)",
      title: "원시복음 (Original Gospel) — 만화로 보는 말씀요약"
    },
    isFeatured: true,
    tags: ["창세기", "원시복음", "Original Gospel", "여인의후손", "가죽옷", "창세기3장15절", "예수그리스도", "후대"]
  },
  {
    id: "sermon-20261101",
    date: "2026-11-01T19:50:00+10:00",
    displayDate: "2026년 11월 1일 (일) 19:50 (AEST) / 18:50 (KST)",
    title: "원죄 (Original Sin) — 창세기 3장 문제",
    title_en: "Original Sin — The Genesis 3 Problem",
    scripture: "창세기 3:1-14 (Genesis 3:1-14)",
    speaker: "진행: 한옥주 / 통역: 아이리스",
    speaker_en: "Host: Christine Han / Interpreter: Iris",
    pdfUrl: "후대복음말씀_원죄.pdf",
    summary: `1. 모든 인간의 근본문제: 1) 하나님 떠남 2) 죄 3) 사탄
2. 그래서 찾아온 문제: 하나님과 같이 되어(뉴에이지), 선악 판단/정죄, 영안 닫힘, 수치심, 무화과 잎 치마(포장, 율법, 윤리), 두려움, 원망, 핑계
3. 인간의 현주소-절대절망: 모든게 다 안되는 상태 (칼빈-전적타락). 우울증, 불안, 무기력, 중독, 인간관계 깨짐 등 후대와 모든 민족에 당연히 올 수밖에 없는 문제.
📄 5페이지 공식 원본 PDF: 후대복음말씀_원죄.pdf`,
    praise: "나 같은 죄인 살리신 (Amazing Grace)",
    praiseLink: "https://www.youtube.com/watch?v=4-IlkTVvqKk",
    prayerTopic: "① 나 자신을 위한 기도 (\"내가 제일 중요하다\") ② 모든 민족을 위한 기도 ③ 후대를 위한 기도",
    announcements: "개인(부부, 가족)이 모든 민족과 후대를 위한 기도시간, 충성된 사람과 함께 모든 민족과 후대를 위한 기도모임",
    video: {
      hasVideo: true,
      type: "mp4",
      url: "assets/original_sin_cartoon.mp4?v=5",
      passcode: "5gZkTM",
      duration: "1분 54초 (720p HD)",
      title: "원죄 (Original Sin) — 만화로 보는 말씀요약"
    },
    isFeatured: false,
    tags: ["창세기", "원죄", "창세기3장", "절대절망", "전적타락", "후대"]
  },
  {
    id: "sermon-20261004",
    date: "2026-10-04T19:50:00+10:00",
    displayDate: "2026년 10월 4일 (일) 19:50 (AEST) / 18:50 (KST)",
    title: "원래인간 (Original Blessing)",
    title_en: "Original Blessing",
    scripture: "창세기 1:27-28 (Genesis 1:27-28)",
    speaker: "진행: 한옥주 / 통역: 아이리스",
    speaker_en: "Host: Christine Han / Interpreter: Iris",
    pdfUrl: "Original Blessing.pdf",
    summary: `1. 하나님의 형상-하나님처럼 다 되는 인간(모든것이 다스려지는 인간)
지금의 우리는 나라, 민족, 사회, 가정, 부부관계, 자식, 특히 내자신도 다스려지지 않는다.
2. 하나님의 형상이 회복된 증인들
구약-다윗 (시 23 부족함이 없다) 신약-바울 (빌 4:16 능력주시는 자 안에서 다 된다) 이 의미는 예수 믿는다해서 암도 안 걸리고 죽지도 않는 다는 말이 아니다, 모든 문제가 문제되어지지않고 다스려 진다는 말이다.
3. 후대- 이 하나님 형상이 회복되도록 도와야한다

[Original Blessing]
1. The Image of God—A human being who resemble God's character/ nature (one who exercises dominion over all things).
In our current state, we fail to exercise dominion—whether over our nation, people, society, family, marital relationships, children, or even ourselves.
2. Witnesses in whom the Image of God has been restored.
3. The Next Generation – We must help them restore this image of God.
📄 10월 4일 공식 원본 PDF: Original Blessing.pdf`,
    praise: "나 같은 죄인 살리신 (Amazing Grace)",
    praiseLink: "https://www.youtube.com/watch?v=4-IlkTVvqKk",
    prayerTopic: "① 나 자신을 위한 기도 (\"내가 제일 중요하다\") ② 모든 민족을 위한 기도 ③ 후대를 위한 기도",
    announcements: "개인(부부, 가족)이 모든 민족과 후대를 위한 기도시간, 충성된 사람과 함께 모든 민족과 후대를 위한 기도모임",
    video: {
      hasVideo: true,
      type: "mp4",
      url: "assets/original_me_cartoon.mp4?v=2",
      passcode: "5gZkTM",
      duration: "56초 (720p HD)",
      title: "원래인간 (Original Blessing) — 만화로 보는 말씀요약"
    },
    isFeatured: false,
    tags: ["창세기", "원래인간", "Original Blessing", "후대", "다스리고정복하라"]
  }
];

// Always sync newly added nations & routine content & meeting settings (Force Mobile Cache Sync)
const DATA_VERSION = 'v20261225_v86_praise_here_i_am_large_en_sub';


if (localStorage.getItem('prayer_hub_data_ver') !== DATA_VERSION) {
  localStorage.setItem('prayer_hub_prayers', JSON.stringify(defaultPrayers));
  localStorage.setItem('prayer_hub_testimonies', JSON.stringify(defaultTestimonies));
  localStorage.setItem('prayer_hub_routine_content', JSON.stringify(defaultRoutineContent));
  localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(defaultMeetingSettings));
  localStorage.setItem('prayer_hub_sermon_archive', JSON.stringify(defaultSermons));
  localStorage.setItem('prayer_hub_data_ver', DATA_VERSION);
}

// App State
let prayers = JSON.parse(localStorage.getItem('prayer_hub_prayers')) || defaultPrayers;
let testimonies = (JSON.parse(localStorage.getItem('prayer_hub_testimonies')) || defaultTestimonies)
  .filter(t => t && t.id !== 4 && !t.title?.includes('찬양을 통한 청소년 회복'));
let routineContent = JSON.parse(localStorage.getItem('prayer_hub_routine_content')) || defaultRoutineContent;
// Ensure designated song title is always cleanly displayed
if (routineContent && routineContent.step1 && (!routineContent.step1.songTitle || routineContent.step1.songTitle.includes('애수'))) {
  routineContent.step1.songId = 'here-i-am-to-worship';
  routineContent.step1.songTitle = '빛 되신 주 (Here I Am to Worship)';
}
let meetingSettings = JSON.parse(localStorage.getItem('prayer_hub_meeting_settings')) || defaultMeetingSettings;
let currentFilter = 'all';

// Sermon & Zoom Worship Archive State
let sermons = JSON.parse(localStorage.getItem('prayer_hub_sermon_archive')) || defaultSermons;
let currentSermonFilter = 'all';
let currentSermonSearchQuery = '';
let currentVideoSermon = null;
let currentDetailSermon = null;
let currentPresenterSermon = null;

// Sync Step 2 with latest defaultRoutineContent (Jan 2027 Platform Guide)
try {
  if (!routineContent.step2 || !routineContent.step2.title) {
    routineContent.step2 = { ...defaultRoutineContent.step2 };
    localStorage.setItem('prayer_hub_routine_content', JSON.stringify(routineContent));
  }

  // Sync sermons
  let sNov = sermons.find(s => s.id === 'sermon-20261101');
  if (!sNov) {
    sNov = { id: 'sermon-20261101' };
    sermons.unshift(sNov);
  }
  sNov.date = "2026-11-01T19:50:00+10:00";
  sNov.displayDate = "2026년 11월 1일 (일) 19:50 (AEST) / 18:50 (KST)";
  sNov.title = "원죄 (Original Sin) — 절대절망에 빠진 나 (창3장)";
  sNov.title_en = "Original Sin — Myself Fallen into Absolute Despair (Genesis 3)";
  sNov.scripture = "창세기 3:1-14 (Genesis 3:1-14)";
  sNov.speaker = "진행: 한옥주 / 통역: 아이리스";
  sNov.pdfUrl = "후대복음말씀_원죄.pdf";
  sNov.isFeatured = false;
  sNov.summary = `1. 모든 인간의 근본문제: 1) 하나님 떠남 2) 죄 3) 사탄
2. 그래서 찾아온 문제: 하나님과 같이 되어(뉴에이지), 선악 판단/정죄, 영안 닫힘, 수치심, 무화과 잎 치마, 두려움, 원망, 핑계
3. 인간의 현주소-절대절망: 모든게 다 안되는 상태 (칼빈-전적타락). 후대와 모든 민족에게 필연적으로 오는 문제.
📄 이번 달 5페이지 원본 PDF: 후대복음말씀_원죄.pdf`;

  let sOct = sermons.find(s => s.id === 'sermon-20261004');
  if (!sOct) {
    sOct = { id: 'sermon-20261004' };
    sermons.push(sOct);
  }
  sOct.date = "2026-10-04T19:50:00+10:00";
  sOct.displayDate = "2026년 10월 4일 (일) 19:50 (AEST) / 18:50 (KST)";
  sOct.title = "원래인간 (Original Blessing)";
  sOct.title_en = "Original Blessing";
  sOct.scripture = "창세기 1:27-28 (Genesis 1:27-28)";
  sOct.speaker = "진행: 한옥주 / 통역: 아이리스";
  sOct.pdfUrl = "Original_Blessing.pdf";
  sOct.isFeatured = false;
  sOct.video = {
    hasVideo: true,
    type: "mp4",
    url: "assets/original_me_cartoon.mp4",
    passcode: "5gZkTM",
    duration: "54초 (720p HD)",
    title: "원래인간 (Original Blessing) — 만화로 보는 말씀요약"
  };
  sOct.summary = `1. 하나님의 형상-하나님처럼 다 되는 인간(모든것이 다스려지는 인간)
지금의 우리는 나라, 민족, 사회, 가정, 부부관계, 자식, 특히 내자신도 다스려지지 않는다.
2. 하나님의 형상이 회복된 증인들: 구약-다윗 (시 23 부족함이 없다), 신약-바울 (빌 4:16)
3. 후대- 이 하나님 형상이 회복되도록 도와야한다
📄 10월 4일 1페이지 원본 PDF: Original Blessing.pdf`;

  localStorage.setItem('prayer_hub_sermon_archive', JSON.stringify(sermons));
} catch (e) {
  console.warn("forceSyncGospelData safe error:", e);
}


// Google Sheets Integration State (3인 공동 관리)
const DEFAULT_GOOGLE_SHEET_ID = '';
let googleSheetId = localStorage.getItem('prayer_hub_google_sheet_id') || DEFAULT_GOOGLE_SHEET_ID;

// Compute upcoming First Sunday of the month in Queensland (AEST, UTC+10) at 19:50 (한국 18:50)
function getFirstSundayOfMonthString(year, monthIndex) {
  const d = new Date(Date.UTC(year, monthIndex, 1));
  while (d.getUTCDay() !== 0) {
    d.setUTCDate(d.getUTCDate() + 1);
  }
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}T19:50:00+10:00`;
}

function getNextMeetingDateString() {
  const nowMs = Date.now();
  const now = new Date();
  // 1) Check this month's First Sunday at 19:50+10:00 (allow 2-hour grace window during live meeting)
  const thisMonthCandidate = getFirstSundayOfMonthString(now.getUTCFullYear(), now.getUTCMonth());
  const thisMonthMs = new Date(thisMonthCandidate).getTime();
  if (nowMs <= thisMonthMs + 2 * 60 * 60 * 1000) {
    return thisMonthCandidate;
  }
  // 2) Otherwise roll over to next month's First Sunday at 19:50+10:00
  const nextMonthDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  return getFirstSundayOfMonthString(nextMonthDate.getUTCFullYear(), nextMonthDate.getUTCMonth());
}

// Automatically advance meetingSettings.meetingDate if the saved meeting time has already finished (> 2 hours past)
function ensureUpcomingMeetingDate() {
  if (!meetingSettings || !meetingSettings.meetingDate) {
    meetingSettings = Object.assign({}, defaultMeetingSettings, { meetingDate: getNextMeetingDateString() });
    localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(meetingSettings));
    return;
  }
  const targetMs = new Date(meetingSettings.meetingDate).getTime();
  // If invalid or more than 2 hours in the past, automatically advance to next month's First Sunday 19:50 AEST
  if (isNaN(targetMs) || (Date.now() - targetMs > 2 * 60 * 60 * 1000)) {
    meetingSettings.meetingDate = getNextMeetingDateString();
    localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(meetingSettings));
  }
}
ensureUpcomingMeetingDate();

// ==========================================
// 3. Language Switcher (i18n Engine - 8 Languages)
// ==========================================
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('prayer_hub_lang', lang);
  document.body.dataset.lang = lang;
  document.documentElement.lang = lang;

  // RTL (Right-to-Left) support for Arabic (Egypt)
  if (lang === 'ar') {
    document.body.setAttribute('dir', 'rtl');
  } else {
    document.body.removeAttribute('dir');
  }

  // Sync dropdown selector
  const select = document.getElementById('globalLangSelect');
  if (select && select.value !== lang) {
    select.value = lang;
  }

  // Update static translated elements with fallback to English
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    } else if (translations['en'] && translations['en'][key]) {
      el.innerHTML = translations['en'][key];
    }
  });

  // Re-render prayers, testimonies, routine, and worship display
  renderPrayers();
  renderTestimonies();
  renderRoutineDisplay();
  renderWorshipLounge();
  updateMeetingDisplay();
  if (typeof updateKidsZoneLanguage === 'function') {
    updateKidsZoneLanguage(lang);
  }
}

// ==========================================
// 4. Live Countdown & Timezone Handling
// ==========================================
function updateMeetingDisplay() {
  const displayElem = document.getElementById('displayMeetingDate');
  const localTimeElem = document.getElementById('localTimeDisplay');
  if (!displayElem) return;

  const targetDate = new Date(meetingSettings.meetingDate);
  // 호주 퀸즈랜드 (AEST / UTC+10) - 인도자 기준 주 시간
  const optionsQLD = { month: 'long', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Australia/Brisbane' };
  // 한국 (KST / UTC+9)
  const optionsKST = { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Seoul' };
  
  const qldString = targetDate.toLocaleDateString(currentLang === 'ko' ? 'ko-KR' : 'en-US', optionsQLD);
  const kstTime = targetDate.toLocaleTimeString(currentLang === 'ko' ? 'ko-KR' : 'en-US', optionsKST);

  if (currentLang === 'ko') {
    displayElem.innerHTML = `🇦🇺 <strong>${qldString}</strong> (호주 퀸즈랜드 기준) <span style="opacity:0.85; font-size:0.92em; font-weight:normal; margin-left:0.4rem;">/ 🇰🇷 한국 ${kstTime} (KST)</span>`;
  } else {
    displayElem.innerHTML = `🇦🇺 <strong>${qldString}</strong> (Queensland Base) <span style="opacity:0.85; font-size:0.92em; font-weight:normal; margin-left:0.4rem;">/ 🇰🇷 Korea ${kstTime} (KST)</span>`;
  }

  // Local user time display
  if (localTimeElem) {
    const userLocalStr = targetDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
    localTimeElem.textContent = `${translations[currentLang].local_time_prefix}${userLocalStr}`;
  }
}

let countdownIntervalId = null;

function startCountdown() {
  const daysEl = document.getElementById('countDays');
  const hoursEl = document.getElementById('countHours');
  const minsEl = document.getElementById('countMinutes');
  const secsEl = document.getElementById('countSeconds');

  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
  }

  function tick() {
    const now = new Date().getTime();
    const target = new Date(meetingSettings.meetingDate).getTime();
    const diff = target - now;

    if (isNaN(diff)) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "00";
      return;
    }

    if (diff <= 0) {
      // 모임 시작 후 2시간까지는 LIVE 표시, 2시간 경과 후에는 자동으로 다음 달 첫 주일 모임 시간으로 전환
      if (now - target > 2 * 60 * 60 * 1000) {
        ensureUpcomingMeetingDate();
        updateMeetingDisplay();
        return;
      }
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "LIVE";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
  }

  tick();
  countdownIntervalId = setInterval(tick, 1000);
}

// Join Room Action
function joinMeetingRoom() {
  if (meetingSettings.zoomUrl) {
    window.open(meetingSettings.zoomUrl, '_blank');
  } else {
    showToast("회의 링크가 등록되지 않았습니다.", "⚠️");
  }
}

// Copy Meeting Info
function copyMeetingLink() {
  const targetDate = new Date(meetingSettings.meetingDate);
  const qldStr = targetDate.toLocaleString('en-AU', { timeZone: 'Australia/Brisbane', dateStyle: 'medium', timeStyle: 'short' });
  const kstStr = targetDate.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });
  const nyStr = targetDate.toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' });

  const text = `🕊️ [어라이즈 넥스트젠 | Arise Next-Gen] 
Global Prayer Meeting for the Next Generation (호주 퀸즈랜드 인도)
🇦🇺 호주 퀸즈랜드 (AEST / 인도자 기준): ${qldStr}
🇰🇷 한국 서울 (KST): ${kstStr}
🇺🇸 미국 동부 (뉴욕 / 보스턴 / 플로리다 EDT): ${nyStr}
Link: ${meetingSettings.zoomUrl}
${meetingSettings.meetingId}
"Arise, Shine! Praying together for the Next Generation across all nations!"`;

  navigator.clipboard.writeText(text).then(() => {
    showToast(translations[currentLang].toast_copied, "📋");
  }).catch(() => {
    // Fallback
    const dummy = document.createElement("textarea");
    document.body.appendChild(dummy);
    dummy.value = text;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    showToast(translations[currentLang].toast_copied, "📋");
  });
}

// ==========================================
// 5. Prayer Wall Management & Amen Interaction
// ==========================================
function filterPrayers(category) {
  currentFilter = category;
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-filter') === category);
  });
  document.querySelectorAll('.country-chip').forEach(chip => {
    chip.classList.toggle('active', chip.getAttribute('data-country') === 'all');
  });
  renderPrayers();
}

function filterByCountry(countryKey) {
  if (countryKey === 'all') {
    currentFilter = 'all';
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.toggle('active', tab.getAttribute('data-filter') === 'all');
    });
  } else {
    currentFilter = 'country:' + countryKey;
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
  }
  document.querySelectorAll('.country-chip').forEach(chip => {
    chip.classList.toggle('active', chip.getAttribute('data-country') === countryKey);
  });
  renderPrayers();
  if (typeof navigateToPage === 'function') {
    navigateToPage('prayer-wall');
  } else {
    const prayerWall = document.getElementById('prayer-wall');
    if (prayerWall) {
      prayerWall.scrollIntoView({ behavior: 'smooth' });
    }
  }
  if (countryKey !== 'all') {
    showToast(`${countryKey} ${translations[currentLang].prayer_badge}`, "🌍");
  }
}

// Toggle individual prayer between original and translated
function togglePrayerOriginal(id) {
  if (originalViewMap.prayers.has(id)) {
    originalViewMap.prayers.delete(id);
  } else {
    originalViewMap.prayers.add(id);
  }
  renderPrayers();
}

// Toggle individual testimony between original and translated
function toggleTestimonyOriginal(id) {
  if (originalViewMap.testimonies.has(id)) {
    originalViewMap.testimonies.delete(id);
  } else {
    originalViewMap.testimonies.add(id);
  }
  renderTestimonies();
}

function renderPrayers() {
  const grid = document.getElementById('prayerGrid');
  if (!grid) return;

  let filtered = prayers;
  if (currentFilter.startsWith('country:')) {
    const target = currentFilter.replace('country:', '').toLowerCase();
    filtered = prayers.filter(p => p.country.toLowerCase().includes(target));
  } else if (currentFilter !== 'all') {
    filtered = prayers.filter(p => p.category === currentFilter);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: rgba(255,255,255,0.03); border-radius: 16px; border: 1px dashed rgba(255,255,255,0.15);">
        <p style="font-size: 1.1rem; color: #94A3B8; margin-bottom: 1rem;">
          ${currentLang === 'ko' ? '아직 이 국가의 기도제목이 등록되지 않았습니다.' : 'No prayer requests yet for this selection.'}
        </p>
        <button class="btn btn-primary" onclick="openModal('prayerModal')">
          <span>✍️</span> ${translations[currentLang].btn_post_prayer}
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const isOriginalToggled = originalViewMap.prayers.has(item.id);
    const catLabel = getCategoryLabel(item.category);

    // Determine initial content
    let contentToDisplay = item.content;
    let isTranslated = false;

    if (currentLang !== 'ko' && !isOriginalToggled) {
      if (AriseTranslateEngine.hasCached(item.content, currentLang)) {
        contentToDisplay = AriseTranslateEngine.getCached(item.content, currentLang);
        isTranslated = true;
      } else if (item.content_en && currentLang === 'en') {
        contentToDisplay = item.content_en;
        isTranslated = true;
      }
    }

    const showToggleBtn = currentLang !== 'ko';
    const toggleBtnText = isOriginalToggled 
      ? (currentLang === 'ko' ? '번역 보기' : 'Translate') 
      : (currentLang === 'ko' ? '원문' : 'Original');

    return `
      <div class="prayer-card" id="prayer-${item.id}">
        <div class="prayer-card-header">
          <div class="prayer-author-info">
            <span class="country-flag">${getCountryFlag(item.country)}</span>
            <div>
              <div class="prayer-author-name">${escapeHtml(item.author)}</div>
              <div class="prayer-date">${item.date} • ${getCountryNameOnly(item.country)}</div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.4rem;">
            <span class="prayer-category-tag">${catLabel}</span>
          </div>
        </div>
        <p class="prayer-content ${isTranslated ? 'fade-in-content' : ''}" id="prayer-content-${item.id}">${escapeHtml(contentToDisplay)}</p>
        <div class="prayer-card-footer">
          <button type="button" class="btn-amen" onclick="handleAmenClick(event, ${item.id})">
            <span>🙏</span>
            <span>${translations[currentLang].amen_btn_label}</span>
            <strong id="amen-count-${item.id}">${item.amenCount}</strong>
          </button>
          ${showToggleBtn ? `
            <button type="button" class="btn-translate-toggle ${isOriginalToggled ? '' : 'active'}" onclick="togglePrayerOriginal(${item.id})" title="Toggle Original / Translation">
              <span>🌐</span>
              <span>${toggleBtnText}</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  // Asynchronously perform on-demand translation for items not yet translated
  if (currentLang !== 'ko') {
    filtered.forEach(item => {
      if (originalViewMap.prayers.has(item.id)) return;
      if (AriseTranslateEngine.hasCached(item.content, currentLang)) return;

      const contentElem = document.getElementById(`prayer-content-${item.id}`);
      if (!contentElem) return;

      AriseTranslateEngine.translate(item.content, currentLang).then(translatedText => {
        if (!originalViewMap.prayers.has(item.id) && contentElem) {
          contentElem.textContent = translatedText;
          contentElem.classList.add('fade-in-content');
        }
      });
    });
  }
}

function getCategoryLabel(cat) {
  if (currentLang === 'ko') {
    if (cat === 'next-gen') return '👶 후대/청소년';
    if (cat === 'missions') return '🌍 열방 선교';
    return '✝️ 전도와 제자';
  } else {
    if (cat === 'next-gen') return '👶 Next-Gen';
    if (cat === 'missions') return '🌍 Missions';
    return '✝️ Evangelism';
  }
}

function getCountryFlag(countryString) {
  const match = countryString.match(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]|🌍/);
  return match ? match[0] : '🌐';
}

function getCountryNameOnly(countryString) {
  return countryString.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]|🌍/, '').trim();
}

function handleAmenClick(e, id) {
  const prayer = prayers.find(p => p.id === id);
  if (!prayer) return;

  prayer.amenCount += 1;
  localStorage.setItem('prayer_hub_prayers', JSON.stringify(prayers));

  const countElem = document.getElementById(`amen-count-${id}`);
  if (countElem) {
    countElem.textContent = prayer.amenCount;
  }

  // Floating heart/amen particle effect
  createFloatingAmen(e);
  showToast(translations[currentLang].toast_amen_clicked, "🙏");
}

function createFloatingAmen(e) {
  const particle = document.createElement('div');
  particle.className = 'floating-amen';
  const symbols = ['🙏', '❤️', '✨', '🕊️'];
  particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

  const rect = e.currentTarget.getBoundingClientRect();
  particle.style.left = `${e.clientX || (rect.left + rect.width / 2)}px`;
  particle.style.top = `${e.clientY || rect.top}px`;

  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), 1200);
}

function handlePrayerSubmit(e) {
  e.preventDefault();
  const author = document.getElementById('prayerAuthor').value.trim();
  const country = document.getElementById('prayerCountry').value;
  const category = document.getElementById('prayerCategory').value;
  const content = document.getElementById('prayerContent').value.trim();

  if (!author || !content) return;

  const newPrayer = {
    id: Date.now(),
    author,
    country,
    category,
    content,
    content_en: content, // stored initially
    amenCount: 1,
    date: new Date().toISOString().slice(0, 10)
  };

  prayers.unshift(newPrayer);
  localStorage.setItem('prayer_hub_prayers', JSON.stringify(prayers));

  renderPrayers();
  closeModal('prayerModal');
  e.target.reset();
  showToast(translations[currentLang].toast_prayer_added, "🕊️");

  // On-demand translate to English in the background and cache
  AriseTranslateEngine.translate(content, 'en').then(enText => {
    newPrayer.content_en = enText;
    localStorage.setItem('prayer_hub_prayers', JSON.stringify(prayers));
  });
}

// ==========================================
// 6. Testimonies Feed Management
// ==========================================
function renderTestimonies() {
  const grid = document.getElementById('testimonyGrid');
  if (!grid) return;

  grid.innerHTML = testimonies.map(item => {
    const isOriginalToggled = originalViewMap.testimonies.has(item.id);

    let displayTitle = item.title;
    let displayContent = item.content;
    let isTranslated = false;

    if (currentLang !== 'ko' && !isOriginalToggled) {
      if (AriseTranslateEngine.hasCached(item.content, currentLang)) {
        displayContent = AriseTranslateEngine.getCached(item.content, currentLang);
        displayTitle = AriseTranslateEngine.getCached(item.title, currentLang);
        isTranslated = true;
      } else if (item.content_en && currentLang === 'en') {
        displayContent = item.content_en;
        displayTitle = item.title_en || item.title;
        isTranslated = true;
      }
    }

    const showToggleBtn = currentLang !== 'ko';
    const toggleBtnText = isOriginalToggled 
      ? (currentLang === 'ko' ? '번역 보기' : 'Translate') 
      : (currentLang === 'ko' ? '원문' : 'Original');

    return `
      <div class="testimony-card" id="testimony-${item.id}">
        <div class="testimony-top" style="justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <span class="country-flag">${getCountryFlag(item.country)}</span>
            <span class="prayer-author-name">${escapeHtml(item.author)}</span>
            <span class="prayer-date">(${getCountryNameOnly(item.country)}) • ${item.date}</span>
          </div>
          ${showToggleBtn ? `
            <button type="button" class="btn-translate-toggle ${isOriginalToggled ? '' : 'active'}" onclick="toggleTestimonyOriginal(${item.id})" title="Toggle Original / Translation">
              <span>🌐</span>
              <span>${toggleBtnText}</span>
            </button>
          ` : ''}
        </div>
        <h4 class="testimony-title ${isTranslated ? 'fade-in-content' : ''}" id="testimony-title-${item.id}">${escapeHtml(displayTitle)}</h4>
        <p class="testimony-quote ${isTranslated ? 'fade-in-content' : ''}" id="testimony-content-${item.id}">“${escapeHtml(displayContent)}”</p>
      </div>
    `;
  }).join('');

  // Asynchronously translate un-cached testimonies
  if (currentLang !== 'ko') {
    testimonies.forEach(item => {
      if (originalViewMap.testimonies.has(item.id)) return;
      if (AriseTranslateEngine.hasCached(item.content, currentLang)) return;

      const titleElem = document.getElementById(`testimony-title-${item.id}`);
      const contentElem = document.getElementById(`testimony-content-${item.id}`);

      Promise.all([
        AriseTranslateEngine.translate(item.title, currentLang),
        AriseTranslateEngine.translate(item.content, currentLang)
      ]).then(([transTitle, transContent]) => {
        if (!originalViewMap.testimonies.has(item.id)) {
          if (titleElem) {
            titleElem.textContent = transTitle;
            titleElem.classList.add('fade-in-content');
          }
          if (contentElem) {
            contentElem.textContent = `“${transContent}”`;
            contentElem.classList.add('fade-in-content');
          }
        }
      });
    });
  }
}

function handleTestimonySubmit(e) {
  e.preventDefault();
  const author = document.getElementById('testimonyAuthor').value.trim();
  const country = document.getElementById('testimonyCountry').value;
  const title = document.getElementById('testimonyTitle').value.trim();
  const content = document.getElementById('testimonyContent').value.trim();

  if (!author || !title || !content) return;

  const newTestimony = {
    id: Date.now(),
    author,
    country,
    title,
    title_en: title,
    content,
    content_en: content,
    date: new Date().toISOString().slice(0, 10)
  };

  testimonies.unshift(newTestimony);
  localStorage.setItem('prayer_hub_testimonies', JSON.stringify(testimonies));

  renderTestimonies();
  closeModal('testimonyModal');
  e.target.reset();
  showToast(translations[currentLang].toast_testimony_added, "🌟");

  // On-demand translate in background
  Promise.all([
    AriseTranslateEngine.translate(title, 'en'),
    AriseTranslateEngine.translate(content, 'en')
  ]).then(([enTitle, enContent]) => {
    newTestimony.title_en = enTitle;
    newTestimony.content_en = enContent;
    localStorage.setItem('prayer_hub_testimonies', JSON.stringify(testimonies));
  });
}

// ==========================================
// 6.5. Weekly Auto-Rotating Worship Lounge System (12 Global Worship Pool)
// ==========================================
const worshipSongPool = [
  {
    id: 1,
    videoId: "iJCV_2H9xD0",
    title: "Way Maker (길을 만드시는 분)",
    title_en: "Way Maker",
    artist: "Sinach / Leeland • 전 세계 대표 찬양",
    artist_en: "Sinach / Leeland • Global Worship Anthem",
    lyrics: "\"Way maker, Miracle worker, Promise keeper, Light in the darkness, my God, that is who You are.\"",
    lyrics_ko: "\"길을 만드시고 기적을 행하시며 언약을 지키시는 주, 어둠 속의 빛이 되시는 주 하나님.\""
  },
  {
    id: 2,
    videoId: "Zp6aygmvzM4",
    title: "The Blessing (주의 축복이 네게 임하길)",
    title_en: "The Blessing",
    artist: "Kari Jobe, Cody Carnes, Elevation Worship",
    artist_en: "Kari Jobe, Cody Carnes, Elevation Worship",
    lyrics: "\"The Lord bless you and keep you, make His face shine upon you and be gracious to you.\"",
    lyrics_ko: "\"여호와는 네게 복을 주시고 너를 지키시기를 원하며 그 얼굴을 네게 비추사 은혜 베푸시기를 원하노라. (민수기 6장)\""
  },
  {
    id: 3,
    videoId: "vg5qDljEw7Q",
    title: "How Great Is Our God (위대하신 주 - World Edition)",
    title_en: "How Great Is Our God (World Edition)",
    artist: "Chris Tomlin • 전 세계 다국어 찬양",
    artist_en: "Chris Tomlin • Multi-Language Edition",
    lyrics: "\"The King of Kings and Lord of Lords, how great is our God, sing with me, how great is our God.\"",
    lyrics_ko: "\"만왕의 왕, 만유의 주재, 온 땅이여 다 함께 찬양하라 우리 위대하신 하나님을.\""
  },
  {
    id: 4,
    videoId: "9sE5kEnitqE",
    title: "Goodness of God (하나님의 선하심)",
    title_en: "Goodness of God",
    artist: "CeCe Winans / Bethel Music",
    artist_en: "CeCe Winans / Bethel Music",
    lyrics: "\"All my life You have been faithful, and all my life You have been so, so good.\"",
    lyrics_ko: "\"내 평생 살아온 모든 순간 주님은 신실하셨고, 내 모든 삶 속에 주님의 선하심이 가득했습니다.\""
  },
  {
    id: 5,
    videoId: "XtwIT8JjddM",
    title: "10,000 Reasons (Bless the Lord)",
    title_en: "10,000 Reasons (Bless the Lord)",
    artist: "Matt Redman • 그래미 어워드 수상 찬양",
    artist_en: "Matt Redman • Grammy Award Winning Worship",
    lyrics: "\"Bless the Lord, O my soul, O my soul, worship His holy name. Sing like never before.\"",
    lyrics_ko: "\"내 영혼아 여호와를 송축하라 내 속에 있는 것들아 다 그의 거룩한 이름을 송축하라. (시편 103편)\""
  },
  {
    id: 6,
    videoId: "1m_sWJQm2fs",
    title: "Oceans (Where Feet May Fail - 오션스)",
    title_en: "Oceans (Where Feet May Fail)",
    artist: "Hillsong UNITED",
    artist_en: "Hillsong UNITED",
    lyrics: "\"Spirit lead me where my trust is without borders, let me walk upon the waters wherever You would call me.\"",
    lyrics_ko: "\"성령이여 나를 이끄소서, 한계 없는 믿음으로 주님이 부르시는 깊은 바다 위를 걷게 하소서.\""
  },
  {
    id: 7,
    videoId: "6xx0d3R2LoU",
    title: "Reckless Love (끝없는 사랑)",
    title_en: "Reckless Love",
    artist: "Cory Asbury / Bethel Music",
    artist_en: "Cory Asbury / Bethel Music",
    lyrics: "\"Oh, the overwhelming, never-ending, reckless love of God. It chases me down, fights 'til I'm found.\"",
    lyrics_ko: "\"비교할 수 없고 끝이 없는 하나님의 놀라운 사랑, 아흔아홉 마리 양을 두고 날 찾으러 오신 주님.\""
  },
  {
    id: 8,
    videoId: "nQWFzMvCfLE",
    title: "What A Beautiful Name (아름다운 그 이름)",
    title_en: "What A Beautiful Name",
    artist: "Hillsong Worship",
    artist_en: "Hillsong Worship",
    lyrics: "\"What a beautiful Name it is, the Name of Jesus Christ my King. Nothing compares to this.\"",
    lyrics_ko: "\"얼마나 아름다운 이름인가, 나의 왕 예수 그리스도의 이름! 세상 그 어떤 것도 비할 수 없네.\""
  },
  {
    id: 9,
    videoId: "Of5IcFWiEpg",
    title: "King of Kings (만왕의 왕)",
    title_en: "King of Kings",
    artist: "Hillsong Worship",
    artist_en: "Hillsong Worship",
    lyrics: "\"Praise the Father, praise the Son, praise the Spirit, three in one. God of glory, majesty, praise forever to the King of Kings.\"",
    lyrics_ko: "\"성부 성자 성령 삼위일체 하나님께 찬양, 영광과 위엄의 하나님, 만왕의 왕께 영원한 찬양을 드리세.\""
  },
  {
    id: 10,
    videoId: "u-1fwZtKJSM",
    title: "Living Hope (산 소망 되신 주)",
    title_en: "Living Hope",
    artist: "Phil Wickham",
    artist_en: "Phil Wickham",
    lyrics: "\"Hallelujah, praise the One who set me free! Hallelujah, death has lost its grip on me! Jesus Christ, my living hope.\"",
    lyrics_ko: "\"할렐루야, 나를 자유케 하신 주를 찬양해! 사망 권세를 깨뜨리시고 산 소망 되신 예수 그리스도!\""
  },
  {
    id: 11,
    videoId: "QZW4_8_zCBE",
    title: "Build My Life (내 삶을 드리네)",
    title_en: "Build My Life",
    artist: "Pat Barrett / Housefires",
    artist_en: "Pat Barrett / Housefires",
    lyrics: "\"I will build my life upon Your love, it is a firm foundation. I will put my trust in You alone.\"",
    lyrics_ko: "\"견고한 반석 되신 주님의 사랑 위에 내 삶을 세우리니, 오직 주님만을 의지하리라.\""
  },
  {
    id: 12,
    videoId: "SlEEgMWwxhc",
    title: "Holy Forever (영원히 거룩하신 주)",
    title_en: "Holy Forever",
    artist: "Chris Tomlin / CeCe Winans",
    artist_en: "Chris Tomlin / CeCe Winans",
    lyrics: "\"A thousand generations falling down in worship to sing the song of ages to the Lamb. Holy, holy forever.\"",
    lyrics_ko: "\"천 대에 이르는 열방이 엎드려 어린양 예수께 영원의 찬양을 노래하네. 영원토록 거룩 거룩하신 주.\""
  }
];

// Calculate ISO week number of the year
function getCurrentWeekNumber() {
  const now = new Date();
  const date = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
}

// ==========================================
// 6.5. Worship Lounge System (Library & Weekly Selection)
// ==========================================
let currentWorshipFilter = 'weekly';

function filterWorshipLounge(category) {
  currentWorshipFilter = category;

  const btnWeekly = document.getElementById('filterBtnWeekly');
  const btnAll = document.getElementById('filterBtnAll');
  const btnHymn = document.getElementById('filterBtnHymn');
  const btnGlobal = document.getElementById('filterBtnGlobal');
  const btnConfession = document.getElementById('filterBtnConfession');

  [btnWeekly, btnAll, btnHymn, btnGlobal, btnConfession].forEach(b => {
    if (b) b.classList.remove('active');
  });

  if (category === 'weekly' && btnWeekly) btnWeekly.classList.add('active');
  else if (category === 'all' && btnAll) btnAll.classList.add('active');
  else if (category === 'hymn' && btnHymn) btnHymn.classList.add('active');
  else if (category === 'global' && btnGlobal) btnGlobal.classList.add('active');
  else if (category === 'confession' && btnConfession) btnConfession.classList.add('active');

  if (typeof window.stopAllMediaExcept === 'function') {
    window.stopAllMediaExcept(null);
  }

  renderWorshipLounge();
}
window.filterWorshipLounge = filterWorshipLounge;

// Render weekly or filtered worship songs
function renderWorshipLounge() {
  if (typeof window.stopAllMediaExcept === 'function') {
    window.stopAllMediaExcept(null);
  }

  const grid = document.getElementById('worshipGrid');
  const badgeText = document.getElementById('worshipWeekText');
  if (!grid) return;

  const isKorean = currentLang === 'ko';
  const currentYear = new Date().getFullYear();
  const weekNum = getCurrentWeekNumber();
  const currentMonth = new Date().getMonth() + 1;
  const monthWeek = Math.min(5, Math.ceil(new Date().getDate() / 7));

  // Determine pool of songs: from worshipStudioState or PRESET_PRAISE_SONGS
  let pool = [];
  if (typeof worshipStudioState !== 'undefined' && worshipStudioState.allSongs && worshipStudioState.allSongs.length > 0) {
    pool = worshipStudioState.allSongs;
  } else if (typeof PRESET_PRAISE_SONGS !== 'undefined' && PRESET_PRAISE_SONGS.length > 0) {
    pool = PRESET_PRAISE_SONGS;
  }

  // Update badge text based on filter
  if (badgeText) {
    if (currentWorshipFilter === 'weekly') {
      badgeText.innerHTML = isKorean
        ? `📅 이번 주 추천 찬양 (${currentYear}년 ${currentMonth}월 ${monthWeek}주차) • Weekly Featured Praise`
        : `📅 Weekly Featured Worship (Week ${weekNum}, ${currentYear}) • Auto-Rotates`;
    } else if (currentWorshipFilter === 'all') {
      badgeText.innerHTML = isKorean
        ? `🎶 전체 찬양 보관함 (${pool.length}곡 라이브러리) • Complete Praise Library`
        : `🎶 Complete Praise Library (${pool.length} Songs) • Browse & Worship`;
    } else if (currentWorshipFilter === 'hymn') {
      badgeText.innerHTML = isKorean
        ? `✝️ 클래식 찬송가 컬렉션 • Classic Hymns Collection`
        : `✝️ Classic Hymns Collection • Timeless Grace`;
    } else if (currentWorshipFilter === 'global') {
      badgeText.innerHTML = isKorean
        ? `🌍 글로벌 다민족 찬양 • Global Multi-Language Worship`
        : `🌍 Global Multi-Language Worship • Sung Across Nations`;
    } else if (currentWorshipFilter === 'confession') {
      badgeText.innerHTML = isKorean
        ? `🕊️ 은혜와 믿음의 결단 찬양 • Grace & Surrender Worship`
        : `🕊️ Grace & Surrender Worship • Deep Reflection`;
    }
  }

  // Filter songs
  let displaySongs = [];
  if (currentWorshipFilter === 'weekly') {
    const total = pool.length;
    if (total > 0) {
      const startIndex = (weekNum * 3) % total;
      displaySongs = [
        pool[startIndex % total],
        pool[(startIndex + 1) % total],
        pool[(startIndex + 2) % total]
      ];
      // Highlight current meeting song in weekly if available, fallback to here-i-am-to-worship
      const targetMeetingSongId = (typeof routineContent !== 'undefined' && routineContent.step1?.songId) 
        ? routineContent.step1.songId 
        : 'here-i-am-to-worship';
      const meetingPraise = pool.find(s => s.id === targetMeetingSongId) || pool.find(s => s.id === 'here-i-am-to-worship');
      if (meetingPraise) {
        if (!displaySongs.some(s => s.id === meetingPraise.id)) {
          displaySongs[0] = meetingPraise;
        } else if (displaySongs[0].id !== meetingPraise.id) {
          displaySongs = [meetingPraise, ...displaySongs.filter(s => s.id !== meetingPraise.id)];
        }
      }
    }
  } else if (currentWorshipFilter === 'all') {
    displaySongs = [...pool];
  } else {
    displaySongs = pool.filter(s => s.category === currentWorshipFilter);
  }

  // Fallback if pool was empty
  if (displaySongs.length === 0 && typeof worshipSongPool !== 'undefined') {
    displaySongs = worshipSongPool.slice(0, 3).map(old => ({
      id: `legacy-${old.id}`,
      titleKo: old.title,
      titleEn: old.title_en,
      artist: old.artist,
      category: 'global',
      videoId: old.videoId,
      lines: [{ start: 0, end: 10, kr: old.lyrics_ko, en: old.lyrics }]
    }));
  }

  // Current meeting praise title and id check
  const currentMeetingSongTitle = (typeof routineContent !== 'undefined' && routineContent.step1?.songTitle) || '';
  const currentMeetingSongId = (typeof routineContent !== 'undefined' && routineContent.step1?.songId) || '';
  const normStr = str => (str || '').toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
  const cleanMeetingTitle = normStr(currentMeetingSongTitle);

  grid.innerHTML = displaySongs.map((song, idx) => {
    let isCurrentMeeting = false;
    if (currentMeetingSongId && song.id === currentMeetingSongId) {
      isCurrentMeeting = true;
    } else if (cleanMeetingTitle) {
      if (song.id === 'jesus-we-enthrone-you' && (cleanMeetingTitle.includes('예수우리왕') || cleanMeetingTitle.includes('애수우리왕') || cleanMeetingTitle.includes('enthrone'))) {
        isCurrentMeeting = true;
      } else if (song.id === 'as-the-deer' && (cleanMeetingTitle.includes('목마른사슴') || cleanMeetingTitle.includes('asthedeer'))) {
        isCurrentMeeting = true;
      } else if (song.id === 'amazing-grace' && (cleanMeetingTitle.includes('나같은죄인') || cleanMeetingTitle.includes('amazinggrace') || cleanMeetingTitle.includes('305'))) {
        isCurrentMeeting = true;
      } else {
        const cKo = normStr(song.titleKo);
        const cEn = normStr(song.titleEn);
        if ((cKo && (cleanMeetingTitle.includes(cKo) || cKo.includes(cleanMeetingTitle))) ||
            (cEn && (cleanMeetingTitle.includes(cEn) || cEn.includes(cleanMeetingTitle)))) {
          isCurrentMeeting = true;
        }
      }
    }

    let catLabel = isKorean ? '찬양' : 'Worship';
    if (song.category === 'hymn') catLabel = isKorean ? '✝️ 클래식 찬송가' : '✝️ Classic Hymn';
    else if (song.category === 'global') catLabel = isKorean ? '🌍 글로벌 찬양' : '🌍 Global Praise';
    else if (song.category === 'confession') catLabel = isKorean ? '🕊️ 은혜와 결단' : '🕊️ Grace & Faith';
    else if (currentWorshipFilter === 'weekly') catLabel = isKorean ? `⭐ 이번 주 추천 #${idx + 1}` : `⭐ Weekly #${idx + 1}`;

    // Snippet
    let snippetKr = '';
    let snippetEn = '';
    if (song.lines && song.lines.length > 1) {
      const chorusLine = song.lines.find(l => l.kr && l.kr.includes('[후렴]')) || song.lines[1];
      snippetKr = chorusLine.kr || '';
      snippetEn = chorusLine.en || '';
    } else {
      snippetKr = song.titleKo;
      snippetEn = song.titleEn;
    }

    // Video preview markup
    let previewHtml = '';
    if (song.videoUrl) {
      previewHtml = `
        <video 
          poster="${song.bgImage || 'assets/worship_bg.jpg'}" 
          controls 
          preload="metadata" 
          style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;">
          <source src="${song.videoUrl}" type="video/mp4">
        </video>
      `;
    } else if (song.audioUrl) {
      previewHtml = `
        <div class="worship-card-audio-preview" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.75)), url('${song.bgImage || 'assets/worship_bg.jpg'}'); background-size: cover; background-position: center; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1rem;">
          <button type="button" class="btn btn-primary btn-sm" onclick="openWorshipStudio('${song.id}', true)" style="box-shadow: 0 4px 15px rgba(56, 189, 248, 0.4); font-weight: 700; display: flex; align-items: center; gap: 0.4rem; padding: 0.5rem 1rem; border-radius: 9999px; margin-bottom: 0.6rem;">
            <span>▶️</span> <span>${(translations[currentLang] && translations[currentLang].worship_btn_watch_subtitles) || '🎬 한/영 자막 감상'}</span>
          </button>
          <audio controls preload="none" style="width: 90%; height: 32px; opacity: 0.9;" src="${song.audioUrl}"></audio>
        </div>
      `;
    } else if (song.videoId) {
      previewHtml = `
        <iframe 
          src="https://www.youtube.com/embed/${song.videoId}?enablejsapi=1" 
          title="${escapeHtml(song.titleKo)}" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerpolicy="no-referrer-when-downgrade" 
          allowfullscreen 
          loading="lazy">
        </iframe>
      `;
    } else {
      previewHtml = `
        <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: #1e293b; display:flex; align-items:center; justify-content:center; color:#94a3b8; font-size: 0.9rem;">
          🎵 음원 전용 찬양
        </div>
      `;
    }

    const t = translations[currentLang] || translations['en'] || {};
    const watchStudioBtnLabel = t.worship_btn_watch_subtitles || (isKorean ? '🎬 한/영 자막 감상 (Bilingual Subtitles)' : '🎬 Watch Subtitles (한/영 자막)');
    const assignMeetingBtnLabel = t.worship_btn_assign_meeting || (isKorean ? '📌 모임 찬양 지정 (Set as Meeting Praise)' : '📌 Set as Meeting Praise');
    const meetingSelectedBadge = isKorean ? '📌 이번 모임 찬양 (Current Meeting Praise)' : '📌 Current Meeting Praise';

    return `
      <div class="worship-card ${isCurrentMeeting ? 'is-meeting-selected' : ''}" id="worshipCard_${song.id}">
        <div class="worship-video-preview">
          ${previewHtml}
        </div>
        <div class="worship-info">
          <div class="worship-card-top-tags" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
            <span class="worship-tag">${catLabel}</span>
            ${isCurrentMeeting ? `<span class="badge-meeting-song">${meetingSelectedBadge}</span>` : ''}
          </div>
          <h4 class="worship-title">
            <span class="worship-title-en">${escapeHtml(song.titleEn)}</span>
            <span class="worship-title-divider">/</span>
            <span class="worship-title-ko">${escapeHtml(song.titleKo)}</span>
          </h4>
          <p class="worship-meta" style="margin-bottom: 0.7rem; font-size: 0.88rem;">${escapeHtml(song.artist || '')}</p>
          <div class="worship-lyrics-snippet">
            <p class="snippet-line snippet-en">"${escapeHtml(snippetEn)}"</p>
            <p class="snippet-line snippet-kr">${escapeHtml(snippetKr)}</p>
          </div>

          <div class="worship-card-actions">
            <div class="worship-card-btns">
              <button type="button" class="btn btn-primary btn-sm" onclick="openWorshipStudio('${song.id}', true)" title="한/영 자막 플레이어 및 줌 화면 공유">
                ${watchStudioBtnLabel}
              </button>
              <button type="button" class="btn btn-outline btn-sm btn-assign-meeting" onclick="setCurrentMeetingSong('${song.id}')" title="이 찬양을 30분 기도모임의 1단계 찬양으로 설정합니다">
                ${assignMeetingBtnLabel}
              </button>
            </div>
            <div style="display: flex; gap: 0.45rem; flex-wrap: wrap; margin-top: 0.4rem;">
              ${song.videoUrl ? `
                <a href="${song.videoUrl}" download="${escapeHtml((song.titleKo || song.titleEn).replace(/[^a-zA-Z0-9가-힣_-]/g, '_'))}.mp4" class="btn-routine-link" style="flex: 1; text-align: center; font-size: 0.82rem; padding: 0.42rem 0.5rem; display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem;">
                  📥 영상(MP4) 다운로드
                </a>
              ` : ''}
              ${song.audioUrl ? `
                <a href="${song.audioUrl}" download="${escapeHtml((song.titleKo || song.titleEn).replace(/[^a-zA-Z0-9가-힣_-]/g, '_'))}.mp3" class="btn-routine-link" style="flex: 1; text-align: center; font-size: 0.82rem; padding: 0.42rem 0.5rem; display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; border-color: rgba(52, 211, 153, 0.45); color: #34d399;">
                  🎵 음원(MP3) 다운로드
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // 라운지 카드 미리보기 미디어 단일 재생 코디네이터: 하나가 재생되면 다른 모든 미디어 일시정지
  grid.querySelectorAll('video, audio').forEach(mediaEl => {
    mediaEl.addEventListener('play', () => {
      if (typeof window.stopAllMediaExcept === 'function') {
        window.stopAllMediaExcept(mediaEl);
      }
    });
  });
}
window.renderWorshipLounge = renderWorshipLounge;


// ==========================================
// 7. Settings Modal Handling & Zoom Auto-Parser
// ==========================================
function extractZoomDetails(input) {
  if (!input) return { url: '', id: '', pw: '' };
  const str = input.trim();

  // 1. URL 추출 (https://...zoom.us/... 또는 http://...)
  let url = '';
  const urlMatch = str.match(/https?:\/\/[^\s"'<>]+/i);
  if (urlMatch) {
    url = urlMatch[0];
  } else if (/^[a-zA-Z0-9.-]*zoom\.us\/[^\s]+/i.test(str)) {
    url = 'https://' + str.replace(/^\/+/, '');
  } else if (/^https?:\/\//i.test(str)) {
    url = str;
  }

  // 2. 회의 ID 추출 (예: 회의 ID: 888 1234 5678 또는 Meeting ID: 888 1234 5678)
  let id = '';
  const idMatch = str.match(/(?:회의\s*ID|Meeting\s*ID)[:：\s]+([0-9\s-]{9,15})/i);
  if (idMatch) {
    id = idMatch[1].trim();
  }

  // 3. 암호 추출 (예: 암호: 7777 또는 Passcode: 7777 / 비밀번호: 7777)
  let pw = '';
  const pwMatch = str.match(/(?:암호|비밀번호|Passcode|Password|PW)[:：\s]+([a-zA-Z0-9!@#$%^&*]+)/i);
  if (pwMatch) {
    pw = pwMatch[1].trim();
  }

  return { url, id, pw };
}

async function handleSettingsSubmit(e) {
  e.preventDefault();

  const pinInput = document.getElementById('settingsAdminPin');
  const pin = pinInput ? pinInput.value.trim() : '';

  if (!pin) {
    showToast("3인 관리자 비밀번호를 입력해 주세요! 🔑", "⚠️");
    if (pinInput) pinInput.focus();
    return;
  }

  const dateVal = document.getElementById('settingsDateTime').value;
  const rawZoom = document.getElementById('settingsZoomUrl').value.trim();
  let idVal = document.getElementById('settingsMeetingId').value.trim();

  // 줌 링크 / 초대장 자동 정제 및 분리
  const extracted = extractZoomDetails(rawZoom);
  const zoomVal = extracted.url || rawZoom;

  // 만약 회의 ID/암호가 비어있고 줌 초대장에서 ID나 PW가 감지되었다면 자동 세팅
  if (!idVal && (extracted.id || extracted.pw)) {
    idVal = [extracted.id ? `ID: ${extracted.id}` : '', extracted.pw ? `PW: ${extracted.pw}` : ''].filter(Boolean).join(' / ');
  }

  let newMeetingDate = meetingSettings.meetingDate;
  // 호주 퀸즈랜드(AEST / UTC+10) 기준 오프셋을 붙여 저장
  if (dateVal) {
    newMeetingDate = (dateVal.includes('+') || dateVal.includes('Z'))
      ? dateVal
      : `${dateVal}:00+10:00`;
  }

  const newMeetingSettings = {
    meetingDate: newMeetingDate,
    zoomUrl: zoomVal || meetingSettings.zoomUrl,
    meetingId: idVal || meetingSettings.meetingId
  };

  const submitBtn = document.getElementById('btnSettingsSubmit');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ 전 세계 저장 중...';
  }

  try {
    const res = await fetch('/api/routine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin, meetingSettings: newMeetingSettings })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      if (res.status === 401) {
        showToast("⚠️ 관리자 비밀번호가 일치하지 않습니다. 4자리 암호를 다시 확인해 주세요.", "❌");
        if (pinInput) {
          pinInput.focus();
          pinInput.select();
        }
        return;
      }
      throw new Error(data.error || `서버 오류 (${res.status})`);
    }

    // Success! Update local state and display
    meetingSettings = data.meetingSettings || newMeetingSettings;
    localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(meetingSettings));
    updateMeetingDisplay();
    startCountdown();
    closeModal('settingsModal');
    showToast("기도모임 일정 및 링크가 전 세계 성도들에게 즉시 반영되었습니다! ✨", "🎉");

  } catch (err) {
    console.warn("Settings serverless API fallback to local mode:", err.message);

    if (pin === '7777') {
      meetingSettings = newMeetingSettings;
      localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(meetingSettings));
      updateMeetingDisplay();
      startCountdown();
      closeModal('settingsModal');
      showToast("기도모임 일정이 저장되었습니다! ✨", "⚙️");
    } else {
      showToast("저장 실패: 올바른 4자리 관리자 암호를 입력해 주세요. ⚠️", "❌");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = '💾 전 세계 성도들에게 즉시 반영 및 저장';
    }
  }

  // 구글 스프레드시트 설정 저장 및 동기화 처리
  const sheetInputEl = document.getElementById('settingsGoogleSheetId');
  if (sheetInputEl) {
    const rawSheetVal = sheetInputEl.value.trim();
    const newSheetId = extractSheetId(rawSheetVal);
    const prevSheetId = googleSheetId;
    googleSheetId = newSheetId;
    localStorage.setItem('prayer_hub_google_sheet_id', googleSheetId);

    if (googleSheetId && googleSheetId !== prevSheetId) {
      syncRoutineFromGoogleSheet(googleSheetId, true);
    } else {
      updateSheetSyncUI();
    }
  }
}

// ==========================================
// 7.2. Google Sheets 3-Admin Sync & Parser
// ==========================================
function extractSheetId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) return match[1];
  if (/^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) return trimmed;
  return trimmed;
}

function parseRoutineFromRows(rows) {
  const parsed = {
    step1: {},
    step2: {},
    step3: {},
    step4: {},
    meetingSettings: {}
  };

  rows.forEach(([rawKey, rawVal]) => {
    if (!rawKey || !rawVal) return;
    const key = String(rawKey).trim().toLowerCase().replace(/\s+/g, '');
    const val = String(rawVal).trim();

    // Step 1: Praise
    if (key.includes('1단계') || key.includes('찬양') || key.includes('step1') || key.includes('praise')) {
      if (key.includes('링크') || key.includes('link') || key.includes('유튜브') || key.includes('youtube')) {
        parsed.step1.link = val;
      } else if (key.includes('제목') || key.includes('곡명') || key.includes('title') || key.includes('song')) {
        parsed.step1.songTitle = val;
      } else if (key.includes('안내') || key.includes('내용') || key.includes('가사') || key.includes('desc') || key.includes('content')) {
        parsed.step1.content = val;
      }
    }
    // Step 2: Gospel Message
    else if (key.includes('2단계') || key.includes('말씀') || key.includes('메시지') || key.includes('step2') || key.includes('message')) {
      if (key.includes('성경') || key.includes('본문') || key.includes('구절') || key.includes('scripture')) {
        parsed.step2.scripture = val;
      } else if (key.includes('제목') || key.includes('title')) {
        parsed.step2.title = val;
      } else if (key.includes('내용') || key.includes('요약') || key.includes('설교') || key.includes('content') || key.includes('desc')) {
        parsed.step2.content = val;
      }
    }
    // Step 3: Intercessory Prayer
    else if (key.includes('3단계') || key.includes('기도') || key.includes('step3') || key.includes('prayer')) {
      if (key.includes('제목') || key.includes('주제') || key.includes('title') || key.includes('topic')) {
        parsed.step3.title = val;
      } else if (key.includes('내용') || key.includes('기도제목') || key.includes('content') || key.includes('desc')) {
        parsed.step3.content = val;
      }
    }
    // Step 4: Closing & Blessing
    else if (key.includes('4단계') || key.includes('간증') || key.includes('축도') || key.includes('마무리') || key.includes('step4') || key.includes('closing')) {
      if (key.includes('담당') || key.includes('인도') || key.includes('제목') || key.includes('speaker') || key.includes('title')) {
        parsed.step4.speaker = val;
      } else if (key.includes('내용') || key.includes('축복') || key.includes('content') || key.includes('desc')) {
        parsed.step4.content = val;
      }
    }
    // Optional: Meeting Settings
    else if (key.includes('모임일시') || key.includes('일시') || key.includes('meetingdate')) {
      parsed.meetingSettings.meetingDate = val;
    } else if (key.includes('줌링크') || key.includes('zoomurl') || key.includes('회의링크')) {
      const extracted = extractZoomDetails(val);
      parsed.meetingSettings.zoomUrl = extracted.url || val;
      if (!parsed.meetingSettings.meetingId && (extracted.id || extracted.pw)) {
        parsed.meetingSettings.meetingId = [extracted.id ? `ID: ${extracted.id}` : '', extracted.pw ? `PW: ${extracted.pw}` : ''].filter(Boolean).join(' / ');
      }
    } else if (key.includes('줌id') || key.includes('회의id') || key.includes('meetingid') || key.includes('비밀번호')) {
      parsed.meetingSettings.meetingId = val;
    }
  });

  return parsed;
}

async function syncRoutineFromGoogleSheet(sheetInput, isUserAction = false) {
  const targetId = extractSheetId(sheetInput || googleSheetId);
  if (!targetId) return { success: false, count: 0 };

  const url = `https://docs.google.com/spreadsheets/d/${targetId}/gviz/tq?tqx=out:json&tq=&headers=0`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`구글 서버 응답 오류 (${response.status})`);
    }
    const text = await response.text();
    const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\s*\(([\s\S]+)\);?/);
    if (!jsonMatch || !jsonMatch[1]) {
      throw new Error("구글 시트 응답 형식이 올바르지 않습니다. '링크가 있는 모든 사용자에게 뷰어' 공유를 확인해 주세요.");
    }

    const data = JSON.parse(jsonMatch[1]);
    if (data.status !== 'ok') {
      throw new Error(data.errors?.[0]?.detailed_message || data.errors?.[0]?.message || "구글 시트 조회 실패");
    }

    const rows = [];
    if (data.table && Array.isArray(data.table.rows)) {
      for (const r of data.table.rows) {
        if (!r || !Array.isArray(r.c)) continue;
        const col0 = r.c[0] ? (r.c[0].f || r.c[0].v || '') : '';
        const col1 = r.c[1] ? (r.c[1].f || r.c[1].v || '') : '';
        if (col0 || col1) {
          rows.push([String(col0).trim(), String(col1).trim()]);
        }
      }
    }

    if (rows.length === 0) {
      throw new Error("구글 시트에 읽어올 수 있는 행 데이터가 없습니다.");
    }

    const parsed = parseRoutineFromRows(rows);

    // Merge Routine Content
    if (parsed.step1.songTitle || parsed.step1.content || parsed.step2.title || parsed.step3.title || parsed.step4.speaker) {
      routineContent = {
        step1: {
          songTitle: parsed.step1.songTitle || routineContent.step1?.songTitle || defaultRoutineContent.step1.songTitle,
          link: parsed.step1.link !== undefined ? parsed.step1.link : (routineContent.step1?.link || defaultRoutineContent.step1.link),
          content: parsed.step1.content !== undefined ? parsed.step1.content : (routineContent.step1?.content || defaultRoutineContent.step1.content)
        },
        step2: {
          scripture: parsed.step2.scripture || routineContent.step2?.scripture || defaultRoutineContent.step2.scripture,
          title: parsed.step2.title || routineContent.step2?.title || defaultRoutineContent.step2.title,
          content: parsed.step2.content !== undefined ? parsed.step2.content : (routineContent.step2?.content || defaultRoutineContent.step2.content)
        },
        step3: {
          title: parsed.step3.title || routineContent.step3?.title || defaultRoutineContent.step3.title,
          content: parsed.step3.content !== undefined ? parsed.step3.content : (routineContent.step3?.content || defaultRoutineContent.step3.content)
        },
        step4: {
          speaker: parsed.step4.speaker || routineContent.step4?.speaker || defaultRoutineContent.step4.speaker,
          content: parsed.step4.content !== undefined ? parsed.step4.content : (routineContent.step4?.content || defaultRoutineContent.step4.content)
        }
      };
      localStorage.setItem('prayer_hub_routine_content', JSON.stringify(routineContent));
      renderRoutineDisplay();
    }

    // Merge Meeting Settings if present
    if (parsed.meetingSettings && (parsed.meetingSettings.meetingDate || parsed.meetingSettings.zoomUrl || parsed.meetingSettings.meetingId)) {
      if (parsed.meetingSettings.meetingDate) meetingSettings.meetingDate = parsed.meetingSettings.meetingDate;
      if (parsed.meetingSettings.zoomUrl) meetingSettings.zoomUrl = parsed.meetingSettings.zoomUrl;
      if (parsed.meetingSettings.meetingId) meetingSettings.meetingId = parsed.meetingSettings.meetingId;
      localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(meetingSettings));
      updateMeetingDisplay();
      startCountdown();
    }

    googleSheetId = targetId;
    localStorage.setItem('prayer_hub_google_sheet_id', googleSheetId);
    updateSheetSyncUI();

    if (isUserAction) {
      showToast(translations[currentLang]?.toast_sheet_synced || "구글 스프레드시트의 최신 내용이 동기화되었습니다! 📊", "📊");
    }

    return { success: true, count: rows.length };
  } catch (err) {
    if (isUserAction) {
      showToast(translations[currentLang]?.toast_sheet_sync_failed || "구글 시트 동기화 실패: 공유 권한을 확인해 주세요.", "⚠️");
    }
    throw err;
  }
}

async function testGoogleSheetSync() {
  const inputEl = document.getElementById('settingsGoogleSheetId');
  const statusMsg = document.getElementById('sheetSyncStatusMsg');
  const testBtn = document.getElementById('btnTestSheetSync');

  const rawVal = inputEl ? inputEl.value.trim() : '';
  const parsedId = extractSheetId(rawVal);

  if (!parsedId) {
    if (statusMsg) {
      statusMsg.style.display = 'block';
      statusMsg.className = 'sheet-status-msg error';
      statusMsg.textContent = '⚠️ 구글 시트 링크(URL) 또는 시트 ID를 먼저 입력해 주세요.';
    }
    return;
  }

  if (testBtn) {
    testBtn.disabled = true;
    testBtn.textContent = '⏳ 동기화 테스트 중...';
  }
  if (statusMsg) {
    statusMsg.style.display = 'block';
    statusMsg.className = 'sheet-status-msg';
    statusMsg.textContent = '🔄 구글 스프레드시트와 통신하는 중...';
  }

  try {
    const result = await syncRoutineFromGoogleSheet(parsedId, false);
    if (statusMsg) {
      statusMsg.className = 'sheet-status-msg success';
      statusMsg.innerHTML = `✅ 성공! 구글 시트에서 <b>${result.count}개 행 데이터</b>를 정상적으로 읽어왔습니다. 아래 [설정 저장]을 누르시면 적용됩니다.`;
    }
    showToast("구글 시트 데이터가 정상적으로 확인되었습니다! ✨", "📊");
  } catch (err) {
    if (statusMsg) {
      statusMsg.className = 'sheet-status-msg error';
      statusMsg.innerHTML = `❌ 연결 실패: ${escapeHtml(err.message)}<br><small style="color: var(--text-muted); display: block; margin-top: 0.3rem;">💡 구글 시트 우측 상단 <b>[공유]</b>에서 일반 액세스를 <b>'링크가 있는 모든 사용자에게 뷰어'</b>로 설정해 주세요.</small>`;
    }
  } finally {
    if (testBtn) {
      testBtn.disabled = false;
      testBtn.textContent = '🔄 즉시 연결 테스트 & 동기화';
    }
  }
}

function updateSheetSyncUI() {
  const badge = document.getElementById('routineSheetSyncBadge');
  const directBtn = document.getElementById('btnRoutineSheetDirect');

  if (googleSheetId) {
    if (badge) badge.style.display = 'inline-flex';
    if (directBtn) {
      directBtn.style.display = 'inline-flex';
      directBtn.href = `https://docs.google.com/spreadsheets/d/${googleSheetId}/edit`;
    }
  } else {
    if (badge) badge.style.display = 'none';
    if (directBtn) directBtn.style.display = 'none';
  }
}

function openSheetTemplateGuide() {
  openModal('sheetTemplateModal');
}

function copySheetTemplateTsv() {
  const tsv = [
    "구분 항목\t입력 내용 (3명의 담당자가 작성하는 칸)",
    "1단계_찬양제목\t나 같은 죄인 살리신 (Amazing Grace)",
    "1단계_유튜브링크\thttps://www.youtube.com/watch?v=4-IlkTVvqKk",
    "1단계_찬양안내\t전 세계 성도들과 열방의 후대가 한목소리로 고백하는 대표 찬양 (피아워십 F.I.A 완곡).",
    "2단계_성경본문\t창세기 1:27-28 (Genesis 1:27-28)",
    "2단계_말씀제목\t다스리고 정복하라 (Rule & Subdue)",
    "2단계_말씀요약\t27. 하나님이 자기 형상 곧 하나님의 형상대로 사람을 창조하시되 남자와 여자를 창조하시고\n28. 하나님이 그들에게 복을 주시며 하나님이 그들에게 이르시되 생육하고 번성하여 땅에 충만하라, 땅을 정복하라\n\n📌 5분 메시지 요약: 복음으로 세상을 살리고 다스리는 언약의 후대",
    "3단계_기도제목\t함께 기도합시다 (Let Us Pray Together)",
    "3단계_기도내용\t🕊️ [1. 나를 위한 기도]\n“내가 제일 중요하다”\n• 나의 복음이 되기를\n• 성경에 나타난 능력의 그리스도를 누리기를\n• Up & Down 되지 않는 항상이 되기를\n\n🌍 [2. 모든 민족을 위한 기도]\n• 모든 민족이 그리스도 앞에 무릎 꿇도록\n• 모인 나라들과 세계 모든 나라를 위하여\n• 전쟁 속 고통받는 사람들을 위하여\n\n🌱 [3. 후대를 위한 기도]\n• 후대가 복음을 알고 복음이 참된 축복임을 알도록\n• 학업과 삶이 열방을 살리는 준비가 되도록",
    "4단계_담당자\t진행: 한옥주 (Host: Christine HAN) / 통역: 아이리스 (Interpreter: Iris)",
    "4단계_마무리내용\t• 진행: 한옥주 | 통역: 아이리스\n• 광고: 개인/부부/가족 및 충성된 자와 함께하는 기도모임\n• 주기도문 폐회",
    "모임일시\t2026-10-04T20:00:00+10:00",
    "줌링크\thttps://zoom.us/j/88812345678",
    "줌ID_비번\tZoom ID: 888 1234 5678 | Passcode: 7777"
  ].join("\n");

  const successMsg = "구글 시트용 양식이 복사되었습니다! 새 구글 시트 A1 셀에 Ctrl+V 하세요. 📋";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(tsv).then(() => {
      showToast(successMsg, "📋");
    }).catch(() => {
      fallbackCopy(tsv, successMsg);
    });
  } else {
    fallbackCopy(tsv, successMsg);
  }

  function fallbackCopy(text, msg) {
    const dummy = document.createElement("textarea");
    document.body.appendChild(dummy);
    dummy.value = text;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    showToast(msg, "📋");
  }
}

// ==========================================
// 7.5. Routine 4-Step Interactive Display & Management
// ==========================================
function toggleRoutineOriginal() {
  originalViewMap.routine = !originalViewMap.routine;
  renderRoutineDisplay();
}

function renderRoutineDisplay() {
  if (!routineContent) return;

  const isOriginal = originalViewMap.routine;
  const targetLang = isOriginal ? 'ko' : currentLang;

  // Update header translation controls
  const badge = document.getElementById('routineTranslateBadge');
  const toggleBtn = document.getElementById('btnToggleRoutineOriginal');
  const toggleBtnText = document.getElementById('btnRoutineOriginalText');

  if (badge) {
    if (currentLang !== 'ko' && !isOriginal) {
      badge.style.display = 'inline-flex';
      badge.textContent = `🌐 실시간 번역됨 (${currentLang.toUpperCase()})`;
    } else {
      badge.style.display = 'none';
    }
  }

  if (toggleBtn) {
    if (currentLang !== 'ko') {
      toggleBtn.style.display = 'inline-flex';
      if (toggleBtnText) {
        const t = translations[currentLang] || translations['en'] || {};
        toggleBtnText.textContent = isOriginal 
          ? (t.btn_translation_view || 'View Translation') 
          : (t.btn_original_view || 'View Original');
      }
    } else {
      toggleBtn.style.display = 'none';
    }
  }

  // Render routine data to DOM
  const applyRoutineToDom = (data, isTranslated = false) => {
    // Step 1: Praise (~5 min)
    const routineSub1 = document.getElementById('routineSub1');
    const detailSongTitle = document.getElementById('detailSongTitle');
    const detailSongContent = document.getElementById('detailSongContent');
    const detailSongLinkArea = document.getElementById('detailSongLinkArea');
    const btnPlayMeetingSongStudio = document.getElementById('btnPlayMeetingSongStudio');

    const songTitleText = data.step1?.songTitle || '빛 되신 주 (Here I Am to Worship)';
    if (routineSub1) routineSub1.textContent = songTitleText;
    if (detailSongTitle) detailSongTitle.textContent = songTitleText;
    if (btnPlayMeetingSongStudio) {
      btnPlayMeetingSongStudio.innerHTML = `▶️ Play ${escapeHtml(songTitleText)} (Bilingual Subtitles)`;
    }
    // Sync Step 1 direct MP4/MP3 download buttons with the designated song
    const btnDlMp4 = document.getElementById('btnDownloadStep1Mp4');
    const btnDlMp3 = document.getElementById('btnDownloadStep1Mp3');
    if ((btnDlMp4 || btnDlMp3) && typeof PRESET_PRAISE_SONGS !== 'undefined') {
      const sId = data.step1?.songId || routineContent?.step1?.songId || 'here-i-am-to-worship';
      const matchedSong = PRESET_PRAISE_SONGS.find(s => s.id === sId || (songTitleText && s.titleKo && songTitleText.includes(s.titleKo.split(' ')[0]))) || PRESET_PRAISE_SONGS.find(s => s.id === 'here-i-am-to-worship');
      if (matchedSong) {
        const safeName = (matchedSong.titleKo || '찬양').replace(/[^a-zA-Z0-9가-힣_-]/g, '_');
        const dlVideoUrl = matchedSong.downloadVideoUrl || matchedSong.videoUrl;
        if (btnDlMp4 && dlVideoUrl) {
          btnDlMp4.href = dlVideoUrl;
          btnDlMp4.setAttribute('download', `${safeName}_한영자막_영상.mp4`);
          btnDlMp4.style.display = 'inline-flex';
        }
        if (btnDlMp3 && matchedSong.audioUrl) {
          btnDlMp3.href = matchedSong.audioUrl;
          btnDlMp3.setAttribute('download', `${safeName}_음원.mp3`);
          btnDlMp3.style.display = 'inline-flex';
        }
      }
    }
    if (detailSongContent) {
      detailSongContent.innerHTML = escapeHtml(data.step1?.content || '').replace(/\n/g, '<br>');
      if (isTranslated) detailSongContent.classList.add('fade-in-content');
    }
    if (detailSongLinkArea) {
      const activeLink = data.step1?.link || routineContent.step1?.link;
      if (activeLink) {
        detailSongLinkArea.innerHTML = `
          <a href="${escapeHtml(activeLink)}" target="_blank" rel="noopener noreferrer" class="detail-yt-btn">
            ▶ Watch on YouTube (유튜브 찬양 영상 함께 듣기)
          </a>
        `;
      } else {
        detailSongLinkArea.innerHTML = '';
      }
    }

    // Step 2: Gospel Message (5 min)
    const routineSub2 = document.getElementById('routineSub2');
    const detailMessageTitle = document.getElementById('detailMessageTitle');
    const detailMessageContent = document.getElementById('detailMessageContent');

    if (routineSub2) {
      routineSub2.textContent = data.step2?.scripture || '창세기 1:27-28';
    }
    if (detailMessageTitle) {
      const scripturePart = data.step2?.scripture ? `[${escapeHtml(data.step2.scripture)}] ` : '';
      const titlePart = escapeHtml(data.step2?.title || '');
      detailMessageTitle.textContent = `${scripturePart}${titlePart}`;
    }
    if (detailMessageContent) {
      detailMessageContent.innerHTML = escapeHtml(data.step2?.content || '').replace(/\n/g, '<br>');
      if (isTranslated) detailMessageContent.classList.add('fade-in-content');
    }

    // Step 3: Intercessory Prayer (15 min)
    const routineSub3 = document.getElementById('routineSub3');
    const detailPrayerTitle = document.getElementById('detailPrayerTitle');
    const detailPrayerContent = document.getElementById('detailPrayerContent');

    if (routineSub3) {
      routineSub3.textContent = data.step3?.title || '나 자신 · 모든 민족 · 후대';
    }
    if (detailPrayerTitle) {
      detailPrayerTitle.textContent = data.step3?.title || '함께 기도합시다 (Let Us Pray Together)';
    }
    if (detailPrayerContent) {
      detailPrayerContent.innerHTML = escapeHtml(data.step3?.content || '').replace(/\n/g, '<br>');
      if (isTranslated) detailPrayerContent.classList.add('fade-in-content');
    }

    // Step 4: Closing & Blessing (5 min)
    const routineSub4 = document.getElementById('routineSub4');
    const detailClosingTitle = document.getElementById('detailClosingTitle');
    const detailClosingContent = document.getElementById('detailClosingContent');

    if (routineSub4) {
      routineSub4.textContent = data.step4?.speaker || '진행: 한옥주 (Host: Christine HAN) / 통역: 아이리스 (Interpreter: Iris)';
    }
    if (detailClosingTitle) {
      detailClosingTitle.textContent = data.step4?.speaker || '진행: 한옥주 (Host: Christine HAN) / 통역: 아이리스 (Interpreter: Iris)';
    }
    if (detailClosingContent) {
      detailClosingContent.innerHTML = escapeHtml(data.step4?.content || '').replace(/\n/g, '<br>');
      if (isTranslated) detailClosingContent.classList.add('fade-in-content');
    }
  };

  // 1. Initial render (fast sync)
  applyRoutineToDom(routineContent, false);

  // 2. Asynchronous on-demand translation if foreign language
  if (targetLang !== 'ko') {
    if (badge) {
      badge.classList.add('loading');
      badge.textContent = `🌐 번역 중 (${targetLang.toUpperCase()})...`;
    }

    AriseTranslateEngine.translateRoutine(routineContent, targetLang).then(translatedData => {
      if (!originalViewMap.routine && currentLang === targetLang) {
        applyRoutineToDom(translatedData, true);
        if (badge) {
          badge.classList.remove('loading');
          badge.textContent = `🌐 실시간 번역됨 (${targetLang.toUpperCase()})`;
        }
      }
    });
  }
}

function toggleRoutineDetail(stepNum) {
  const detailBox = document.getElementById(`routineDetail${stepNum}`);
  const btn = detailBox ? detailBox.previousElementSibling : null;
  if (!detailBox) return;

  const isOpen = detailBox.classList.contains('open');
  if (isOpen) {
    detailBox.classList.remove('open');
    if (btn) btn.classList.remove('open');
  } else {
    detailBox.classList.add('open');
    if (btn) btn.classList.add('open');
  }
}

function openRoutineModal() {
  const pinInput = document.getElementById('routineAdminPin');
  if (pinInput) pinInput.value = '';

  const s1Song = document.getElementById('editStep1Song');
  const s1Link = document.getElementById('editStep1Link');
  const s1Desc = document.getElementById('editStep1Desc');

  const s2Scripture = document.getElementById('editStep2Scripture');
  const s2Title = document.getElementById('editStep2Title');
  const s2Content = document.getElementById('editStep2Content');

  const s3Title = document.getElementById('editStep3Title');
  const s3Content = document.getElementById('editStep3Content');

  const s4Speaker = document.getElementById('editStep4Speaker');
  const s4Content = document.getElementById('editStep4Content');

  if (s1Song) s1Song.value = routineContent.step1?.songTitle || '';
  if (s1Link) s1Link.value = routineContent.step1?.link || '';
  if (s1Desc) s1Desc.value = routineContent.step1?.content || '';

  if (s2Scripture) s2Scripture.value = routineContent.step2?.scripture || '';
  if (s2Title) s2Title.value = routineContent.step2?.title || '';
  if (s2Content) s2Content.value = routineContent.step2?.content || '';

  if (s3Title) s3Title.value = routineContent.step3?.title || '';
  if (s3Content) s3Content.value = routineContent.step3?.content || '';

  if (s4Speaker) s4Speaker.value = routineContent.step4?.speaker || '';
  if (s4Content) s4Content.value = routineContent.step4?.content || '';

  openModal('routineModal');
}

async function handleRoutineSubmit(e) {
  e.preventDefault();

  const pinInput = document.getElementById('routineAdminPin');
  const pin = pinInput ? pinInput.value.trim() : '';

  if (!pin) {
    showToast("3인 관리자 비밀번호를 입력해 주세요! 🔑", "⚠️");
    if (pinInput) pinInput.focus();
    return;
  }

  const newRoutineData = {
    step1: {
      songTitle: document.getElementById('editStep1Song')?.value.trim() || '',
      link: document.getElementById('editStep1Link')?.value.trim() || '',
      content: document.getElementById('editStep1Desc')?.value.trim() || ''
    },
    step2: {
      scripture: document.getElementById('editStep2Scripture')?.value.trim() || '',
      title: document.getElementById('editStep2Title')?.value.trim() || '',
      content: document.getElementById('editStep2Content')?.value.trim() || ''
    },
    step3: {
      title: document.getElementById('editStep3Title')?.value.trim() || '',
      content: document.getElementById('editStep3Content')?.value.trim() || ''
    },
    step4: {
      speaker: document.getElementById('editStep4Speaker')?.value.trim() || '',
      content: document.getElementById('editStep4Content')?.value.trim() || ''
    }
  };

  const submitBtn = document.getElementById('btnRoutineSubmit');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ 전 세계 저장 중...';
  }

  try {
    const res = await fetch('/api/routine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin, routine: newRoutineData })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      if (res.status === 401) {
        showToast("⚠️ 관리자 비밀번호가 일치하지 않습니다. 4자리 암호를 다시 확인해 주세요.", "❌");
        if (pinInput) {
          pinInput.focus();
          pinInput.select();
        }
        return;
      }
      throw new Error(data.error || `서버 오류 (${res.status})`);
    }

    // Success! Update local state and display
    routineContent = data.routine || newRoutineData;
    localStorage.setItem('prayer_hub_routine_content', JSON.stringify(routineContent));
    renderRoutineDisplay();
    closeModal('routineModal');
    showToast("30분 기도모임 순서가 전 세계 성도들에게 즉시 반영되었습니다! ✨", "🎉");

  } catch (err) {
    console.warn("Serverless API fallback to local/offline mode:", err.message);

    // Local / Offline fallback (기본 관리자 암호 7777 일치 시 허용)
    if (pin === '7777') {
      routineContent = newRoutineData;
      localStorage.setItem('prayer_hub_routine_content', JSON.stringify(routineContent));
      renderRoutineDisplay();
      closeModal('routineModal');
      showToast("30분 기도모임 순서가 저장되었습니다! ✨", "📋");
    } else {
      showToast("저장 실패: 올바른 4자리 관리자 암호를 입력해 주세요. ⚠️", "❌");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = '💾 전 세계 성도들에게 즉시 반영 및 저장';
    }
  }
}

// ==========================================
// 8. Modals, Mobile Menu & Toast Helpers
// ==========================================
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Populate settings inputs if opening settings
    if (id === 'settingsModal') {
      ensureUpcomingMeetingDate();
      const pinInput = document.getElementById('settingsAdminPin');
      if (pinInput) pinInput.value = '';

      const dtInput = document.getElementById('settingsDateTime');
      const zoomInput = document.getElementById('settingsZoomUrl');
      const idInput = document.getElementById('settingsMeetingId');
      if (dtInput) {
        try {
          const d = new Date(meetingSettings.meetingDate);
          // 항상 호주 퀸즈랜드(Australia/Brisbane) 시간대 기준으로 YYYY-MM-DDTHH:mm 값을 추출하여 인풋에 세팅
          const formatter = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Australia/Brisbane',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          });
          const parts = formatter.formatToParts(d);
          const getPart = type => parts.find(p => p.type === type)?.value;
          const year = getPart('year');
          const month = getPart('month');
          const day = getPart('day');
          const hours = getPart('hour') === '24' ? '00' : getPart('hour');
          const mins = getPart('minute');
          dtInput.value = `${year}-${month}-${day}T${hours}:${mins}`;
        } catch (err) {
          dtInput.value = meetingSettings.meetingDate.slice(0, 16);
        }
      }
      if (zoomInput) zoomInput.value = meetingSettings.zoomUrl;
      if (idInput) idInput.value = meetingSettings.meetingId;

      const sheetInput = document.getElementById('settingsGoogleSheetId');
      if (sheetInput) {
        sheetInput.value = googleSheetId ? `https://docs.google.com/spreadsheets/d/${googleSheetId}/edit` : '';
      }
      const statusMsg = document.getElementById('sheetSyncStatusMsg');
      if (statusMsg) statusMsg.style.display = 'none';
    }
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function openZoomGuideModal() {
  openModal('zoomGuideModal');
}
window.openZoomGuideModal = openZoomGuideModal;

function closeModalOnBackdrop(e, id) {
  if (e.target.id === id) {
    closeModal(id);
  }
}

function toggleMobileMenu() {
  const menu = document.getElementById('navMenu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

// Close mobile menu when clicking nav-link
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link')) {
    const menu = document.getElementById('navMenu');
    if (menu) menu.classList.remove('open');
  }
});

function showToast(message, icon = "✨") {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span> <span>${escapeHtml(message)}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==========================================
// 8.5. Official Prayer Guide 16:9 PPT Slide Presentation, PPTX Export & Clipboard Copy
// ==========================================
let currentPrayerSlide = 1;
const TOTAL_PRAYER_PPT_SLIDES = 8;

const PRAYER_PPT_SLIDES_DATA = [
  {
    type: 'overview3',
    tabTitle: '📊 1. 메시지기도 한눈에 (가로 3단)',
    stepBadge: 'OVERVIEW 1 / 2 : 1. MESSAGE PRAYER AT A GLANCE (가로 3단 한눈에 보기)',
    mainTitle: '🕊️ 1. 메시지 기도 — 나, 후대, 모든 민족 (Myself, the Next Generation, and All Nations)',
    columns: [
      {
        accent: '#38bdf8',
        titleKo: '1. 원래만드신 내가 회복되게 해 주세요.',
        titleEn: '1. Please Restore Me to the Person You Originally Created Me to Be.',
        pairs: [
          { ko: '1) 하나님을 닮은 나', en: '1) Me, created in the image of God.' },
          { ko: '2) 안 되는게 없던 나', en: '2) Me, for whom nothing was impossible.' },
          { ko: '3) 모든것이 만족되던 나', en: '3) Me, who was satisfied with everything.' },
          { ko: '4) 모든것이 다스려지던 나', en: '4) Me, who had dominion over everything.' }
        ]
      },
      {
        accent: '#f59e0b',
        titleKo: '2. 원죄-절대 절망의 우리의 상태를 당연하게 인정하므로 복음 말고 살길없는 나를 발견하게 해 주세요.',
        titleEn: '2. Original Sin – Please Help Me Naturally Accept my State of Absolute Despair and Discover That I Have No Way to Live Except Through the Gospel.',
        pairs: [
          { ko: '1) 모든것이 안되는 나', en: '1) Me, for whom nothing works out.' },
          { ko: '2) 문제속에 살수 밖에 없는 나', en: '2) Me, who cannot help but live surrounded by problems.' },
          { ko: '3) 영적문제, 우상문제, 정신문제, 육신문제, 내세문제, 후대문제', en: '3) Spiritual problems, idolatry problems, mental problems, physical problems, problems concerning the afterlife, and problems of the next generation.' }
        ]
      },
      {
        accent: '#34d399',
        titleKo: '3. 절대절망을 깨뜨리신 유일한 길-여인의 후손',
        titleEn: '3. The Only Way That Destroyed Absolute Despair – The Offspring of the Woman',
        pairs: [
          { ko: '1) 그 누구도 아담의 후손으로는 하나님 만나게 할수 없어요', en: '1) No descendant of Adam can ever bring anyone to God.' },
          { ko: '2) 그리스도만이 하나님 만나고 죄와 저주 사탄에서 빠져나오는 길입니다.', en: '2) Christ alone is the way to meet God and escape from sin, curses, and Satan.' },
          { ko: '3) 이 그리스도 능력이 내 삶에 나타나게 하옵소서', en: '3) May the power of this Christ be manifested in my life.' }
        ]
      }
    ]
  },
  {
    type: 'overview3',
    tabTitle: '📊 2~4. 중보기도 한눈에 (가로 3단)',
    stepBadge: 'OVERVIEW 2 / 2 : 2~4. INTERCESSORY PRAYERS AT A GLANCE (가로 3단 한눈에 보기)',
    mainTitle: '🙏 2~4. 집중 중보기도 — 나 · 모든 민족 · 후대 (Myself · All Nations · Next Generation)',
    columns: [
      {
        accent: '#38bdf8',
        titleKo: '2. 나를 위한 기도 — “내가 제일 중요하다”',
        titleEn: '2. Prayer for Myself — “I must begin with myself.”',
        pairs: [
          { ko: '• 복음이 나의 복음이 되기를', en: '• May the Gospel become real and evident in my life.' },
          { ko: '• 무기력하게 느껴지는 그리스도가 아니라, 실제로 역사하시고 살아 계시는 능력의 그리스도를 누리기를', en: '• May I experience Christ not as powerless, but as the living, powerful Christ revealed in Scripture.' },
          { ko: '• Up & Down에 흔들리지 않고 다니엘처럼 항상이 되기를', en: '• May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.' }
        ]
      },
      {
        accent: '#f59e0b',
        titleKo: '3. 모든 민족을 위한 기도',
        titleEn: '3. Prayer for All Nations',
        pairs: [
          { ko: '• 모든 민족이 그리스도 앞에 무릎 꿇도록', en: '• May all nations bow before Christ.' },
          { ko: '• 이곳에 모인 나라들과 세계 모든 나라를 위하여', en: '• For the nations represented here and for every nation of the world.' },
          { ko: '• 전쟁 속에서 고통받는 나라들과 사람들을 위하여', en: '• For countries and people suffering in the midst of war.' }
        ]
      },
      {
        accent: '#34d399',
        titleKo: '4. 후대를 위한 기도',
        titleEn: '4. Prayer for the Next Generation',
        pairs: [
          { ko: '• 후대가 복음을 알도록', en: '• May the next generation know the Gospel.' },
          { ko: '• 복음이 정말 좋은 것임을 알도록', en: '• May they discover that the Gospel is truly good news.' },
          { ko: '• 인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록', en: '• May they know that whatever happens in life, they are secure when they are in Christ.' },
          { ko: '• 학업과 모든 일이 모든 민족을 살리는 준비임을 알도록', en: '• May they see their studies and every part of life as preparation to serve and save all nations.' }
        ]
      }
    ]
  },
  {
    tabTitle: '1-1. 원래만드신 나',
    stepBadge: 'STEP 3 : 1. MESSAGE PRAYER (PART 1 / 3)',
    mainTitle: '🕊️ 1. 메시지 기도 — 나, 후대, 모든 민족 (Myself, the Next Generation, and All Nations)',
    labelKo: '1. 원래만드신 나 회복',
    labelEn: '1. Restore the Original Me',
    headingKo: '1. 원래만드신 내가 회복되게 해 주세요.',
    headingEn: '1. Please Restore Me to the Person You Originally Created Me to Be.',
    itemsKo: [
      '1) 하나님을 닮은 나',
      '2) 안 되는게 없던 나',
      '3) 모든것이 만족되던 나',
      '4) 모든것이 다스려지던 나'
    ],
    itemsEn: [
      '1) Me, created in the image of God.',
      '2) Me, for whom nothing was impossible.',
      '3) Me, who was satisfied with everything.',
      '4) Me, who had dominion over everything.'
    ]
  },
  {
    tabTitle: '1-2. 원죄·절대절망',
    stepBadge: 'STEP 3 : 1. MESSAGE PRAYER (PART 2 / 3)',
    mainTitle: '🕊️ 1. 메시지 기도 — 나, 후대, 모든 민족 (Myself, the Next Generation, and All Nations)',
    labelKo: '2. 원죄 · 절대절망 인정과 오직 복음',
    labelEn: '2. Original Sin & Only the Gospel',
    headingKo: '2. 원죄-절대 절망의 우리의 상태를 당연하게 인정하므로 복음 말고 살길없는 나를 발견하게 해 주세요.',
    headingEn: '2. Original Sin – Please Help Me Naturally Accept my State of Absolute Despair and Discover That I Have No Way to Live Except Through the Gospel.',
    itemsKo: [
      '1) 모든것이 안되는 나',
      '2) 문제속에 살수 밖에 없는 나',
      '3) 영적문제, 우상문제, 정신문제, 육신문제, 내세문제, 후대문제'
    ],
    itemsEn: [
      '1) Me, for whom nothing works out.',
      '2) Me, who cannot help but live surrounded by problems.',
      '3) Spiritual problems, idolatry problems, mental problems, physical problems, problems concerning the afterlife, and problems of the next generation.'
    ]
  },
  {
    tabTitle: '1-3. 여인의 후손',
    stepBadge: 'STEP 3 : 1. MESSAGE PRAYER (PART 3 / 3)',
    mainTitle: '🕊️ 1. 메시지 기도 — 나, 후대, 모든 민족 (Myself, the Next Generation, and All Nations)',
    labelKo: '3. 여인의 후손 (창 3:15)',
    labelEn: '3. The Offspring of the Woman',
    headingKo: '3. 절대절망을 깨뜨리신 유일한 길-여인의 후손',
    headingEn: '3. The Only Way That Destroyed Absolute Despair – The Offspring of the Woman',
    itemsKo: [
      '1) 그 누구도 아담의 후손으로는 하나님 만나게 할수 없어요',
      '2) 그리스도만이 하나님 만나고 죄와 저주 사탄에서 빠져나오는 길입니다.',
      '3) 이 그리스도 능력이 내 삶에 나타나게 하옵소서'
    ],
    itemsEn: [
      '1) No descendant of Adam can ever bring anyone to God.',
      '2) Christ alone is the way to meet God and escape from sin, curses, and Satan.',
      '3) May the power of this Christ be manifested in my life.'
    ]
  },
  {
    tabTitle: '2. 나를 위한 기도',
    stepBadge: 'STEP 3 : 2. PRAYER FOR MYSELF',
    mainTitle: '🙏 2. 나를 위한 기도 (2. Prayer for Myself)',
    labelKo: '나를 위한 기도',
    labelEn: 'Prayer for Myself',
    headingKo: '“내가 제일 중요하다”',
    headingEn: '“I must begin with myself.”',
    itemsKo: [
      '• 복음이 나의 복음이 되기를',
      '• 무기력하게 느껴지는 그리스도가 아니라, 실제로 역사하시고 살아 계시는 능력의 그리스도를 누리기를',
      '• Up & Down에 흔들리지 않고 다니엘처럼 항상이 되기를'
    ],
    itemsEn: [
      '• May the Gospel become real and evident in my life.',
      '• May I experience Christ not as powerless, but as the living, powerful Christ revealed in Scripture.',
      '• May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.'
    ]
  },
  {
    tabTitle: '3. 모든 민족 기도',
    stepBadge: 'STEP 3 : 3. PRAYER FOR ALL NATIONS',
    mainTitle: '🌍 3. 모든 민족을 위한 기도 (3. Prayer for All Nations)',
    labelKo: '열방과 세계 현장',
    labelEn: 'Global Mission Fields',
    headingKo: '모든 민족과 세계 현장을 위한 중보기도',
    headingEn: 'Intercession for All Nations & the World',
    itemsKo: [
      '• 모든 민족이 그리스도 앞에 무릎 꿇도록',
      '• 이곳에 모인 나라들과 세계 모든 나라를 위하여',
      '• 전쟁 속에서 고통받는 나라들과 사람들을 위하여'
    ],
    itemsEn: [
      '• May all nations bow before Christ.',
      '• For the nations represented here and for every nation of the world.',
      '• For countries and people suffering in the midst of war.'
    ]
  },
  {
    tabTitle: '4. 후대를 위한 기도',
    stepBadge: 'STEP 3 : 4. PRAYER FOR THE NEXT GENERATION',
    mainTitle: '🌱 4. 후대를 위한 기도 (4. Prayer for the Next Generation)',
    labelKo: '다음 세대와 미래',
    labelEn: 'Next Generation & Future',
    headingKo: '언약의 후대들을 살리는 중보기도',
    headingEn: 'Intercession for the Next Generation of Faith',
    itemsKo: [
      '• 후대가 복음을 알도록',
      '• 복음이 정말 좋은 것임을 알도록',
      '• 인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록',
      '• 학업과 모든 일이 모든 민족을 살리는 준비임을 알도록'
    ],
    itemsEn: [
      '• May the next generation know the Gospel.',
      '• May they discover that the Gospel is truly good news.',
      '• May they know that whatever happens in life, they are secure when they are in Christ.',
      '• May they see their studies and every part of life as preparation to serve and save all nations.'
    ]
  }
];

function openPrayerGuideModal() {
  openModal('prayerGuideModal');
  setPrayerSlide(currentPrayerSlide || 1);
}
window.openPrayerGuideModal = openPrayerGuideModal;

function closePrayerPresentationModal() {
  closeModal('prayerGuideModal');
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  const fsIcon = document.getElementById('prayerPptFullscreenIcon');
  if (fsIcon) fsIcon.textContent = '🖥️';
}
window.closePrayerPresentationModal = closePrayerPresentationModal;

function togglePrayerFullscreen() {
  const container = document.getElementById('prayerPptContainer');
  const fsIcon = document.getElementById('prayerPptFullscreenIcon');
  if (!document.fullscreenElement) {
    if (container && container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else if (container && container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen();
    }
    if (fsIcon) fsIcon.textContent = '🗗';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    if (fsIcon) fsIcon.textContent = '🖥️';
  }
}
window.togglePrayerFullscreen = togglePrayerFullscreen;

function buildPrayerSlideHtml(s) {
  if (s.type === 'overview3') {
    return `
      <div class="ppt-slide-header" style="margin-bottom: 0.75rem;">
        <div class="ppt-slide-step-badge">${escapeHtml(s.stepBadge)}</div>
        <h2 class="ppt-slide-main-title" style="font-size: 1.55rem;">${escapeHtml(s.mainTitle)}</h2>
      </div>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.95rem; flex: 1; min-height: 0; align-items: stretch;">
        ${s.columns.map(col => `
          <div style="background: rgba(15, 23, 42, 0.88); border: 1.5px solid ${col.accent}55; border-top: 4px solid ${col.accent}; border-radius: 14px; padding: 1rem 1.05rem; display: flex; flex-direction: column; gap: 0.55rem; overflow-y: auto;">
            <div style="padding-bottom: 0.55rem; border-bottom: 1px dashed rgba(255,255,255,0.15);">
              <div style="font-size: 0.98rem; font-weight: 800; color: #ffffff; line-height: 1.42; font-style: normal; margin-bottom: 0.28rem;">
                ${escapeHtml(col.titleKo)}
              </div>
              <div style="font-size: 0.98rem; font-weight: 800; color: ${col.accent}; line-height: 1.42; font-style: normal;">
                ${escapeHtml(col.titleEn)}
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              ${col.pairs.map(p => `
                <div style="padding: 0.48rem 0.65rem; background: rgba(30, 41, 59, 0.72); border-left: 3px solid ${col.accent}; border-radius: 8px;">
                  <div style="font-size: 0.9rem; font-weight: 800; color: #f8fafc; line-height: 1.42; font-style: normal; margin-bottom: 0.18rem;">
                    ${escapeHtml(p.ko)}
                  </div>
                  <div style="font-size: 0.9rem; font-weight: 800; color: #93c5fd; line-height: 1.42; font-style: normal;">
                    ${escapeHtml(p.en)}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  return `
    <div class="ppt-slide-header" style="margin-bottom: 0.85rem;">
      <div class="ppt-slide-step-badge">${escapeHtml(s.stepBadge)}</div>
      <h2 class="ppt-slide-main-title" style="font-size: 1.65rem;">${escapeHtml(s.mainTitle)}</h2>
    </div>
    <div class="ppt-scripture-grid" style="flex: 1; gap: 1.15rem; min-height: 0;">
      <div class="ppt-scripture-box" style="padding: 1.2rem 1.4rem; overflow-y: auto;">
        <div class="ppt-box-header" style="margin-bottom: 0.8rem;">
          <span class="ppt-box-lang">🇰🇷 한국어 기도문 (Korean)</span>
          <span class="ppt-box-label">${escapeHtml(s.labelKo)}</span>
        </div>
        <div style="font-size: 1.15rem; font-weight: 800; color: #fde047; line-height: 1.5; margin-bottom: 0.85rem; padding: 0.6rem 0.85rem; background: rgba(253, 224, 71, 0.1); border-left: 4px solid #fde047; border-radius: 8px; font-style: normal;">
          ${escapeHtml(s.headingKo)}
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.65rem;">
          ${s.itemsKo.map(item => `
            <div style="font-size: 1.08rem; font-weight: 800; color: #ffffff; line-height: 1.55; padding: 0.6rem 0.85rem; background: rgba(30, 41, 59, 0.75); border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); font-style: normal;">
              ${escapeHtml(item)}
            </div>
          `).join('')}
        </div>
      </div>
      <div class="ppt-scripture-box" style="padding: 1.2rem 1.4rem; overflow-y: auto;">
        <div class="ppt-box-header" style="margin-bottom: 0.8rem;">
          <span class="ppt-box-lang">🇺🇸 English Prayer (1:1 Size &amp; Bold)</span>
          <span class="ppt-box-label">${escapeHtml(s.labelEn)}</span>
        </div>
        <div style="font-size: 1.15rem; font-weight: 800; color: #38bdf8; line-height: 1.5; margin-bottom: 0.85rem; padding: 0.6rem 0.85rem; background: rgba(56, 189, 248, 0.12); border-left: 4px solid #38bdf8; border-radius: 8px; font-style: normal;">
          ${escapeHtml(s.headingEn)}
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.65rem;">
          ${s.itemsEn.map(item => `
            <div style="font-size: 1.08rem; font-weight: 800; color: #7dd3fc; line-height: 1.55; padding: 0.6rem 0.85rem; background: rgba(30, 41, 59, 0.75); border-radius: 10px; border: 1px solid rgba(56, 189, 248, 0.25); font-style: normal;">
              ${escapeHtml(item)}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function setPrayerSlide(slideNum) {
  currentPrayerSlide = Math.max(1, Math.min(TOTAL_PRAYER_PPT_SLIDES, slideNum));
  const slideContent = document.getElementById('prayerPptSlideContent');
  const inlineContent = document.getElementById('inlinePrayerSlideContent');
  const counter = document.getElementById('prayerPptSlideCounter');
  const inlineCounter = document.getElementById('inlinePrayerSlideCounter');
  const prevBtn = document.getElementById('btnPrevSlide');
  const nextBtn = document.getElementById('btnNextSlide');
  const indicators = document.getElementById('slideIndicators');
  const inlineTabs = document.getElementById('inlinePrayerSlideTabs');

  if (counter) counter.textContent = `${currentPrayerSlide} / ${TOTAL_PRAYER_PPT_SLIDES}`;
  if (inlineCounter) inlineCounter.textContent = `${currentPrayerSlide} / ${TOTAL_PRAYER_PPT_SLIDES}`;
  if (prevBtn) prevBtn.disabled = (currentPrayerSlide === 1);
  if (nextBtn) nextBtn.disabled = (currentPrayerSlide === TOTAL_PRAYER_PPT_SLIDES);

  if (indicators) {
    let dotsHtml = '';
    for (let i = 1; i <= TOTAL_PRAYER_PPT_SLIDES; i++) {
      dotsHtml += `<div class="ppt-dot ${i === currentPrayerSlide ? 'active' : ''}" onclick="setPrayerSlide(${i})" title="${escapeHtml(PRAYER_PPT_SLIDES_DATA[i - 1].tabTitle || ('슬라이드 ' + i))}"></div>`;
    }
    indicators.innerHTML = dotsHtml;
  }

  if (inlineTabs) {
    inlineTabs.innerHTML = PRAYER_PPT_SLIDES_DATA.map((item, idx) => {
      const num = idx + 1;
      const isActive = num === currentPrayerSlide;
      return `<button type="button" onclick="setPrayerSlide(${num})" style="padding: 0.34rem 0.68rem; border-radius: 8px; font-size: 0.8rem; font-weight: 800; cursor: pointer; transition: all 0.18s; border: 1px solid ${isActive ? '#38bdf8' : 'rgba(255,255,255,0.14)'}; background: ${isActive ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.7)'}; color: ${isActive ? '#38bdf8' : '#cbd5e1'};">${escapeHtml(item.tabTitle || ('슬라이드 ' + num))}</button>`;
    }).join('');
  }

  const s = PRAYER_PPT_SLIDES_DATA[currentPrayerSlide - 1];
  const html = buildPrayerSlideHtml(s);
  if (slideContent) slideContent.innerHTML = html;
  if (inlineContent) inlineContent.innerHTML = html;
}
window.setPrayerSlide = setPrayerSlide;

function changePrayerSlide(direction) {
  setPrayerSlide(currentPrayerSlide + direction);
}
window.changePrayerSlide = changePrayerSlide;

// Initialize inline horizontal slide viewer immediately when script loads
document.addEventListener('DOMContentLoaded', () => {
  setPrayerSlide(1);
});
setTimeout(() => { setPrayerSlide(currentPrayerSlide || 1); }, 100);

function downloadPrayerGuidePptx() {
  if (typeof PptxGenJS === 'undefined') {
    alert("PowerPoint 생성 모듈(pptxgen.bundle.js)을 불러오는 중입니다. 잠시 후 다시 클릭해 주세요.");
    return;
  }
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Arise Next Gen Global Prayer Hub';
  pptx.company = 'Arise Next Gen';
  pptx.title = '어라이즈 넥스트젠 공동 기도문 가로 슬라이드';

  PRAYER_PPT_SLIDES_DATA.forEach((s) => {
    const slide = pptx.addSlide();
    slide.background = { color: '0B1120' };

    slide.addText(s.stepBadge, {
      x: 0.5, y: 0.3, w: 12.3, h: 0.32,
      fontSize: 11, bold: true, color: '38BDF8', fontFace: 'Malgun Gothic'
    });
    slide.addText(s.mainTitle, {
      x: 0.5, y: 0.62, w: 12.3, h: 0.48,
      fontSize: 19, bold: true, color: 'FFFFFF', fontFace: 'Malgun Gothic'
    });

    if (s.type === 'overview3') {
      s.columns.forEach((col, cIdx) => {
        const xPos = 0.5 + cIdx * 4.15;
        const borderHex = col.accent.replace('#', '').toUpperCase();
        slide.addShape(pptx.ShapeType.roundRect, {
          x: xPos, y: 1.22, w: 3.95, h: 5.9,
          fill: { color: '0F172A' },
          line: { color: borderHex, width: 1.5 },
          rectRadius: 0.08
        });
        const colBody = `${col.titleKo}\n${col.titleEn}\n\n` + col.pairs.map(p => `${p.ko}\n${p.en}`).join('\n\n');
        slide.addText(colBody, {
          x: xPos + 0.14, y: 1.34, w: 3.67, h: 5.65,
          fontSize: 10.5, bold: true, color: 'FFFFFF', valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.15
        });
      });
    } else {
      // Left Box (Korean - 1:1 Size & Bold)
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.5, y: 1.28, w: 6.0, h: 5.8,
        fill: { color: '0F172A' },
        line: { color: '334155', width: 1.5 },
        rectRadius: 0.1
      });
      // Right Box (English - 1:1 Size & Bold)
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 6.8, y: 1.28, w: 6.0, h: 5.8,
        fill: { color: '0F172A' },
        line: { color: '38BDF8', width: 1.5 },
        rectRadius: 0.1
      });

      const koText = `${s.headingKo}\n\n${s.itemsKo.join('\n\n')}`;
      const enText = `${s.headingEn}\n\n${s.itemsEn.join('\n\n')}`;

      slide.addText(koText, {
        x: 0.75, y: 1.5, w: 5.5, h: 5.3,
        fontSize: 15, bold: true, color: 'FFFFFF', valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.22
      });
      slide.addText(enText, {
        x: 7.05, y: 1.5, w: 5.5, h: 5.3,
        fontSize: 15, bold: true, color: '7DD3FC', valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.22
      });
    }
  });

  pptx.writeFile({ fileName: '어라이즈넥스트젠_공동기도문_가로슬라이드.pptx' });
  showToast("공동 기도문 파워포인트(.pptx) 가로 슬라이드 다운로드가 시작되었습니다! 📊", "🕊️");
}
window.downloadPrayerGuidePptx = downloadPrayerGuidePptx;

function copyPrayerGuideToClipboard() {
  const prayerText = `🕊️ [공동 기도문 • Official Prayer Guide]
함께 기도합시다 (Let Us Pray Together)

1. 메시지 기도 (Message Prayer)
나, 후대, 모든 민족
(Myself, the Next Generation, and All Nations)

1. 원래만드신 내가 회복되게 해 주세요.
(1. Please Restore Me to the Person You Originally Created Me to Be.)
  1) 하나님을 닮은 나 (1) Me, created in the image of God.)
  2) 안 되는게 없던 나 (2) Me, for whom nothing was impossible.)
  3) 모든것이 만족되던 나 (3) Me, who was satisfied with everything.)
  4) 모든것이 다스려지던 나 (4) Me, who had dominion over everything.)

2. 원죄-절대 절망의 우리의 상태를 당연하게 인정하므로 복음 말고 살길없는 나를 발견하게 해 주세요.
(2. Original Sin – Please Help Me Naturally Accept my State of Absolute Despair and Discover That I Have No Way to Live Except Through the Gospel.)
  1) 모든것이 안되는 나 (1) Me, for whom nothing works out.)
  2) 문제속에 살수 밖에 없는 나 (2) Me, who cannot help but live surrounded by problems.)
  3) 영적문제, 우상문제, 정신문제, 육신문제, 내세문제, 후대문제
     (3) Spiritual problems, idolatry problems, mental problems, physical problems, problems concerning the afterlife, and problems of the next generation.)

3. 절대절망을 깨뜨리신 유일한 길-여인의 후손
(3. The Only Way That Destroyed Absolute Despair – The Offspring of the Woman)
  1) 그 누구도 아담의 후손으로는 하나님 만나게 할수 없어요 (1) No descendant of Adam can ever bring anyone to God.)
  2) 그리스도만이 하나님 만나고 죄와 저주 사탄에서 빠져나오는 길입니다. (2) Christ alone is the way to meet God and escape from sin, curses, and Satan.)
  3) 이 그리스도 능력이 내 삶에 나타나게 하옵소서 (3) May the power of this Christ be manifested in my life.)

2. 나를 위한 기도 (Prayer for Myself)
“내가 제일 중요하다” | “I must begin with myself.”
• 복음이 나의 복음이 되기를 (May the Gospel become real and evident in my life)
• 무기력하게 느껴지는 그리스도가 아니라, 성경에 나타난 능력의 그리스도를 누리기를 (May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture)
• Up & Down에 흔들리지 않고 다니엘처럼 항상이 되기를 (May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs)

3. 모든 민족을 위한 기도 (Prayer for All Nations)
• 모든 민족이 그리스도 앞에 무릎 꿇도록 (May all nations bow before Christ)
• 이곳에 모인 나라들과 세계 모든 나라를 위하여 (For the nations represented here and for every nation of the world)
• 전쟁 속에서 고통받는 나라들과 사람들을 위하여 (For countries and people suffering in the midst of war)

4. 후대를 위한 기도 (Prayer for the Next Generation)
• 후대가 복음을 알도록 (May the next generation know the Gospel)
• 복음이 정말 좋은 것임을 알도록 (May they discover that the Gospel is truly good news)
• 인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록 (May they know that whatever happens in life, they are secure when they are in Christ)
• 학업과 모든 일이 모든 민족을 살리는 준비임을 알도록 (May they see their studies and every part of life as preparation to serve and save all nations)

— Arise Next-Gen Global Prayer Hub (https://onestopoms-han.github.io/Arise-Next-Gen/)`;

  navigator.clipboard.writeText(prayerText).then(() => {
    showToast(translations[currentLang]?.toast_prayer_guide_copied || "공동 기도문이 복사되었습니다! 📋", "🕊️");
  }).catch(() => {
    const dummy = document.createElement("textarea");
    document.body.appendChild(dummy);
    dummy.value = prayerText;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    showToast(translations[currentLang]?.toast_prayer_guide_copied || "공동 기도문이 복사되었습니다! 📋", "🕊️");
  });
}

// Keyboard arrow controls for slide presentation
document.addEventListener('keydown', (e) => {
  const guideModal = document.getElementById('prayerGuideModal');
  if (guideModal && guideModal.classList.contains('active')) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); changePrayerSlide(-1); }
    else if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); changePrayerSlide(1); }
    else if (e.key === 'Escape') { closePrayerPresentationModal(); }
    else if (e.key === 'f' || e.key === 'F') { togglePrayerFullscreen(); }
  }
});

// ==========================================
// 8.8. Global Routine Sync Loader
// ==========================================
async function loadGlobalRoutine() {
  let loadedData = null;

  try {
    const res = await fetch('/api/routine');
    if (res.ok) {
      loadedData = await res.json();
    }
  } catch (err) {
    // API not reachable, try static routine.json
  }

  if (!loadedData) {
    try {
      const staticRes = await fetch('./routine.json?v=' + Date.now());
      if (staticRes.ok) {
        loadedData = await staticRes.json();
      }
    } catch (err) {
      console.warn("Could not load remote routine.json:", err.message);
    }
  }

  if (loadedData) {
    // 1. Sync 30-min prayer routine steps
    if (loadedData.step1) {
      routineContent = {
        step1: loadedData.step1,
        step2: loadedData.step2,
        step3: loadedData.step3,
        step4: loadedData.step4
      };
      if (routineContent.step1 && routineContent.step1.songTitle && routineContent.step1.songTitle.includes('애수')) {
        routineContent.step1.songId = 'jesus-we-enthrone-you';
        routineContent.step1.songTitle = 'Jesus, We Enthrone You (예수 우리 왕이여)';
      }
      localStorage.setItem('prayer_hub_routine_content', JSON.stringify(routineContent));
      renderRoutineDisplay();
    }

    // 2. Sync Meeting Settings (Date/Time & Zoom Link)
    if (loadedData.meetingSettings && loadedData.meetingSettings.meetingDate) {
      meetingSettings = Object.assign({}, defaultMeetingSettings, loadedData.meetingSettings);
      ensureUpcomingMeetingDate();
      localStorage.setItem('prayer_hub_meeting_settings', JSON.stringify(meetingSettings));
      updateMeetingDisplay();
      startCountdown();
    }
  }
}

// ==========================================
// 10. Word Message Presenter (PPT Slides, PDF Handout, PPTX Export)
// ==========================================
let currentPptSlideIndex = 0;

function getTotalWordPptSlides(data) {
  const d = data || getWordPresentationData();
  if (d && d.isPlatformGuide) return 6;
  if (d && d.isProtoGospel) return 6;
  return (d && d.scriptureKorean && d.scriptureKorean.length > 7) ? 6 : 3;
}

let pptKeyboardHandlerAttached = false;

function highlightKoreanPptText(rawText) {
  if (!rawText) return "";
  let text = escapeHtml(rawText);
  const terms = [
    // 성경 본문 구절 (창세기 3:1-14)
    "하나님과 같이 되어 선악을 알 줄",
    "하나님과 같이 되어",
    "선악을 알 줄",
    "선악을",
    "눈이 밝아져 자기들이 벗은 줄을 알고 무화과나무 잎을 엮어 치마로",
    "눈이 밝아져",
    "벗은 줄을 알고",
    "무화과나무 잎을 엮어 치마",
    "무화과 잎 치마",
    "낯을 피하여",
    "숨은지라",
    "두려워하여",
    "하나님이 주셔서 나와 함께 있게 하신 여자",
    "하나님이 주셔서",
    "꾀므로",

    // 1. 모든 인간의 근본문제
    "1) 하나님 떠남",
    "하나님 떠남",
    "2) 죄",
    "죄-하나님 떠나 있는게 죄",
    "3) 사탄",
    "사탄- 마귀위 종",
    "사탄-마귀의 종",

    // 2. 그래서 찾아온 문제 10가지 키워드 (전문 100% 매칭)
    "하나님과 같이 되어-",
    "선악을-",
    "눈이 밝아져-",
    "벗은 줄을 알고-",
    "무화과나무 잎을 엮어 치마-",
    "낯을 피하여-",
    "숨은지라-",
    "두려워하여-",
    "하나님이 주셔서-",
    "꾀므로-",

    // 3. 인간의 현주소 - 절대절망 (칼빈-전적타락) & 언약 결론
    "3. 인간의 현주소-절대절망-모든게 다 안되는 상태 (칼빈-전적타락)",
    "3. 인간의 현주소",
    "절대절망",
    "전적타락",
    "(칼빈-전적타락)",
    "칼빈-전적타락",
    "모든게 다 안되는 상태",
    "놀랄일이 아니라 이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다.",
    "놀랄일이 아니라 이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다",
    "이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다.",
    "이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다",
    "당연히 올수밖에 없다",
    "당연히 올 수밖에 없다",
    "당연히 올 수밖에 없는 문제",

    // 10월 4일 원래인간 (창세기 1:27-28)
    "하나님의 형상",
    "복을 주시며",
    "생육하고 번성하여",
    "땅에 충만하라",
    "땅을 정복하라",
    "다스리라"
  ];
  terms.sort((a, b) => b.length - a.length);
  const escapedTerms = terms.map(t => escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escapedTerms.join('|')})`, 'g');
  return text.replace(regex, '<span class="ppt-highlight-word">$1</span>');
}

function highlightEnglishPptText(rawText) {
  if (!rawText) return "";
  let text = escapeHtml(rawText);
  const terms = [
    // Scripture verses (Genesis 3:1-14)
    "you will be like God, knowing good and evil",
    "you will be like God",
    "knowing good and evil",
    "the eyes of both of them were opened, and they realized they were naked; so they sewed fig leaves together and made coverings for themselves",
    "the eyes of both of them were opened",
    "eyes of both of them were opened",
    "realized they were naked",
    "sewed fig leaves together and made coverings for themselves",
    "sewed fig leaves together",
    "sewed fig leaves",
    "they hid", // 8절 형광펜 핵심 단어
    "hid from His presence",
    "hid themselves",
    "hid",
    "I was afraid",
    "was afraid",
    "were afraid",
    "The woman you put here with me",
    "The woman you put here",
    "The woman You put here",
    "The serpent deceived me",
    "The Serpent Deceived me",
    "serpent deceived me",
    "serpent deceived",

    // 1. The fundamental problem of all humanity
    "1) Separation from God",
    "Separation from God",
    "2) Sin",
    "3) Satan",

    // 2. The problems that ensued (all 10 items)
    "\"To become like God\"—",
    "\"To become like God\"-",
    "\"To become like God\"",
    "To become like God",
    "\"Knowledge of good and evil\"—",
    "\"Knowledge of good and evil\"-",
    "\"Knowledge of good and evil\"",
    "Knowledge of good and evil",
    "\"Their eyes were opened\"—",
    "\"Their eyes were opened\"-",
    "\"Their eyes were opened\"",
    "Their eyes were opened",
    "\"Eyes opened\"",
    "\"Realized they were naked\"—",
    "\"Realized they were naked\"-",
    "\"Realized they were naked\"",
    "Realized they were naked",
    "\"Sewed fig leaves together to make coverings\"—",
    "\"Sewed fig leaves together to make coverings\"-",
    "\"Sewed fig leaves together to make coverings\"",
    "Sewed fig leaves together to make coverings",
    "\"Sewed fig leaves\"",
    "\"Hid from His presence\"—",
    "\"Hid from His presence\"-",
    "\"Hid from His presence\"",
    "Hid from His presence",
    "\"Hid themselves\"—",
    "\"Hid themselves\"-",
    "\"Hid themselves\"",
    "Hid themselves",
    "\"Were afraid\"—",
    "\"Were afraid\"-",
    "\"Were afraid\"",
    "Were afraid",
    "\"The woman You put here\"—",
    "\"The woman You put here\"-",
    "\"The woman You put here\"",
    "The woman You put here",
    "\"The Serpent Deceived me\"—",
    "\"The Serpent Deceived me\"-",
    "\"The Serpent Deceived me\"",
    "The Serpent Deceived me",

    // 3. The current state of humanity - Absolute despair (Total depravity)
    "3. The current state of humanity—Absolute despair—A condition where nothing works (Calvin’s concept of \"Total depravity\").",
    "3. The current state of humanity",
    "Absolute despair",
    "Total depravity",
    "(Calvin’s concept of \"Total depravity\")",
    "Calvin’s concept of \"Total depravity\"",
    "A condition where nothing works",
    "This should come as no surprise; it is inevitable that this issue will eventually confront future generations and all nations.",
    "This should come as no surprise; it is inevitable that this issue will eventually confront future generations and all nations",
    "inevitable that this issue will eventually confront future generations and all nations",

    // Genesis 1:27-28 Original Blessing
    "in his own image",
    "in the image of God",
    "God blessed them",
    "Be fruitful and increase in number",
    "fill the earth",
    "subdue it",
    "Rule over"
  ];
  terms.sort((a, b) => b.length - a.length);
  const escapedTerms = terms.map(t => escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
  return text.replace(regex, '<span class="ppt-highlight-word">$1</span>');
}

function getWordPresentationData() {
  const custom = currentPresenterSermon;
  const data = custom || ((typeof routineContent !== 'undefined' && routineContent.step2) 
    ? routineContent.step2 
    : defaultRoutineContent.step2);

  const rawId = (custom && custom.id) ? custom.id : "";
  const rawTitle = data.title || "";
  const rawScripture = data.scripture || "";
  const rawPdf = data.pdfUrl || "";

  const isPlatformGuide = !custom && (
                            rawTitle.includes("플랫폼") ||
                            rawTitle.includes("Platform") ||
                            rawScripture.includes("플랫폼") ||
                            rawScripture.includes("Platform")
                          );

  if (isPlatformGuide) {
    return {
      isPlatformGuide: true,
      meetingTitle: "2027 어라이즈 넥스트젠 30분 기도모임",
      meetingTitleEn: "2027 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Platform Guide",
      meetingSub: "4단계 순서 중 2단계: 플랫폼 활용 방법 안내 (5분)",
      title: "어라이즈 넥스트젠 플랫폼 활용 가이드",
      titleEn: "How to Use the Arise Next-Gen Platform",
      scripture: "www.arisenextgen.org (이번 달은 말씀 없이 플랫폼 활용 안내)",
      theme: "전 세계 다민족과 후대가 찬양·말씀·기도·복음동화를 한곳에서 누리고 나누는 방법",
      themeEn: "How All Nations & the Next Generation Can Worship, Learn, Pray, and Share on One Hub",
      pdfUrl: "",
      meetingTime: "2027년 1월 3일 (일) 19:50 (AEST) / 18:50 (KST) · Sun, Jan 3, 2027 (7:50 PM AEST / 6:50 PM KST)",
      scriptureKorean: [],
      scriptureEnglish: [],
      points: [
        {
          num: 1,
          headingKo: "1. ✉️ 성경이 말하는 근원을 찾아서 (/roots/ 제자사역 시리즈)",
          headingEn: "1. Finding the Biblical Roots (Discipleship Letters & Videos)",
          titleKo: `• 메인 화면 상단 배너 [성경이 말하는 근원을 찾아서]에서 바로 열 수 있는 제자사역 전용 페이지입니다.\n• #01 원래의 나 · #02 원죄(절대절망) · #03 원시복음(여인의 후손과 가죽옷)의 한국어·영어 한 장의 편지(Letter)와 묵상 영상을 한눈에 볼 수 있습니다.\n• 카카오톡·메신저로 링크나 편지 이미지를 바로 공유하여 전도·양육과 개인 묵상에 폭넓게 활용하세요!`,
          titleEn: `• Open [Finding the Biblical Roots (/roots/)] right from the Home banner—a dedicated discipleship series.\n• Read one-page Korean & English letters and watch devotion videos for #01 Original Me, #02 Original Sin, and #03 The Original Gospel.\n• Easily share the link or letter cards via KakaoTalk and messaging apps for personal devotion and evangelism!`
        },
        {
          num: 2,
          headingKo: "2. 🎶 찬양 한·영 자막 플레이어 & 무료 다운로드",
          headingEn: "2. Bilingual Worship Player & Free Downloads",
          titleKo: `• 메인 홈 1단계 또는 [찬양 라운지]에서 이번 달 지정 찬양(빛 되신 주 / Here I Am to Worship)을 바로 재생할 수 있습니다.\n• [🖥️ 줌 전체화면 (F)]을 누르면 줌(Zoom) 화면공유에 최적화된 한·영 1:1 자막으로 전 세계 성도들이 함께 찬양할 수 있습니다.\n• [📥 한·영 자막 MP4 다운로드] 및 [🎵 MP3 음원 다운로드] 버튼으로 누구나 개인·가정·교회 예배에 무료로 활용할 수 있습니다.`,
          titleEn: `• Play this month's official praise song (Here I Am to Worship) right from Step 1 or the Worship Lounge.\n• Click [Zoom Fullscreen (F)] to sing together across nations with synchronized 1:1 Korean & English subtitles.\n• Anyone can freely download the hardsubbed Bilingual MP4 video and MP3 audio for personal, family, or church worship.`
        },
        {
          num: 3,
          headingKo: "3. 📖 말씀 아카이브 & 🕊️ 공동 기도문 가로 슬라이드",
          headingEn: "3. Sermon Archive & Horizontal Joint Prayer Slides",
          titleKo: `• [말씀 아카이브]에 1번 원래인간, 2번 원죄(절대절망에 빠진 나), 3번 원시복음(여인의 후손) 말씀과 줌 PPT 슬라이드·PPTX·A4 PDF가 모두 정리되어 있습니다.\n• [공동 기도문]에서 4대 중보기도(메시지·나·모든 민족·후대)를 가로 3단 한눈에 보기 슬라이드, 줌 전체화면, PDF 보기로 바로 활용할 수 있습니다.\n• 개인·부부·가족·다민족 기도모임에서 언제든 펼쳐서 함께 기도하세요.`,
          titleEn: `• Visit the Sermon Archive anytime for Messages 1–3 (Original Blessing, Original Sin, The Original Gospel) with Zoom PPT slides, PPTX, and A4 PDFs.\n• Open the Joint Prayer Guide for the 4-Pillar Intercessory Prayers in horizontal 3-column at-a-glance slides, Zoom fullscreen, and printable PDF.\n• Use them freely in personal, family, and multi-ethnic prayer gatherings.`
        },
        {
          num: 4,
          headingKo: "4. 🌱 믿음의 후대관 — 복음 동화 · 만화 영상 · 유튜브 쇼츠",
          headingEn: "4. Next-Gen Kids Zone — Storybook, Cartoons & Shorts",
          titleKo: `• [믿음의 후대관]에서 창세기 1~3장 7단계 복음 동화책과 캐릭터별 입체 낭독극을 한·영 음성으로 들을 수 있습니다.\n• [🎬 애니메이션 영상] 탭에서 1~3편 말씀 요약 만화와 7장 완본 영상을 한국어/한·영 성우 버전으로 시청·다운로드할 수 있습니다.\n• 9:16 세로형 [유튜브 쇼츠(Shorts)] 전용 파일과 제목·설명 복사 키트로 자녀·주일학교·SNS에 복음을 쉽게 전할 수 있습니다.`,
          titleEn: `• Enjoy the 7-chapter Genesis 1–3 Gospel Storybook and multi-voice role-play drama in Korean & English inside the Kids Zone.\n• Watch and download cartoon summary videos (Korean or Bilingual voiceover) in the Animation Video tab.\n• Share the Gospel effortlessly with 9:16 vertical YouTube Shorts MP4s and ready-to-copy titles and descriptions.`
        },
        {
          num: 5,
          headingKo: "5. 🙏 글로벌 기도 정원 & 🌟 은혜의 간증 나눔",
          headingEn: "5. Global Prayer Wall & Grace Testimonies",
          titleKo: `• [기도 정원]에서 8개국 열방의 기도제목을 언어 장벽 없이 자동 번역으로 읽고 [아멘 🙏]으로 함께 중보할 수 있습니다.\n• [은혜의 간증]에 현장에서 누린 복음 응답과 감사를 나누며 전 세계 지체들을 세워주세요.\n• 상단 언어 선택 버튼(🇰🇷/🇺🇸/🇨🇳/🇫🇷/🇹🇭/🇮🇩/🇲🇲/🇪🇬)으로 모든 민족이 자기 모국어로 플랫폼을 활용할 수 있습니다!`,
          titleEn: `• Read prayer requests from 8 nations with automatic translation on the Global Prayer Wall and click [Amen 🙏] to intercede together.\n• Share your field responses and thanksgiving testimonies on the Grace Feed to encourage disciples worldwide.\n• Switch languages anytime at the top bar so every nation can use the platform in their own language!`
        }
      ]
    };
  }

  const isOriginalBlessing = (rawId === 'sermon-20261004') ||
                             rawTitle.includes("원래인간") || 
                             rawTitle.includes("Original Blessing") || 
                             rawScripture.includes("1:27") || 
                             rawPdf.includes("Original") ||
                             rawPdf.includes("원래인간");

  const isProtoGospel = (rawId === 'sermon-20261206') ||
                        rawTitle.includes("원시복음") ||
                        rawTitle.includes("여인의 후손") ||
                        rawTitle.includes("Original Gospel") ||
                        rawTitle.includes("Offspring") ||
                        rawScripture.includes("3:15") ||
                        rawPdf.includes("원시복음");

  if (isProtoGospel) {
    return {
      isProtoGospel: true,
      meetingTitle: custom ? "어라이즈 넥스트젠 30분 기도모임" : "2026 어라이즈 넥스트젠 30분 기도모임",
      meetingTitleEn: "2026 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Next-Gen Gospel Message",
      meetingSub: "4단계 순서 중 2단계: 후대 복음 말씀 (5분)",
      title: "원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21)",
      titleEn: "The Original Gospel (Genesis 3:15, 21) – The Offspring of the Woman",
      scripture: "창세기 3:15, 21 (Genesis 3:15, 21)",
      theme: "절대 절망속에 빠져버린 인간을 버려두지 않으시고 하나님은 바로 구원의 문을 여셨다.",
      themeEn: "God did not abandon humanity, who had fallen into absolute despair. Instead, He immediately opened the door to salvation.",
      pdfUrl: "후대복음말씀_원시복음.pdf",
      meetingTime: custom ? (custom.displayDate || custom.date || "2026년 12월 6일 (일) 19:50") : "2026년 12월 6일 (일) 19:50 (AEST) / 18:50 (KST) · Sun, Dec 6, 2026 (7:50 PM AEST / 6:50 PM KST)",
      scriptureKorean: [
        { verse: "창세기 3:15", text: "내가 너로 여자와 원수가 되게 하고 네 후손도 여자의 후손과 원수가 되게 하리니 여자의 후손은 네 머리를 상하게 할 것이요 너는 그의 발꿈치를 상하게 할 것이니라 하시고" },
        { verse: "창세기 3:21", text: "여호와 하나님이 아담과 그의 아내를 위하여 가죽옷을 지어 입히시니라" }
      ],
      scriptureEnglish: [
        { verse: "Genesis 3:15", text: "And I will put enmity between you and the woman, and between your offspring and hers; he will crush your head, and you will strike his heel." },
        { verse: "Genesis 3:21", text: "The Lord God made garments of skin for Adam and his wife and clothed them." }
      ],
      points: [
        {
          num: 1,
          headingKo: "1. 아담의 후손 (절대절망에서 구원의 문을 여신 하나님)",
          headingEn: "1. The Descendants of Adam",
          titleKo: `절대 절망속에 빠져버린 인간을 버려두지 않으시고 하나님은 바로 구원의 문을 여셨다.\n\n1. 아담의 후손\n원죄를 가진 아담의 후손은 절대절망에서 단 한 사람도 빠져나올수 없다. 다른종교를 비방하려는것이 아니고 부처가 인간의 생로병사를 고민한 현명한 철학자일수 있지만 하나님은 아니다. 훌륭한 종교 지도자가 많겠지만 하나님은 아니다. 이들 모두 아담의 후손이기 때문에, 원죄가 있어 구원자가 될수 없다.`,
          titleEn: `God did not abandon humanity, who had fallen into absolute despair. Instead, He immediately opened the door to salvation.\n\n1. The Descendants of Adam\nThe descendants of Adam, who inherited original sin, cannot escape from absolute despair—not even a single person. I am not trying to criticize other religions. Buddha may have been a wise philosopher who deeply reflected on human birth, aging, sickness, and death, but he is not God. There may be many great religious leaders, but they are not God. All of them are descendants of Adam, and because they have original sin, they cannot be the Savior.`
        },
        {
          num: 2,
          headingKo: "2. 여인의 후손 (창3:15)",
          headingEn: "2. The Offspring of the Woman (Genesis 3:15)",
          titleKo: `2. 여인의 후손 (창3:15)\n1) 인간을 구원할자는 여인의 후손, 즉 동정녀 마리아를 통해 오셔야하고,\n2) 참하나님이면서 참사람으로 오셔야한다\n3) 십자가에서 죽으셔야한다\n4) 부활하셔서 사탄의 머리를 깨뜨릴 권세가 있으셔야한다\n5) 재림주로 오실것이다.\n\n이 모든것을 만족시키는 분은 인류 역사상 예수님 한분밖에 없다.`,
          titleEn: `2. The Offspring of the Woman (Genesis 3:15)\n1) The One who would save humanity had to come as the offspring of the woman, that is, through the Virgin Mary.\n2) He had to come as both fully God and fully man.\n3) He had to die on the cross.\n4) He had to rise from the dead and have the authority to crush Satan's head.\n5) He will come again as the returning Lord.\n\nThroughout all of human history, Jesus Christ is the only One who fulfills all these requirements.`
        },
        {
          num: 3,
          headingKo: "3. 구원의 방법- 가죽옷 (창3:21)",
          headingEn: "3. The Way of Salvation – Garments of Skin (Genesis 3:21)",
          titleKo: `3. 구원의 방법- 가죽옷 (창3:21)\n하나님은 인간을 절대 절망에서 건져내기위해 우리 죄 되신 짐승이 죽어 피를 흘리게했고 그 짐승의 가죽옷으로 우리의 수치를 가려주셨다.\n\n우리의 어린양 예수께서 십자가에서 죽으셔서 피 흘려주셨고 그 피의 옷으로 우리 죄의 수치를 가려주신것이다.`,
          titleEn: `3. The Way of Salvation – Garments of Skin (Genesis 3:21)\nFor humanity to escape from absolute despair, an animal had to die and shed its blood because of our sins, and God covered our shame with garments made from its skin.\n\nJesus, our Lamb of God, died on the cross and shed His blood for us. Through His blood, He covered the shame of our sins.`
        },
        {
          num: 4,
          headingKo: "기억할것 — 오직 여인의 후손(그리스도)을 통한 구원",
          headingEn: "Things to Remember — Salvation Only Through Christ",
          titleKo: `[기억할것]\n• 하나님 앞에는 죄의 크기가 없다. 살인죄가 클까요 남을 미워한죄가 클까요? 성경은 같다고 말한다 (요일3:15)\n• 착하고 진실하면 될까요? 무엇이 죄일까요? 성경은 하나님 떠나있는 상태가 죄라서 아무도 죄를 안 짖고 살 사람이 없다고 말한다 (롬 3:23)\n• 죄로 오는 저주는 어느누구도 감당할수 없다. 우리는 모두 죄인이고 다 죽고 다 실패해도 우리가 할수 있는건 없다 (롬6:23)\n\n그래서 오직 여인의 후손(그리스도)이 오셔야했다. 그분을 통해서만 하나님을 만날수 있다. (요14:6)`,
          titleEn: `[Things to Remember]\n• Before God, there is no difference in the seriousness of sin. Which is the greater sin—murdering someone or hating someone? The Bible says they are the same. (1 John 3:15) Is it enough simply to be good and honest? What is sin?\n• The Bible teaches that being separated from God is sin, and therefore, no one can live without sinning. (Romans 3:23) No one can bear the curse that comes from sin.\n• We are all sinners, and even if we all die and fail, there is nothing we can do to save ourselves. (Romans 6:23)\n\nThat is why the offspring of the woman (Christ) had to come. Only through Him can we meet God. (John 14:6)`
        }
      ]
    };
  }

  if (isOriginalBlessing) {
    return {
      meetingTitle: custom ? "어라이즈 넥스트젠 30분 기도모임" : "2026 어라이즈 넥스트젠 30분 기도모임",
      meetingTitleEn: "2026 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Next-Gen Gospel Message",
      meetingSub: "4단계 순서 중 2단계: 후대 복음 말씀 (5분)",
      title: "원래인간 (Original Blessing)",
      titleEn: "Original Blessing — Restoration of the Image of God",
      scripture: "창세기 1:27-28 (Genesis 1:27-28)",
      theme: "하나님의 형상 회복과 언약의 후대 살리기",
      themeEn: "Restoring the Image of God & Raising the Next Generation of the Covenant",
      pdfUrl: "Original Blessing.pdf",
      meetingTime: custom ? (custom.displayDate || custom.date || "2026년 10월 4일 (일) 19:50") : "2026년 10월 4일 (일) 19:50 (AEST) / 18:50 (KST) · Sun, Oct 4, 2026 (7:50 PM AEST / 6:50 PM KST)",
      scriptureKorean: [
        {
          verse: "27절",
          text: "하나님이 자기 형상 곧 하나님의 형상대로 사람을 창조하시되 남자와 여자를 창조하시고"
        },
        {
          verse: "28절",
          text: "하나님이 그들에게 복을 주시며 하나님이 그들에게 이르시되 생육하고 번성하여 땅에 충만하라, 땅을 정복하라, 바다의 물고기와 하늘의 새와 땅에 움직이는 모든 생물을 다스리라 하시니라"
        }
      ],
      scriptureEnglish: [
        {
          verse: "v.27",
          text: "So God created mankind in his own image, in the image of God he created them; male and female he created them."
        },
        {
          verse: "v.28",
          text: "God blessed them and said to them, \"Be fruitful and increase in number; fill the earth and subdue it. Rule over the fish in the sea and the birds in the sky and over every living creature that moves on the ground.\""
        }
      ],
      points: [
        {
          num: 1,
          titleKo: `하나님의 형상-하나님처럼 다 되는 인간(모든것이 다스려지는 인간)\n지금의 우리는 나라, 민족, 사회, 가정, 부부관계, 자식, 특히 내자신도 다스려지지 않는다.`,
          titleEn: `The Image of God—A human being who resemble God's character/ nature (one who exercises dominion over all things).\nIn our current state, we fail to exercise dominion—whether over our nation, people, society, family, marital relationships, children, or even ourselves.`
        },
        {
          num: 2,
          titleKo: `하나님의 형상이 회복된 증인들\n구약-다윗 (시 23 부족함이 없다) 신약-바울 (빌 4:16 능력주시는 자 안에서 다 된다) 이 의미는 예수 믿는다해서 암도 안 걸리고 죽지도 않는 다는 말이 아니다, 모든 문제가 문제되어지지않고 다스려 진다는 말이다.`,
          titleEn: `Witnesses in whom the Image of God has been restored.\nIn the Old Testament, there is David (Psalm 23: \"I lack nothing\"); in the New Testament, there is Paul (Philippians 4:13: \"I can do all things through Him who gives me strength\"). This does not mean that believing in Jesus guarantees immunity from cancer or death; rather, it means that no problem remains a \"problem\"—instead, all things come under one's dominion.`
        },
        {
          num: 3,
          titleKo: "후대- 이 하나님 형상이 회복되도록 도와야한다",
          titleEn: "The Next Generation – We must help them restore this image of God."
        }
      ]
    };
  }

  // Default: 2번 원죄-절대절망에 빠진 나 (창3장) (11월 1일 말씀) - 1~14절 완본 수록
  return {
    meetingTitle: custom ? "어라이즈 넥스트젠 30분 기도모임" : "2026 어라이즈 넥스트젠 30분 기도모임",
    meetingTitleEn: "2026 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Next-Gen Gospel Message",
    meetingSub: "4단계 순서 중 2단계: 후대 복음 말씀 (5분)",
    title: "원죄 (Original Sin) — 절대절망에 빠진 나 (창3장)",
    titleEn: "Original Sin — Myself Fallen into Absolute Despair (Genesis 3)",
    scripture: "창세기 3:1-14 (Genesis 3:1-14)",
    theme: "불신앙으로 깨어진 하나님과의 신뢰, 창세기 3장의 근원적 문제, 그리고 오직 예수 그리스도",
    themeEn: "Trust Broken by Unbelief, the Root Problem of Genesis 3, and Salvation Through Jesus Christ Alone",
    pdfUrl: "후대복음말씀_원죄.pdf",
    meetingTime: custom ? (custom.displayDate || custom.date || "2026년 11월 1일 (일) 19:50") : "매월 첫 주일 호주 AEST 7:50 PM (한국 18:50) · First Sunday 7:50 PM AEST / 6:50 PM KST",
    scriptureKorean: [
      { verse: "1절", text: "그런데 뱀은 여호와 하나님이 지으신 들짐승 중에 가장 간교하니라 뱀이 여자에게 물어 이르되 하나님이 참으로 너희에게 동산 모든 나무의 열매를 먹지 말라 하시더냐" },
      { verse: "2절", text: "여자가 뱀에게 말하되 동산 나무의 열매를 우리가 먹을 수 있으나" },
      { verse: "3절", text: "동산 중앙에 있는 나무의 열매는 하나님의 말씀에 너희는 먹지도 말고 만지지도 말라 너희가 죽을까 하노라 하셨느니라" },
      { verse: "4절", text: "뱀이 여자에게 이르되 너희가 결코 죽지 아니하리라" },
      { verse: "5절", text: "너희가 그것을 먹는 날에는 너희 눈이 밝아져 하나님과 같이 되어 선악을 알 줄 하나님이 아심이니라" },
      { verse: "6절", text: "여자가 그 나무를 본즉 먹음직도 하고 보암직도 하고 지혜롭게 할 만큼 탐스럽기도 한 나무인지라 여자가 그 열매를 따먹고 자기와 함께 있는 남편에게도 주매 그도 먹은지라" },
      { verse: "7절", text: "이에 그들의 눈이 밝아져 자기들이 벗은 줄을 알고 무화과나무 잎을 엮어 치마로 삼았더라" },
      { verse: "8절", text: "그들이 그 날 바람이 불 때 동산에 거니시는 여호와 하나님의 소리를 듣고 아담과 그의 아내가 여호와 하나님의 낯을 피하여 동산 나무 사이에 숨은지라" },
      { verse: "9절", text: "여호와 하나님이 아담을 부르시며 그에게 이르시되 네가 어디 있느냐" },
      { verse: "10절", text: "이르되 내가 동산에서 하나님의 소리를 듣고 내가 벗었으므로 두려워하여 숨었나이다" },
      { verse: "11절", text: "이르되 누가 너의 벗었음을 네게 알렸느냐 내가 네게 먹지 말라 명한 그 나무 열매를 네가 먹었느냐" },
      { verse: "12절", text: "아담이 이르되 하나님이 주셔서 나와 함께 있게 하신 여자 그가 그 나무 열매를 내게 주므로 내가 먹었나이다" },
      { verse: "13절", text: "여호와 하나님이 여자에게 이르시되 네가 어찌하여 이렇게 하였느냐 여자가 이르되 뱀이 나를 꾀므로 내가 먹었나이다" },
      { verse: "14절", text: "여호와 하나님이 뱀에게 이르시되 네가 이렇게 하였으니 네가 모든 가축과 들의 모든 짐승보다 더욱 저주를 받아 배로 다니고 살아 있는 동안 흙을 먹을지니라" }
    ],
    scriptureEnglish: [
      { verse: "v.1", text: "Now the serpent was more crafty than any of the wild animals the Lord God had made. He said to the woman, \"Did God really say, 'You must not eat from any tree in the garden'?\"" },
      { verse: "v.2", text: "The woman said to the serpent, \"We may eat fruit from the trees in the garden," },
      { verse: "v.3", text: "but God did say, 'You must not eat fruit from the tree that is in the middle of the garden, and you must not touch it, or you will die.'\"" },
      { verse: "v.4", text: "The serpent said to the woman, \"You will not certainly die." },
      { verse: "v.5", text: "For God knows that when you eat from it your eyes will be opened, and you will be like God, knowing good and evil.\"" },
      { verse: "v.6", text: "When the woman saw that the fruit of the tree was good for food and pleasing to the eye, and also desirable for gaining wisdom, she took some and ate it. She also gave some to her husband, who was with her, and he ate it." },
      { verse: "v.7", text: "Then the eyes of both of them were opened, and they realized they were naked; so they sewed fig leaves together and made coverings for themselves." },
      { verse: "v.8", text: "Then the man and his wife heard the sound of the Lord God as he was walking in the garden in the cool of the day, and they hid from the Lord God among the trees of the garden." },
      { verse: "v.9", text: "But the Lord God called to the man, \"Where are you?\"" },
      { verse: "v.10", text: "He answered, \"I heard you in the garden, and I was afraid because I was naked; so I hid.\"" },
      { verse: "v.11", text: "And he said, \"Who told you that you were naked? Have you eaten from the tree that I commanded you not to eat from?\"" },
      { verse: "v.12", text: "The man said, \"The woman you put here with me—she gave me some fruit from the tree, and I ate it.\"" },
      { verse: "v.13", text: "Then the Lord God said to the woman, \"What is this you have done?\" The woman said, \"The serpent deceived me, and I ate.\"" },
      { verse: "v.14", text: "So the Lord God said to the serpent, \"Because you have done this, cursed are you above all livestock and all wild animals! You will crawl on your belly and you will eat dust all the days of your life.\"" }
    ],
    points: [
      {
        num: 1,
        titleKo: `[왜 절대절망 속에 빠진 것일까? — 깨어진 신뢰]\n선악과는 하나님의 명령에 대한 신뢰(믿음)의 상징이다. 인간이 사탄의 말을 신뢰하고 하나님의 말씀을 버림으로 신뢰가 깨어져 하나님과 헤어지게 되었다. 깨어진 관계가 회복되는 길도 오직 하나, 예수님을 믿는 것(신뢰함)으로 하나님을 다시 만나는 것이다.\n\n1. 한 사람도 예외없이 모든 인간은 근원적인 문제를 가지게 됐다.\n1) 하나님 떠남 (창3:1-6)\n2) 죄 (롬3:10, 23) — 죄를 안 짓고 살 수 없는 상태가 됨\n3) 사탄 (요8:44) — 사탄이 영혼의 아비가 되어 아무리 몸부림쳐도 빠져 나올 수 없게 됨`,
        titleEn: `[Why Did We Fall into Absolute Despair? — Broken Trust]\nThe forbidden fruit symbolized trust (faith) in God's command. Humanity trusted Satan's words and forsook God's Word, breaking trust and separating from God. Remarkably, the only way this broken relationship is restored is also through trust—believing in Jesus Christ to meet God again.\n\n1. Without exception, every human being came to have a fundamental problem:\n1) Separation from God (Gen 3:1-6)\n2) Sin (Rom 3:10, 23) — A state where no one can live without sinning\n3) Satan (John 8:44) — Satan became the father of our soul; no matter how hard we struggle, we cannot escape`
      },
      {
        num: 2,
        titleKo: `2. 창 3장 문제가 무엇인가?\n\n1) 창3:5 하나님과 같이 되어 — 자기가 신이 되고 싶은 (New Age 근본 사상: 하나님 없이 인간 스스로 신이 될 수 있다는 사상)\n2) 창3:5 선악을 — 판단, 정죄\n3) 창3:7 눈이 밝아져 — 영적 눈이 닫히고 육신의 눈 열림\n4) 창3:7 벗은 줄을 알고 — 수치심\n5) 창3:7 무화과나무 잎을 엮어 치마 — 포장, 율법, 윤리, 도덕, 착함, 진실\n6) 창3:8 낯을 피하여 — 하나님의 낯을 피할 수 있을 거라는 어리석음\n7) 창3:8 숨은지라 — 죄의식\n8) 창3:10 두려워하여 — 걱정, 염려, 두려움\n9) 창3:12 하나님이 주셔서 — 원망\n10) 창3:13 뱀이 나를 꾀므로 — 핑계\n인간의 근원적인 문제는 처음부터 지금까지 동일하다.`,
        titleEn: `2. What Is the Genesis 3 Problem?\n\n1) Gen 3:5 "To become like God" — Wanting to be one's own god (New Age root ideology: humans can become gods without God)\n2) Gen 3:5 "Knowing good and evil" — Judging and condemning\n3) Gen 3:7 "Their eyes were opened" — Spiritual eyes closed, physical eyes opened\n4) Gen 3:7 "Realized they were naked" — Shame\n5) Gen 3:7 "Sewed fig leaves together" — Covering up, legalism, ethics, morality, goodness, sincerity\n6) Gen 3:8 "Hid from His presence" — Foolishness of thinking one can hide from God\n7) Gen 3:8 "They hid" — Sense of guilt\n8) Gen 3:10 "I was afraid" — Worry, anxiety, and fear\n9) Gen 3:12 "The woman You put here" — Resentment and blaming others\n10) Gen 3:13 "The serpent deceived me" — Making excuses\nHumanity's root problem remains the same from the beginning until today.`
      },
      {
        num: 3,
        titleKo: `3. 인간의 현주소 — 절대절망\n모든 게 다 안 되는 상태가 되어 불안, 초조, 근심, 염려, 노이로제, 우울증, 무기력증, 무능력, 불면증, 대인기피증, 공황장애, 자살, 폭력, 알콜중독, 깨어진 관계, 스트레스 속에서 빠져나올 길을 찾지 못하고 고통 속에 살게 되었다.\n\n[결론]\n창3장 문제는 아담과 하와의 문제가 아니고 바로 지금의 내 문제임을 알고, 오직 예수 그리스도 말고는 이 땅에 그 누구도 나를 하나님 만나게 해줄 수 없음을, 내 죄 문제를 해결할 수 없음을, 사탄의 손에서 나를 빠져나오게 할 수 없음을 믿을 때 절대절망에서 빠져 나오게 된다.`,
        titleEn: `3. The Current State of Humanity — Absolute Despair\nWe fell into a state where nothing works—living in suffering without a way out amidst anxiety, restlessness, worry, neurosis, depression, helplessness, powerlessness, insomnia, social phobia, panic disorder, suicide, violence, alcoholism, broken relationships, and stress.\n\n[Conclusion]\nWhen we realize that the Genesis 3 problem is not just Adam and Eve's problem, but my own problem right now—and believe that no one on earth except Jesus Christ alone can bring me to God, solve my sin problem, and free me from Satan's hand—we escape from absolute despair.`
      }
    ]
  };
}

function openWordPresentationModal(customSermon) {
  if (customSermon) {
    currentPresenterSermon = customSermon;
  }
  const modal = document.getElementById('wordPptModal');
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  currentPptSlideIndex = 0;
  renderPptSlide(currentPptSlideIndex);

  if (!pptKeyboardHandlerAttached) {
    window.addEventListener('keydown', handlePptKeydown);
    pptKeyboardHandlerAttached = true;
  }
}
window.openWordPresentationModal = openWordPresentationModal;

function closeWordPresentationModal() {
  const modal = document.getElementById('wordPptModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (document.fullscreenElement) {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
  const fsIcon = document.getElementById('pptFullscreenIcon');
  if (fsIcon) fsIcon.textContent = '🖥️';
}
window.closeWordPresentationModal = closeWordPresentationModal;

function handlePptKeydown(e) {
  const modal = document.getElementById('wordPptModal');
  if (!modal || !modal.classList.contains('active')) return;

  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown' || e.key === 'Enter') {
    e.preventDefault();
    navigatePptSlide(1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
    e.preventDefault();
    navigatePptSlide(-1);
  } else if (e.key === 'Escape') {
    closeWordPresentationModal();
  } else if (e.key === 'f' || e.key === 'F') {
    e.preventDefault();
    togglePptFullscreen();
  }
}

function renderPptDots() {
  const container = document.getElementById('pptDotsContainer');
  if (!container) return;
  const total = getTotalWordPptSlides();
  let html = '';
  for (let i = 0; i < total; i++) {
    html += `<div class="ppt-dot ${i === currentPptSlideIndex ? 'active' : ''}" onclick="jumpToPptSlide(${i})" title="슬라이드 ${i + 1}"></div>`;
  }
  container.innerHTML = html;
}

function jumpToPptSlide(idx) {
  const total = getTotalWordPptSlides();
  if (idx < 0 || idx >= total) return;
  currentPptSlideIndex = idx;
  renderPptSlide(currentPptSlideIndex);
}
window.jumpToPptSlide = jumpToPptSlide;

function navigatePptSlide(delta) {
  const total = getTotalWordPptSlides();
  const target = currentPptSlideIndex + delta;
  if (target >= 0 && target < total) {
    currentPptSlideIndex = target;
    renderPptSlide(currentPptSlideIndex);
  }
}
window.navigatePptSlide = navigatePptSlide;

function renderPptSlide(index) {
  const slideContent = document.getElementById('wordPptSlideContent');
  const counter = document.getElementById('pptSlideCounter');
  const btnPrev = document.getElementById('btnPptPrev');
  const btnNext = document.getElementById('btnPptNext');
  const headerTitle = document.getElementById('pptHeaderTitle');

  const data = getWordPresentationData();
  const totalSlides = getTotalWordPptSlides(data);

  if (counter) counter.textContent = `${index + 1} / ${totalSlides}`;
  if (btnPrev) btnPrev.disabled = (index === 0);
  if (btnNext) btnNext.disabled = (index === totalSlides - 1);

  renderPptDots();

  if (headerTitle) {
    headerTitle.textContent = `2단계: 후대 복음 말씀 — ${data.title}`;
  }

  if (!slideContent) return;

  if (index === 0) {
    // Slide 1: Cover Slide (Full 1:1 Korean & English subtitles on every line)
    slideContent.innerHTML = `
      <div class="ppt-cover-layout" style="gap: 0.75rem; padding: 1.5rem 2rem;">
        <div class="ppt-cover-badge" style="display: flex; flex-direction: column; align-items: center; gap: 0.2rem; padding: 0.45rem 1.2rem;">
          <div style="font-size: 0.95rem; font-weight: 800; color: #38bdf8; font-style: normal;">🕊️ ${escapeHtml(data.meetingTitle)} · 2단계 후대 복음 말씀</div>
          <div style="font-size: 0.95rem; font-weight: 800; color: #7dd3fc; font-style: normal;">${escapeHtml(data.meetingTitleEn || "2026 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Next-Gen Gospel Message")}</div>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 0.35rem; text-align: center;">
          <h1 class="ppt-cover-title" style="font-size: 2.35rem; font-weight: 800; margin: 0; line-height: 1.3; font-style: normal;">${escapeHtml(data.title)}</h1>
          ${data.titleEn ? `<div style="font-size: 2.35rem; font-weight: 800; color: #38bdf8; line-height: 1.3; font-style: normal;">${escapeHtml(data.titleEn)}</div>` : ''}
        </div>
        <div class="ppt-cover-scripture" style="font-size: 1.35rem; font-weight: 800; font-style: normal;">📖 본문 말씀 (Scripture): ${escapeHtml(data.scripture)}</div>
        <div class="ppt-cover-desc" style="display: flex; flex-direction: column; align-items: center; gap: 0.35rem; max-width: 980px; padding: 0.85rem 1.4rem;">
          <div style="font-size: 1.12rem; font-weight: 800; color: #f8fafc; line-height: 1.5; font-style: normal;">${escapeHtml(data.theme)}</div>
          ${data.themeEn ? `<div style="font-size: 1.12rem; font-weight: 800; color: #7dd3fc; line-height: 1.5; font-style: normal;">${escapeHtml(data.themeEn)}</div>` : ''}
        </div>
        <div class="ppt-cover-footer" style="display: flex; flex-direction: column; align-items: center; gap: 0.28rem; margin-top: 0.2rem;">
          <div style="font-size: 0.92rem; font-weight: 800; color: #cbd5e1; font-style: normal;">
            ⏰ ${escapeHtml(data.meetingTime)}
          </div>
          <div style="font-size: 0.92rem; font-weight: 800; color: #cbd5e1; font-style: normal;">
            🌍 전 세계 다민족 언약의 후대 연합 기도회 · Global Multi-Ethnic Next-Gen Covenant Prayer Meeting
          </div>
          <div style="font-size: 0.92rem; font-weight: 800; color: #38bdf8; font-style: normal;">
            ▶ 방향키(→)나 스페이스바로 다음 슬라이드 · Press Right Arrow (→) or Spacebar for Next Slide
          </div>
        </div>
      </div>
    `;
  } else if (data.isPlatformGuide) {
    // Slides 2, 3, 4, 5 -> Platform Guide Points 1..4 (1:1 identical Korean & English font size & bold weight)
    const pt = data.points[index - 1] || data.points[0];
    slideContent.innerHTML = `
      <div class="ppt-slide-header" style="margin-bottom: 0.9rem;">
        <div class="ppt-slide-step-badge">STEP 2 : PLATFORM USAGE GUIDE — PART 0${pt.num} / 05</div>
        <h2 class="ppt-slide-main-title" style="font-size: 1.8rem;">💻 ${escapeHtml(pt.headingKo)} (${escapeHtml(pt.headingEn)})</h2>
      </div>
      <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
        <div class="ppt-scripture-box" style="padding: 1.3rem 1.5rem; overflow-y: auto;">
          <div class="ppt-box-header" style="margin-bottom: 0.85rem;">
            <span class="ppt-box-lang">🇰🇷 한국어 안내 (Korean)</span>
            <span class="ppt-box-label">GUIDE 0${pt.num}</span>
          </div>
          <div style="font-size: 1.12rem; font-weight: 800; color: #ffffff; line-height: 1.8; white-space: pre-line; font-style: normal;">
            ${escapeHtml(pt.titleKo)}
          </div>
        </div>
        <div class="ppt-scripture-box" style="padding: 1.3rem 1.5rem; overflow-y: auto;">
          <div class="ppt-box-header" style="margin-bottom: 0.85rem;">
            <span class="ppt-box-lang">🇺🇸 English Guide (1:1 Size &amp; Bold)</span>
            <span class="ppt-box-label">GUIDE 0${pt.num}</span>
          </div>
          <div style="font-size: 1.12rem; font-weight: 800; color: #38bdf8; line-height: 1.8; white-space: pre-line; font-style: normal;">
            ${escapeHtml(pt.titleEn)}
          </div>
        </div>
      </div>
    `;
  } else if (data.isProtoGospel) {
    if (index === 1) {
      // Slide 2: Core Scripture Verses (ONLY Genesis 3:15 & Genesis 3:21)
      slideContent.innerHTML = `
        <div class="ppt-slide-header" style="margin-bottom: 1rem;">
          <div class="ppt-slide-step-badge">STEP 2 : SCRIPTURE READING (본문 성경 말씀 낭독)</div>
          <h2 class="ppt-slide-main-title" style="font-size: 1.85rem;">📖 본문 성경 말씀 (Scripture) — ${escapeHtml(data.scripture)}</h2>
        </div>
        <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
          <div class="ppt-scripture-box" style="padding: 1.4rem 1.6rem; overflow-y: auto; display: flex; flex-direction: column; justify-content: center;">
            <div class="ppt-box-header" style="margin-bottom: 1.1rem;">
              <span class="ppt-box-lang">🇰🇷 한국어 성경 (개역개정)</span>
              <span class="ppt-box-label">창세기 3:15, 21</span>
            </div>
            ${data.scriptureKorean.map(v => `
              <div class="ppt-verse-row" style="margin-bottom: 1.25rem; line-height: 1.75; font-size: 1.25rem; font-weight: 800; padding: 0.9rem 1.1rem; background: rgba(30, 41, 59, 0.72); border-radius: 12px; border-left: 4px solid #fde047;">
                <span class="ppt-verse-num" style="font-size: 1.25rem; font-weight: 800; color: #fde047; margin-right: 0.5rem;">${escapeHtml(v.verse)}</span>
                <span style="font-size: 1.25rem; font-weight: 800; color: #ffffff; font-style: normal;">${escapeHtml(v.text)}</span>
              </div>
            `).join('')}
          </div>
          <div class="ppt-scripture-box" style="padding: 1.4rem 1.6rem; overflow-y: auto; display: flex; flex-direction: column; justify-content: center;">
            <div class="ppt-box-header" style="margin-bottom: 1.1rem;">
              <span class="ppt-box-lang">🇺🇸 English Bible (NIV)</span>
              <span class="ppt-box-label">Genesis 3:15, 21</span>
            </div>
            ${data.scriptureEnglish.map(v => `
              <div class="ppt-verse-row" style="margin-bottom: 1.25rem; line-height: 1.75; font-size: 1.25rem; font-weight: 800; font-style: normal; padding: 0.9rem 1.1rem; background: rgba(30, 41, 59, 0.72); border-radius: 12px; border-left: 4px solid #38bdf8;">
                <span class="ppt-verse-num" style="font-size: 1.25rem; font-weight: 800; color: #38bdf8; margin-right: 0.5rem; font-style: normal;">${escapeHtml(v.verse)}</span>
                <span style="font-size: 1.25rem; font-weight: 800; color: #7dd3fc; font-style: normal;">${escapeHtml(v.text)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      // Slides 3, 4, 5, 6 -> Points 1, 2, 3, 4 (1:1 identical Korean & English font size and bold weight!)
      const pt = data.points[index - 2] || data.points[0];
      slideContent.innerHTML = `
        <div class="ppt-slide-header" style="margin-bottom: 0.9rem;">
          <div class="ppt-slide-step-badge">STEP 2 : 5-MINUTE GOSPEL MESSAGE — PART 0${pt.num}</div>
          <h2 class="ppt-slide-main-title" style="font-size: 1.8rem;">📌 ${escapeHtml(pt.headingKo)} (${escapeHtml(pt.headingEn)})</h2>
        </div>
        <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
          <div class="ppt-scripture-box" style="padding: 1.3rem 1.5rem; overflow-y: auto;">
            <div class="ppt-box-header" style="margin-bottom: 0.85rem;">
              <span class="ppt-box-lang">🇰🇷 한국어 (Korean)</span>
              <span class="ppt-box-label">PART 0${pt.num}</span>
            </div>
            <div style="font-size: 1.12rem; font-weight: 800; color: #ffffff; line-height: 1.8; white-space: pre-line; font-style: normal;">
              ${escapeHtml(pt.titleKo)}
            </div>
          </div>
          <div class="ppt-scripture-box" style="padding: 1.3rem 1.5rem; overflow-y: auto;">
            <div class="ppt-box-header" style="margin-bottom: 0.85rem;">
              <span class="ppt-box-lang">🇺🇸 English (1:1 Size &amp; Bold)</span>
              <span class="ppt-box-label">PART 0${pt.num}</span>
            </div>
            <div style="font-size: 1.12rem; font-weight: 800; color: #38bdf8; line-height: 1.8; white-space: pre-line; font-style: normal;">
              ${escapeHtml(pt.titleEn)}
            </div>
          </div>
        </div>
      `;
    }
  } else if (totalSlides === 6) {
    if (index === 1 || index === 2) {
      // 6 Slides Mode: Slide 2 (Verses 1-7), Slide 3 (Verses 8-14)
      const isFirstHalf = (index === 1);
      const versesKo = isFirstHalf ? data.scriptureKorean.slice(0, 7) : data.scriptureKorean.slice(7);
      const versesEn = isFirstHalf ? data.scriptureEnglish.slice(0, 7) : data.scriptureEnglish.slice(7);
      const partLabelKo = isFirstHalf ? "① (창세기 3:1-7)" : "② (창세기 3:8-14)";
      const partLabelEn = isFirstHalf ? "PART 1 (v.1-7)" : "PART 2 (v.8-14)";

      slideContent.innerHTML = `
        <div class="ppt-slide-header" style="margin-bottom: 1rem;">
          <div class="ppt-slide-step-badge">STEP 2 : SCRIPTURE READING ${partLabelEn}</div>
          <h2 class="ppt-slide-main-title" style="font-size: 1.85rem;">📖 본문 성경 말씀 낭독 ${partLabelKo} — ${escapeHtml(data.scripture)}</h2>
        </div>
        <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
          <div class="ppt-scripture-box" style="padding: 1.1rem 1.3rem;">
            <div class="ppt-box-header" style="margin-bottom: 0.7rem;">
              <span class="ppt-box-lang">🇰🇷 한국어 성경 (개역개정)</span>
              <span class="ppt-box-label">${isFirstHalf ? "창세기 3:1-7" : "창세기 3:8-14"}</span>
            </div>
            ${versesKo.map(v => `
              <div class="ppt-verse-row" style="margin-bottom: 0.75rem; line-height: 1.6; font-size: 1.05rem; font-weight: 700;">
                <span class="ppt-verse-num">${escapeHtml(v.verse)}</span>
                <span>${highlightKoreanPptText(v.text)}</span>
              </div>
            `).join('')}
          </div>
          <div class="ppt-scripture-box" style="padding: 1.1rem 1.3rem;">
            <div class="ppt-box-header" style="margin-bottom: 0.7rem;">
              <span class="ppt-box-lang">🇺🇸 English Bible (NIV)</span>
              <span class="ppt-box-label">${isFirstHalf ? "Genesis 3:1-7" : "Genesis 3:8-14"}</span>
            </div>
            ${versesEn.map(v => `
              <div class="ppt-verse-row" style="margin-bottom: 0.75rem; line-height: 1.6; font-size: 1.05rem; font-weight: 700; font-style: normal;">
                <span class="ppt-verse-num">${escapeHtml(v.verse)}</span>
                <span>${highlightEnglishPptText(v.text)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (index === 3) {
      // Slide 4: Point 1 (1. 모든 인간의 근본문제)
      const pt = data.points[0];
      slideContent.innerHTML = `
        <div class="ppt-slide-header" style="margin-bottom: 1rem;">
          <div class="ppt-slide-step-badge">STEP 2 : 5-MINUTE GOSPEL MESSAGE — POINT 01</div>
          <h2 class="ppt-slide-main-title" style="font-size: 1.85rem;">📌 1. 모든 인간의 근본문제 (1. The Fundamental Problem of All Humanity)</h2>
        </div>
        <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
          <div class="ppt-scripture-box" style="padding: 1.4rem 1.6rem;">
            <div class="ppt-box-header" style="margin-bottom: 1rem;">
              <span class="ppt-box-lang">🇰🇷 한국어 (Korean)</span>
              <span class="ppt-box-label">POINT 01</span>
            </div>
            <div style="font-size: 1.15rem; font-weight: 700; color: #ffffff; line-height: 1.9; white-space: pre-line;">
              ${highlightKoreanPptText(pt.titleKo)}
            </div>
          </div>
          <div class="ppt-scripture-box" style="padding: 1.4rem 1.6rem;">
            <div class="ppt-box-header" style="margin-bottom: 1rem;">
              <span class="ppt-box-lang">🇺🇸 English</span>
              <span class="ppt-box-label">POINT 01</span>
            </div>
            <div style="font-size: 1.15rem; font-weight: 700; color: #38bdf8; line-height: 1.9; white-space: pre-line; font-style: normal;">
              ${highlightEnglishPptText(pt.titleEn)}
            </div>
          </div>
        </div>
      `;
    } else if (index === 4) {
      // Slide 5: Point 2 (2. 그래서 찾아온 문제 - 10가지 세부 항목 전문 100% 수록)
      const pt = data.points[1];
      slideContent.innerHTML = `
        <div class="ppt-slide-header" style="margin-bottom: 0.8rem;">
          <div class="ppt-slide-step-badge">STEP 2 : 5-MINUTE GOSPEL MESSAGE — POINT 02</div>
          <h2 class="ppt-slide-main-title" style="font-size: 1.85rem;">📌 2. 그래서 찾아온 문제 (2. The Problems That Ensued — 10 Key Issues)</h2>
        </div>
        <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
          <div class="ppt-scripture-box" style="padding: 1.1rem 1.3rem; overflow-y: auto;">
            <div class="ppt-box-header" style="margin-bottom: 0.8rem;">
              <span class="ppt-box-lang">🇰🇷 한국어 (Korean) — 10가지 세부 항목 전문</span>
              <span class="ppt-box-label">POINT 02</span>
            </div>
            <div style="font-size: 1.05rem; font-weight: 700; color: #ffffff; line-height: 1.7; white-space: pre-line;">
              ${highlightKoreanPptText(pt.titleKo)}
            </div>
          </div>
          <div class="ppt-scripture-box" style="padding: 1.1rem 1.3rem; overflow-y: auto;">
            <div class="ppt-box-header" style="margin-bottom: 0.8rem;">
              <span class="ppt-box-lang">🇺🇸 English — 10 Key Issues Unabridged</span>
              <span class="ppt-box-label">POINT 02</span>
            </div>
            <div style="font-size: 1.05rem; font-weight: 700; color: #38bdf8; line-height: 1.7; white-space: pre-line; font-style: normal;">
              ${highlightEnglishPptText(pt.titleEn)}
            </div>
          </div>
        </div>
      `;
    } else if (index === 5) {
      // Slide 6: Point 3 (3. 인간의 현주소 - 절대절망 & 전적타락 & 언약 결론)
      const pt = data.points[2];
      slideContent.innerHTML = `
        <div class="ppt-slide-header" style="margin-bottom: 0.8rem;">
          <div class="ppt-slide-step-badge">STEP 2 : 5-MINUTE GOSPEL MESSAGE — POINT 03</div>
          <h2 class="ppt-slide-main-title" style="font-size: 1.85rem;">📌 3. 인간의 현주소 (3. The Current State of Humanity — Absolute Despair)</h2>
        </div>
        <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
          <div class="ppt-scripture-box" style="padding: 1.2rem 1.4rem; overflow-y: auto;">
            <div class="ppt-box-header" style="margin-bottom: 0.9rem;">
              <span class="ppt-box-lang">🇰🇷 한국어 (Korean) — 전적타락 &amp; 언약 결론</span>
              <span class="ppt-box-label">POINT 03</span>
            </div>
            <div style="font-size: 1.12rem; font-weight: 700; color: #ffffff; line-height: 1.85; white-space: pre-line;">
              ${highlightKoreanPptText(pt.titleKo)}
            </div>
          </div>
          <div class="ppt-scripture-box" style="padding: 1.2rem 1.4rem; overflow-y: auto;">
            <div class="ppt-box-header" style="margin-bottom: 0.9rem;">
              <span class="ppt-box-lang">🇺🇸 English — Total Depravity &amp; Covenant Conclusion</span>
              <span class="ppt-box-label">POINT 03</span>
            </div>
            <div style="font-size: 1.12rem; font-weight: 700; color: #38bdf8; line-height: 1.85; white-space: pre-line; font-style: normal;">
              ${highlightEnglishPptText(pt.titleEn)}
            </div>
          </div>
        </div>
      `;
    }
  } else if (totalSlides === 3 && index === 1) {
    // 3 Slides Mode (e.g. Genesis 1:27-28 Original Blessing)
    slideContent.innerHTML = `
      <div class="ppt-slide-header" style="margin-bottom: 1.2rem;">
        <div class="ppt-slide-step-badge">STEP 2 : SCRIPTURE READING</div>
        <h2 class="ppt-slide-main-title" style="font-size: 2rem;">📖 본문 성경 말씀 낭독 — ${escapeHtml(data.scripture)}</h2>
      </div>
      <div class="ppt-scripture-grid" style="flex: 1; gap: 1.2rem; min-height: 0;">
        <div class="ppt-scripture-box" style="padding: 1.3rem 1.5rem;">
          <div class="ppt-box-header">
            <span class="ppt-box-lang">🇰🇷 한국어 성경 (개역개정)</span>
            <span class="ppt-box-label">${escapeHtml(data.scripture.split(' ')[0] + ' ' + (data.scripture.split(' ')[1] || ''))}</span>
          </div>
          ${data.scriptureKorean.map(v => `
            <div class="ppt-verse-row" style="margin-bottom: 1rem; line-height: 1.7; font-size: 1.12rem; font-weight: 700;">
              <span class="ppt-verse-num">${escapeHtml(v.verse)}</span>
              <span>${highlightKoreanPptText(v.text)}</span>
            </div>
          `).join('')}
        </div>
        <div class="ppt-scripture-box" style="padding: 1.3rem 1.5rem;">
          <div class="ppt-box-header">
            <span class="ppt-box-lang">🇺🇸 English Bible (NIV)</span>
            <span class="ppt-box-label">${escapeHtml(data.scripture.split('(')[1] ? data.scripture.split('(')[1].replace(')', '') : 'Scripture')}</span>
          </div>
          ${data.scriptureEnglish.map(v => `
            <div class="ppt-verse-row" style="margin-bottom: 1rem; line-height: 1.7; font-size: 1.12rem; font-weight: 700; font-style: normal;">
              <span class="ppt-verse-num">${escapeHtml(v.verse)}</span>
              <span>${highlightEnglishPptText(v.text)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    // 3-Slide Mode Final Slide: 5-Minute Gospel Message Summary (index === 2)
    slideContent.innerHTML = `
      <div class="ppt-slide-header" style="margin-bottom: 0.8rem;">
        <div class="ppt-slide-step-badge">STEP 2 : 5-MINUTE GOSPEL MESSAGE SUMMARY</div>
        <h2 class="ppt-slide-main-title" style="font-size: 1.85rem;">📌 5분 복음 메시지 요약 (Summary of the 5-Minute Gospel Message)</h2>
      </div>
      <div class="ppt-points-grid" style="flex: 1; min-height: 0; margin-top: 0.5rem; gap: 1rem; display: grid; grid-template-columns: repeat(${data.points.length}, 1fr);">
        ${data.points.map(pt => `
          <div class="ppt-point-card" style="padding: 1.2rem 1.3rem; display: flex; flex-direction: column; overflow-y: auto; background: rgba(15, 23, 42, 0.92); border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 16px;">
            <div class="ppt-point-top" style="margin-bottom: 0.6rem; display: flex; align-items: center;">
              <span class="ppt-point-num" style="font-size: 1.05rem; font-weight: 900; color: #38bdf8; background: rgba(56, 189, 248, 0.18); padding: 0.25rem 0.75rem; border-radius: 9999px;">0${pt.num}</span>
            </div>
            <div class="ppt-point-title-ko" style="font-size: 1.02rem; font-weight: 800; color: #ffffff; line-height: 1.55; margin-bottom: 0.75rem; white-space: pre-line;">
              ${highlightKoreanPptText(pt.titleKo)}
            </div>
            ${pt.titleEn ? `
              <div class="ppt-point-title-en" style="font-size: 1.02rem; color: #38bdf8; font-weight: 800; font-style: normal; line-height: 1.55; border-top: 1px dashed rgba(56, 189, 248, 0.35); padding-top: 0.75rem; white-space: pre-line; margin-top: auto;">
                ${highlightEnglishPptText(pt.titleEn)}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }
}

function togglePptFullscreen() {
  const container = document.getElementById('wordPptContainer');
  const fsIcon = document.getElementById('pptFullscreenIcon');
  if (!document.fullscreenElement) {
    if (container && container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else if (container && container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen();
    }
    if (fsIcon) fsIcon.textContent = '🗗';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    if (fsIcon) fsIcon.textContent = '🖥️';
  }
}
window.togglePptFullscreen = togglePptFullscreen;

function switchWordPdfTab(tabName) {
  const tabEmbed = document.getElementById('btnWordPdfTabEmbed');
  const tabHtml = document.getElementById('btnWordPdfTabHtml');
  const paneEmbed = document.getElementById('wordPdfEmbedPane');
  const paneHtml = document.getElementById('wordPdfPrintArea');

  if (tabName === 'embed') {
    if (tabEmbed) {
      tabEmbed.classList.add('btn-primary');
      tabEmbed.classList.remove('btn-ghost');
      tabEmbed.style.color = '#fff';
    }
    if (tabHtml) {
      tabHtml.classList.remove('btn-primary');
      tabHtml.classList.add('btn-ghost');
      tabHtml.style.color = '#cbd5e1';
    }
    if (paneEmbed) paneEmbed.style.display = 'flex';
    if (paneHtml) paneHtml.style.display = 'none';
  } else {
    if (tabEmbed) {
      tabEmbed.classList.remove('btn-primary');
      tabEmbed.classList.add('btn-ghost');
      tabEmbed.style.color = '#cbd5e1';
    }
    if (tabHtml) {
      tabHtml.classList.add('btn-primary');
      tabHtml.classList.remove('btn-ghost');
      tabHtml.style.color = '#fff';
    }
    if (paneEmbed) paneEmbed.style.display = 'none';
    if (paneHtml) paneHtml.style.display = 'block';
  }
}
window.switchWordPdfTab = switchWordPdfTab;

// 10월 4일 원래인간 완본 HTML (A4 1장 규격)
function getOriginalBlessingHtml() {
  return `
    <div class="no-print" style="margin-bottom: 1.4rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.8rem; flex-wrap: wrap; gap: 0.5rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span style="background: #e0f2fe; color: #0369a1; font-weight: 800; font-size: 0.82rem; padding: 0.25rem 0.65rem; border-radius: 9999px;">
          📄 공식 원본 규격 A4 (10월 4일 말씀)
        </span>
        <span style="font-size: 0.88rem; color: #475569; font-weight: 700;">
          원래인간 (Original Blessing) · 본문 (창 1:27-28)
        </span>
      </div>
      <div style="font-size: 0.82rem; color: #64748b; font-weight: 600;">
        🖨️ 인쇄 시 규격 A4 1장에 맞춰 깔끔하게 출력됩니다
      </div>
    </div>

    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.75;">
      <!-- Korean Section -->
      <div style="margin-bottom: 3.2rem;">
        <h1 style="font-size: 1.35rem; font-weight: 800; color: #111827; margin: 0 0 1rem 0; letter-spacing: -0.01em;">
          원래인간 (Original Blessing)
        </h1>
        <div style="font-size: 1.08rem; font-weight: 700; color: #111827; margin-bottom: 1.8rem;">
          본문 (창 1:27-28)
        </div>

        <div style="margin-bottom: 1.6rem;">
          <div style="font-size: 1.05rem; font-weight: 700; color: #111827; margin-bottom: 0.45rem;">
            1. 하나님의 형상-하나님처럼 다 되는 인간(모든것이 다스려지는 인간)
          </div>
          <div style="font-size: 1.02rem; font-weight: 400; color: #1f2937; line-height: 1.75; padding-left: 1.2rem;">
            지금의 우리는 나라, 민족, 사회, 가정, 부부관계, 자식, 특히 내자신도<br>
            다스려지지 않는다.
          </div>
        </div>

        <div style="margin-bottom: 1.6rem;">
          <div style="font-size: 1.05rem; font-weight: 700; color: #111827; margin-bottom: 0.45rem;">
            2. 하나님의 형상이 회복된 증인들
          </div>
          <div style="font-size: 1.02rem; font-weight: 400; color: #1f2937; line-height: 1.75; padding-left: 1.2rem;">
            구약-다윗 (시 23 부족함이 없다) 신약-바울 (빌 4:16 능력주시는 자 안에서 다<br>
            된다) 이 의미는 예수 믿는다해서 암도 안 걸리고 죽지도 않는 다는 말이 아니다,<br>
            모든 문제가 문제되어지지않고 다스려 진다는 말이다.
          </div>
        </div>

        <div>
          <div style="font-size: 1.05rem; font-weight: 700; color: #111827;">
            3. 후대- 이 하나님 형상이 회복되도록 도와야한다
          </div>
        </div>
      </div>

      <!-- English Section (Identical 1:1 Font Size & Bold Weight strictly adhering to GEMINI.md) -->
      <div>
        <h1 style="font-size: 1.35rem; font-weight: 800; color: #111827; margin: 0 0 1rem 0; letter-spacing: -0.01em; font-style: normal;">
          Original Blessing
        </h1>
        <div style="font-size: 1.08rem; font-weight: 700; color: #111827; margin-bottom: 1.8rem; font-style: normal;">
          Scripture (Genesis 1:27-28)
        </div>

        <div style="margin-bottom: 1.6rem;">
          <div style="font-size: 1.05rem; font-weight: 700; color: #111827; margin-bottom: 0.45rem; font-style: normal;">
            1. The Image of God—A human being who resemble God’s character/ nature (one who exercises dominion over all things).
          </div>
          <div style="font-size: 1.02rem; font-weight: 400; color: #1f2937; line-height: 1.75; padding-left: 1.2rem; font-style: normal;">
            In our current state, we fail to exercise dominion—whether over our nation, people, society, family, marital relationships, children, or even ourselves.
          </div>
        </div>

        <div style="margin-bottom: 1.6rem;">
          <div style="font-size: 1.05rem; font-weight: 700; color: #111827; margin-bottom: 0.45rem; font-style: normal;">
            2. Witnesses in whom the Image of God has been restored.
          </div>
          <div style="font-size: 1.02rem; font-weight: 400; color: #1f2937; line-height: 1.75; padding-left: 1.2rem; font-style: normal;">
            In the Old Testament, there is David (Psalm 23: "I lack nothing"); in the New Testament, there is Paul (Philippians 4:13: "I can do all things through Him who gives me strength"). This does not mean that believing in Jesus guarantees immunity from cancer or death; rather, it means that no problem remains a "problem"—instead, all things come under one’s dominion.
          </div>
        </div>

        <div>
          <div style="font-size: 1.05rem; font-weight: 700; color: #111827; font-style: normal;">
            3. The Next Generation – We must help them restore this image of God.
          </div>
        </div>
      </div>
    </div>
  `;
}

// 11월 1일 원죄 (창세기 3장 문제) 완본 HTML (A4 5장 규격, 원본 노란색 형광펜 하이라이트 완벽 반영)
function getOriginalSinHtml() {
  return `
    <div class="no-print" style="margin-bottom: 1.4rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.8rem; flex-wrap: wrap; gap: 0.5rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span style="background: #fef08a; color: #854d0e; font-weight: 800; font-size: 0.82rem; padding: 0.25rem 0.65rem; border-radius: 9999px;">
          📄 공식 원본 규격 A4 (11월 1일 예배 말씀 · 5페이지 완본)
        </span>
        <span style="font-size: 0.88rem; color: #475569; font-weight: 700;">
          원죄 (Original Sin) — 창세기 3장 문제 · 본문 (창 3:1-14)
        </span>
      </div>
      <div style="font-size: 0.82rem; color: #64748b; font-weight: 600;">
        🖨️ 인쇄 시 원본 규격 A4 5장으로 분할되어 깔끔하게 출력됩니다
      </div>
    </div>

    <!-- Page 1 (Korean Scripture Genesis 3:1-14) -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.8; margin-bottom: 2rem; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.6rem; margin-bottom: 1.5rem;">
        <h1 style="font-size: 1.35rem; font-weight: 800; color: #111827; margin: 0; letter-spacing: -0.01em;">
          원죄 (Original Sin)
        </h1>
        <span style="font-size: 0.8rem; color: #94a3b8; font-weight: 600;">Page 1 / 5</span>
      </div>
      <div style="font-size: 1.08rem; font-weight: 700; color: #111827; margin-bottom: 1.5rem;">
        본문 (창 3:1-14)
      </div>

      <div style="font-size: 1.02rem; color: #1f2937; line-height: 1.85;">
        <p style="margin-bottom: 0.8rem;"><strong>1</strong> 그런데 뱀은 여호와 하나님이 지으신 들짐승 중에 가장 간교하니라 뱀이 여자에게 물어 이르되 하나님이 참으로 너희에게 동산 모든 나무의 열매를 먹지 말라 하시더냐</p>
        <p style="margin-bottom: 0.8rem;"><strong>2</strong> 여자가 뱀에게 말하되 동산 나무의 열매를 우리가 먹을 수 있으나</p>
        <p style="margin-bottom: 0.8rem;"><strong>3</strong> 동산 중앙에 있는 나무의 열매는 하나님의 말씀에 너희는 먹지도 말고 만지지도 말라 너희가 죽을까 하노라 하셨느니라</p>
        <p style="margin-bottom: 0.8rem;"><strong>4</strong> 뱀이 여자에게 이르되 너희가 결코 죽지 아니하리라</p>
        <p style="margin-bottom: 0.8rem;"><strong>5</strong> 너희가 그것을 먹는 날에는 너희 눈이 밝아져 <mark class="pdf-highlight">하나님과 같이 되어 선악을 알 줄</mark> 하나님이 아심이니라</p>
        <p style="margin-bottom: 0.8rem;"><strong>6</strong> 여자가 그 나무를 본즉 먹음직도 하고 보암직도 하고 지혜롭게 할 만큼 탐스럽기도 한 나무인지라 여자가 그 열매를 따먹고 자기와 함께 있는 남편에게도 주매 그도 먹은지라</p>
        <p style="margin-bottom: 0.8rem;"><strong>7</strong> 이에 그들의 <mark class="pdf-highlight">눈이 밝아져 자기들이 벗은 줄을 알고 무화과나무 잎을 엮어 치마로</mark> 삼았더라</p>
        <p style="margin-bottom: 0.8rem;"><strong>8</strong> 그들이 그 날 바람이 불 때 동산에 거니시는 여호와 하나님의 소리를 듣고 아담과 그의 아내가 여호와 하나님의 <mark class="pdf-highlight">낯을 피하여</mark> 동산 나무 사이에 <mark class="pdf-highlight">숨은지라</mark></p>
        <p style="margin-bottom: 0.8rem;"><strong>9</strong> 여호와 하나님이 아담을 부르시며 그에게 이르시되 네가 어디 있느냐</p>
        <p style="margin-bottom: 0.8rem;"><strong>10</strong> 이르되 내가 동산에서 하나님의 소리를 듣고 내가 벗었으므로 <mark class="pdf-highlight">두려워하여</mark> 숨었나이다</p>
        <p style="margin-bottom: 0.8rem;"><strong>11</strong> 이르시되 누가 너의 벗었음을 네게 알렸느냐 내가 네게 먹지 말라 명한 그 나무 열매를 네가 먹었느냐</p>
        <p style="margin-bottom: 0.8rem;"><strong>12</strong> 아담이 이르되 <mark class="pdf-highlight">하나님이 주셔서 나와 함께 있게 하신 여자</mark> 그가 그 나무 열매를 내게 주므로 내가 먹었나이다</p>
        <p style="margin-bottom: 0.8rem;"><strong>13</strong> 여호와 하나님이 여자에게 이르시되 네가 어찌하여 이렇게 하였느냐 여자가 이르되 뱀이 나를 <mark class="pdf-highlight">꾀므로</mark> 내가 먹었나이다</p>
        <p style="margin-bottom: 0.8rem;"><strong>14</strong> 여호와 하나님이 뱀에게 이르시되 네가 이렇게 하였으니 네가 모든 가축과 들의 모든 짐승보다 더욱 저주를 받아 배로 다니고 살아 있는 동안 흙을 먹을지니라</p>
      </div>
    </div>

    <!-- Page 2 (Korean Message: 서론, 1. 근원적 문제, 2. 창 3장 문제, 3. 절대절망 & 결론) -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.78; margin-bottom: 2rem; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0284c7; padding-bottom: 0.6rem; margin-bottom: 1.3rem;">
        <span style="font-size: 1.15rem; font-weight: 800; color: #111827;">2. 원죄 — 절대절망에 빠진 나 (창 3장)</span>
        <span style="font-size: 0.8rem; color: #0284c7; font-weight: 700;">Page 2 / 5 (Korean)</span>
      </div>

      <div style="background: #fef9c3; border-left: 4px solid #eab308; border-radius: 6px; padding: 0.85rem 1.05rem; margin-bottom: 1.4rem; font-size: 1.02rem; font-weight: 700; color: #0f172a; line-height: 1.78;">
        <p style="margin-bottom: 0.5rem;">하나님의 무한한 능력을 누리며 모든 것을 만족하고 모든 것을 다스릴 수 있었던 나였는데 왜 절대절망에 빠져 있는가? 왜 모든 것을 그렇게 비관적으로 보는가라고 질문할 수 있다. 비관적으로 보는 게 아니라 영적인 사실이다.</p>
        <p style="margin: 0;"><strong>왜 절대절망 속에 빠진 것일까?</strong> 하나님이 먹지 말라 하신 선악과는 하나님의 명령에 대한 신뢰, 곧 믿음의 상징이다. 하나님이 치사하게 과일 하나 따 먹었다고 모든 인간을 이 처절한 멸망 속에 던져 넣으신 게 아니다. 아담과 하와가 불신앙해서 창세기 3장 문제가 이 땅에 찾아온 것이다. 불신앙은 신뢰하지 않는다는 말이다. 부부관계, 인간관계, 사업관계, 이 땅의 모든 관계는 신뢰로 이루어진다. 신뢰가 무너지면 관계는 깨어지는 것이다. 인간이 사탄의 말을 신뢰하고 하나님의 말씀을 버림으로 신뢰가 깨어지면서 하나님과 헤어지게 된 것이다. 놀랍게도 깨어진 관계가 회복되는 길도 오직 하나, 예수님을 믿는 것 곧 신뢰함으로 하나님을 다시 만나 관계가 회복되는 것이다.</p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.6rem;">
          1. 한 사람도 예외없이 모든 인간은 근원적인 문제를 가지게 됐다.
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.8rem; line-height: 1.8;">
          <p style="margin-bottom: 0.35rem;"><strong>1) 하나님 떠남 (창 3:1-6)</strong></p>
          <p style="margin-bottom: 0.35rem;"><strong>2) 죄 (롬 3:10, 23)</strong> — 죄를 안 짓고 살 수 없는 상태가 됨</p>
          <p style="margin-bottom: 0.35rem;"><strong>3) 사탄 (요 8:44)</strong> — 사탄이 영혼의 아비가 되어 아무리 몸부림쳐도 빠져 나올 수 없게 됨</p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.6rem;">
          2. 창 3장 문제가 무엇인가?
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.8rem; line-height: 1.8;">
          <p style="margin-bottom: 0.35rem;">1) 창 3:5 <mark class="pdf-highlight">하나님과 같이 되어</mark> — 자기가 신이 되고 싶은 (New Age 근본 사상: 하나님 없이 인간 스스로 신이 될 수 있다는 사상)</p>
          <p style="margin-bottom: 0.35rem;">2) 창 3:5 <mark class="pdf-highlight">선악을</mark> — 판단, 정죄</p>
          <p style="margin-bottom: 0.35rem;">3) 창 3:7 <mark class="pdf-highlight">눈이 밝아져</mark> — 영적 눈이 닫히고 육신의 눈 열림</p>
          <p style="margin-bottom: 0.35rem;">4) 창 3:7 <mark class="pdf-highlight">벗은 줄을 알고</mark> — 수치심</p>
          <p style="margin-bottom: 0.35rem;">5) 창 3:7 <mark class="pdf-highlight">무화과나무 잎을 엮어 치마</mark> — 포장, 율법, 윤리, 도덕, 착함, 진실</p>
          <p style="margin-bottom: 0.35rem;">6) 창 3:8 <mark class="pdf-highlight">낯을 피하여</mark> — 하나님의 낯을 피할 수 있을 거라는 어리석음</p>
          <p style="margin-bottom: 0.35rem;">7) 창 3:8 <mark class="pdf-highlight">숨은지라</mark> — 죄의식</p>
          <p style="margin-bottom: 0.35rem;">8) 창 3:10 <mark class="pdf-highlight">두려워하여</mark> — 걱정, 염려, 두려움</p>
          <p style="margin-bottom: 0.35rem;">9) 창 3:12 <mark class="pdf-highlight">하나님이 주셔서</mark> — 원망</p>
          <p style="margin-bottom: 0.35rem;">10) 창 3:13 <mark class="pdf-highlight">뱀이 나를 꾀므로</mark> — 핑계</p>
          <p style="margin-top: 0.45rem; color: #0369a1;">인간의 근원적인 문제는 처음부터 지금까지 동일하다.</p>
        </div>
      </div>

      <div style="background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 1rem 1.2rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.55rem;">
          3. 인간의 현주소 — <mark class="pdf-highlight">절대절망</mark>
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; line-height: 1.8;">
          <p style="margin-bottom: 0.6rem;">모든 게 다 안 되는 상태가 돼 버렸다. 그래서 불안, 초조, 근심, 염려, 노이로제, 우울증, 무기력증, 무능력, 불면증, 대인기피증, 공황장애, 자살, 폭력, 알콜중독, 깨어진 관계, 스트레스 속에서 빠져나올 길을 찾지 못하고 고통 속에 살게 되어 버렸다.</p>
          <p style="font-weight: 800; color: #b91c1c; margin: 0;"><mark class="pdf-highlight">창 3장 문제는 아담과 하와의 문제가 아니고 바로 지금의 내 문제임을 알고, 오직 예수 그리스도 말고는 이 땅에 그 누구도 나를 하나님 만나게 해줄 수 없음을, 내 죄 문제를 해결할 수 없음을, 사탄의 손에서 나를 빠져나오게 할 수 없음을 믿을 때 절대절망에서 빠져 나오게 된다.</mark></p>
        </div>
      </div>
    </div>

    <!-- Page 3 (English Scripture Genesis 3:1-9) -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.8; margin-bottom: 2rem; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.6rem; margin-bottom: 1.5rem;">
        <span style="font-size: 0.95rem; font-weight: 700; color: #475569;">English Scripture (Genesis 3:1-9)</span>
        <span style="font-size: 0.8rem; color: #94a3b8; font-weight: 600;">Page 3 / 5</span>
      </div>

      <!-- English Section begins with 1:1 font size & bold weight as per GEMINI.md -->
      <div>
        <h1 style="font-size: 1.35rem; font-weight: 800; color: #111827; margin: 0 0 1rem 0; letter-spacing: -0.01em; font-style: normal;">
          Original Sin — Myself Fallen into Absolute Despair (Genesis 3)
        </h1>
        <div style="font-size: 1.08rem; font-weight: 700; color: #111827; margin-bottom: 1.5rem; font-style: normal;">
          Scripture (Genesis 3:1-14)
        </div>

        <div style="font-size: 1.02rem; color: #1f2937; line-height: 1.85; font-style: normal;">
          <p style="margin-bottom: 0.8rem;"><strong>1</strong> Now the serpent was more crafty than any of the wild animals the Lord God had made. He said to the woman, “Did God really say, ‘You must not eat from any tree in the garden’?”</p>
          <p style="margin-bottom: 0.8rem;"><strong>2</strong> The woman said to the serpent, “We may eat fruit from the trees in the garden,</p>
          <p style="margin-bottom: 0.8rem;"><strong>3</strong> but God did say, ‘You must not eat fruit from the tree that is in the middle of the garden, and you must not touch it, or you will die.’”</p>
          <p style="margin-bottom: 0.8rem;"><strong>4</strong> The serpent said to the woman, “You will not certainly die.</p>
          <p style="margin-bottom: 0.8rem;"><strong>5</strong> For God knows that when you eat from it your eyes will be opened, and <mark class="pdf-highlight">you will be like God, knowing good and evil.</mark>”</p>
          <p style="margin-bottom: 0.8rem;"><strong>6</strong> When the woman saw that the fruit of the tree was good for food and pleasing to the eye, and also desirable for gaining wisdom, she took some and ate it. She also gave some to her husband, who was with her, and he ate it.</p>
          <p style="margin-bottom: 0.8rem;"><strong>7</strong> Then <mark class="pdf-highlight">the eyes of both of them were opened, and they realized they were naked; so they sewed fig leaves together and made coverings for themselves.</mark></p>
          <p style="margin-bottom: 0.8rem;"><strong>8</strong> Then the man and his wife heard the sound of the Lord God as he was walking in the garden in the cool of the day, and <mark class="pdf-highlight">they hid</mark> from the Lord God among the trees of the garden.</p>
          <p style="margin-bottom: 0.8rem;"><strong>9</strong> But the Lord God called to the man, “Where are you?”</p>
        </div>
      </div>
    </div>

    <!-- Page 4 (English Scripture Genesis 3:10-14 & English Intro + Point 1) -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.8; margin-bottom: 2rem; position: relative; font-style: normal;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.6rem; margin-bottom: 1.5rem;">
        <span style="font-size: 0.95rem; font-weight: 700; color: #475569; font-style: normal;">English Scripture (Genesis 3:10-14) &amp; Message</span>
        <span style="font-size: 0.8rem; color: #94a3b8; font-weight: 600;">Page 4 / 5</span>
      </div>

      <div style="font-size: 1.02rem; color: #1f2937; line-height: 1.85; font-style: normal; margin-bottom: 1.6rem;">
        <p style="margin-bottom: 0.7rem;"><strong>10</strong> He answered, “I heard you in the garden, and <mark class="pdf-highlight">I was afraid</mark> because I was naked; so I hid.”</p>
        <p style="margin-bottom: 0.7rem;"><strong>11</strong> And he said, “Who told you that you were naked? Have you eaten from the tree that I commanded you not to eat from?”</p>
        <p style="margin-bottom: 0.7rem;"><strong>12</strong> Adam... He replied, "<mark class="pdf-highlight">The woman You put here</mark> with me—she gave me some fruit from the tree, and I ate it."</p>
        <p style="margin-bottom: 0.7rem;"><strong>13</strong> The Lord God said to the woman, "What is this you have done?" The woman said, "<mark class="pdf-highlight">The serpent deceived me</mark>, and I ate."</p>
        <p style="margin-bottom: 0.7rem;"><strong>14</strong> The Lord God said to the serpent, "Because you have done this, cursed are you above all livestock and all wild animals! You will crawl on your belly and you will eat dust all the days of your life."</p>
      </div>

      <div style="background: #fef9c3; border-left: 4px solid #eab308; border-radius: 6px; padding: 0.85rem 1.05rem; margin-bottom: 1.5rem; font-size: 1.02rem; font-weight: 700; color: #0f172a; line-height: 1.78; font-style: normal;">
        <p style="margin-bottom: 0.5rem;">I was created to enjoy God's infinite power, be satisfied with everything, and rule over all things—so why am I in absolute despair? Someone might ask, "Why do you view everything so pessimistically?" It is not pessimism; it is a spiritual fact.</p>
        <p style="margin: 0;"><strong>Why did we fall into absolute despair?</strong> The forbidden fruit symbolized trust—faith—in God's command. God did not pettily cast all humanity into ruin just because they ate a piece of fruit. The Genesis 3 problem entered this earth through Adam and Eve's unbelief. Unbelief means failing to trust. Every relationship on earth—marriage, human relationships, business—is built on trust. When trust collapses, the relationship breaks. Humanity trusted Satan's words and forsook God's Word, breaking trust and separating from God. Remarkably, the only way this broken relationship can be restored is also through one way: believing in Jesus—trusting Him to meet God again and restore our relationship.</p>
      </div>

      <div style="margin-bottom: 1.2rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.6rem; font-style: normal;">
          1. Without exception, every human being came to have a fundamental problem.
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.8rem; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.35rem;"><strong>1) Separation from God (Genesis 3:1-6)</strong></p>
          <p style="margin-bottom: 0.35rem;"><strong>2) Sin (Romans 3:10, 23)</strong> — A state in which no one can live without sinning.</p>
          <p style="margin-bottom: 0.35rem;"><strong>3) Satan (John 8:44)</strong> — Satan became the father of our soul; no matter how hard we struggle, we cannot escape.</p>
        </div>
      </div>
    </div>

    <!-- Page 5 (English Point 2, Point 3 & Conclusion) -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.8; position: relative; font-style: normal;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.6rem; margin-bottom: 1.5rem;">
        <span style="font-size: 0.95rem; font-weight: 700; color: #475569; font-style: normal;">English Message (Points 2 &amp; 3, Conclusion)</span>
        <span style="font-size: 0.8rem; color: #94a3b8; font-weight: 600;">Page 5 / 5</span>
      </div>

      <div style="margin-bottom: 1.6rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.6rem; font-style: normal;">
          2. What Is the Genesis 3 Problem?
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.8rem; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.35rem;">1) Gen 3:5 "<mark class="pdf-highlight">To become like God</mark>" — Wanting to be one's own god (New Age root ideology: humans can become gods without God).</p>
          <p style="margin-bottom: 0.35rem;">2) Gen 3:5 "<mark class="pdf-highlight">Knowing good and evil</mark>" — Judging and condemning.</p>
          <p style="margin-bottom: 0.35rem;">3) Gen 3:7 "<mark class="pdf-highlight">Their eyes were opened</mark>" — Spiritual eyes closed, physical eyes opened.</p>
          <p style="margin-bottom: 0.35rem;">4) Gen 3:7 "<mark class="pdf-highlight">Realized they were naked</mark>" — Shame.</p>
          <p style="margin-bottom: 0.35rem;">5) Gen 3:7 "<mark class="pdf-highlight">Sewed fig leaves together</mark>" — Covering up, legalism, ethics, morality, goodness, sincerity.</p>
          <p style="margin-bottom: 0.35rem;">6) Gen 3:8 "<mark class="pdf-highlight">Hid from His presence</mark>" — The foolishness of thinking one can hide from God.</p>
          <p style="margin-bottom: 0.35rem;">7) Gen 3:8 "<mark class="pdf-highlight">They hid</mark>" — A sense of guilt.</p>
          <p style="margin-bottom: 0.35rem;">8) Gen 3:10 "<mark class="pdf-highlight">I was afraid</mark>" — Worry, anxiety, and fear.</p>
          <p style="margin-bottom: 0.35rem;">9) Gen 3:12 "<mark class="pdf-highlight">The woman You put here</mark>" — Resentment and blaming others.</p>
          <p style="margin-bottom: 0.35rem;">10) Gen 3:13 "<mark class="pdf-highlight">The serpent deceived me</mark>" — Making excuses.</p>
          <p style="margin-top: 0.45rem; color: #0369a1; font-style: normal;">Humanity's root problem remains the same from the beginning until today.</p>
        </div>
      </div>

      <div style="background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 1rem 1.2rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.55rem; font-style: normal;">
          3. The Current State of Humanity — <mark class="pdf-highlight">Absolute Despair</mark>
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.65rem;">We fell into a state where nothing works—living in suffering without a way out amidst anxiety, restlessness, worry, neurosis, depression, helplessness, powerlessness, insomnia, social phobia, panic disorder, suicide, violence, alcoholism, broken relationships, and stress.</p>
          <p style="font-weight: 800; color: #b91c1c; font-style: normal; margin: 0;"><mark class="pdf-highlight">When we realize that the Genesis 3 problem is not just Adam and Eve's problem, but my own problem right now—and believe that no one on earth except Jesus Christ alone can bring me to God, solve my sin problem, and free me from Satan's hand—we escape from absolute despair.</mark></p>
        </div>
      </div>
    </div>
  `;
}

// 12월 6일 원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21) 완본 HTML (한·영 1:1 동일 크기 및 굵기 규격)
function getProtoGospelHtml() {
  return `
    <div class="no-print" style="margin-bottom: 1.4rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.8rem; flex-wrap: wrap; gap: 0.5rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span style="background: #fef08a; color: #854d0e; font-weight: 800; font-size: 0.82rem; padding: 0.25rem 0.65rem; border-radius: 9999px;">
          📄 공식 원본 규격 A4 (12월 6일 예배 말씀 · 한/영 완본)
        </span>
        <span style="font-size: 0.88rem; color: #475569; font-weight: 700;">
          원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21) · The Original Gospel – The Offspring of the Woman
        </span>
      </div>
      <div style="font-size: 0.82rem; color: #64748b; font-weight: 600;">
        🖨️ 인쇄 시 A4 규격으로 깔끔하게 출력됩니다 (한·영 1:1 동일 폰트 크기 &amp; 굵기)
      </div>
    </div>

    <!-- Page 1: Korean Message -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.8; margin-bottom: 2rem; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0284c7; padding-bottom: 0.6rem; margin-bottom: 1.4rem;">
        <h1 style="font-size: 1.35rem; font-weight: 800; color: #111827; margin: 0; letter-spacing: -0.01em;">
          원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21)
        </h1>
        <span style="font-size: 0.8rem; color: #0284c7; font-weight: 700;">Page 1 / 2 (Korean)</span>
      </div>

      <p style="font-size: 1.05rem; font-weight: 800; color: #0f172a; margin-bottom: 1.4rem; background: #fef9c3; padding: 0.75rem 1rem; border-left: 4px solid #eab308; border-radius: 6px;">
        절대 절망속에 빠져버린 인간을 버려두지 않으시고 하나님은 바로 구원의 문을 여셨다.
      </p>

      <div style="margin-bottom: 1.5rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">
          1. 아담의 후손
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.6rem; line-height: 1.8;">
          원죄를 가진 아담의 후손은 절대절망에서 단 한 사람도 빠져나올수 없다. 다른종교를 비방하려는것이 아니고 부처가 인간의 생로병사를 고민한 현명한 철학자일수 있지만 하나님은 아니다. 훌륭한 종교 지도자가 많겠지만 하나님은 아니다. 이들 모두 아담의 후손이기 때문에, 원죄가 있어 구원자가 될수 없다.
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">
          2. 여인의 후손 (창3:15)
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.6rem; line-height: 1.8;">
          <p style="margin-bottom: 0.3rem;">1) 인간을 구원할자는 여인의 후손, 즉 동정녀 마리아를 통해 오셔야하고,</p>
          <p style="margin-bottom: 0.3rem;">2) 참하나님이면서 참사람으로 오셔야한다</p>
          <p style="margin-bottom: 0.3rem;">3) 십자가에서 죽으셔야한다</p>
          <p style="margin-bottom: 0.3rem;">4) 부활하셔서 사탄의 머리를 깨뜨릴 권세가 있으셔야한다</p>
          <p style="margin-bottom: 0.5rem;">5) 재림주로 오실것이다.</p>
          <p style="font-weight: 800; color: #0369a1;"><mark class="pdf-highlight">이 모든것을 만족시키는 분은 인류 역사상 예수님 한분밖에 없다.</mark></p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem;">
          3. 구원의 방법- 가죽옷 (창3:21)
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.6rem; line-height: 1.8;">
          하나님은 인간을 절대 절망에서 건져내기위해 우리 죄 되신 짐승이 죽어 피를 흘리게했고 그 짐승의 가죽옷으로 우리의 수치를 가려주셨다. 우리의 어린양 예수께서 십자가에서 죽으셔서 피 흘려주셨고 그 피의 옷으로 우리 죄의 수치를 가려주신것이다.
        </div>
      </div>

      <div style="background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 1.1rem 1.25rem;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #b91c1c; margin-bottom: 0.55rem;">
          📌 기억할것
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; line-height: 1.8;">
          <p style="margin-bottom: 0.4rem;">• 하나님 앞에는 죄의 크기가 없다. 살인죄가 클까요 남을 미워한죄가 클까요? 성경은 같다고 말한다 (요일3:15)</p>
          <p style="margin-bottom: 0.4rem;">• 착하고 진실하면 될까요? 무엇이 죄일까요? 성경은 하나님 떠나있는 상태가 죄라서 아무도 죄를 안 짖고 살 사람이 없다고 말한다 (롬 3:23)</p>
          <p style="margin-bottom: 0.55rem;">• 죄로 오는 저주는 어느누구도 감당할수 없다. 우리는 모두 죄인이고 다 죽고 다 실패해도 우리가 할수 있는건 없다 (롬6:23)</p>
          <p style="font-size: 1.05rem; font-weight: 800; color: #0f172a;"><mark class="pdf-highlight">그래서 오직 여인의 후손(그리스도)이 오셔야했다. 그분을 통해서만 하나님을 만날수 있다. (요14:6)</mark></p>
        </div>
      </div>
    </div>

    <!-- Page 2: English Translation (1:1 Identical Font Size & Bold Weight per GEMINI.md) -->
    <div class="word-doc-sheet" style="color: #111827; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.8; position: relative; font-style: normal;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0284c7; padding-bottom: 0.6rem; margin-bottom: 1.4rem;">
        <h1 style="font-size: 1.35rem; font-weight: 800; color: #111827; margin: 0; letter-spacing: -0.01em; font-style: normal;">
          The Original Gospel (Genesis 3:15, 21) – The Offspring of the Woman
        </h1>
        <span style="font-size: 0.8rem; color: #0284c7; font-weight: 700; font-style: normal;">Page 2 / 2 (English)</span>
      </div>

      <p style="font-size: 1.05rem; font-weight: 800; color: #0f172a; margin-bottom: 1.4rem; background: #fef9c3; padding: 0.75rem 1rem; border-left: 4px solid #eab308; border-radius: 6px; font-style: normal;">
        God did not abandon humanity, who had fallen into absolute despair. Instead, He immediately opened the door to salvation.
      </p>

      <div style="margin-bottom: 1.5rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; font-style: normal;">
          1. The Descendants of Adam
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.6rem; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.4rem;">The descendants of Adam, who inherited original sin, cannot escape from absolute despair—not even a single person.</p>
          <p style="margin-bottom: 0.4rem;">I am not trying to criticize other religions. Buddha may have been a wise philosopher who deeply reflected on human birth, aging, sickness, and death, but he is not God.</p>
          <p style="margin-bottom: 0.2rem;">There may be many great religious leaders, but they are not God. All of them are descendants of Adam, and because they have original sin, they cannot be the Savior.</p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; font-style: normal;">
          2. The Offspring of the Woman (Genesis 3:15)
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.6rem; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.3rem;">1) The One who would save humanity had to come as the offspring of the woman, that is, through the Virgin Mary.</p>
          <p style="margin-bottom: 0.3rem;">2) He had to come as both fully God and fully man.</p>
          <p style="margin-bottom: 0.3rem;">3) He had to die on the cross.</p>
          <p style="margin-bottom: 0.3rem;">4) He had to rise from the dead and have the authority to crush Satan's head.</p>
          <p style="margin-bottom: 0.5rem;">5) He will come again as the returning Lord.</p>
          <p style="font-weight: 800; color: #0369a1; font-style: normal;"><mark class="pdf-highlight">Throughout all of human history, Jesus Christ is the only One who fulfills all these requirements.</mark></p>
        </div>
      </div>

      <div style="margin-bottom: 1.5rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #111827; margin-bottom: 0.5rem; font-style: normal;">
          3. The Way of Salvation – Garments of Skin (Genesis 3:21)
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; padding-left: 0.6rem; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.4rem;">For humanity to escape from absolute despair, an animal had to die and shed its blood because of our sins, and God covered our shame with garments made from its skin.</p>
          <p style="margin-bottom: 0.2rem;">Jesus, our Lamb of God, died on the cross and shed His blood for us. Through His blood, He covered the shame of our sins.</p>
        </div>
      </div>

      <div style="background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 1.1rem 1.25rem; font-style: normal;">
        <div style="font-size: 1.12rem; font-weight: 800; color: #b91c1c; margin-bottom: 0.55rem; font-style: normal;">
          📌 Things to Remember
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #1f2937; line-height: 1.8; font-style: normal;">
          <p style="margin-bottom: 0.4rem;">• Before God, there is no difference in the seriousness of sin. Which is the greater sin—murdering someone or hating someone? The Bible says they are the same. (1 John 3:15) Is it enough simply to be good and honest? What is sin?</p>
          <p style="margin-bottom: 0.4rem;">• The Bible teaches that being separated from God is sin, and therefore, no one can live without sinning. (Romans 3:23) No one can bear the curse that comes from sin.</p>
          <p style="margin-bottom: 0.55rem;">• We are all sinners, and even if we all die and fail, there is nothing we can do to save ourselves. (Romans 6:23)</p>
          <p style="font-size: 1.05rem; font-weight: 800; color: #0f172a; font-style: normal;"><mark class="pdf-highlight">That is why the offspring of the woman (Christ) had to come. Only through Him can we meet God. (John 14:6)</mark></p>
        </div>
      </div>
    </div>
  `;
}

function openWordPdfModal(customSermon) {
  // Explicitly assign or reset currentPresenterSermon
  currentPresenterSermon = customSermon || null;

  const modal = document.getElementById('wordPdfModal');
  const printArea = document.getElementById('wordPdfPrintArea');
  const iframe = document.getElementById('wordPdfIframe');
  if (!modal || !printArea) return;

  const targetData = customSermon || ((typeof routineContent !== 'undefined' && routineContent.step2) 
    ? routineContent.step2 
    : defaultRoutineContent.step2);

  const rawId = (customSermon && customSermon.id) ? customSermon.id : "";
  const rawTitle = targetData.title || "";
  const rawScripture = targetData.scripture || "";
  const rawPdf = targetData.pdfUrl || "";

  const isPlatformGuide = !custom && (
                            rawTitle.includes("플랫폼") ||
                            rawTitle.includes("Platform") ||
                            rawScripture.includes("플랫폼") ||
                            rawScripture.includes("Platform")
                          );

  if (isPlatformGuide) {
    return {
      isPlatformGuide: true,
      meetingTitle: "2027 어라이즈 넥스트젠 30분 기도모임",
      meetingTitleEn: "2027 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Platform Guide",
      meetingSub: "4단계 순서 중 2단계: 플랫폼 활용 방법 안내 (5분)",
      title: "어라이즈 넥스트젠 플랫폼 활용 가이드",
      titleEn: "How to Use the Arise Next-Gen Platform",
      scripture: "www.arisenextgen.org (이번 달은 말씀 없이 플랫폼 활용 안내)",
      theme: "전 세계 다민족과 후대가 찬양·말씀·기도·복음동화를 한곳에서 누리고 나누는 방법",
      themeEn: "How All Nations & the Next Generation Can Worship, Learn, Pray, and Share on One Hub",
      pdfUrl: "",
      meetingTime: "2027년 1월 3일 (일) 19:50 (AEST) / 18:50 (KST) · Sun, Jan 3, 2027 (7:50 PM AEST / 6:50 PM KST)",
      scriptureKorean: [],
      scriptureEnglish: [],
      points: [
        {
          num: 1,
          headingKo: "1. ✉️ 성경이 말하는 근원을 찾아서 (/roots/ 제자사역 시리즈)",
          headingEn: "1. Finding the Biblical Roots (Discipleship Letters & Videos)",
          titleKo: `• 메인 화면 상단 배너 [성경이 말하는 근원을 찾아서]에서 바로 열 수 있는 제자사역 전용 페이지입니다.\n• #01 원래의 나 · #02 원죄(절대절망) · #03 원시복음(여인의 후손과 가죽옷)의 한국어·영어 한 장의 편지(Letter)와 묵상 영상을 한눈에 볼 수 있습니다.\n• 카카오톡·메신저로 링크나 편지 이미지를 바로 공유하여 전도·양육과 개인 묵상에 폭넓게 활용하세요!`,
          titleEn: `• Open [Finding the Biblical Roots (/roots/)] right from the Home banner—a dedicated discipleship series.\n• Read one-page Korean & English letters and watch devotion videos for #01 Original Me, #02 Original Sin, and #03 The Original Gospel.\n• Easily share the link or letter cards via KakaoTalk and messaging apps for personal devotion and evangelism!`
        },
        {
          num: 2,
          headingKo: "2. 🎶 찬양 한·영 자막 플레이어 & 무료 다운로드",
          headingEn: "2. Bilingual Worship Player & Free Downloads",
          titleKo: `• 메인 홈 1단계 또는 [찬양 라운지]에서 이번 달 지정 찬양(빛 되신 주 / Here I Am to Worship)을 바로 재생할 수 있습니다.\n• [🖥️ 줌 전체화면 (F)]을 누르면 줌(Zoom) 화면공유에 최적화된 한·영 1:1 자막으로 전 세계 성도들이 함께 찬양할 수 있습니다.\n• [📥 한·영 자막 MP4 다운로드] 및 [🎵 MP3 음원 다운로드] 버튼으로 누구나 개인·가정·교회 예배에 무료로 활용할 수 있습니다.`,
          titleEn: `• Play this month's official praise song (Here I Am to Worship) right from Step 1 or the Worship Lounge.\n• Click [Zoom Fullscreen (F)] to sing together across nations with synchronized 1:1 Korean & English subtitles.\n• Anyone can freely download the hardsubbed Bilingual MP4 video and MP3 audio for personal, family, or church worship.`
        },
        {
          num: 3,
          headingKo: "3. 📖 말씀 아카이브 & 🕊️ 공동 기도문 가로 슬라이드",
          headingEn: "3. Sermon Archive & Horizontal Joint Prayer Slides",
          titleKo: `• [말씀 아카이브]에 1번 원래인간, 2번 원죄(절대절망에 빠진 나), 3번 원시복음(여인의 후손) 말씀과 줌 PPT 슬라이드·PPTX·A4 PDF가 모두 정리되어 있습니다.\n• [공동 기도문]에서 4대 중보기도(메시지·나·모든 민족·후대)를 가로 3단 한눈에 보기 슬라이드, 줌 전체화면, PDF 보기로 바로 활용할 수 있습니다.\n• 개인·부부·가족·다민족 기도모임에서 언제든 펼쳐서 함께 기도하세요.`,
          titleEn: `• Visit the Sermon Archive anytime for Messages 1–3 (Original Blessing, Original Sin, The Original Gospel) with Zoom PPT slides, PPTX, and A4 PDFs.\n• Open the Joint Prayer Guide for the 4-Pillar Intercessory Prayers in horizontal 3-column at-a-glance slides, Zoom fullscreen, and printable PDF.\n• Use them freely in personal, family, and multi-ethnic prayer gatherings.`
        },
        {
          num: 4,
          headingKo: "4. 🌱 믿음의 후대관 — 복음 동화 · 만화 영상 · 유튜브 쇼츠",
          headingEn: "4. Next-Gen Kids Zone — Storybook, Cartoons & Shorts",
          titleKo: `• [믿음의 후대관]에서 창세기 1~3장 7단계 복음 동화책과 캐릭터별 입체 낭독극을 한·영 음성으로 들을 수 있습니다.\n• [🎬 애니메이션 영상] 탭에서 1~3편 말씀 요약 만화와 7장 완본 영상을 한국어/한·영 성우 버전으로 시청·다운로드할 수 있습니다.\n• 9:16 세로형 [유튜브 쇼츠(Shorts)] 전용 파일과 제목·설명 복사 키트로 자녀·주일학교·SNS에 복음을 쉽게 전할 수 있습니다.`,
          titleEn: `• Enjoy the 7-chapter Genesis 1–3 Gospel Storybook and multi-voice role-play drama in Korean & English inside the Kids Zone.\n• Watch and download cartoon summary videos (Korean or Bilingual voiceover) in the Animation Video tab.\n• Share the Gospel effortlessly with 9:16 vertical YouTube Shorts MP4s and ready-to-copy titles and descriptions.`
        },
        {
          num: 5,
          headingKo: "5. 🙏 글로벌 기도 정원 & 🌟 은혜의 간증 나눔",
          headingEn: "5. Global Prayer Wall & Grace Testimonies",
          titleKo: `• [기도 정원]에서 8개국 열방의 기도제목을 언어 장벽 없이 자동 번역으로 읽고 [아멘 🙏]으로 함께 중보할 수 있습니다.\n• [은혜의 간증]에 현장에서 누린 복음 응답과 감사를 나누며 전 세계 지체들을 세워주세요.\n• 상단 언어 선택 버튼(🇰🇷/🇺🇸/🇨🇳/🇫🇷/🇹🇭/🇮🇩/🇲🇲/🇪🇬)으로 모든 민족이 자기 모국어로 플랫폼을 활용할 수 있습니다!`,
          titleEn: `• Read prayer requests from 8 nations with automatic translation on the Global Prayer Wall and click [Amen 🙏] to intercede together.\n• Share your field responses and thanksgiving testimonies on the Grace Feed to encourage disciples worldwide.\n• Switch languages anytime at the top bar so every nation can use the platform in their own language!`
        }
      ]
    };
  }

  const isOriginalBlessing = (rawId === 'sermon-20261004') ||
                             rawTitle.includes("원래인간") || 
                             rawTitle.includes("Original Blessing") || 
                             rawScripture.includes("1:27") || 
                             rawPdf.includes("Original") ||
                             rawPdf.includes("원래인간");

  const isProtoGospel = (rawId === 'sermon-20261206') ||
                        rawTitle.includes("원시복음") ||
                        rawTitle.includes("여인의 후손") ||
                        rawTitle.includes("Original Gospel") ||
                        rawTitle.includes("Offspring") ||
                        rawScripture.includes("3:15") ||
                        rawPdf.includes("원시복음");

  // Exact file name
  const activePdfUrl = isOriginalBlessing ? "Original_Blessing.pdf" : "후대복음말씀_원죄.pdf";
  const downloadPdfName = isOriginalBlessing ? "Original Blessing.pdf" : "후대복음말씀_원죄.pdf";
  const encodedPdfUrl = encodeURI(activePdfUrl);

  // Sync subtitle & links
  const subtitle = document.getElementById('wordPdfSubtitle');
  if (subtitle) {
    if (isProtoGospel) {
      subtitle.textContent = "원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21) · 12월 6일 말씀";
    } else if (isOriginalBlessing) {
      subtitle.textContent = "원래인간 (Original Blessing) · 본문 (창 1:27-28) · 10월 4일 말씀";
    } else {
      subtitle.textContent = "원죄 (Original Sin) — 창세기 3장 문제 · 본문 (창 3:1-14) · 11월 1일 말씀";
    }
  }
  const directLink = document.getElementById('wordPdfDirectLink');
  if (directLink) {
    directLink.setAttribute('href', encodedPdfUrl);
  }

  // Sync iframe PDF
  if (iframe) {
    iframe.src = encodedPdfUrl + '?v=' + Date.now();
  }

  // Sync download buttons in modal header/body
  const downloadBtns = modal.querySelectorAll('a[download]');
  downloadBtns.forEach(btn => {
    btn.setAttribute('href', encodedPdfUrl);
    btn.setAttribute('download', downloadPdfName);
  });

  if (isProtoGospel) {
    printArea.innerHTML = getProtoGospelHtml();
    switchWordPdfTab('html');
  } else if (isOriginalBlessing) {
    printArea.innerHTML = getOriginalBlessingHtml();
    switchWordPdfTab('embed');
  } else {
    printArea.innerHTML = getOriginalSinHtml();
    switchWordPdfTab('embed');
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
window.openWordPdfModal = openWordPdfModal;

function printWordPdfDocument() {
  switchWordPdfTab('html');
  setTimeout(() => {
    window.print();
  }, 150);
}
window.printWordPdfDocument = printWordPdfDocument;

// PowerPoint (.pptx) Generator using PptxGenJS
function downloadWordPptx(customSermon) {
  if (customSermon) {
    currentPresenterSermon = customSermon;
  }
  if (typeof PptxGenJS === 'undefined') {
    alert("PowerPoint 생성 모듈(pptxgen.bundle.js)을 불러오는 중입니다. 잠시 후 다시 클릭해 주세요.");
    return;
  }

  const data = getWordPresentationData();
  const totalSlides = getTotalWordPptSlides(data);
  const pptx = new PptxGenJS();

  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Arise Next Gen Global Prayer Hub';
  pptx.company = 'Arise Next Gen';
  pptx.title = `후대복음말씀 - ${data.title}`;

  const koKeywords = [
    // 성경 본문 구절 (창세기 3:1-14)
    "하나님과 같이 되어 선악을 알 줄",
    "하나님과 같이 되어",
    "선악을 알 줄",
    "선악을",
    "눈이 밝아져 자기들이 벗은 줄을 알고 무화과나무 잎을 엮어 치마로",
    "눈이 밝아져",
    "벗은 줄을 알고",
    "무화과나무 잎을 엮어 치마",
    "무화과 잎 치마",
    "낯을 피하여",
    "숨은지라",
    "두려워하여",
    "하나님이 주셔서 나와 함께 있게 하신 여자",
    "하나님이 주셔서",
    "꾀므로",

    // 1. 모든 인간의 근본문제
    "1. 모든 인간의 근본문제",
    "1) 하나님 떠남",
    "하나님 떠남",
    "2) 죄",
    "죄-하나님 떠나 있는게 죄",
    "3) 사탄",
    "사탄- 마귀위 종",
    "사탄-마귀의 종",

    // 2. 그래서 찾아온 문제 10가지 키워드 (전문 100% 매칭)
    "2. 그래서 찾아온 문제",
    "하나님과 같이 되어-",
    "선악을-",
    "눈이 밝아져-",
    "벗은 줄을 알고-",
    "무화과나무 잎을 엮어 치마-",
    "낯을 피하여-",
    "숨은지라-",
    "두려워하여-",
    "하나님이 주셔서-",
    "꾀므로-",

    // 3. 인간의 현주소 - 절대절망 (칼빈-전적타락) & 언약 결론
    "3. 인간의 현주소-절대절망-모든게 다 안되는 상태 (칼빈-전적타락)",
    "3. 인간의 현주소",
    "절대절망",
    "전적타락",
    "(칼빈-전적타락)",
    "칼빈-전적타락",
    "모든게 다 안되는 상태",
    "놀랄일이 아니라 이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다.",
    "놀랄일이 아니라 이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다",
    "이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다.",
    "이 문제가 우리 후대 모든민족에게 당연히 올수밖에 없다",
    "당연히 올수밖에 없다",
    "당연히 올 수밖에 없다",
    "당연히 올 수밖에 없는 문제",

    // 10월 4일 원래인간 (창세기 1:27-28)
    "하나님의 형상",
    "복을 주시며",
    "생육하고 번성하여",
    "땅에 충만하라",
    "땅을 정복하라",
    "다스리라"
  ];

  const enKeywords = [
    // Scripture verses (Genesis 3:1-14)
    "you will be like God, knowing good and evil",
    "you will be like God",
    "knowing good and evil",
    "the eyes of both of them were opened, and they realized they were naked; so they sewed fig leaves together and made coverings for themselves",
    "the eyes of both of them were opened",
    "eyes of both of them were opened",
    "they realized they were naked",
    "realized they were naked",
    "were naked",
    "sewed fig leaves together and made coverings for themselves",
    "sewed fig leaves together and made coverings for",
    "sewed fig leaves together",
    "sewed fig leaves",
    "they hid from the Lord God",
    "they hid", // 8절 형광펜 핵심 단어
    "hid from the Lord God",
    "hid from His presence",
    "hid themselves",
    "hid",
    "I was afraid because I was naked; so I hid",
    "I was afraid",
    "was afraid",
    "were afraid",
    "The woman you put here with me",
    "The woman you put here",
    "The woman You put here",
    "The serpent deceived me, and I ate",
    "The serpent deceived me",
    "The Serpent Deceived me",
    "serpent deceived me",
    "serpent deceived",

    // 1. The fundamental problem of all humanity
    "1. The fundamental problem of all humanity",
    "1) Separation from God",
    "Separation from God",
    "2) Sin",
    "3) Satan",

    // 2. The problems that ensued (all 10 items)
    "2. The problems that ensued",
    "\"To become like God\"—",
    "\"To become like God\"-",
    "\"To become like God\"",
    "To become like God",
    "\"Knowledge of good and evil\"—",
    "\"Knowledge of good and evil\"-",
    "\"Knowledge of good and evil\"",
    "Knowledge of good and evil",
    "\"Their eyes were opened\"—",
    "\"Their eyes were opened\"-",
    "\"Their eyes were opened\"",
    "Their eyes were opened",
    "\"Eyes opened\"",
    "\"Realized they were naked\"—",
    "\"Realized they were naked\"-",
    "\"Realized they were naked\"",
    "Realized they were naked",
    "\"Sewed fig leaves together to make coverings\"—",
    "\"Sewed fig leaves together to make coverings\"-",
    "\"Sewed fig leaves together to make coverings\"",
    "Sewed fig leaves together to make coverings",
    "\"Sewed fig leaves\"",
    "\"Hid from His presence\"—",
    "\"Hid from His presence\"-",
    "\"Hid from His presence\"",
    "Hid from His presence",
    "\"Hid themselves\"—",
    "\"Hid themselves\"-",
    "\"Hid themselves\"",
    "Hid themselves",
    "\"Were afraid\"—",
    "\"Were afraid\"-",
    "\"Were afraid\"",
    "Were afraid",
    "\"The woman You put here\"—",
    "\"The woman You put here\"-",
    "\"The woman You put here\"",
    "The woman You put here",
    "The woman you put here",
    "\"The Serpent Deceived me\"—",
    "\"The Serpent Deceived me\"-",
    "\"The Serpent Deceived me\"",
    "The Serpent Deceived me",
    "\"The serpent deceived me\"",
    "The serpent deceived me",

    // 3. The current state of humanity (Absolute despair & Total depravity) & Conclusion
    "3. The current state of humanity—Absolute despair—A condition where nothing works (Calvin’s concept of \"Total depravity\").",
    "3. The current state of humanity",
    "Absolute despair",
    "Total depravity",
    "(Calvin’s concept of \"Total depravity\")",
    "Calvin’s concept of \"Total depravity\"",
    "A condition where nothing works",
    "This should come as no surprise; it is inevitable that this issue will eventually confront future generations and all nations.",
    "This should come as no surprise; it is inevitable that this issue will eventually confront future generations and all nations",
    "inevitable that this issue will eventually confront future generations and all nations",

    // Genesis 1:27-28 Original Blessing
    "in his own image",
    "in the image of God",
    "God blessed them",
    "Be fruitful and increase in number",
    "fill the earth",
    "subdue it",
    "Rule over"
  ];

  function buildPptxRuns(text, keywords, baseOptions) {
    if (!text) return [];
    const sorted = keywords.slice().sort((a, b) => b.length - a.length);
    const escaped = sorted.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    const runs = [];
    parts.forEach(part => {
      if (!part) return;
      const matched = sorted.some(k => k.toLowerCase() === part.toLowerCase());
      if (matched) {
        runs.push({
          text: part,
          options: {
            ...baseOptions,
            color: '0F172A',
            highlight: 'FFFF00',
            bold: true
          }
        });
      } else {
        runs.push({
          text: part,
          options: {
            ...baseOptions
          }
        });
      }
    });
    return runs;
  }

  // Slide 1: Cover (Full 1:1 Korean & English Subtitles)
  const s1 = pptx.addSlide();
  s1.background = { color: '0F172A' };
  s1.addText(`🕊️ ${data.meetingTitle} · 2단계 후대 복음 말씀\n${data.meetingTitleEn || "2026 Arise Next-Gen 30-Minute Prayer Meeting · Step 2: Next-Gen Gospel Message"}`, {
    x: 0.8, y: 0.65, w: 11.7, h: 0.85,
    fontSize: 13.5, color: '38BDF8', bold: true, align: 'center', fontFace: 'Malgun Gothic'
  });
  s1.addText(data.titleEn ? `${data.title}\n${data.titleEn}` : data.title, {
    x: 0.8, y: 1.75, w: 11.7, h: 1.7,
    fontSize: 27, color: 'FFFFFF', bold: true, align: 'center', fontFace: 'Malgun Gothic'
  });
  s1.addText(`📖 본문 말씀 (Scripture): ${data.scripture}`, {
    x: 0.8, y: 3.65, w: 11.7, h: 0.65,
    fontSize: 19, color: '34D399', bold: true, align: 'center', fontFace: 'Malgun Gothic'
  });
  s1.addText(data.themeEn ? `${data.theme}\n${data.themeEn}` : data.theme, {
    x: 0.8, y: 4.45, w: 11.7, h: 1.15,
    fontSize: 14, color: 'CBD5E1', bold: true, align: 'center', fontFace: 'Malgun Gothic'
  });
  s1.addText(`⏰ ${data.meetingTime}\n🌍 전 세계 다민족 언약의 후대 연합 기도회 · Global Multi-Ethnic Next-Gen Covenant Prayer Meeting`, {
    x: 0.8, y: 5.95, w: 11.7, h: 0.75,
    fontSize: 11.5, color: '94A3B8', bold: true, align: 'center', fontFace: 'Malgun Gothic'
  });

  if (data.isProtoGospel) {
    // Slide 2: Scripture Reading (ONLY Genesis 3:15 & Genesis 3:21)
    const s2 = pptx.addSlide();
    s2.background = { color: '0F172A' };
    s2.addText(`📖 본문 성경 말씀 (Scripture) — ${data.scripture}`, {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true, fontFace: 'Malgun Gothic'
    });
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: 'FDE047', width: 2 }
    });
    s2.addText("🇰🇷 한국어 성경 (개역개정) — 창세기 3:15, 21", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: 'FDE047', bold: true, fontFace: 'Malgun Gothic'
    });
    const koVersesText = data.scriptureKorean.map(v => `${v.verse}\n${v.text}`).join('\n\n');
    s2.addText(koVersesText, {
      x: 1.05, y: 2.05, w: 5.2, h: 4.6,
      fontSize: 15, color: 'FFFFFF', bold: true, valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.3
    });

    s2.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s2.addText("🇺🇸 English Bible (NIV) — Genesis 3:15, 21", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true, fontFace: 'Malgun Gothic'
    });
    const enVersesText = data.scriptureEnglish.map(v => `${v.verse}\n${v.text}`).join('\n\n');
    s2.addText(enVersesText, {
      x: 7.05, y: 2.05, w: 5.2, h: 4.6,
      fontSize: 15, color: '7DD3FC', bold: true, valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.3
    });

    // Slides 3..6: Points 1..4
    data.points.forEach((pt) => {
      const sp = pptx.addSlide();
      sp.background = { color: '0F172A' };
      sp.addText(`📌 ${pt.headingKo} (${pt.headingEn})`, {
        x: 0.8, y: 0.55, w: 11.7, h: 0.6,
        fontSize: 20, color: 'FFFFFF', bold: true, fontFace: 'Malgun Gothic'
      });
      sp.addShape(pptx.ShapeType.roundRect, {
        x: 0.8, y: 1.35, w: 5.7, h: 5.6,
        fill: { color: '1E293B' }, line: { color: '334155', width: 2 }
      });
      sp.addText(pt.titleKo, {
        x: 1.05, y: 1.65, w: 5.2, h: 5.0,
        fontSize: 13.5, color: 'FFFFFF', bold: true, valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.25
      });
      sp.addShape(pptx.ShapeType.roundRect, {
        x: 6.8, y: 1.35, w: 5.7, h: 5.6,
        fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
      });
      sp.addText(pt.titleEn, {
        x: 7.05, y: 1.65, w: 5.2, h: 5.0,
        fontSize: 13.5, color: '38BDF8', bold: true, valign: 'top', fontFace: 'Malgun Gothic', lineSpacingMultiple: 1.25
      });
    });
  } else if (totalSlides === 6) {
    // Slide 2: Scripture Part 1 (Verses 1-7)
    const s2 = pptx.addSlide();
    s2.background = { color: '0F172A' };
    s2.addText(`📖 본문 성경 말씀 낭독 ① (창세기 3:1-7) — ${data.scripture}`, {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });
    // Korean Box
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s2.addText("🇰🇷 한국어 성경 (개역개정) 창세기 3:1-7", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const koPassage1 = data.scriptureKorean.slice(0, 7).map(v => `${v.verse} ${v.text}`).join('\n\n');
    const koRuns1 = buildPptxRuns(koPassage1, koKeywords, { fontSize: 11, color: 'FFFFFF', bold: true });
    s2.addText(koRuns1, {
      x: 1.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 17
    });

    // English Box
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s2.addText("🇺🇸 English Bible (NIV) Genesis 3:1-7", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const enPassage1 = data.scriptureEnglish.slice(0, 7).map(v => `${v.verse} ${v.text}`).join('\n\n');
    const enRuns1 = buildPptxRuns(enPassage1, enKeywords, { fontSize: 11, color: 'FFFFFF', bold: true });
    s2.addText(enRuns1, {
      x: 7.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 17
    });

    // Slide 3: Scripture Part 2 (Verses 8-14)
    const s3 = pptx.addSlide();
    s3.background = { color: '0F172A' };
    s3.addText(`📖 본문 성경 말씀 낭독 ② (창세기 3:8-14) — ${data.scripture}`, {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });
    // Korean Box
    s3.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s3.addText("🇰🇷 한국어 성경 (개역개정) 창세기 3:8-14", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const koPassage2 = data.scriptureKorean.slice(7).map(v => `${v.verse} ${v.text}`).join('\n\n');
    const koRuns2 = buildPptxRuns(koPassage2, koKeywords, { fontSize: 11, color: 'FFFFFF', bold: true });
    s3.addText(koRuns2, {
      x: 1.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 17
    });

    // English Box (8절 they hid 형광펜 완벽 적용)
    s3.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s3.addText("🇺🇸 English Bible (NIV) Genesis 3:8-14", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const enPassage2 = data.scriptureEnglish.slice(7).map(v => `${v.verse} ${v.text}`).join('\n\n');
    const enRuns2 = buildPptxRuns(enPassage2, enKeywords, { fontSize: 11, color: 'FFFFFF', bold: true });
    s3.addText(enRuns2, {
      x: 7.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 17
    });

    // Slide 4: Point 1 (1. 모든 인간의 근본문제)
    const s4 = pptx.addSlide();
    s4.background = { color: '0F172A' };
    s4.addText("📌 1. 모든 인간의 근본문제 (1. The Fundamental Problem of All Humanity)", {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });
    // Korean Box
    s4.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s4.addText("🇰🇷 한국어 (Korean)", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const pt1KoRuns = buildPptxRuns(data.points[0].titleKo, koKeywords, { fontSize: 12, color: 'FFFFFF', bold: true });
    s4.addText(pt1KoRuns, {
      x: 1.05, y: 2.0, w: 5.2, h: 4.7,
      lineSpacing: 22
    });
    // English Box
    s4.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s4.addText("🇺🇸 English", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const pt1EnRuns = buildPptxRuns(data.points[0].titleEn, enKeywords, { fontSize: 12, color: '38BDF8', bold: true });
    s4.addText(pt1EnRuns, {
      x: 7.05, y: 2.0, w: 5.2, h: 4.7,
      lineSpacing: 22
    });

    // Slide 5: Point 2 (2. 그래서 찾아온 문제 - 10가지 세부 항목 전문 100% 수록 & 형광펜 완벽 반영)
    const s5 = pptx.addSlide();
    s5.background = { color: '0F172A' };
    s5.addText("📌 2. 그래서 찾아온 문제 (2. The Problems That Ensued — 10 Key Issues)", {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });
    // Korean Box
    s5.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s5.addText("🇰🇷 한국어 (Korean) — 10가지 세부 항목 전문", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 13, color: '38BDF8', bold: true
    });
    const pt2KoRuns = buildPptxRuns(data.points[1].titleKo, koKeywords, { fontSize: 10, color: 'FFFFFF', bold: true });
    s5.addText(pt2KoRuns, {
      x: 1.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 16
    });
    // English Box
    s5.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s5.addText("🇺🇸 English — 10 Key Issues Unabridged", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 13, color: '38BDF8', bold: true
    });
    const pt2EnRuns = buildPptxRuns(data.points[1].titleEn, enKeywords, { fontSize: 10, color: '38BDF8', bold: true });
    s5.addText(pt2EnRuns, {
      x: 7.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 16
    });

    // Slide 6: Point 3 (3. 인간의 현주소 - 절대절망 & 전적타락 & 결론 전문 완벽 반영)
    const s6 = pptx.addSlide();
    s6.background = { color: '0F172A' };
    s6.addText("📌 3. 인간의 현주소 (3. The Current State of Humanity — Absolute Despair)", {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });
    // Korean Box
    s6.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s6.addText("🇰🇷 한국어 (Korean) — 전적타락 & 언약 결론", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 13, color: '38BDF8', bold: true
    });
    const pt3KoRuns = buildPptxRuns(data.points[2].titleKo, koKeywords, { fontSize: 11.5, color: 'FFFFFF', bold: true });
    s6.addText(pt3KoRuns, {
      x: 1.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 20
    });
    // English Box
    s6.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s6.addText("🇺🇸 English — Total Depravity & Covenant Conclusion", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 13, color: '38BDF8', bold: true
    });
    const pt3EnRuns = buildPptxRuns(data.points[2].titleEn, enKeywords, { fontSize: 11.5, color: '38BDF8', bold: true });
    s6.addText(pt3EnRuns, {
      x: 7.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 20
    });
  } else {
    // 3 Slides Mode: Scripture all on Slide 2 (e.g. Genesis 1:27-28)
    const s2 = pptx.addSlide();
    s2.background = { color: '0F172A' };
    s2.addText(`📖 본문 말씀 낭독 (Scripture) — ${data.scripture}`, {
      x: 0.8, y: 0.55, w: 11.7, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });
    // Korean Box
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 0.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s2.addText("🇰🇷 한국어 성경 (개역개정)", {
      x: 1.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const koText = data.scriptureKorean.map(v => `${v.verse} ${v.text}`).join('\n\n');
    const koRuns = buildPptxRuns(koText, koKeywords, { fontSize: 12, color: 'FFFFFF', bold: true });
    s2.addText(koRuns, {
      x: 1.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 19
    });

    // English Box
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 6.8, y: 1.35, w: 5.7, h: 5.6,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 2 }
    });
    s2.addText("🇺🇸 English Bible (NIV)", {
      x: 7.05, y: 1.5, w: 5.2, h: 0.35,
      fontSize: 14, color: '38BDF8', bold: true
    });
    const enText = data.scriptureEnglish.map(v => `${v.verse} ${v.text}`).join('\n\n');
    const enRuns = buildPptxRuns(enText, enKeywords, { fontSize: 12, color: 'FFFFFF', bold: true });
    s2.addText(enRuns, {
      x: 7.05, y: 1.95, w: 5.2, h: 4.8,
      lineSpacing: 19
    });

    // Final Slide: 5-Minute Gospel Message Summary
    const sLast = pptx.addSlide();
    sLast.background = { color: '0F172A' };
    sLast.addText("📌 5분 복음 메시지 요약 (Summary of the 5-Minute Gospel Message)", {
      x: 0.65, y: 0.55, w: 12.0, h: 0.6,
      fontSize: 21, color: 'FFFFFF', bold: true
    });

    data.points.forEach((pt, idx) => {
      const xPos = 0.65 + (idx * 4.05);
      sLast.addShape(pptx.ShapeType.roundRect, {
        x: xPos, y: 1.35, w: 3.9, h: 5.75,
        fill: { color: '1E293B' }, line: { color: '38BDF8', width: 1.5 }
      });
      sLast.addText(`POINT 0${pt.num}`, {
        x: xPos + 0.2, y: 1.5, w: 3.5, h: 0.35,
        fontSize: 13, color: '38BDF8', bold: true
      });

      const koRuns = buildPptxRuns(pt.titleKo, koKeywords, { fontSize: 10.5, color: 'FFFFFF', bold: true });
      sLast.addText(koRuns, {
        x: xPos + 0.2, y: 1.9, w: 3.5, h: 2.3,
        lineSpacing: 16
      });

      if (pt.titleEn) {
        sLast.addShape(pptx.ShapeType.line, {
          x: xPos + 0.2, y: 4.3, w: 3.5, h: 0,
          line: { color: '334155', width: 1 }
        });
        const enRuns = buildPptxRuns(pt.titleEn, enKeywords, { fontSize: 10.5, color: '38BDF8', bold: true });
        sLast.addText(enRuns, {
          x: xPos + 0.2, y: 4.4, w: 3.5, h: 2.6,
          lineSpacing: 15
        });
      }
    });
  }

  const safeFileName = data.title.replace(/[^a-zA-Z0-9가-힣_]/g, '_');
  pptx.writeFile({ fileName: `후대복음말씀_${safeFileName}.pptx` });
}
window.downloadWordPptx = downloadWordPptx;

// ==========================================
// 11. Step 4 Notice & Field Testimony Presenter (PPT Slides, PDF Handout, PPTX Export)
// ==========================================
let currentNoticePptSlideIndex = 0;
const TOTAL_NOTICE_PPT_SLIDES = 3;
let noticePptKeyboardHandlerAttached = false;

function getNoticePresentationData() {
  const data = (typeof routineContent !== 'undefined' && routineContent.step4)
    ? routineContent.step4
    : defaultRoutineContent.step4;

  return {
    meetingTitle: "2026 어라이즈 넥스트젠 30분 기도모임",
    stepTitle: "4단계: 순서 & 광고 (Order & Announcements)",
    meetingTime: "매월 첫 주일 호주 AEST 8:00 PM (한국 19:00)",
    serviceRoles: [
      { role: "진행 (Host)", name: "한옥주 (Christine HAN)", tag: "진행" },
      { role: "통역 (Interpreter)", name: "아이리스 (Iris)", tag: "통역" }
    ],
    testimony: {
      titleKo: "다민족 제자의 5분 현장 응답 및 은혜 간증 나눔",
      titleEn: "5-Minute Field Response & Grace Testimony by Multi-Ethnic Disciples",
      points: [
        "하나님이 열방과 현장에서 행하신 복음의 실제적인 역사와 전도 응답 나눔",
        "모든 민족과 후대 앞에 살아계신 그리스도의 증인으로 굳게 서는 시간"
      ]
    },
    announcements: [
      {
        num: 1,
        titleKo: "개인(부부, 가족)이 모든 민족과 후대를 위한 기도시간",
        titleEn: "Dedicated personal, couples, and family prayer times for all nations and the next generation",
        desc: "언약의 백성이 매일 삶의 현장에서 지속적으로 누리는 24시 기도 플랫폼"
      },
      {
        num: 2,
        titleKo: "충성된 사람과 함께 모든 민족과 후대를 위한 기도모임",
        titleEn: "Gathering prayer meetings together with faithful disciples for all nations and posterity",
        desc: "지역과 현장 곳곳에서 제자들과 함께 확산해 나가는 언약의 기도 연합"
      }
    ],
    closingPrayer: {
      titleKo: "주기도문으로 은혜의 30분 기도모임 폐회",
      titleEn: "Closing of the 30-Minute Prayer Gathering with the Lord's Prayer",
      amenText: "살아계신 예수 그리스도의 이름으로 기도하옵나이다 · 아멘! (Amen!)"
    }
  };
}

function openNoticePresentationModal() {
  const modal = document.getElementById('noticePptModal');
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  currentNoticePptSlideIndex = 0;
  renderNoticePptSlide(currentNoticePptSlideIndex);

  if (!noticePptKeyboardHandlerAttached) {
    window.addEventListener('keydown', handleNoticePptKeydown);
    noticePptKeyboardHandlerAttached = true;
  }
}
window.openNoticePresentationModal = openNoticePresentationModal;

function closeNoticePresentationModal() {
  const modal = document.getElementById('noticePptModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
  const fsIcon = document.getElementById('noticePptFullscreenIcon');
  if (fsIcon) fsIcon.textContent = '🖥️';
}
window.closeNoticePresentationModal = closeNoticePresentationModal;

function handleNoticePptKeydown(e) {
  const modal = document.getElementById('noticePptModal');
  if (!modal || !modal.classList.contains('active')) return;

  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown' || e.key === 'Enter') {
    e.preventDefault();
    navigateNoticeSlide(1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
    e.preventDefault();
    navigateNoticeSlide(-1);
  } else if (e.key === 'Escape') {
    closeNoticePresentationModal();
  } else if (e.key === 'f' || e.key === 'F') {
    e.preventDefault();
    toggleNoticeFullscreen();
  }
}

function renderNoticePptDots() {
  const container = document.getElementById('noticePptDotsContainer');
  if (!container) return;
  let html = '';
  for (let i = 0; i < TOTAL_NOTICE_PPT_SLIDES; i++) {
    html += `<div class="ppt-dot ${i === currentNoticePptSlideIndex ? 'active' : ''}" onclick="jumpToNoticeSlide(${i})" title="슬라이드 ${i + 1}"></div>`;
  }
  container.innerHTML = html;
}

function jumpToNoticeSlide(idx) {
  if (idx < 0 || idx >= TOTAL_NOTICE_PPT_SLIDES) return;
  currentNoticePptSlideIndex = idx;
  renderNoticePptSlide(currentNoticePptSlideIndex);
}
window.jumpToNoticeSlide = jumpToNoticeSlide;

function navigateNoticeSlide(delta) {
  const target = currentNoticePptSlideIndex + delta;
  if (target >= 0 && target < TOTAL_NOTICE_PPT_SLIDES) {
    currentNoticePptSlideIndex = target;
    renderNoticePptSlide(currentNoticePptSlideIndex);
  }
}
window.navigateNoticeSlide = navigateNoticeSlide;

function renderNoticePptSlide(index) {
  const slideContent = document.getElementById('noticePptSlideContent');
  const counter = document.getElementById('noticePptSlideCounter');
  const btnPrev = document.getElementById('btnNoticePptPrev');
  const btnNext = document.getElementById('btnNoticePptNext');
  const headerTitle = document.getElementById('noticePptHeaderTitle');

  if (counter) counter.textContent = `${index + 1} / ${TOTAL_NOTICE_PPT_SLIDES}`;
  if (btnPrev) btnPrev.disabled = (index === 0);
  if (btnNext) btnNext.disabled = (index === TOTAL_NOTICE_PPT_SLIDES - 1);

  renderNoticePptDots();

  const data = getNoticePresentationData();
  if (headerTitle) {
    headerTitle.textContent = data.stepTitle;
  }

  if (!slideContent) return;

  if (index === 0) {
    // Slide 1: Cover Slide
    slideContent.innerHTML = `
      <div class="ppt-cover-layout">
        <div class="ppt-cover-badge">🕊️ ${escapeHtml(data.meetingTitle)} · 4단계</div>
        <h1 class="ppt-cover-title">순서 & 광고</h1>
        <div class="ppt-cover-scripture" style="font-size: 1.5rem; color: #38bdf8;">Order & Announcements</div>
        <div class="ppt-roles-grid">
          ${data.serviceRoles.map(r => `
            <div class="ppt-role-card">
              <span class="ppt-role-tag">${escapeHtml(r.tag)}</span>
              <div class="ppt-role-title">${escapeHtml(r.role)}</div>
              <div class="ppt-role-name">${escapeHtml(r.name)}</div>
            </div>
          `).join('')}
        </div>
        <div class="ppt-cover-footer" style="margin-top: 1.8rem;">
          <span>⏰ ${escapeHtml(data.meetingTime)}</span>
          <span>•</span>
          <span>🌍 전 세계 다민족 언약의 후대 연합 기도회</span>
          <span>•</span>
          <span style="color: #38bdf8;">▶ 방향키(→)나 스페이스바로 다음 슬라이드</span>
        </div>
      </div>
    `;
  } else if (index === 1) {
    // Slide 2: Field Testimony
    slideContent.innerHTML = `
      <div class="ppt-slide-header">
        <div class="ppt-slide-step-badge">STEP 4 : FIELD TESTIMONY</div>
        <h2 class="ppt-slide-main-title">🌱 다민족 제자의 5분 현장 응답 및 은혜 간증 나눔</h2>
      </div>
      <div class="ppt-testimony-card">
        <span class="ppt-testimony-tag">🌍 열방과 현장의 복음 증인 (Witnesses of the Nations)</span>
        <h3 class="ppt-testimony-heading">${escapeHtml(data.testimony.titleKo)}</h3>
        <div class="ppt-testimony-sub">${escapeHtml(data.testimony.titleEn)}</div>
        <div class="ppt-testimony-points">
          ${data.testimony.points.map(pt => `
            <div class="ppt-testimony-point-item">
              <span style="color: #34d399; font-size: 1.25rem;">✔</span>
              <span>${escapeHtml(pt)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (index === 2) {
    // Slide 3: Announcements & Closing
    slideContent.innerHTML = `
      <div class="ppt-slide-header">
        <div class="ppt-slide-step-badge">STEP 4 : ANNOUNCEMENTS & CLOSING</div>
        <h2 class="ppt-slide-main-title">📢 주요 광고 안내 및 주기도문 폐회 (Announcements)</h2>
      </div>
      <div class="ppt-notices-grid">
        ${data.announcements.map(item => `
          <div class="ppt-notice-card">
            <span class="ppt-notice-num">NOTICE 0${item.num}</span>
            <h3 class="ppt-notice-title-ko">${escapeHtml(item.titleKo)}</h3>
            <div class="ppt-notice-title-en">${escapeHtml(item.titleEn)}</div>
            <div class="ppt-notice-point">💡 ${escapeHtml(item.desc)}</div>
          </div>
        `).join('')}
      </div>
      <div class="ppt-closing-bar">
        <span class="ppt-closing-text">🕊️ ${escapeHtml(data.closingPrayer.titleKo)} (${escapeHtml(data.closingPrayer.titleEn)})</span>
        <span class="ppt-closing-amen">아멘! (Amen!)</span>
      </div>
    `;
  }
}

function toggleNoticeFullscreen() {
  const container = document.getElementById('noticePptContainer');
  const fsIcon = document.getElementById('noticePptFullscreenIcon');
  if (!document.fullscreenElement) {
    if (container && container.requestFullscreen) {
      container.requestFullscreen().catch(() => {});
    } else if (container && container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen();
    }
    if (fsIcon) fsIcon.textContent = '🗗';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    if (fsIcon) fsIcon.textContent = '🖥️';
  }
}
window.toggleNoticeFullscreen = toggleNoticeFullscreen;

function openNoticePdfModal() {
  const modal = document.getElementById('noticePdfModal');
  const printArea = document.getElementById('noticePdfPrintArea');
  if (!modal || !printArea) return;

  const data = getNoticePresentationData();

  printArea.innerHTML = `
    <div class="pdf-header-row">
      <div>
        <div style="font-size: 0.85rem; font-weight: 800; color: #0284c7; text-transform: uppercase; margin-bottom: 0.2rem;">
          ${escapeHtml(data.meetingTitle)}
        </div>
        <h1 class="pdf-title-main" style="font-size: 1.45rem; font-weight: 800; color: #0f172a; margin: 0 0 0.35rem 0;">4단계: 순서 & 광고 안내</h1>
        <div style="font-size: 1.45rem; font-weight: 800; color: #0284c7; margin-bottom: 0.35rem; font-style: normal;">📢 Order & Announcements</div>
      </div>
      <div style="text-align: right;">
        <span class="pdf-badge-meta">4단계 순서 중 4단계</span>
        <div style="font-size: 0.82rem; color: #64748b; margin-top: 0.35rem;">
          ${escapeHtml(data.meetingTime)}
        </div>
      </div>
    </div>

    <div class="pdf-section-heading">1. 기도모임 섬김이 안내 (Service Roles)</div>
    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; margin-bottom: 1.3rem;">
      ${data.serviceRoles.map(r => `
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.85rem 1.1rem;">
          <span style="font-size: 0.75rem; font-weight: 700; color: #0284c7; background: #e0f2fe; padding: 0.15rem 0.5rem; border-radius: 9999px;">${escapeHtml(r.tag)}</span>
          <div style="font-size: 1.05rem; font-weight: 800; color: #64748b; margin-top: 0.35rem;">${escapeHtml(r.role)}</div>
          <div style="font-size: 1.05rem; font-weight: 800; color: #0f172a; margin-top: 0.2rem;">${escapeHtml(r.name)}</div>
        </div>
      `).join('')}
    </div>

    <div class="pdf-section-heading">2. 다민족 제자의 5분 현장 응답 간증 (Field Testimony)</div>
    <div style="background: #f0fdf4; border-left: 4px solid #16a34a; border-radius: 8px; padding: 1.1rem 1.3rem; margin-bottom: 1.4rem;">
      <div style="font-size: 1.08rem; font-weight: 800; color: #166534; margin-bottom: 0.3rem;">
        🌱 ${escapeHtml(data.testimony.titleKo)}
      </div>
      <div style="font-size: 1.08rem; font-weight: 800; color: #15803d; font-style: normal; margin-bottom: 0.8rem;">
        ${escapeHtml(data.testimony.titleEn)}
      </div>
      <div style="font-size: 0.95rem; color: #1e293b; line-height: 1.6;">
        • ${data.testimony.points.join('<br>• ')}
      </div>
    </div>

    <div class="pdf-section-heading">3. 주요 광고 안내 (Key Announcements)</div>
    <div style="margin-bottom: 1.4rem;">
      ${data.announcements.map(item => `
        <div style="margin-bottom: 0.9rem; padding: 1.0rem 1.25rem; background: #f8fafc; border-left: 4px solid #0284c7; border-radius: 8px;">
          <div style="font-size: 1.08rem; font-weight: 800; color: #0f172a; margin-bottom: 0.3rem;">
            [광고 0${item.num}] ${escapeHtml(item.titleKo)}
          </div>
          <div style="color: #475569; font-size: 1.08rem; font-weight: 800; font-style: normal; margin-bottom: 0.4rem;">
            ${escapeHtml(item.titleEn)}
          </div>
          <div style="font-size: 0.95rem; color: #334155;">
            💡 ${escapeHtml(item.desc)}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="pdf-section-heading">4. 주기도문 폐회 (Closing)</div>
    <div style="background: #fefce8; border: 1px solid #fde047; border-radius: 8px; padding: 1rem 1.2rem; margin-bottom: 1.5rem; text-align: center;">
      <div style="font-size: 1.08rem; font-weight: 800; color: #854d0e; margin-bottom: 0.3rem;">
        🕊️ ${escapeHtml(data.closingPrayer.titleKo)}
      </div>
      <div style="font-size: 1.08rem; font-weight: 800; color: #854d0e; font-style: normal; margin-bottom: 0.5rem;">
        ${escapeHtml(data.closingPrayer.titleEn)}
      </div>
      <div style="font-size: 0.95rem; font-weight: 700; color: #b45309;">
        ${escapeHtml(data.closingPrayer.amenText)}
      </div>
    </div>

    <div class="pdf-footer-seal">
      <span>어라이즈 넥스트젠 글로벌 기도 연합 · Arise Next Gen Global Prayer Hub</span>
      <span>모든 민족과 후대를 살리는 언약 공동체 · Amen</span>
    </div>
  `;

  modal.classList.add('active');
}
window.openNoticePdfModal = openNoticePdfModal;

function printNoticePdfDocument() {
  window.print();
}
window.printNoticePdfDocument = printNoticePdfDocument;

// ==========================================
// 12. Step 3: Joint Prayer Guide Printable PDF (4 Pages, 1:1 Bilingual Sizing)
// ==========================================
function getPrayerGuidePdfHtml() {
  return `
    <div class="no-print" style="margin-bottom: 1.4rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.8rem; flex-wrap: wrap; gap: 0.5rem;">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <span style="background: #e0f2fe; color: #0369a1; font-weight: 800; font-size: 0.82rem; padding: 0.25rem 0.65rem; border-radius: 9999px;">
          🕊️ 3단계: 공동 기도문 A4 공식 인쇄 규격 (총 4페이지)
        </span>
        <span style="font-size: 0.88rem; color: #475569; font-weight: 700;">
          메시지 기도 · 나를 위한 기도 · 모든 민족을 위한 기도 · 후대를 위한 기도
        </span>
      </div>
      <div style="font-size: 0.82rem; color: #64748b; font-weight: 600;">
        🖨️ 인쇄 시 A4 4장 규격으로 분할 출력됩니다 (영문과 한글 글씨 크기 &amp; 굵기 1:1 동일)
      </div>
    </div>

    <!-- Page 1: Pillar 1 (Message Prayer / 메시지 기도) -->
    <div class="word-doc-sheet" style="color: #0f172a; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.75; margin-bottom: 2.5rem; position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0284c7; padding-bottom: 0.6rem; margin-bottom: 1.4rem;">
        <div>
          <span style="font-size: 0.85rem; font-weight: 800; color: #0284c7; letter-spacing: 0.05em; text-transform: uppercase;">ARISE NEXT-GEN GLOBAL PRAYER HUB</span>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-top: 0.15rem;">공동 기도문 (Official Joint Prayer Guide)</div>
        </div>
        <span style="font-size: 0.85rem; color: #0284c7; background: #e0f2fe; font-weight: 800; padding: 0.2rem 0.65rem; border-radius: 9999px;">
          Page 1 / 4 · 메시지 기도
        </span>
      </div>

      <div style="background: linear-gradient(135deg, #f0f9ff, #e0f2fe); border: 1px solid #bae6fd; border-radius: 10px; padding: 1.1rem 1.3rem; margin-bottom: 1.5rem;">
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem;">
          <span style="background: #0284c7; color: #ffffff; font-weight: 800; font-size: 0.85rem; padding: 0.2rem 0.6rem; border-radius: 6px;">01</span>
          <h1 style="font-size: 1.35rem; font-weight: 800; color: #0369a1; margin: 0;">1. 메시지 기도 (Message Prayer)</h1>
        </div>
        <div style="margin-top: 0.6rem; padding: 0.6rem 0.9rem; background: #ffffff; border-left: 4px solid #0284c7; border-radius: 6px;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0c4a6e;">“나, 후대, 모든 민족”</div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0369a1; font-style: normal; margin-top: 0.25rem;">“Myself, the Next Generation, and All Nations”</div>
        </div>
      </div>

      <!-- Point 1 (2x2 Grid in Landscape View, 1-Column in Portrait Print) -->
      <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.9rem 1.15rem; margin-bottom: 0.85rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
        <div style="font-size: 1.08rem; font-weight: 800; color: #0f172a; margin-bottom: 0.2rem;">
          • 1. 원래만드신 내가 회복되게 해 주세요.
        </div>
        <div style="font-size: 1.08rem; font-weight: 800; color: #0284c7; font-style: normal; margin-bottom: 0.65rem;">
          • 1. Please Restore Me to the Person You Originally Created Me to Be.
        </div>
        <div class="prayer-pdf-landscape-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.55rem;">
          <div style="background: #f8fafc; border-left: 3px solid #38bdf8; border-radius: 6px; padding: 0.5rem 0.75rem;">
            <div style="font-size: 0.98rem; font-weight: 800; color: #0f172a;">1) 하나님을 닮은 나</div>
            <div style="font-size: 0.98rem; font-weight: 800; color: #475569; font-style: normal; margin-top: 0.1rem;">1) Me, created in the image of God.</div>
          </div>
          <div style="background: #f8fafc; border-left: 3px solid #38bdf8; border-radius: 6px; padding: 0.5rem 0.75rem;">
            <div style="font-size: 0.98rem; font-weight: 800; color: #0f172a;">2) 안 되는게 없던 나</div>
            <div style="font-size: 0.98rem; font-weight: 800; color: #475569; font-style: normal; margin-top: 0.1rem;">2) Me, for whom nothing was impossible.</div>
          </div>
          <div style="background: #f8fafc; border-left: 3px solid #38bdf8; border-radius: 6px; padding: 0.5rem 0.75rem;">
            <div style="font-size: 0.98rem; font-weight: 800; color: #0f172a;">3) 모든것이 만족되던 나</div>
            <div style="font-size: 0.98rem; font-weight: 800; color: #475569; font-style: normal; margin-top: 0.1rem;">3) Me, who was satisfied with everything.</div>
          </div>
          <div style="background: #f8fafc; border-left: 3px solid #38bdf8; border-radius: 6px; padding: 0.5rem 0.75rem;">
            <div style="font-size: 0.98rem; font-weight: 800; color: #0f172a;">4) 모든것이 다스려지던 나</div>
            <div style="font-size: 0.98rem; font-weight: 800; color: #475569; font-style: normal; margin-top: 0.1rem;">4) Me, who had dominion over everything.</div>
          </div>
        </div>
      </div>

      <!-- Point 2 & Point 3 Side-by-Side in Landscape View, 1-Column in Portrait Print -->
      <div class="prayer-pdf-landscape-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.85rem; margin-bottom: 0.85rem;">
        <!-- Point 2 -->
        <div style="background: #ffffff; border: 1px solid #fef3c7; border-radius: 10px; padding: 0.9rem 1.1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="font-size: 1.02rem; font-weight: 800; color: #78350f; margin-bottom: 0.25rem; line-height: 1.45;">
            • 2. 원죄-절대 절망의 우리의 상태를 당연하게 인정하므로 복음 말고 살길없는 나를 발견하게 해 주세요.
          </div>
          <div style="font-size: 1.02rem; font-weight: 800; color: #b45309; font-style: normal; margin-bottom: 0.65rem; line-height: 1.45;">
            • 2. Original Sin – Please Help Me Naturally Accept my State of Absolute Despair and Discover That I Have No Way to Live Except Through the Gospel.
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.45rem;">
            <div style="background: #fefce8; border-left: 3px solid #f59e0b; border-radius: 6px; padding: 0.45rem 0.7rem;">
              <div style="font-size: 0.95rem; font-weight: 800; color: #0f172a;">1) 모든것이 안되는 나</div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #475569; font-style: normal; margin-top: 0.1rem;">1) Me, for whom nothing works out.</div>
            </div>
            <div style="background: #fefce8; border-left: 3px solid #f59e0b; border-radius: 6px; padding: 0.45rem 0.7rem;">
              <div style="font-size: 0.95rem; font-weight: 800; color: #0f172a;">2) 문제속에 살수 밖에 없는 나</div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #475569; font-style: normal; margin-top: 0.1rem;">2) Me, who cannot help but live surrounded by problems.</div>
            </div>
            <div style="background: #fefce8; border-left: 3px solid #ef4444; border-radius: 6px; padding: 0.45rem 0.7rem;">
              <div style="font-size: 0.95rem; font-weight: 800; color: #991b1b;">3) 영적문제, 우상문제, 정신문제, 육신문제, 내세문제, 후대문제</div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #b91c1c; font-style: normal; margin-top: 0.1rem;">3) Spiritual problems, idolatry problems, mental problems, physical problems, problems concerning the afterlife, and problems of the next generation.</div>
            </div>
          </div>
        </div>

        <!-- Point 3 -->
        <div style="background: #ffffff; border: 1px solid #bbf7d0; border-radius: 10px; padding: 0.9rem 1.1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <div style="font-size: 1.02rem; font-weight: 800; color: #064e3b; margin-bottom: 0.25rem; line-height: 1.45;">
            • 3. 절대절망을 깨뜨리신 유일한 길-여인의 후손
          </div>
          <div style="font-size: 1.02rem; font-weight: 800; color: #047857; font-style: normal; margin-bottom: 0.65rem; line-height: 1.45;">
            • 3. The Only Way That Destroyed Absolute Despair – The Offspring of the Woman
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.45rem;">
            <div style="background: #f0fdf4; border-left: 3px solid #10b981; border-radius: 6px; padding: 0.45rem 0.7rem;">
              <div style="font-size: 0.95rem; font-weight: 800; color: #0f172a;">1) 그 누구도 아담의 후손으로는 하나님 만나게 할수 없어요</div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #065f46; font-style: normal; margin-top: 0.1rem;">1) No descendant of Adam can ever bring anyone to God.</div>
            </div>
            <div style="background: #f0fdf4; border-left: 3px solid #10b981; border-radius: 6px; padding: 0.45rem 0.7rem;">
              <div style="font-size: 0.95rem; font-weight: 800; color: #0f172a;">2) 그리스도만이 하나님 만나고 죄와 저주 사탄에서 빠져나오는 길입니다.</div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #065f46; font-style: normal; margin-top: 0.1rem;">2) Christ alone is the way to meet God and escape from sin, curses, and Satan.</div>
            </div>
            <div style="background: #f0fdf4; border-left: 3px solid #10b981; border-radius: 6px; padding: 0.45rem 0.7rem;">
              <div style="font-size: 0.95rem; font-weight: 800; color: #0f172a;">3) 이 그리스도 능력이 내 삶에 나타나게 하옵소서</div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #065f46; font-style: normal; margin-top: 0.1rem;">3) May the power of this Christ be manifested in my life.</div>
            </div>
          </div>
        </div>
      </div>

      <div class="pdf-footer-seal" style="margin-top: 1.5rem;">
        <span>어라이즈 넥스트젠 글로벌 기도 연합 · Arise Next Gen Global Prayer Hub</span>
        <span>모든 민족과 후대를 살리는 언약 공동체 · Amen</span>
      </div>
    </div>

    <!-- Page 2: Pillar 2 (Prayer for Myself / 나를 위한 기도 - RESTORED) -->
    <div class="word-doc-sheet" style="color: #0f172a; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.75; margin-bottom: 2.5rem; position: relative; page-break-before: always; break-before: page;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #0284c7; padding-bottom: 0.6rem; margin-bottom: 1.4rem;">
        <div>
          <span style="font-size: 0.85rem; font-weight: 800; color: #0284c7; letter-spacing: 0.05em; text-transform: uppercase;">ARISE NEXT-GEN GLOBAL PRAYER HUB</span>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-top: 0.15rem;">공동 기도문 (Official Joint Prayer Guide)</div>
        </div>
        <span style="font-size: 0.85rem; color: #0284c7; background: #e0f2fe; font-weight: 800; padding: 0.2rem 0.65rem; border-radius: 9999px;">
          Page 2 / 4 · 나를 위한 기도
        </span>
      </div>

      <div style="background: linear-gradient(135deg, #f0f9ff, #e0f2fe); border: 1px solid #bae6fd; border-radius: 10px; padding: 1.1rem 1.3rem; margin-bottom: 1.8rem;">
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem;">
          <span style="background: #0284c7; color: #ffffff; font-weight: 800; font-size: 0.85rem; padding: 0.2rem 0.6rem; border-radius: 6px;">02</span>
          <h1 style="font-size: 1.35rem; font-weight: 800; color: #0369a1; margin: 0;">2. 나를 위한 기도 (Prayer for Myself)</h1>
        </div>
        <div style="margin-top: 0.6rem; padding: 0.6rem 0.9rem; background: #ffffff; border-left: 4px solid #0284c7; border-radius: 6px;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0c4a6e;">“내가 제일 중요하다”</div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0369a1; font-style: normal; margin-top: 0.25rem;">“I must begin with myself.”</div>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.2rem; margin-bottom: 2rem;">
        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #0284c7; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 복음이 나의 복음이 되기를
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0284c7; font-style: normal;">
            • May the Gospel become real and evident in my life.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #0284c7; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 무기력하게 느껴지는 그리스도가 아니라, 성경에 나타난 능력의 그리스도를 누리기를
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0284c7; font-style: normal;">
            • May I experience Christ not as powerless, but as the powerful Christ revealed in Scripture.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #0284c7; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • Up & Down에 흔들리지 않고 다니엘처럼 항상이 되기를
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0284c7; font-style: normal;">
            • May my faith remain steady like Daniel’s, not controlled by spiritual ups and downs.
          </div>
        </div>
      </div>

      <div class="pdf-footer-seal" style="margin-top: 2.5rem;">
        <span>어라이즈 넥스트젠 글로벌 기도 연합 · Arise Next Gen Global Prayer Hub</span>
        <span>모든 민족과 후대를 살리는 언약 공동체 · Amen</span>
      </div>
    </div>

    <!-- Page 3: Pillar 3 (Prayer for All Nations / 모든 민족을 위한 기도) -->
    <div class="word-doc-sheet" style="color: #0f172a; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.75; margin-bottom: 2.5rem; position: relative; page-break-before: always; break-before: page;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #059669; padding-bottom: 0.6rem; margin-bottom: 1.4rem;">
        <div>
          <span style="font-size: 0.85rem; font-weight: 800; color: #059669; letter-spacing: 0.05em; text-transform: uppercase;">ARISE NEXT-GEN GLOBAL PRAYER HUB</span>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-top: 0.15rem;">공동 기도문 (Official Joint Prayer Guide)</div>
        </div>
        <span style="font-size: 0.85rem; color: #059669; background: #d1fae5; font-weight: 800; padding: 0.2rem 0.65rem; border-radius: 9999px;">
          Page 3 / 4 · 모든 민족을 위한 기도
        </span>
      </div>

      <div style="background: linear-gradient(135deg, #ecfdf5, #d1fae5); border: 1px solid #a7f3d0; border-radius: 10px; padding: 1.1rem 1.3rem; margin-bottom: 1.8rem;">
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem;">
          <span style="background: #059669; color: #ffffff; font-weight: 800; font-size: 0.85rem; padding: 0.2rem 0.6rem; border-radius: 6px;">03</span>
          <h1 style="font-size: 1.35rem; font-weight: 800; color: #047857; margin: 0;">3. 모든 민족을 위한 기도 (Prayer for All Nations)</h1>
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #065f46; margin-top: 0.35rem;">
          열방과 세계 선교 현장 복음화 · Global Mission Fields
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.2rem; margin-bottom: 2rem;">
        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #059669; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 모든 민족이 그리스도 앞에 무릎 꿇도록
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #047857; font-style: normal;">
            • May all nations bow before Christ.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #059669; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 이곳에 모인 나라들과 세계 모든 나라를 위하여
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #047857; font-style: normal;">
            • For the nations represented here and for every nation of the world.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #059669; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 전쟁 속에서 고통받는 나라들과 사람들을 위하여
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #047857; font-style: normal;">
            • For countries and people suffering in the midst of war.
          </div>
        </div>
      </div>

      <div class="pdf-footer-seal" style="margin-top: 2.5rem;">
        <span>어라이즈 넥스트젠 글로벌 기도 연합 · Arise Next Gen Global Prayer Hub</span>
        <span>모든 민족과 후대를 살리는 언약 공동체 · Amen</span>
      </div>
    </div>

    <!-- Page 4: Pillar 4 (Prayer for the Next Generation / 후대를 위한 기도) -->
    <div class="word-doc-sheet" style="color: #0f172a; font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.75; position: relative; page-break-before: always; break-before: page;">
      <div style="display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #7c3aed; padding-bottom: 0.6rem; margin-bottom: 1.4rem;">
        <div>
          <span style="font-size: 0.85rem; font-weight: 800; color: #7c3aed; letter-spacing: 0.05em; text-transform: uppercase;">ARISE NEXT-GEN GLOBAL PRAYER HUB</span>
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-top: 0.15rem;">공동 기도문 (Official Joint Prayer Guide)</div>
        </div>
        <span style="font-size: 0.85rem; color: #7c3aed; background: #ede9fe; font-weight: 800; padding: 0.2rem 0.65rem; border-radius: 9999px;">
          Page 4 / 4 · 후대를 위한 기도
        </span>
      </div>

      <div style="background: linear-gradient(135deg, #f5f3ff, #ede9fe); border: 1px solid #ddd6fe; border-radius: 10px; padding: 1.1rem 1.3rem; margin-bottom: 1.8rem;">
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem;">
          <span style="background: #7c3aed; color: #ffffff; font-weight: 800; font-size: 0.85rem; padding: 0.2rem 0.6rem; border-radius: 6px;">04</span>
          <h1 style="font-size: 1.35rem; font-weight: 800; color: #6d28d9; margin: 0;">4. 후대를 위한 기도 (Prayer for the Next Generation)</h1>
        </div>
        <div style="font-size: 1.02rem; font-weight: 700; color: #5b21b6; margin-top: 0.35rem;">
          다음 세대와 미래 복음 각인 · Next Generation & Future
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.2rem; margin-bottom: 2rem;">
        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #7c3aed; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 후대가 복음을 알도록
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #7c3aed; font-style: normal;">
            • May the next generation know the Gospel.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #7c3aed; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 복음이 정말 좋은 것임을 알도록
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #7c3aed; font-style: normal;">
            • May they discover that the Gospel is truly good news.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #7c3aed; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 인생에 무슨 일이 생겨도 그리스도 안에 있으면 괜찮다는 것을 알도록
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #7c3aed; font-style: normal;">
            • May they know that whatever happens in life, they are secure when they are in Christ.
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-left: 4px solid #7c3aed; border-radius: 8px; padding: 1.1rem 1.3rem;">
          <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">
            • 학업과 모든 일이 모든 민족을 살리는 준비임을 알도록
          </div>
          <div style="font-size: 1.15rem; font-weight: 800; color: #7c3aed; font-style: normal;">
            • May they see their studies and every part of life as preparation to serve and save all nations.
          </div>
        </div>
      </div>

      <div class="pdf-footer-seal" style="margin-top: 2.5rem;">
        <span>어라이즈 넥스트젠 글로벌 기도 연합 · Arise Next Gen Global Prayer Hub</span>
        <span>모든 민족과 후대를 살리는 언약 공동체 · Amen</span>
      </div>
    </div>
  `;
}

function openPrayerPdfModal() {
  const modal = document.getElementById('prayerPdfModal');
  const printArea = document.getElementById('prayerPdfPrintArea');
  if (!modal || !printArea) return;

  printArea.innerHTML = getPrayerGuidePdfHtml();
  modal.classList.add('active');
}
window.openPrayerPdfModal = openPrayerPdfModal;

function printPrayerPdfDocument() {
  let pageStyle = document.getElementById('dynamicPrintPageStyle');
  if (!pageStyle) {
    pageStyle = document.createElement('style');
    pageStyle.id = 'dynamicPrintPageStyle';
    document.head.appendChild(pageStyle);
  }
  pageStyle.innerHTML = '@page { size: A4 portrait !important; margin: 10mm 12mm !important; }';
  setTimeout(() => {
    window.print();
  }, 100);
}
window.printPrayerPdfDocument = printPrayerPdfDocument;

// PowerPoint (.pptx) Generator for Step 4 Notice
function downloadNoticePptx() {
  if (typeof PptxGenJS === 'undefined') {
    alert("PowerPoint 생성 모듈(pptxgen.bundle.js)을 불러오는 중입니다. 잠시 후 다시 클릭해 주세요.");
    return;
  }

  const data = getNoticePresentationData();
  const pptx = new PptxGenJS();

  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Arise Next Gen Global Prayer Hub';
  pptx.company = 'Arise Next Gen';
  pptx.subject = '4단계: 순서 & 광고 (Order & Announcements)';
  pptx.title = '2026 어라이즈 넥스트젠 순서 및 광고';

  // Slide 1: Cover
  const s1 = pptx.addSlide();
  s1.background = { color: '0A0F1D' };
  s1.addText(`🕊️ ${data.meetingTitle} · 4단계`, {
    x: 0.8, y: 0.8, w: 11.5, h: 0.5,
    fontSize: 14, color: '38BDF8', bold: true, align: 'center'
  });
  s1.addText("순서 & 광고", {
    x: 0.8, y: 1.5, w: 11.5, h: 1.2,
    fontSize: 40, color: 'FFFFFF', bold: true, align: 'center'
  });
  s1.addText("Order & Announcements", {
    x: 0.8, y: 2.8, w: 11.5, h: 0.6,
    fontSize: 22, color: '38BDF8', bold: true, align: 'center'
  });

  // Roles cards (2 cards centered: 진행, 통역)
  const cardW = 5.2;
  const gap = 0.8;
  const startX = (13.33 - (2 * cardW + gap)) / 2;
  data.serviceRoles.forEach((r, idx) => {
    const xPos = startX + (idx * (cardW + gap));
    s1.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 3.7, w: cardW, h: 1.9,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 1.5 }
    });
    s1.addText(`[${r.tag}]`, {
      x: xPos + 0.3, y: 3.95, w: cardW - 0.6, h: 0.35,
      fontSize: 12, color: '38BDF8', bold: true, align: 'center'
    });
    s1.addText(r.role, {
      x: xPos + 0.3, y: 4.35, w: cardW - 0.6, h: 0.45,
      fontSize: 14, color: '94A3B8', bold: true, align: 'center'
    });
    s1.addText(r.name, {
      x: xPos + 0.3, y: 4.85, w: cardW - 0.6, h: 0.6,
      fontSize: 16, color: 'FFFFFF', bold: true, align: 'center'
    });
  });

  s1.addText(`⏰ ${data.meetingTime} · 🌍 전 세계 다민족 언약의 후대 연합 기도회`, {
    x: 0.8, y: 6.2, w: 11.5, h: 0.5,
    fontSize: 12, color: '94A3B8', align: 'center'
  });

  // Slide 2: Field Testimony
  const s2 = pptx.addSlide();
  s2.background = { color: '0F172A' };
  s2.addText("STEP 4 : FIELD TESTIMONY", {
    x: 0.8, y: 0.5, w: 11.5, h: 0.4,
    fontSize: 13, color: '34D399', bold: true
  });
  s2.addText("🌱 다민족 제자의 5분 현장 응답 및 은혜 간증 나눔", {
    x: 0.8, y: 0.9, w: 11.5, h: 0.7,
    fontSize: 22, color: 'FFFFFF', bold: true
  });
  // Testimony Card
  s2.addShape(pptx.ShapeType.roundRect, {
    x: 0.8, y: 1.8, w: 11.5, h: 4.8,
    fill: { color: '1E293B' }, line: { color: '34D399', width: 1.5 }
  });
  s2.addText("🌍 열방과 현장의 복음 증인 (Witnesses of the Nations)", {
    x: 1.2, y: 2.2, w: 10.7, h: 0.4,
    fontSize: 14, color: '34D399', bold: true
  });
  s2.addText(data.testimony.titleKo, {
    x: 1.2, y: 2.7, w: 10.7, h: 0.8,
    fontSize: 22, color: 'FFFFFF', bold: true
  });
  s2.addText(data.testimony.titleEn, {
    x: 1.2, y: 3.5, w: 10.7, h: 0.6,
    fontSize: 18, color: '93C5FD', bold: true
  });
  s2.addText(`• ${data.testimony.points[0]}\n\n• ${data.testimony.points[1]}`, {
    x: 1.2, y: 4.4, w: 10.7, h: 1.8,
    fontSize: 15, color: 'E2E8F0', lineSpacing: 26
  });

  // Slide 3: Announcements & Closing
  const s3 = pptx.addSlide();
  s3.background = { color: '0F172A' };
  s3.addText("STEP 4 : ANNOUNCEMENTS & CLOSING", {
    x: 0.8, y: 0.5, w: 11.5, h: 0.4,
    fontSize: 13, color: '38BDF8', bold: true
  });
  s3.addText("📢 주요 광고 안내 및 주기도문 폐회", {
    x: 0.8, y: 0.9, w: 11.5, h: 0.7,
    fontSize: 22, color: 'FFFFFF', bold: true
  });

  // 2 Announcement Cards
  data.announcements.forEach((item, idx) => {
    const xPos = 0.8 + (idx * 5.9);
    s3.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.8, w: 5.6, h: 3.8,
      fill: { color: '1E293B' }, line: { color: '38BDF8', width: 1.5 }
    });
    s3.addText(`NOTICE 0${item.num}`, {
      x: xPos + 0.4, y: 2.1, w: 4.8, h: 0.4,
      fontSize: 12, color: '38BDF8', bold: true
    });
    s3.addText(item.titleKo, {
      x: xPos + 0.4, y: 2.6, w: 4.8, h: 1.2,
      fontSize: 16, color: 'FFFFFF', bold: true, lineSpacing: 24
    });
    s3.addText(item.titleEn, {
      x: xPos + 0.4, y: 3.8, w: 4.8, h: 0.8,
      fontSize: 15, color: '93C5FD', bold: true, lineSpacing: 20
    });
    s3.addText(`💡 ${item.desc}`, {
      x: xPos + 0.4, y: 4.7, w: 4.8, h: 0.6,
      fontSize: 12, color: 'CBD5E1'
    });
  });

  // Closing banner
  s3.addShape(pptx.ShapeType.roundRect, {
    x: 0.8, y: 5.9, w: 11.5, h: 0.8,
    fill: { color: '0369A1' }, line: { color: '38BDF8', width: 1 }
  });
  s3.addText(`🕊️ ${data.closingPrayer.titleKo} (${data.closingPrayer.titleEn}) · 아멘!`, {
    x: 1.0, y: 5.9, w: 11.1, h: 0.8,
    fontSize: 14, color: 'FFFFFF', bold: true, align: 'center'
  });

  const fileName = `2026_현장간증및광고_어라이즈넥스트젠.pptx`;
  pptx.writeFile({ fileName: fileName }).then(() => {
    alert("🎉 PowerPoint (.pptx) 슬라이드 파일이 성공적으로 다운로드되었습니다!");
  }).catch(err => {
    console.error("PPTX Generation Error:", err);
    alert("PPTX 파일 생성 중 오류가 발생했습니다: " + err.message);
  });
}
window.downloadNoticePptx = downloadNoticePptx;

// ==========================================
// 11. Date-Organized Sermons & Zoom Worship Archive (일자별 말씀 & 줌 예배 동영상)
// ==========================================

function initSermonsArchive() {
  renderSermonsGrid();
  loadGlobalSermons();
}
window.initSermonsArchive = initSermonsArchive;

async function loadGlobalSermons() {
  try {
    const res = await fetch('/api/sermons');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        sermons = data;
        localStorage.setItem('prayer_hub_sermon_archive', JSON.stringify(sermons));
        renderSermonsGrid();
      }
    } else {
      // Fallback: try loading static sermons.json
      const staticRes = await fetch('sermons.json?v=' + Date.now());
      if (staticRes.ok) {
        const staticData = await staticRes.json();
        if (Array.isArray(staticData) && staticData.length > 0) {
          sermons = staticData;
          localStorage.setItem('prayer_hub_sermon_archive', JSON.stringify(sermons));
          renderSermonsGrid();
        }
      }
    }
  } catch (e) {
    console.warn("Could not fetch remote sermons.json, using local/cached data:", e.message);
  }
}

function filterSermons(filterType) {
  currentSermonFilter = filterType || 'all';

  const container = document.getElementById('sermonFilterChips');
  if (container) {
    const chips = container.querySelectorAll('.sermon-chip');
    chips.forEach(chip => {
      if (chip.dataset.filter === filterType) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });
  }

  renderSermonsGrid();
}
window.filterSermons = filterSermons;

function handleSermonSearch(val) {
  currentSermonSearchQuery = (val || '').trim().toLowerCase();
  const clearBtn = document.getElementById('btnSermonSearchClear');
  if (clearBtn) {
    if (currentSermonSearchQuery) {
      clearBtn.classList.add('visible');
    } else {
      clearBtn.classList.remove('visible');
    }
  }
  renderSermonsGrid();
}
window.handleSermonSearch = handleSermonSearch;

function clearSermonSearch() {
  const input = document.getElementById('sermonSearchInput');
  if (input) {
    input.value = '';
  }
  handleSermonSearch('');
}
window.clearSermonSearch = clearSermonSearch;

function renderSermonsGrid() {
  // Force ensure December 6 sermon (Proto-Gospel) exists and has cartoon video
  if (!sermons.some(s => s.id === 'sermon-20261206')) {
    sermons.unshift(defaultSermons[0]);
  }
  const decSermon = sermons.find(s => s.id === 'sermon-20261206');
  if (decSermon) {
    decSermon.title = "원시복음 (Original Gospel) — 여인의 후손 (창3:15, 21)";
    decSermon.title_en = "The Original Gospel (Genesis 3:15, 21) – The Offspring of the Woman";
    decSermon.video = {
      hasVideo: true,
      type: "mp4",
      url: "assets/proto_gospel_cartoon.mp4",
      passcode: "5gZkTM",
      duration: "2분 47초 (720p HD)",
      title: "원시복음 (Original Gospel) — 만화로 보는 말씀요약"
    };
  }
  // Force ensure November 1 sermon has Original Sin cartoon video
  const novSermon = sermons.find(s => s.id === 'sermon-20261101');
  if (novSermon) {
    novSermon.isFeatured = false;
    novSermon.video = {
      hasVideo: true,
      type: "mp4",
      url: "assets/original_sin_cartoon.mp4?v=5",
      passcode: "5gZkTM",
      duration: "1분 54초 (720p HD)",
      title: "원죄 (Original Sin) — 만화로 보는 말씀요약"
    };
  }
  // Force ensure October 4 sermon is 1-page Original Blessing
  const octSermon = sermons.find(s => s.id === 'sermon-20261004');
  if (octSermon) {
    octSermon.title = "원래인간 (Original Blessing)";
    octSermon.title_en = "Original Blessing";
    octSermon.scripture = "창세기 1:27-28 (Genesis 1:27-28)";
    octSermon.pdfUrl = "Original_Blessing.pdf";
    octSermon.video = {
      hasVideo: true,
      type: "mp4",
      url: "assets/original_me_cartoon.mp4?v=2",
      passcode: "5gZkTM",
      duration: "56초 (720p HD)",
      title: "원래인간 (Original Blessing) — 만화로 보는 말씀요약"
    };
    octSermon.summary = `1. 하나님의 형상-하나님처럼 다 되는 인간(모든것이 다스려지는 인간)
지금의 우리는 나라, 민족, 사회, 가정, 부부관계, 자식, 특히 내자신도 다스려지지 않는다.
2. 하나님의 형상이 회복된 증인들
구약-다윗 (시 23 부족함이 없다) 신약-바울 (빌 4:16 능력주시는 자 안에서 다 된다) 이 의미는 예수 믿는다해서 암도 안 걸리고 죽지도 않는 다는 말이 아니다, 모든 문제가 문제되어지지않고 다스려 진다는 말이다.
3. 후대- 이 하나님 형상이 회복되도록 도와야한다

[Original Blessing]
1. The Image of God—A human being who resemble God's character/ nature (one who exercises dominion over all things).
2. Witnesses in whom the Image of God has been restored.
3. The Next Generation – We must help them restore this image of God.
📄 10월 4일 공식 원본 PDF: Original Blessing.pdf (1페이지 완본)`;
  }
  const grid = document.getElementById('sermonsGrid');
  const countEl = document.getElementById('sermonResultsCount');
  if (!grid) return;

  let list = [...(sermons || [])];

  // 1. Filter by category chip
  if (currentSermonFilter === 'video') {
    list = list.filter(s => s.video && s.video.hasVideo && s.video.url);
  } else if (currentSermonFilter === 'genesis') {
    list = list.filter(s => (s.scripture || '').includes('창세기') || (s.scripture || '').toLowerCase().includes('genesis'));
  } else if (currentSermonFilter === 'timothy') {
    list = list.filter(s => (s.scripture || '').includes('디모데') || (s.scripture || '').toLowerCase().includes('timothy'));
  } else if (currentSermonFilter === 'isaiah') {
    list = list.filter(s => (s.scripture || '').includes('이사야') || (s.scripture || '').toLowerCase().includes('isaiah'));
  } else if (currentSermonFilter === '2026') {
    list = list.filter(s => (s.date || s.displayDate || '').includes('2026'));
  }

  // 2. Filter by search query
  if (currentSermonSearchQuery) {
    const q = currentSermonSearchQuery;
    list = list.filter(s => {
      const matchTitle = (s.title || '').toLowerCase().includes(q) || (s.title_en || '').toLowerCase().includes(q);
      const matchScripture = (s.scripture || '').toLowerCase().includes(q);
      const matchSpeaker = (s.speaker || '').toLowerCase().includes(q);
      const matchSummary = (s.summary || '').toLowerCase().includes(q);
      const matchPraise = (s.praise || '').toLowerCase().includes(q);
      const matchDate = (s.displayDate || s.date || '').toLowerCase().includes(q);
      const matchTags = Array.isArray(s.tags) && s.tags.some(t => t.toLowerCase().includes(q));
      return matchTitle || matchScripture || matchSpeaker || matchSummary || matchPraise || matchDate || matchTags;
    });
  }

  // 3. Sort by date descending
  list.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

  if (countEl) {
    countEl.textContent = `총 ${list.length}개의 말씀 & 예배 영상`;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="sermon-empty-state">
        <div class="sermon-empty-icon">🔍</div>
        <h4 style="font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 0.4rem;">검색 조건에 맞는 말씀이나 영상이 없습니다</h4>
        <p style="font-size: 0.88rem; color: #94a3b8; margin-bottom: 1.2rem;">다른 검색어를 입력하시거나 필터를 전체보기로 전환해 보세요.</p>
        <button type="button" class="btn btn-sm btn-outline" onclick="clearSermonSearch(); filterSermons('all');">
          전체 보기로 돌아가기
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(item => {
    const hasVideo = !!(item.video && item.video.hasVideo && item.video.url);
    const isCartoonVideo = hasVideo && (item.id === 'sermon-20261004' || item.id === 'sermon-20261101' || item.id === 'sermon-20261206' || item.video.type === 'mp4' || (item.video.url && (item.video.url.includes('original_me') || item.video.url.includes('original_sin') || item.video.url.includes('proto_gospel'))));
    const dateFormatted = item.displayDate || (item.date ? item.date.slice(0, 10) : '날짜 미지정');
    const isFeatured = !!item.isFeatured;

    return `
      <div class="sermon-card ${isFeatured ? 'is-featured' : ''}" id="card-${escapeHtml(item.id)}">
        <div>
          <!-- Top Badges Row -->
          <div class="sermon-card-top">
            <span class="sermon-date-pill">
              <span>📅</span> <span>${escapeHtml(dateFormatted)}</span>
            </span>
            <div class="sermon-top-badges">
              ${isFeatured ? `<span class="sermon-featured-badge">⭐ 이번 모임 말씀</span>` : ''}
              ${hasVideo ? `<span class="sermon-video-badge pulse" onclick="openWorshipVideoModal('${escapeHtml(item.id)}')" style="cursor: pointer;" title="${isCartoonVideo ? '클릭하여 만화로 보는 말씀요약 영상 시청' : '클릭하여 줌 예배 녹화 영상 시청'}">${isCartoonVideo ? '🎬 만화로 보는 말씀요약' : '🎬 줌 영상'}</span>` : ''}
            </div>
          </div>

          <!-- Scripture Tag & Title -->
          <div class="sermon-scripture-tag">
            <span>📖</span> <span>${escapeHtml(item.scripture || '')}</span>
          </div>
          <a class="sermon-title-link" onclick="openSermonDetailModal('${escapeHtml(item.id)}')" title="말씀 전문 및 묵상 내용 보기">
            ${escapeHtml(item.title || '말씀 제목')}
          </a>

          <!-- Speaker & Praise -->
          <div class="sermon-speaker-line">
            <b>인도:</b> <span>${escapeHtml(item.speaker || '진행: 한옥주 / 통역: 아이리스')}</span>
          </div>

          <!-- 3-Point Gospel Summary Box -->
          <div class="sermon-summary-box">
            ${escapeHtml(item.summary || '핵심 복음 메시지 요약')}
          </div>

          <!-- Meta Pills -->
          <div class="sermon-meta-pills">
            ${item.praise ? `<span class="sermon-praise-pill">🎵 ${escapeHtml(item.praise)}</span>` : ''}
            ${item.video?.duration ? `<span class="sermon-praise-pill" style="color: #38bdf8; background: rgba(56, 189, 248, 0.12); border-color: rgba(56, 189, 248, 0.25);">⏱️ ${escapeHtml(item.video.duration)}</span>` : ''}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="sermon-card-actions">
          ${hasVideo ? `
            <button type="button" class="btn btn-sm btn-sermon-watch" onclick="openWorshipVideoModal('${escapeHtml(item.id)}')" title="${isCartoonVideo ? '만화로 보는 말씀요약 동영상 시청' : '줌 예배 녹화 동영상 시청'}">
              <span>${isCartoonVideo ? '🎬 만화로 보는 말씀요약' : '🎬 영상 시청'}</span>
            </button>
          ` : `
            <button type="button" class="btn btn-sm btn-outline" onclick="openSermonDetailModal('${escapeHtml(item.id)}')" style="flex: 1; border-color: #38bdf8; color: #38bdf8; font-weight: 700;">
              <span>📖 말씀 보기</span>
            </button>
          `}
          <button type="button" class="btn btn-xs btn-outline" onclick="openSermonDetailModal('${escapeHtml(item.id)}')" title="말씀 전문 및 3대 집중 기도제목 보기">
            <span>📖 상세</span>
          </button>
          <button type="button" class="btn btn-xs btn-outline" onclick="openPptForSermon('${escapeHtml(item.id)}')" style="border-color: #10b981; color: #34d399;" title="16:9 와이드 PPT 슬라이드 발표 화면">
            <span>📽️ PPT</span>
          </button>
          <button type="button" class="btn btn-xs btn-outline" onclick="openPdfForSermon('${escapeHtml(item.id)}')" style="border-color: #38bdf8; color: #38bdf8;" title="A4 인쇄용 PDF 보기">
            <span>📄 PDF</span>
          </button>
          <button type="button" class="btn btn-xs btn-ghost" onclick="openEditSermonModal('${escapeHtml(item.id)}')" style="color: #fbbf24;" title="3인 관리자 말씀 및 영상 수정">
            <span>✏️</span>
          </button>
        </div>
      </div>
    `;
  }).join('');
}
window.renderSermonsGrid = renderSermonsGrid;

// ==========================================
// Video Player Modal Controller (줌 예배 녹화 동영상 뷰어)
// ==========================================

function openWorshipVideoModal(sermonId) {
  const sermon = sermons.find(s => s.id === sermonId) || sermons[0];
  if (!sermon) {
    showToast("해당 예배 데이터를 찾을 수 없습니다.", "⚠️");
    return;
  }

  currentVideoSermon = sermon;
  const modal = document.getElementById('worshipVideoModal');
  const titleEl = document.getElementById('videoModalTitle');
  const dateEl = document.getElementById('videoModalDate');
  const scriptureEl = document.getElementById('videoScriptureTitle');
  const sermonTitleEl = document.getElementById('videoSermonTitle');
  const speakerEl = document.getElementById('videoSpeakerText');
  const summaryEl = document.getElementById('videoSummaryContent');
  
  const iframeEl = document.getElementById('videoIframe');
  const html5El = document.getElementById('videoHtml5Player');
  const fallbackEl = document.getElementById('zoomRecordingFallback');
  const passcodeBox = document.getElementById('zoomPasscodeBox');
  const passcodeText = document.getElementById('zoomPasscodeText');
  const launchZoomBtn = document.getElementById('btnLaunchZoomRecording');
  const zoomTitle = document.getElementById('zoomFallbackTitle');

  const videoData = sermon.video || {};
  const isOctCartoon = (sermon.id === 'sermon-20261004') || (sermon.title && sermon.title.includes('원래인간')) || (videoData.url && videoData.url.includes('original_me'));
  const isNovCartoon = (sermon.id === 'sermon-20261101') || (sermon.title && sermon.title.includes('원죄')) || (videoData.url && videoData.url.includes('original_sin'));
  const isDecCartoon = (sermon.id === 'sermon-20261206') || (sermon.title && sermon.title.includes('원시복음')) || (videoData.url && videoData.url.includes('proto_gospel'));
  const isCartoonSummary = isOctCartoon || isNovCartoon || isDecCartoon || (videoData.title && videoData.title.includes('만화로 보는 말씀요약'));
  const rawUrl = isOctCartoon ? 'assets/original_me_cartoon.mp4?v=2' : (isNovCartoon ? 'assets/original_sin_cartoon.mp4?v=5' : (isDecCartoon ? 'assets/proto_gospel_cartoon.mp4' : (videoData.url || '')));
  const videoType = isCartoonSummary ? 'mp4' : (videoData.type || 'zoom');

  if (titleEl) {
    if (isCartoonSummary) {
      titleEl.textContent = `🎬 ${sermon.title || '원죄 (Original Sin)'} — 만화로 보는 말씀요약`;
    } else {
      titleEl.textContent = sermon.title ? `🎬 ${sermon.title} — 줌 예배 동영상` : '줌 예배 녹화 동영상';
    }
  }
  if (dateEl) dateEl.textContent = sermon.displayDate || sermon.date || '30분 기도모임 실황';
  if (scriptureEl) scriptureEl.textContent = `📖 ${sermon.scripture || ''}`;
  if (sermonTitleEl) sermonTitleEl.textContent = sermon.title || '';
  if (speakerEl) speakerEl.textContent = `인도: ${sermon.speaker || '진행: 한옥주 / 통역: 아이리스'}`;
  if (summaryEl) summaryEl.textContent = sermon.summary || '';

  // Reset video players
  if (iframeEl) { iframeEl.style.display = 'none'; iframeEl.removeAttribute('src'); }
  if (html5El) { html5El.style.display = 'none'; html5El.pause(); html5El.removeAttribute('src'); }
  if (fallbackEl) fallbackEl.style.display = 'none';

  // 1. YouTube Video
  if (rawUrl.includes('youtube.com') || rawUrl.includes('youtu.be') || videoType === 'youtube') {
    let ytId = '';
    const match1 = rawUrl.match(/(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/);
    if (match1 && match1[1] && match1[1].length === 11) {
      ytId = match1[1];
    }
    if (ytId && iframeEl) {
      iframeEl.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`;
      iframeEl.style.display = 'block';
    } else if (fallbackEl) {
      fallbackEl.style.display = 'flex';
      if (launchZoomBtn) launchZoomBtn.href = rawUrl;
    }
  } 
  // 2. Direct MP4 Video
  else if (rawUrl.endsWith('.mp4') || rawUrl.includes('.mp4') || rawUrl.endsWith('.webm') || videoType === 'mp4' || rawUrl.startsWith('assets/')) {
    const cleanMp4Url = rawUrl.split('?')[0];
    const dlBtn = document.getElementById('btnVideoDownloadMp4');
    if (dlBtn) {
      dlBtn.href = cleanMp4Url;
      dlBtn.setAttribute('download', cleanMp4Url.includes('proto_gospel') ? '원시복음_여인의후손_한영성우_만화영상.mp4' : (cleanMp4Url.includes('original_sin') ? '원죄_창세기3장문제_한영성우_만화영상.mp4' : '하나님이만드신원래의나_한영성우_만화영상.mp4'));
      dlBtn.style.display = 'inline-flex';
    }
    if (html5El) {
      html5El.style.cssText = 'display: block !important; width: 100% !important; height: auto !important; min-height: 340px !important; max-height: 62vh !important; aspect-ratio: 16 / 9 !important; background: #000 !important; object-fit: contain !important; border-radius: 12px !important;';
      if (cleanMp4Url.includes('original_me')) {
        html5El.poster = 'assets/original_me_1.jpg';
      } else if (cleanMp4Url.includes('original_sin')) {
        html5El.poster = 'assets/original_sin_1.jpg';
      } else if (cleanMp4Url.includes('proto_gospel')) {
        html5El.poster = 'assets/proto_gospel_1.jpg';
      } else {
        html5El.removeAttribute('poster');
      }
      html5El.src = rawUrl;
      html5El.muted = false;
      html5El.volume = 1.0;
      html5El.load();
      const playPromise = html5El.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.warn("Unmuted autoplay prevented by browser, user can press play:", err);
        });
      }
    }
  } 
  // 3. Zoom Cloud Recording / Fallback Launcher
  else {
    const dlBtn = document.getElementById('btnVideoDownloadMp4');
    if (dlBtn) dlBtn.style.display = 'none';
    if (fallbackEl) {
      fallbackEl.style.display = 'flex';
      if (zoomTitle) zoomTitle.textContent = sermon.title ? `🎬 ${sermon.title} 줌 예배 녹화` : '줌 클라우드 녹화 예배 영상';
      if (launchZoomBtn) {
        launchZoomBtn.href = rawUrl || '#';
      }
      if (videoData.passcode && passcodeBox && passcodeText) {
        passcodeBox.style.display = 'inline-flex';
        passcodeText.textContent = videoData.passcode;
      } else if (passcodeBox) {
        passcodeBox.style.display = 'none';
      }
    }
  }

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
window.openWorshipVideoModal = openWorshipVideoModal;

function openCurrentMeetingVideoModal() {
  const featured = sermons.find(s => s.isFeatured) || sermons[0];
  if (featured) {
    openWorshipVideoModal(featured.id);
  } else {
    showToast("등록된 예배 영상이 없습니다. 새 영상을 등록해 주세요.", "ℹ️");
  }
}
window.openCurrentMeetingVideoModal = openCurrentMeetingVideoModal;

function closeWorshipVideoModal() {
  const modal = document.getElementById('worshipVideoModal');
  const iframeEl = document.getElementById('videoIframe');
  const html5El = document.getElementById('videoHtml5Player');

  if (iframeEl) iframeEl.removeAttribute('src');
  if (html5El) {
    html5El.pause();
    html5El.removeAttribute('src');
    html5El.load();
  }

  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}
window.closeWorshipVideoModal = closeWorshipVideoModal;

function copyZoomPasscode() {
  const passcode = currentVideoSermon?.video?.passcode || '5gZkTM';
  navigator.clipboard.writeText(passcode).then(() => {
    showToast(`줌 녹화 암호(${passcode})가 복사되었습니다! 🔑`, "📋");
  }).catch(() => {
    prompt("줌 녹화 암호를 복사하세요:", passcode);
  });
}
window.copyZoomPasscode = copyZoomPasscode;

function copyVideoShareLink() {
  const url = currentVideoSermon?.video?.url || window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    showToast("예배 동영상 링크가 복사되었습니다! 🔗", "📋");
  }).catch(() => {
    prompt("예배 동영상 링크:", url);
  });
}
window.copyVideoShareLink = copyVideoShareLink;

// ==========================================
// Sermon Full Detail Modal Controller
// ==========================================

function openSermonDetailModal(sermonId) {
  const sermon = sermons.find(s => s.id === sermonId) || sermons[0];
  if (!sermon) return;

  currentDetailSermon = sermon;
  const modal = document.getElementById('sermonDetailModal');
  const dateEl = document.getElementById('sermonDetailHeaderDate');
  const scriptureEl = document.getElementById('sermonDetailScripture');
  const praiseEl = document.getElementById('sermonDetailPraise');
  const mainTitleEl = document.getElementById('sermonDetailMainTitle');
  const speakerEl = document.getElementById('sermonDetailSpeaker');
  const summaryBodyEl = document.getElementById('sermonDetailSummaryBody');
  const prayerBodyEl = document.getElementById('sermonDetailPrayerBody');
  const announceBodyEl = document.getElementById('sermonDetailAnnounceBody');
  const btnWatch = document.getElementById('btnDetailWatchVideo');

  if (dateEl) dateEl.textContent = sermon.displayDate || sermon.date || '';
  if (scriptureEl) scriptureEl.textContent = `📖 ${sermon.scripture || ''}`;
  if (praiseEl) praiseEl.textContent = sermon.praise ? `🎵 지정 찬양: ${sermon.praise}` : '🎵 찬양';
  if (mainTitleEl) mainTitleEl.textContent = sermon.title || '';
  if (speakerEl) speakerEl.textContent = `인도: ${sermon.speaker || '진행: 한옥주 / 통역: 아이리스'}`;
  if (summaryBodyEl) summaryBodyEl.textContent = sermon.summary || '';
  if (prayerBodyEl) prayerBodyEl.textContent = sermon.prayerTopic || '① 나 자신을 위한 기도 ② 모든 민족을 위한 기도 ③ 후대를 위한 기도';
  if (announceBodyEl) announceBodyEl.textContent = sermon.announcements || '개인(부부, 가족)이 모든 민족과 후대를 위한 기도시간, 충성된 사람과 함께 모든 민족과 후대를 위한 기도모임';

  // Sync direct PDF download button in sermon detail modal
  const btnDetailDownload = document.getElementById('btnDetailDownloadPdf');
  if (btnDetailDownload) {
    const isOrig = (sermon.id === 'sermon-20261004') || 
                   (sermon.title && sermon.title.includes('원래인간')) || 
                   (sermon.title && sermon.title.includes('Original Blessing'));
    const pdfFile = isOrig ? 'Original_Blessing.pdf' : (sermon.pdfUrl || '후대복음말씀_원죄.pdf');
    const dlName = isOrig ? 'Original Blessing.pdf' : (sermon.pdfUrl || '후대복음말씀_원죄.pdf');
    btnDetailDownload.setAttribute('href', encodeURI(pdfFile));
    btnDetailDownload.setAttribute('download', dlName);
  }

  if (btnWatch) {
    const isOrigVideo = (sermon.id === 'sermon-20261004') || (sermon.id === 'sermon-20261101') || (sermon.title && (sermon.title.includes('원래인간') || sermon.title.includes('원죄')));
    if (isOrigVideo || (sermon.video && sermon.video.hasVideo && sermon.video.url)) {
      btnWatch.style.display = 'inline-flex';
      btnWatch.innerHTML = isOrigVideo ? '🎬 만화로 보는 말씀요약' : '🎬 줌 영상 시청';
    } else {
      btnWatch.style.display = 'none';
    }
  }

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
window.openSermonDetailModal = openSermonDetailModal;

function openSermonDetailFromVideo() {
  if (currentVideoSermon) {
    closeWorshipVideoModal();
    openSermonDetailModal(currentVideoSermon.id);
  }
}
window.openSermonDetailFromVideo = openSermonDetailFromVideo;

function openPptFromVideo() {
  if (currentVideoSermon) {
    closeWorshipVideoModal();
    openWordPresentationModal(currentVideoSermon);
  }
}
window.openPptFromVideo = openPptFromVideo;

function watchVideoFromDetail() {
  if (currentDetailSermon) {
    closeModal('sermonDetailModal');
    openWorshipVideoModal(currentDetailSermon.id);
  }
}
window.watchVideoFromDetail = watchVideoFromDetail;

function openPptFromDetail() {
  if (currentDetailSermon) {
    closeModal('sermonDetailModal');
    openWordPresentationModal(currentDetailSermon);
  }
}
window.openPptFromDetail = openPptFromDetail;

function printPdfFromDetail() {
  if (currentDetailSermon) {
    closeModal('sermonDetailModal');
    openWordPdfModal(currentDetailSermon);
  }
}
window.printPdfFromDetail = printPdfFromDetail;

function editSermonFromDetail() {
  if (currentDetailSermon) {
    closeModal('sermonDetailModal');
    openEditSermonModal(currentDetailSermon.id);
  }
}
window.editSermonFromDetail = editSermonFromDetail;

function openPptForSermon(sermonId) {
  const sermon = sermons.find(s => s.id === sermonId);
  if (sermon) {
    openWordPresentationModal(sermon);
  }
}
window.openPptForSermon = openPptForSermon;

function openPdfForSermon(sermonId) {
  const sermon = sermons.find(s => s.id === sermonId);
  if (sermon) {
    openWordPdfModal(sermon);
  }
}
window.openPdfForSermon = openPdfForSermon;

function scrollToSermonArchive() {
  if (typeof navigateToPage === 'function') {
    navigateToPage('sermons');
  } else {
    const sec = document.getElementById('sermons');
    if (sec) {
      sec.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
window.scrollToSermonArchive = scrollToSermonArchive;

// ==========================================
// Sermon Form Modal (새 말씀 & 줌 영상 올리기 / 수정)
// ==========================================

function openNewSermonModal() {
  const form = document.getElementById('sermonArchiveForm');
  if (form) form.reset();

  const idField = document.getElementById('editSermonId');
  if (idField) idField.value = '';

  const modalTitle = document.getElementById('sermonFormModalTitle');
  if (modalTitle) modalTitle.textContent = '새 말씀 & 줌 예배 동영상 올리기';

  const dateInput = document.getElementById('formSermonDate');
  if (dateInput) {
    const now = new Date();
    dateInput.value = now.toISOString().slice(0, 16);
  }

  const isFeatured = document.getElementById('formSermonIsFeatured');
  if (isFeatured) isFeatured.checked = true;

  const pinInput = document.getElementById('sermonAdminPin');
  if (pinInput) pinInput.value = '';

  openModal('sermonFormModal');
}
window.openNewSermonModal = openNewSermonModal;

function openEditSermonModal(sermonId) {
  const sermon = sermons.find(s => s.id === sermonId);
  if (!sermon) return;

  const idField = document.getElementById('editSermonId');
  if (idField) idField.value = sermon.id;

  const modalTitle = document.getElementById('sermonFormModalTitle');
  if (modalTitle) modalTitle.textContent = `말씀 & 줌 영상 수정: ${sermon.title}`;

  const dateInput = document.getElementById('formSermonDate');
  if (dateInput && sermon.date) {
    dateInput.value = sermon.date.slice(0, 16);
  }

  const isFeatured = document.getElementById('formSermonIsFeatured');
  if (isFeatured) isFeatured.checked = !!sermon.isFeatured;

  const scriptureInput = document.getElementById('formSermonScripture');
  if (scriptureInput) scriptureInput.value = sermon.scripture || '';

  const titleInput = document.getElementById('formSermonTitle');
  if (titleInput) titleInput.value = sermon.title || '';

  const speakerInput = document.getElementById('formSermonSpeaker');
  if (speakerInput) speakerInput.value = sermon.speaker || '';

  const summaryInput = document.getElementById('formSermonSummary');
  if (summaryInput) summaryInput.value = sermon.summary || '';

  const videoType = document.getElementById('formSermonVideoType');
  if (videoType) videoType.value = sermon.video?.type || 'zoom';

  const videoPasscode = document.getElementById('formSermonZoomPasscode');
  if (videoPasscode) videoPasscode.value = sermon.video?.passcode || '';

  const videoUrl = document.getElementById('formSermonVideoUrl');
  if (videoUrl) videoUrl.value = sermon.video?.url || '';

  const praiseInput = document.getElementById('formSermonPraise');
  if (praiseInput) praiseInput.value = sermon.praise || '';

  const praiseLinkInput = document.getElementById('formSermonPraiseLink');
  if (praiseLinkInput) praiseLinkInput.value = sermon.praiseLink || '';

  const prayerTopic = document.getElementById('formSermonPrayerTopic');
  if (prayerTopic) prayerTopic.value = sermon.prayerTopic || '';

  const announceInput = document.getElementById('formSermonAnnouncements');
  if (announceInput) announceInput.value = sermon.announcements || '';

  const pinInput = document.getElementById('sermonAdminPin');
  if (pinInput) pinInput.value = '';

  openModal('sermonFormModal');
}
window.openEditSermonModal = openEditSermonModal;

async function handleSermonFormSubmit(e) {
  e.preventDefault();

  const pinInput = document.getElementById('sermonAdminPin');
  const pin = pinInput ? pinInput.value.trim() : '';

  if (!pin) {
    showToast("3인 관리자 비밀번호를 입력해 주세요! 🔑", "⚠️");
    if (pinInput) pinInput.focus();
    return;
  }

  const existingId = document.getElementById('editSermonId')?.value.trim();
  const dateVal = document.getElementById('formSermonDate')?.value || new Date().toISOString();
  const isFeatured = document.getElementById('formSermonIsFeatured')?.checked || false;
  const scripture = document.getElementById('formSermonScripture')?.value.trim() || '';
  const title = document.getElementById('formSermonTitle')?.value.trim() || '';
  const speaker = document.getElementById('formSermonSpeaker')?.value.trim() || '';
  const summary = document.getElementById('formSermonSummary')?.value.trim() || '';
  const videoType = document.getElementById('formSermonVideoType')?.value || 'zoom';
  const zoomPasscode = document.getElementById('formSermonZoomPasscode')?.value.trim() || '';
  const videoUrl = document.getElementById('formSermonVideoUrl')?.value.trim() || '';
  const praise = document.getElementById('formSermonPraise')?.value.trim() || '';
  const praiseLink = document.getElementById('formSermonPraiseLink')?.value.trim() || '';
  const prayerTopic = document.getElementById('formSermonPrayerTopic')?.value.trim() || '';
  const announcements = document.getElementById('formSermonAnnouncements')?.value.trim() || '';

  // Format date display
  let displayDate = dateVal;
  try {
    const d = new Date(dateVal);
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const dayName = days[d.getDay()];
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    displayDate = `${y}년 ${m}월 ${day}일 (${dayName}) ${hh}:${mm}`;
  } catch (err) {}

  const targetId = existingId || ('sermon-' + Date.now());

  const sermonPayload = {
    id: targetId,
    date: dateVal,
    displayDate: displayDate,
    title: title,
    title_en: title,
    scripture: scripture,
    speaker: speaker,
    speaker_en: speaker,
    summary: summary,
    praise: praise,
    praiseLink: praiseLink,
    prayerTopic: prayerTopic,
    announcements: announcements,
    video: {
      hasVideo: !!videoUrl,
      type: videoType,
      url: videoUrl,
      passcode: zoomPasscode,
      duration: "30분",
      title: `${title} 줌 녹화 영상`
    },
    isFeatured: isFeatured,
    tags: [scripture.split(' ')[0], "후대", "기도모임"].filter(Boolean)
  };

  const submitBtn = document.getElementById('btnSubmitSermonForm');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ 전 세계 저장 중...';
  }

  try {
    const res = await fetch('/api/sermons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pin,
        sermon: sermonPayload,
        setAsCurrentRoutine: isFeatured
      })
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      if (res.status === 401) {
        showToast("⚠️ 관리자 비밀번호가 일치하지 않습니다. 4자리 암호를 다시 확인해 주세요.", "❌");
        if (pinInput) { pinInput.focus(); pinInput.select(); }
        return;
      }
      throw new Error(data.error || `서버 오류 (${res.status})`);
    }

    if (data.sermons && Array.isArray(data.sermons)) {
      sermons = data.sermons;
    } else {
      updateLocalSermonsList(sermonPayload);
    }

    applySermonSuccess(sermonPayload, isFeatured);

  } catch (err) {
    console.warn("Fallback to local storage mode for sermons:", err.message);

    if (pin === '7777') {
      updateLocalSermonsList(sermonPayload);
      applySermonSuccess(sermonPayload, isFeatured);
    } else {
      showToast("저장 실패: 올바른 4자리 관리자 암호를 입력해 주세요. ⚠️", "❌");
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = '💾 전 세계 성도들에게 즉시 저장 및 반영';
    }
  }
}
window.handleSermonFormSubmit = handleSermonFormSubmit;

function updateLocalSermonsList(newSermon) {
  if (newSermon.isFeatured) {
    sermons.forEach(s => { s.isFeatured = false; });
  }

  const idx = sermons.findIndex(s => s.id === newSermon.id);
  if (idx >= 0) {
    sermons[idx] = newSermon;
  } else {
    sermons.unshift(newSermon);
  }
  sermons.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  localStorage.setItem('prayer_hub_sermon_archive', JSON.stringify(sermons));
}

function applySermonSuccess(sermonPayload, isFeatured) {
  localStorage.setItem('prayer_hub_sermon_archive', JSON.stringify(sermons));
  renderSermonsGrid();

  // If set as current active routine, synchronize routineContent immediately
  if (isFeatured) {
    routineContent.step2 = {
      scripture: sermonPayload.scripture,
      title: sermonPayload.title,
      content: sermonPayload.summary
    };
    if (sermonPayload.praise) {
      routineContent.step1 = routineContent.step1 || {};
      routineContent.step1.songTitle = sermonPayload.praise;
      if (sermonPayload.praiseLink) routineContent.step1.link = sermonPayload.praiseLink;
    }
    if (sermonPayload.prayerTopic) {
      routineContent.step3 = routineContent.step3 || {};
      routineContent.step3.content = sermonPayload.prayerTopic;
    }
    if (sermonPayload.speaker || sermonPayload.announcements) {
      routineContent.step4 = routineContent.step4 || {};
      if (sermonPayload.speaker) routineContent.step4.speaker = sermonPayload.speaker;
      if (sermonPayload.announcements) routineContent.step4.content = sermonPayload.announcements;
    }
    localStorage.setItem('prayer_hub_routine_content', JSON.stringify(routineContent));
    renderRoutineDisplay();
  }

  closeModal('sermonFormModal');
  showToast("말씀과 줌 예배 동영상이 성공적으로 등록되었습니다! ✨", "🎉");
}

// ==========================================
// 9. App Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  updateMeetingDisplay();
  startCountdown();
  renderPrayers();
  renderTestimonies();
  renderRoutineDisplay();
  renderWorshipLounge();

  // Initialize Sermon & Zoom Worship Archive
  initSermonsArchive();

  // Load latest official routine from serverless API / routine.json
  loadGlobalRoutine();

  // 줌 링크 입력 시 초대장 전체 붙여넣기 자동 감지 및 스마트 분리
  const zoomInputEl = document.getElementById('settingsZoomUrl');
  if (zoomInputEl) {
    const handleZoomAutoDetect = () => {
      const val = zoomInputEl.value;
      if (val && (val.includes('\n') || val.length > 70 || val.includes('회의 ID') || val.includes('Meeting ID') || val.includes('초대합니다'))) {
        const details = extractZoomDetails(val);
        if (details.url) {
          zoomInputEl.value = details.url;
          const idInputEl = document.getElementById('settingsMeetingId');
          if (idInputEl && (!idInputEl.value.trim() || idInputEl.value.includes('888 1234 5678')) && (details.id || details.pw)) {
            idInputEl.value = [details.id ? `ID: ${details.id}` : '', details.pw ? `PW: ${details.pw}` : ''].filter(Boolean).join(' / ');
          }
          const helperMsg = document.getElementById('zoomInputHelperMsg');
          if (helperMsg) {
            helperMsg.style.display = 'block';
            helperMsg.textContent = '✨ 줌 초대장에서 회의 링크와 ID/암호를 자동으로 깔끔하게 분리했습니다!';
            setTimeout(() => { helperMsg.style.display = 'none'; }, 6000);
          }
        }
      }
    };
    zoomInputEl.addEventListener('input', handleZoomAutoDetect);
    zoomInputEl.addEventListener('paste', () => setTimeout(handleZoomAutoDetect, 50));
  }

  // Initialize SPA Page View Routing System
  initPageRouting();
});

// ==========================================
// 10. SPA Page Routing System (항목별 단독 페이지 전환 엔진)
// ==========================================
const VALID_PAGES = [
  'countdown',
  'routine',
  'prayer-guide',
  'sermons',
  'kids-zone',
  'prayer-wall',
  'testimonies',
  'worship'
];

let currentPageId = 'countdown';

function navigateToPage(pageId, shouldUpdateHash = true) {
  if (!pageId || !VALID_PAGES.includes(pageId)) {
    pageId = 'countdown';
  }

  currentPageId = pageId;

  // 1. 모든 .page-section 가시성 제어
  const sections = document.querySelectorAll('.page-section');
  sections.forEach(sec => {
    if (sec.id === pageId) {
      sec.classList.add('active');
    } else {
      sec.classList.remove('active');
    }
  });

  // 2. 상단 네비게이션 링크 active 하이라이트 갱신
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkTarget = link.getAttribute('data-page') || link.getAttribute('href')?.replace('#', '');
    if (linkTarget === pageId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 3. 모바일 메뉴가 열려있다면 자동 닫기
  const navMenu = document.getElementById('navMenu');
  if (navMenu && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
  }

  // 4. 브라우저 URL Hash 갱신 (뒤로가기 / 앞으로가기 지원)
  if (shouldUpdateHash) {
    if (window.location.hash !== '#' + pageId) {
      history.pushState({ pageId: pageId }, '', '#' + pageId);
    }
  }

  // 5. 화면 최상단으로 부드럽게 스크롤
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
window.navigateToPage = navigateToPage;

function initPageRouting() {
  // 1. 브라우저 뒤로가기 / 앞으로가기 이벤트 감지
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '');
    if (VALID_PAGES.includes(hash)) {
      navigateToPage(hash, false);
    } else {
      navigateToPage('countdown', false);
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (VALID_PAGES.includes(hash) && hash !== currentPageId) {
      navigateToPage(hash, false);
    }
  });

  // 2. 전역 클릭 위임 (data-page 또는 #hash 내부 링크 자동 가로채기)
  document.addEventListener('click', (e) => {
    const targetLink = e.target.closest('a[data-page], a[href^="#"]');
    if (!targetLink) return;

    let pageTarget = targetLink.getAttribute('data-page');
    if (!pageTarget) {
      const href = targetLink.getAttribute('href');
      if (href && href.startsWith('#')) {
        const potentialPage = href.substring(1);
        if (VALID_PAGES.includes(potentialPage)) {
          pageTarget = potentialPage;
        }
      }
    }

    if (pageTarget && VALID_PAGES.includes(pageTarget)) {
      e.preventDefault();
      navigateToPage(pageTarget, true);
    }
  });

  // 3. 페이지 최초 로드시 URL Hash 반영
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash && VALID_PAGES.includes(initialHash)) {
    navigateToPage(initialHash, false);
  } else {
    navigateToPage('countdown', false);
  }
}
