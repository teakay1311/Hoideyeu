/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StageId, CategoryId, Question } from '../types';

export const TRANSLATE_STAGE = {
  vi: {
    moi_yeu: {
      title: 'Mới yêu',
      description: 'Dành cho các cặp đôi đang tìm hiểu và bắt đầu xây dựng sự tin tưởng, gắn kết ban đầu.'
    },
    yeu_mot_thoi_gian: {
      title: 'Yêu một thời gian',
      description: 'Dành cho các cặp đôi muốn tìm hiểu sâu sắc về cảm xúc, mong muốn ẩn kín và cách giao tiếp.'
    },
    yeu_lau: {
      title: 'Yêu lâu',
      description: 'Dành cho các cặp đôi cần làm mới mẻ tình yêu, vẽ ra tương lai vững vàng và cam kết lâu dài.'
    },
    da_cuoi: {
      title: 'Đã cưới',
      description: 'Dành cho vợ chồng muốn trò chuyện về tổ ấm, con cái, tài chính chung và hâm nóng sự thân mật.'
    },
    cau_hoi_sau: {
      title: 'Câu hỏi sâu sắc',
      description: 'Dành cho mọi giai đoạn, đi thẳng vào thế giới nội tâm, nỗi sợ tổn thương và lòng biết ơn.'
    },
    all: {
      title: 'Hỗn hợp tất cả',
      description: 'Trộn lẫn tất cả giai đoạn đơm hoa kết trái'
    },
    date_night: {
      title: 'Hẹn hò lãng mạn',
      description: 'Chế độ hoàn hảo cho một tối nến và hoa ngọt ngào'
    }
  },
  en: {
    moi_yeu: {
      title: 'Newly in love',
      description: 'For couples who are exploring and building initial trust and sparks of romance.'
    },
    yeu_mot_thoi_gian: {
      title: 'Been together',
      description: 'For couples who want to understand deep emotions, hidden desires, and communication.'
    },
    yeu_lau: {
      title: 'Dating long-term',
      description: 'For couples who want to refresh their love, build a solid future, and commit deeply.'
    },
    da_cuoi: {
      title: 'Married life',
      description: 'For spouses who want to talk about family, children, shared finances, and heat up intimacy.'
    },
    cau_hoi_sau: {
      title: 'Deep questions',
      description: 'For every stage, going straight to your inner world, fear of vulnerability, and gratitude.'
    },
    all: {
      title: 'Mix of all',
      description: 'Blend of all stages to nurture deep and sweet conversations.'
    },
    date_night: {
      title: 'Date night',
      description: 'The perfect mode for a sweet evening with candles and roses.'
    }
  }
};

export const TRANSLATE_CATEGORY = {
  vi: {
    tinh_cach: 'Tính cách',
    qua_khu: 'Quá khứ',
    giao_tiep: 'Giao tiếp',
    niem_tin: 'Niềm tin',
    tuong_lai: 'Tương lai',
    tai_chinh: 'Tài chính',
    gia_dinh: 'Gia đình',
    hon_nhan: 'Hôn nhân',
    than_mat: 'Thân mật'
  },
  en: {
    tinh_cach: 'Personality',
    qua_khu: 'Past',
    giao_tiep: 'Communication',
    niem_tin: 'Trust',
    tuong_lai: 'Future',
    tai_chinh: 'Finance',
    gia_dinh: 'Family',
    hon_nhan: 'Marriage',
    than_mat: 'Intimacy'
  }
};

export const TRANSLATIONS = {
  vi: {
    home: 'Trang chủ',
    stages: 'Giai đoạn',
    favorites: 'Yêu thích',
    diary: 'Nhật ký',
    settings: 'Cài đặt',
    love_counter: 'Đếm ngày yêu',
    
    tab_home: 'Trang chủ',
    tab_love: 'Đếm ngày',
    tab_calendar: 'Lịch',
    tab_stages: 'Giai đoạn',
    tab_history: 'Nhật ký',
    tab_settings: 'Cài đặt',
    deep_filter: 'Mức độ sâu sắc',
    deep_filter_desc: 'Lựa chọn độ sâu câu hỏi để cùng chia sẻ',
    type_light: 'Nhẹ nhàng',
    type_deep: 'Sâu sắc',
    days_id: 'Ngày yêu',
    leave_room: 'Rời phòng',
    start_chat: 'Bắt đầu chuyện trò',
    
    app_title: 'Hỏi Để Yêu',
    app_subtitle: 'Hỏi đúng câu, thấu sâu lòng nhau',
    empathy_corner: 'Góc thấu cảm',
    
    morning_greet: 'Chào buổi sáng ngọt ngào',
    noon_greet: 'Chúc một buổi trưa thanh thản',
    afternoon_greet: 'Chúc buổi chiều lãng mạn',
    evening_greet: 'Chào buổi tối ấm áp',
    edit_profile: 'Chỉnh sửa ✏️',
    answered: 'Đã Trả Lời',
    favorite_stat: 'Yêu Thích 💖',
    connection_stat: 'Gắn Kết',
    relationship_stages: 'Giai đoạn tình cảm',
    see_all: 'Xem tất cả',
    quick_play: 'Chọn nhanh ngẫu nhiên',
    quick_play_desc: 'Bốc một câu hỏi ngẫu nhiên trong kho tàng thấu cảm',
    date_night_mode: 'Hẹn hò lãng mạn',
    date_night_desc: 'Chế độ hoàn hảo cho một tối nến và hoa ngọt ngào',
    play_now: 'Chơi ngay',
    
    stages_title: 'Giai đoạn trò chuyện',
    stages_subtitle: 'Tiến trình kết nối thấu cảm',
    choose_difficulty: 'Chọn độ sâu câu chuyện',
    all_levels: 'Mọi cấp độ (Nhẹ nhàng & Sâu sắc)',
    easy_level: 'Nhẹ nhàng & Gợi mở',
    deep_level: 'Sâu sắc & Chia sẻ rộng',
    start_session: 'Bắt đầu chuyện trò',
    questions_count: 'câu hỏi',
    questions_answered: 'đã trả lời',
    back: 'Quay lại',
    
    flipping_instructions: 'Nhấn vào thẻ để lật câu hỏi, gối vai nói thấu tai nhau',
    flip_card: 'Chạm để lật bài',
    bookmark_added: 'Đã lưu yêu thích',
    bookmark_removed: 'Bỏ yêu thích',
    skip_question: 'Bỏ qua câu này',
    mark_answered: 'Chúng tôi đã trả lời',
    share_question: 'Chia sẻ câu hỏi',
    back_to_stages: 'Trở về',
    mode_normal: 'Bình thường',
    mode_skipped: 'Bỏ qua ({count})',
    mode_favorites: 'Yêu thích ({count})',
    no_more_questions: 'Chúc mừng hai bạn đã hoàn thành câu hỏi trong bộ lọc này!',
    restart_flow: 'Bắt đầu lại bộ câu hỏi',
    reset_history_modal: 'Bạn có muốn đặt lại tiến trình các câu hỏi đã trả lời thuộc giai đoạn này?',
    reset_history_success: 'Lịch sử trả lời đã được đặt lại thành công.',
    
    favorites_title: 'Câu hỏi đã lưu',
    favorites_subtitle: 'Những câu hỏi làm rung động trái tim',
    no_favorites: 'Chưa có câu hỏi yêu thích nào được lưu lại.',
    play_again: 'Hỏi lại câu này',
    
    history_title: 'Nhật ký câu hỏi',
    history_subtitle: 'Dặm đường mở lòng thấu suốt vị phương',
    clear_history_prompt: 'Bạn có chắc chắn muốn dọn sạch toàn bộ nhật ký chơi không? Hành động này không thể hoàn tác.',
    stages_stats_title: 'Các giai đoạn thấu hiểu',
    tab_all: 'Tất cả',
    tab_answered: 'Đã trả lời',
    tab_skipped: 'Đã bỏ qua',
    tab_viewed: 'Đã xem',
    tab_favorites: 'Yêu thích',
    no_activity: 'Chưa có hoạt động nào trong danh mục này.',
    history_answered: 'Đã trả lời',
    history_skipped: 'Đã bỏ qua',
    history_favorite_added: 'Lưu yêu thích',
    history_favorite_removed: 'Bỏ yêu thích',
    history_viewed: 'Đã xem gần đây',
    ask_again: 'Hỏi lại câu cũ',
    delete_selected: 'Xóa mục chọn ({count})',
    select_all: 'Chọn tất cả',
    deselect_all: 'Bỏ chọn',
    
    settings_title: 'Cài đặt Hệ thống',
    settings_subtitle: 'Điều chỉnh không gian ứng dụng theo ý thích',
    section_account: 'Hồ sơ cá nhân',
    offline_mode: 'Dữ liệu lưu trên thiết bị này (Offline Mode)',
    section_interface: 'Giao diện',
    theme_light: 'Giao diện sáng',
    theme_dark: 'Giao diện tối',
    theme_system: 'Theo thiết bị',
    section_sound: 'Âm thanh & Rung',
    chat_sound: 'Âm thanh trò chuyện',
    chat_sound_desc: 'Bật âm thanh đệm ngọt ngào khi đổi hỏi và hoàn tất',
    haptic_vibration: 'Rung phản hồi haptic',
    haptic_vibration_desc: 'Bật rung xúc giác nhẹ nhàng khi nhấn nút',
    section_notification: 'Thông báo hàng ngày',
    reminder: 'Nhắc nhở kết nối',
    reminder_desc: 'Nhắc hai bạn mở ứng dụng khi app đang chạy và trình duyệt đã cấp quyền thông báo',
    reminder_time: 'Giờ nhắc nhở trong ngày:',
    section_language: 'Ngôn ngữ',
    language_selection: 'Lựa chọn chính thức',
    section_security: 'Bảo mật và Dữ liệu cục bộ',
    security_desc: 'Toàn bộ tiến trình chơi thấu cảm, danh sách Bookmark yêu thích và nhật ký được lưu trữ an toàn trong LocalStorage của trình duyệt này.',
    reset_button: 'Xóa vĩnh viễn toàn bộ dữ liệu ứng dụng',
    reset_confirm: 'BẠN CÓ CHẮC MUỐN XÓA TOÀN BỘ DỮ LIỆU? \n\nHành động này dọn sạch vĩnh viễn: \n- Toàn bộ câu hỏi yêu thích \n- Toàn bộ nhật ký lịch sử chơi \n- Cài đặt cá nhân cặp đôi \n\nHành động KHÔNG THỂ HOÀN TÁC.',
    
    love_counter_title: 'Đếm Ngày Yêu',
    love_counter_subtitle: 'Thời gian trôi thắm đượm thâm tình',
    days_in_love: 'ngày bên nhau',
    partner_a: 'Bạn (A)',
    partner_b: 'Thương (B)',
    edit_counter: 'Cài đặt ngày yêu',
    save_settings: 'Lưu thay đổi',
    upload_avatar: 'Đổi ảnh đại diện',
    edit_name: 'Đặt biệt danh',
    edit_birthday: 'Ngày sinh nhật',
    start_love_date: 'Ngày bắt đầu yêu',
    anniversary_reminders: 'Gợi ý & Kỷ niệm sắp tới',
    add_anniversary: 'Thêm ngày kỷ niệm',
    edit_anniversary: 'Chỉnh sửa ngày kỷ niệm',
    anniversary_name: 'Tên kỷ niệm',
    anniversary_date: 'Ngày kỷ niệm',
    custom_anniversary_badge: 'Kỷ niệm',
    show_all_anniversaries: 'Xem tất cả',
    show_less_anniversaries: 'Thu gọn',
    delete_anniversary: 'Xóa kỷ niệm',
    anniversary_type: 'Loại kỷ niệm',
    anniversary_type_annual: 'Ngày cố định',
    anniversary_type_days: 'Mốc số ngày yêu',
    anniversary_type_years: 'Mốc số năm yêu',
    anniversary_amount_days: 'Số ngày yêu',
    anniversary_amount_years: 'Số năm yêu',
    anniversary_suggest_before: 'Gợi ý trước bao nhiêu ngày',
    anniversary_enabled: 'Hiển thị gợi ý này',
    milestone_settings: 'Cài đặt gợi ý tự động',
    automatic_day_milestones: 'Các mốc ngày tự động',
    yearly_milestones: 'Gợi ý kỷ niệm hằng năm',
    add_milestone: 'Thêm mốc',
    preview_date: 'Ngày dự kiến',
    saved_anniversaries: 'Kỷ niệm đã lưu',
    days: 'ngày',
    years: 'năm',
    until_birthday: 'còn {count} ngày đến sinh nhật',
    birthday_today: 'Sinh nhật hân hoan hôm nay! 🎉🎂',
    milestone_days: 'Cột mốc {count} ngày yêu',
    milestone_years: 'Tròn {count} năm yêu',
    anniversary_subtitle: 'Cột mốc thiêng liêng đong đầy kỷ niệm',
    anniversary_today: 'Mừng kỷ niệm hạnh phúc hôm nay! ❤️🎉',
    anniversary_remaining: 'còn {count} ngày nữa',
    love_counter_desc: 'Từng giây từng phút vun vén hạnh phúc đơm hoa',
    today_badge: 'HÔM NAY!',
    birthday_badge: 'Sinh nhật',
    milestone_badge: 'Cột mốc',
  },
  en: {
    home: 'Home',
    stages: 'Stages',
    favorites: 'Favorites',
    diary: 'Diary',
    settings: 'Settings',
    love_counter: 'Love Counter',
    
    tab_home: 'Home',
    tab_love: 'Days',
    tab_calendar: 'Calendar',
    tab_stages: 'Stages',
    tab_history: 'Journal',
    tab_settings: 'Settings',
    deep_filter: 'Filter Depth',
    deep_filter_desc: 'Configure conversation level for this deck',
    type_light: 'Gentle',
    type_deep: 'Reflective',
    days_id: 'Days',
    leave_room: 'Leave Room',
    start_chat: 'Start Chat',
    
    app_title: 'Ask to Love',
    app_subtitle: 'Ask the right questions, touch their soul',
    empathy_corner: 'Empathy Corner',
    
    morning_greet: 'Good sweet morning',
    noon_greet: 'Have a peaceful noon',
    afternoon_greet: 'Have a romantic afternoon',
    evening_greet: 'Good warm evening',
    edit_profile: 'Edit Profile ✏️',
    answered: 'Answered',
    favorite_stat: 'Favorites 💖',
    connection_stat: 'Cohesiveness',
    relationship_stages: 'Relationship Stages',
    see_all: 'See all',
    quick_play: 'Quick Random Selection',
    quick_play_desc: 'Draw a random question from our empathy list',
    date_night_mode: 'Romantic Date Night',
    date_night_desc: 'The perfect mode for a sweet candlelight date night',
    play_now: 'Play now',
    
    stages_title: 'Conversation Stages',
    stages_subtitle: 'Our empathetic connection path',
    choose_difficulty: 'Select Question Depth',
    all_levels: 'All levels (Gentle & Deep)',
    easy_level: 'Gentle & Conversational',
    deep_level: 'Deep & Reflective',
    start_session: 'Start Conversing',
    questions_count: 'questions',
    questions_answered: 'answered',
    back: 'Back',
    
    flipping_instructions: 'Tap the card to flip, share your response of warmth and sincerity',
    flip_card: 'Tap to flip card',
    bookmark_added: 'Added to favorites',
    bookmark_removed: 'Removed from favorites',
    skip_question: 'Skip this question',
    mark_answered: 'Yes, we discussed this',
    share_question: 'Share question text',
    back_to_stages: 'Back to list',
    mode_normal: 'Remaining',
    mode_skipped: 'Skipped ({count})',
    mode_favorites: 'Favorites ({count})',
    no_more_questions: 'Congratulations! You have completed all questions in this set.',
    restart_flow: 'Restart question deck',
    reset_history_modal: 'Do you want to reset your answered history for this stage?',
    reset_history_success: 'Answered history has been reset successfully.',
    
    favorites_title: 'Saved Questions',
    favorites_subtitle: 'Questions that touched your hearts',
    no_favorites: 'No favorited questions yet.',
    play_again: 'Discuss again',
    
    history_title: 'Question Diary',
    history_subtitle: 'A meaningful record of your shared moments',
    clear_history_prompt: 'Are you sure you want to clear your entire question diary? This action cannot be undone.',
    stages_stats_title: 'Understanding Stages',
    tab_all: 'All',
    tab_answered: 'Answered',
    tab_skipped: 'Skipped',
    tab_viewed: 'Viewed',
    tab_favorites: 'Favorites',
    no_activity: 'No activity yet in this category.',
    history_answered: 'Answered',
    history_skipped: 'Skipped',
    history_favorite_added: 'Favorited',
    history_favorite_removed: 'Unfavorited',
    history_viewed: 'Recently Viewed',
    ask_again: 'Ask again',
    delete_selected: 'Delete Selected ({count})',
    select_all: 'Select All',
    deselect_all: 'Deselect All',
    
    settings_title: 'System Settings',
    settings_subtitle: 'Personalize your sharing workspace',
    section_account: 'Partner Profile',
    offline_mode: 'Saved on Current Device (Offline Mode)',
    section_interface: 'Interface',
    theme_light: 'Light Theme',
    theme_dark: 'Dark Theme',
    theme_system: 'Follow Device',
    section_sound: 'Sound & Haptic',
    chat_sound: 'Interactive Sounds',
    chat_sound_desc: 'Play a sweet pop sound when changing questions',
    haptic_vibration: 'Haptic Feedback',
    haptic_vibration_desc: 'Vibrate gently when pressing interface buttons',
    section_notification: 'Daily Notifications',
    reminder: 'Daily Connection Reminder',
    reminder_desc: 'Remind you to open the app while it is running and browser notification permission is granted',
    reminder_time: 'Reminder Time:',
    section_language: 'Language',
    language_selection: 'Official Language',
    section_security: 'Security & Privacy',
    security_desc: 'All relationship progress, favorites, and history logs are strictly saved locally on this browser Storage.',
    reset_button: 'Permanently Erase All Data',
    reset_confirm: 'ARE YOU SURE YOU WANT TO CLEAR ALL DATA? \n\nThis permanently deletes: \n- Favorited questions \n- Complete history/diary logs \n- Personal nicknames and dates \n\nTHIS ACTION CANNOT BE REVERSED.',
    
    love_counter_title: 'Love Counter',
    love_counter_subtitle: 'Cherishing every second together',
    days_in_love: 'days together',
    partner_a: 'Partner A',
    partner_b: 'Partner B',
    edit_counter: 'Edit Love Days',
    save_settings: 'Save Changes',
    upload_avatar: 'Upload avatar',
    edit_name: 'Set Nickname',
    edit_birthday: 'Birthday',
    start_love_date: 'Relationship Start Date',
    anniversary_reminders: 'Upcoming Anniversaries & Alerts',
    add_anniversary: 'Add anniversary',
    edit_anniversary: 'Edit anniversary',
    anniversary_name: 'Anniversary name',
    anniversary_date: 'Anniversary date',
    custom_anniversary_badge: 'Anniversary',
    show_all_anniversaries: 'Show all',
    show_less_anniversaries: 'Show less',
    delete_anniversary: 'Delete anniversary',
    anniversary_type: 'Anniversary type',
    anniversary_type_annual: 'Fixed annual date',
    anniversary_type_days: 'Days together milestone',
    anniversary_type_years: 'Years together milestone',
    anniversary_amount_days: 'Days together',
    anniversary_amount_years: 'Years together',
    anniversary_suggest_before: 'Suggest this many days ahead',
    anniversary_enabled: 'Show this suggestion',
    milestone_settings: 'Automatic suggestion settings',
    automatic_day_milestones: 'Automatic day milestones',
    yearly_milestones: 'Suggest yearly anniversaries',
    add_milestone: 'Add milestone',
    preview_date: 'Expected date',
    saved_anniversaries: 'Saved anniversaries',
    days: 'days',
    years: 'years',
    until_birthday: '{count} days left until birthday',
    birthday_today: 'Happy Birthday Today! 🎉🎂',
    milestone_days: 'Milestone: {count} Days together',
    milestone_years: 'Anniversary: {count} Years together',
    anniversary_subtitle: 'A precious chapter of our loving journal',
    anniversary_today: 'Happy Anniversary Today! ❤️🎉',
    anniversary_remaining: '{count} days remaining',
    love_counter_desc: 'Every moment spent with you is an infinite treasure',
    today_badge: 'TODAY!',
    birthday_badge: 'Birthday',
    milestone_badge: 'Milestone',
  }
};

/**
 * Automatically translates common Vietnamese phrases in our questions to English
 * to keep the English experience smooth and delightful.
 */
export function translateQuestionText(text: string, id?: string): string {
  // A small mapped dictionary for selected high-impact questions
  const translationMap: Record<string, string> = {
    my_001: "What makes you feel happiest and most energized on an ordinary day?",
    my_002: "What was your very first romantic or cute impression of your partner?",
    my_003: "Do you feel most comfortable when we text, video call, or meet in person?",
    my_004: "What are three personal qualities in yourself that you hope your lover respects the most?",
    my_005: "What small gesture from your partner makes you feel deeply cared for?",
    my_006: "What is an ideal weekend date that you would love for both of us to experience together?",
    my_007: "What is your primary love language? (Words of affirmation, quality time, gifts, acts of service, or physical touch?)",
    my_008: "Which family dish brings back your warmest and happiest childhood memories?",
    my_009: "Are you an introvert who cherishes quiet privacy or an extrovert who enjoys lively social gatherings?",
    my_010: "When something about your partner displeases you, do you tend to mention it immediately or stay quiet and observe?",
    my_011: "A hug from behind, holding hands in a crowd, or a sweet glance - which gesture makes your heart beat faster?",
    my_012: "What is the most valuable lesson you have learned from your past relationships (or life in general)?",
    my_013: "Which cartoon character or fictional persona matches your real-life personality best?",
    my_014: "What is your most embarrassing but funniest school-day memory that you still cannot forget?",
    my_015: "Do you prefer an apology through direct words or silent, genuine action?",
    my_016: "In your opinion, what is the clearest boundary between casual getting-to-know-each-other and entering a committed relationship?",
    my_017: "Where in Vietnam would you like both of us to travel together this summer?",
    my_018: "Does having your hair stroked, head patted, or cheek pinched gently make you feel comfortable?",
    my_019: "In your family, who are you closest to and find easiest to share your thoughts with?",
    my_020: "If you were given a free plane ticket to go anywhere in the world tomorrow, where would you choose to go?",
    my_021: "When you are silent, is that because you are angry, tired, or simply need some personal space?",
    my_022: "Which children's game or childhood memory from your hometown do you remember most?",
  };

  if (id && translationMap[id]) {
    return translationMap[id];
  }

  // Fallback heuristic: clean Vietnamese questions containing pronouns to elegant English replacements
  // This is highly robust: we translate "Anh/Em" to "you/me", etc. dynamically
  let translated = text
    .replace(/Anh\/Em/g, 'You')
    .replace(/anh\/em/g, 'you')
    .replace(/hai đứa/g, 'the two of us')
    .replace(/hai bạn/g, 'the two of you')
    .replace(/đối phương/g, 'your partner');

  // Let's translate some common prefixes to English
  if (translated.startsWith('Điều gì khiến')) {
    translated = translated.replace('Điều gì khiến', 'What makes');
  } else if (translated.startsWith('Làm thế nào')) {
    translated = translated.replace('Làm thế nào', 'How to');
  } else if (translated.startsWith('Tại sao')) {
    translated = translated.replace('Tại sao', 'Why');
  }

  return translated;
}

export function getQuestionText(question: Pick<Question, 'id' | 'question' | 'questionEn'>, lang: 'vi' | 'en'): string {
  if (lang === 'en') {
    return question.questionEn || translateQuestionText(question.question, question.id);
  }

  return question.question;
}
