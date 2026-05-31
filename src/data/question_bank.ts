/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CategoryId, LevelId, StageId } from '../types';

export type QuestionBankItem = {
  category: CategoryId;
  level: LevelId;
  question: string;
  questionEn: string;
};

export const QUESTION_BANK: Record<StageId, QuestionBankItem[]> = {
  "moi_yeu": [
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Gần đây, chuyện nhỏ nào làm cậu vui?",
      "questionEn": "Recently, what small thing makes you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Món ăn nào cậu muốn rủ tớ thử?",
      "questionEn": "What dish do you want me to try?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Hôm nào gần đây làm cậu thấy nhẹ người?",
      "questionEn": "What day recently made you feel relieved?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một buổi hẹn đẹp với cậu thường có gì?",
      "questionEn": "What does a nice date with you usually have?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần nhất cậu cười thật nhiều là khi nào?",
      "questionEn": "When was the last time you laughed so much?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu buồn, tớ nên nói ít hay hỏi nhiều?",
      "questionEn": "When you're sad, should I say less or ask more?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có nơi nào cậu muốn dẫn tớ tới không?",
      "questionEn": "Is there somewhere you want to take me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu dễ bị thu hút bởi sự tử tế hay sự thú vị?",
      "questionEn": "Are you easily attracted to kindness or excitement?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy dễ gần với một người mới?",
      "questionEn": "What makes you feel approachable to someone new?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cuối tuần rảnh, cậu thường muốn làm gì nhất?",
      "questionEn": "On your free weekend, what do you most often like to do?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi hẹn ở nhà thế nào làm cậu thấy vui?",
      "questionEn": "How does a date at home make you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một nơi khiến cậu thấy bình yên là đâu?",
      "questionEn": "Where is a place that makes you feel at peace?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mùa nào trong năm làm cậu dễ vui nhất?",
      "questionEn": "Which season of the year makes you happiest?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Một món đồ nhỏ nào nói nhiều về cậu?",
      "questionEn": "What's a small item that says a lot about you?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Kỷ niệm vui thời đi học nào cậu nhớ nhất?",
      "questionEn": "What happy school memories do you remember the most?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có bài hát nào hợp với tâm trạng cậu gần đây không?",
      "questionEn": "Is there a song that suits your mood lately?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc mới quen, điều gì khiến cậu hơi ngại?",
      "questionEn": "When you first met, what made you a little shy?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Việc nhỏ nào làm cậu thấy tớ quan tâm thật lòng?",
      "questionEn": "What little thing makes you see that I truly care?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Ngoài giờ làm, điều gì kéo cậu về trạng thái vui?",
      "questionEn": "Outside of work, what brings you back to a happy state?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một ngày nghỉ dễ chịu của cậu bắt đầu thế nào?",
      "questionEn": "How did your pleasant day off start?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có món nước nào cậu hay gọi khi đi chơi không?",
      "questionEn": "Is there any drink you often order when you go out?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Nếu mưa đúng ngày hẹn, cậu muốn đổi kế hoạch ra sao?",
      "questionEn": "If it rains on the scheduled date, how would you like to change your plans?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Chuyện gì làm cậu thấy một buổi hẹn đáng nhớ?",
      "questionEn": "What makes a date memorable for you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Gần đây, cậu đang thích điều gì mới?",
      "questionEn": "Lately, what new things are you interested in?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một bộ phim nào cậu muốn xem cùng tớ?",
      "questionEn": "What movie do you want to watch with me?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy thoải mái khi nói chuyện?",
      "questionEn": "What makes you feel comfortable when talking?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Khi thân hơn, cậu muốn tớ hỏi trước về cử chỉ nào?",
      "questionEn": "When we get closer, what gesture do you want me to ask first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Buổi tối cậu thường muốn yên tĩnh đến mức nào?",
      "questionEn": "How quiet do you usually want to be at night?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì trong buổi hẹn làm cậu hơi ngại?",
      "questionEn": "What about the date made you a little shy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu làm một playlist cho hai đứa, bài đầu tiên là gì?",
      "questionEn": "If you made a playlist for the two of you, what would be the first song?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Lần đầu gặp ai đó, cậu hay chú ý điều gì?",
      "questionEn": "When you first meet someone, what do you notice?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có thói quen nào của cậu rất khó bỏ không?",
      "questionEn": "Is there any habit of yours that is difficult to break?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một nơi yên tĩnh nào làm cậu thấy dễ chịu?",
      "questionEn": "Is there a quiet place that makes you feel comfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thường tự thưởng cho mình bằng cách nào?",
      "questionEn": "How do you usually reward yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Bạn thân thường trêu cậu về chuyện gì?",
      "questionEn": "What do your friends often tease you about?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một thói quen nhỏ nào làm cậu thấy ngày ổn hơn?",
      "questionEn": "What's a small habit that makes your day feel better?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một kỹ năng nhỏ nào cậu muốn học?",
      "questionEn": "What's a small skill you want to learn?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi có ngày vui, cậu muốn kể cho ai đầu tiên?",
      "questionEn": "When you have a happy day, who do you want to tell first?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Bạn bè thường rủ cậu làm gì vào cuối tuần?",
      "questionEn": "What do your friends often invite you to do on weekends?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì nhỏ làm cậu dễ mất hứng không?",
      "questionEn": "Are there any little things that make you easily lose interest?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một bữa ăn lý tưởng của cậu có những gì?",
      "questionEn": "What's in your ideal meal?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mạng xã hội nào làm cậu tốn thời gian nhất?",
      "questionEn": "Which social network wastes your time the most?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Khi buồn, cậu thấy ngồi cạnh nhau có giúp hơn không?",
      "questionEn": "When you're sad, do you think sitting next to each other helps?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có cuốn sách nào cậu từng muốn giới thiệu cho ai đó không?",
      "questionEn": "Is there a book you would recommend to someone?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Sinh nhật đáng nhớ nhất của cậu là khi nào?",
      "questionEn": "When was your most memorable birthday?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều nhỏ nào làm cậu thấy một người tinh tế?",
      "questionEn": "What little thing makes you see a sophisticated person?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy một người đáng tin?",
      "questionEn": "What makes you find someone trustworthy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Gần đây, cậu muốn học thử điều gì?",
      "questionEn": "Recently, what do you want to learn?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thường cần bao lâu để hết giận?",
      "questionEn": "How long does it usually take you to stop being angry?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Tin nhắn kiểu nào khiến cậu mỉm cười?",
      "questionEn": "What kind of text message makes you smile?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một ngày rảnh, cậu muốn đi đâu cho thư thả?",
      "questionEn": "On a free day, where do you want to go to relax?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Podcast hoặc video nào cậu hay bật lúc nghỉ?",
      "questionEn": "What podcast or video do you like to play during your breaks?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Cậu giống ai nhất trong gia đình?",
      "questionEn": "Who are you most like in your family?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có kỷ niệm nào làm cậu nhớ tới mùa hè không?",
      "questionEn": "Are there any memories that remind you of summer?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một tin nhắn thế nào làm cậu thấy vui?",
      "questionEn": "What kind of message makes you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi đi chơi, điều gì làm cậu thấy thoải mái nhất?",
      "questionEn": "When going out, what makes you feel most comfortable?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có món ăn tuổi thơ nào cậu vẫn thích không?",
      "questionEn": "Is there any childhood food you still like?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Bức ảnh nào trong máy cậu đang thích nhất?",
      "questionEn": "Which photo on your phone do you like the most?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Món ngọt nào làm cậu dễ vui lên?",
      "questionEn": "What sweet food makes you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mùi hương nào làm cậu thấy dễ chịu?",
      "questionEn": "What scent makes you feel comfortable?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Chủ đề nào cậu muốn tớ hỏi nhẹ nhàng thôi?",
      "questionEn": "What topic do you want me to ask gently?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu nghĩ tớ khác điều cậu tưởng ban đầu ở điểm nào?",
      "questionEn": "In what way do you think I'm different from what you initially thought?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy dễ mở lời hơn?",
      "questionEn": "What makes it easier for you to speak up?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu hay chọn món theo tâm trạng hay theo thói quen?",
      "questionEn": "Do you choose dishes according to your mood or habit?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi tối nhẹ nhàng của cậu thường ra sao?",
      "questionEn": "What does your gentle evening usually look like?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có meme nào gần đây làm cậu cười không?",
      "questionEn": "Are there any recent memes that make you laugh?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Món ăn nóng nào hợp với một buổi hẹn của cậu?",
      "questionEn": "What hot dish is suitable for your date?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Đồ uống nào làm cậu tỉnh táo nhất?",
      "questionEn": "Which drink keeps you most awake?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Câu nói nào làm cậu có thêm động lực?",
      "questionEn": "What saying makes you more motivated?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Biệt danh nào cậu thấy dễ thương nhưng không sến?",
      "questionEn": "What nickname do you find cute but not cheesy?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lúc mệt nhẹ, cậu thường muốn làm gì?",
      "questionEn": "When you're a little tired, what do you usually want to do?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một chuyến đi ngắn nào cậu muốn thử?",
      "questionEn": "What short trip would you like to try?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy cuộc nói chuyện thú vị hơn?",
      "questionEn": "What makes the conversation more interesting for you?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Hồi nhỏ, cậu từng mê món đồ chơi nào?",
      "questionEn": "When you were a child, what toy did you love?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu thích nhưng ngại nói thẳng không?",
      "questionEn": "Is there something you like but are afraid to say openly?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một chiều rảnh một mình, cậu thường đi đâu?",
      "questionEn": "Where do you usually go on a free afternoon alone?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Món quà nhỏ nào từng làm cậu vui?",
      "questionEn": "What small gift has ever made you happy?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Lúc cậu im lặng, tớ nên hỏi hay chờ?",
      "questionEn": "When you're silent, should I ask or wait?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có thói quen buổi sáng nào cậu thích giữ không?",
      "questionEn": "Is there a morning routine you like to keep?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một điều nhỏ nào tớ làm sẽ khiến cậu mỉm cười?",
      "questionEn": "What is one small thing I do that will make you smile?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có nơi nào cậu muốn ghé chỉ vì tò mò không?",
      "questionEn": "Is there any place you want to visit just out of curiosity?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Gần đây, điều gì làm cậu tò mò nhất?",
      "questionEn": "Recently, what makes you most curious?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu ở nhà cùng nhau, cậu muốn ăn món gì?",
      "questionEn": "If you were at home together, what would you like to eat?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Quán ăn nào cậu hay nghĩ tới khi đói?",
      "questionEn": "Which restaurant do you often think of when you're hungry?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Thành phố nào cậu muốn ghé một lần?",
      "questionEn": "Which city do you want to visit once?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có nơi nào cậu thấy mình rất bình yên không?",
      "questionEn": "Is there a place where you feel very peaceful?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thường nhớ người khác qua điều gì nhỏ?",
      "questionEn": "What small things do you often remember others through?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một ngày đẹp trời, cậu muốn làm gì đầu tiên?",
      "questionEn": "One beautiful day, what do you want to do first?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy bớt ngại khi gặp tớ?",
      "questionEn": "What makes you feel less shy when meeting me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có kiểu hẹn nào cậu luôn muốn thử không?",
      "questionEn": "Is there any type of date you've always wanted to try?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Đi hẹn, cậu thường chuẩn bị đơn giản hay chỉn chu?",
      "questionEn": "When going on an appointment, do you usually prepare simply or carefully?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có kiểu đùa nào cậu thấy vui nhưng không quá lố không?",
      "questionEn": "Is there a type of joke that you find funny but not too over the top?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần hẹn tới, cậu muốn thử điều gì mới?",
      "questionEn": "Next time you go on a date, do you want to try something new?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một món ăn khuya nào cậu thấy khó từ chối?",
      "questionEn": "What is a late-night snack that you find difficult to refuse?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi đi dạo, cậu thích nói chuyện về điều gì?",
      "questionEn": "When walking, what do you like to talk about?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có chuyện vui nào gần đây cậu chưa kể tớ không?",
      "questionEn": "Is there any funny story you haven't told me recently?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì ở một người khiến cậu thấy ấm áp?",
      "questionEn": "What is it about a person that makes you feel warm?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi hẹn đơn giản cần gì để cậu thấy vui?",
      "questionEn": "What does a simple date need to make you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Trong quán cà phê, chỗ ngồi nào cậu thích nhất?",
      "questionEn": "In the coffee shop, which seat do you like the most?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lần gần nhất cậu thức khuya vì chuyện vui là khi nào?",
      "questionEn": "When was the last time you stayed up late for something fun?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu dễ vui lên vì lời nói hay hành động hơn?",
      "questionEn": "Are you more likely to cheer up because of words or actions?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có việc nhỏ nào tớ nên biết về cậu không?",
      "questionEn": "Is there any little thing I should know about you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mùa nào làm cậu thấy dễ chịu nhất?",
      "questionEn": "Which season makes you feel most comfortable?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu cảm thấy an toàn khi mới yêu?",
      "questionEn": "What makes you feel safe when you first fall in love?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ký ức đẹp gần đây của cậu là gì?",
      "questionEn": "What is a recent beautiful memory of yours?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu chỉ có nửa ngày rảnh, cậu muốn làm gì cùng tớ?",
      "questionEn": "If you only have half a day free, what do you want to do with me?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Một món quà nhỏ thế nào làm cậu nhớ lâu?",
      "questionEn": "What kind of small gift makes you remember it for a long time?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy một người nói chuyện có duyên?",
      "questionEn": "What makes you think a person is a charming conversationalist?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Việc gì làm cậu thấy tớ thật sự tôn trọng cậu?",
      "questionEn": "What makes you feel like I really respect you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu muốn tớ nhớ lâu hơn không?",
      "questionEn": "Is there anything you want me to remember longer?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy điều gì là lịch sự trong buổi hẹn?",
      "questionEn": "What do you consider polite on a date?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một ngày bận, cậu thích được hỏi thăm thế nào?",
      "questionEn": "On a busy day, how would you like to be asked?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu từng nhận món quà nào rất bất ngờ chưa?",
      "questionEn": "Have you ever received a surprising gift?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ứng dụng nào cậu dùng nhiều hơn mình tưởng?",
      "questionEn": "What's one app you use more than you thought you would?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một buổi đi dạo lý tưởng của cậu ra sao?",
      "questionEn": "What does your ideal walk look like?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có nhân vật phim nào cậu thấy giống mình không?",
      "questionEn": "Is there any movie character that you think resembles you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Trò chơi nào làm cậu vui nhất?",
      "questionEn": "Which game makes you happiest?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lần gần nhất cậu thấy tự hào về mình là khi nào?",
      "questionEn": "When was the last time you felt proud of yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu ghét nhất kiểu đùa nào?",
      "questionEn": "What kind of joke do you hate the most?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu cả hai cùng im lặng, cậu muốn làm gì?",
      "questionEn": "If both of you stay silent, what do you want to do?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi chờ đồ ăn, cậu thường làm gì?",
      "questionEn": "When waiting for food, what do you usually do?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có món nào cậu ăn hoài không chán không?",
      "questionEn": "Is there any food you can eat over and over without getting tired of it?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Nếu đi xa một chuyến ngắn, cậu muốn tới đâu?",
      "questionEn": "If you go away for a short trip, where do you want to go?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một món ăn nhìn bình thường nhưng cậu rất thích là gì?",
      "questionEn": "What is a dish that looks ordinary but you really like?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Bộ phim nào cậu xem lại nhiều lần?",
      "questionEn": "Which movie do you watch again and again?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Một thói quen gia đình nào cậu thấy đáng yêu?",
      "questionEn": "What family habit do you find adorable?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy cuộc hẹn không bị gượng?",
      "questionEn": "What made you feel like the date wasn't awkward?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần nhất cậu quên xem điện thoại là khi nào?",
      "questionEn": "When was the last time you forgot to look at your phone?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có bài hát nào gắn với một người bạn không?",
      "questionEn": "Do you have a song associated with a friend?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Bạn bè hay nhờ cậu giúp chuyện gì?",
      "questionEn": "What do your friends often ask you for help with?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi nhớ ai đó, cậu thường nhắn gì trước?",
      "questionEn": "When you miss someone, what do you usually text first?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ngày không lên mạng sẽ khiến cậu làm gì?",
      "questionEn": "What will you do if you don't go online for a day?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Ngày nghỉ lý tưởng của cậu bắt đầu như thế nào?",
      "questionEn": "How does your ideal day off start?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có câu chuyện đi học nào cậu vẫn thấy buồn cười không?",
      "questionEn": "Are there any school stories that you still find funny?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì ở tớ làm cậu thấy dễ nói chuyện?",
      "questionEn": "What is it about me that makes you find it easy to talk to?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mức chi cho một buổi hẹn thế nào là vừa với cậu?",
      "questionEn": "What is the reasonable cost for a date for you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một món ăn khiến cậu nhớ nhà là gì?",
      "questionEn": "What is a dish that makes you miss home?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có ghét bị so sánh không?",
      "questionEn": "Do you hate being compared?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Đồ uống nào cậu hay chọn khi đi hẹn?",
      "questionEn": "What drink do you usually choose when going on a date?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì ở một quán cà phê làm cậu muốn quay lại?",
      "questionEn": "What is it about a coffee shop that makes you want to come back?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Quán nào cậu muốn dẫn tớ đi thử?",
      "questionEn": "Which restaurant do you want to take me to try?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi mới quen, điều gì làm cậu thấy thoải mái hơn?",
      "questionEn": "When you first met, what made you feel more comfortable?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có thích những lời nhắn bất ngờ trong ngày không?",
      "questionEn": "Do you like surprise messages during the day?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Một sở thích cũ nào cậu muốn quay lại?",
      "questionEn": "What is an old hobby you want to get back to?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Có quán nào cậu muốn đi cùng tớ không?",
      "questionEn": "Is there a restaurant you want to go to with me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có câu chuyện ngớ ngẩn nào cậu vẫn nhớ không?",
      "questionEn": "Are there any silly stories you still remember?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một bộ phim ở nhà thế nào làm cậu thấy ấm?",
      "questionEn": "How does a movie at home make you feel warm?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Lần gần nhất cậu tự mua quà cho mình là khi nào?",
      "questionEn": "When was the last time you bought yourself a gift?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu muốn gặp lại một người?",
      "questionEn": "What makes you want to meet someone again?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi vui, cậu thường biểu hiện rõ không?",
      "questionEn": "When you're happy, do you usually show it clearly?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một việc nhỏ nào khiến cậu thấy hôm nay đáng yêu hơn?",
      "questionEn": "What's one small thing that makes you feel more adorable today?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Một điều nhỏ nào làm cậu thấy an toàn?",
      "questionEn": "What's one small thing that makes you feel safe?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu có thích đi ăn sáng cùng nhau vào cuối tuần không?",
      "questionEn": "Do you like to have breakfast together on weekends?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có món nào cậu chỉ thích ăn ở một quán quen không?",
      "questionEn": "Is there anything you only like to eat at a familiar restaurant?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có câu chuyện nào về bạn bè cậu muốn kể không?",
      "questionEn": "Are there any stories about your friends you want to tell?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi nghe nhạc, cậu hay để ý lời hay giai điệu?",
      "questionEn": "When listening to music, do you pay attention to the lyrics or the melody?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một người bạn nào ảnh hưởng nhiều tới cậu?",
      "questionEn": "Which friend influenced you the most?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có thú vui nào cậu ít khi kể với người mới không?",
      "questionEn": "Are there any hobbies you rarely tell new people?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi gặp áp lực, cậu thường muốn làm gì đầu tiên?",
      "questionEn": "When under pressure, what do you usually want to do first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Chuyện gì làm cậu cười dù đã nghe nhiều lần?",
      "questionEn": "What makes you laugh even though you've heard it many times?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích hẹn ở nơi có ánh đèn đẹp không?",
      "questionEn": "Do you like to meet somewhere with beautiful lights?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn nghe chuyện bạn bè của tớ không?",
      "questionEn": "Do you want to hear my friends' stories?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một hoạt động nào khiến cậu quên xem điện thoại?",
      "questionEn": "What activity makes you forget to look at your phone?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Có nơi nào cậu muốn tới chỉ để ngồi một lúc không?",
      "questionEn": "Is there somewhere you'd like to go just to sit for a while?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Hồi đi học, cậu hay ngồi vị trí nào trong lớp?",
      "questionEn": "When you were in school, where did you sit in class?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nơi nào gần đây cậu muốn quay lại?",
      "questionEn": "Where do you want to go back recently?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi tối hoàn hảo của cậu có gì?",
      "questionEn": "What's in your perfect evening?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần nhất cậu được ai khen là khi nào?",
      "questionEn": "When was the last time you received a compliment from someone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì trong ngày khiến cậu dễ tụt mood không?",
      "questionEn": "Is there anything during the day that makes you lose your mood easily?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tớ gặp bạn của cậu sớm không?",
      "questionEn": "Do you want me to meet your friends soon?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc chọn quần áo đi chơi, cậu thường nghĩ gì trước?",
      "questionEn": "When choosing clothes to go out, what do you usually think about first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một chuyến xe nào cậu còn nhớ vì rất vui?",
      "questionEn": "Which car trip do you remember because it was so fun?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có sở thích nào cậu muốn quay lại nhưng chưa có thời gian không?",
      "questionEn": "Is there a hobby you want to get back to but don't have time for?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi buồn nhẹ, cậu thích được hỏi gì?",
      "questionEn": "When you're a little sad, what do you like to be asked?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi muốn về sớm, cậu muốn nói thẳng thế nào cho dễ?",
      "questionEn": "When you want to leave early, how do you say it directly?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có quán ăn bí mật nào muốn chia sẻ không?",
      "questionEn": "Do you have any secret restaurants you want to share?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi thấy một con vật dễ thương, cậu thường phản ứng thế nào?",
      "questionEn": "When you see a cute animal, how do you usually react?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một chuyện nhỏ nào làm cậu thấy mình may mắn?",
      "questionEn": "What small thing makes you feel lucky?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu có một buổi tối rảnh, cậu muốn ăn gì?",
      "questionEn": "If you have a free evening, what would you like to eat?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có món ăn nào cậu thấy hợp với ngày mưa không?",
      "questionEn": "Is there any dish that you think is suitable for a rainy day?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu muốn lưu lại một khoảnh khắc?",
      "questionEn": "What makes you want to save a moment?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích lập danh sách việc cần làm không?",
      "questionEn": "Do you like making to-do lists?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một người mới cần làm gì để cậu bớt dè chừng?",
      "questionEn": "What does a new person need to do to make you less cautious?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có trò chơi nào cậu từng chơi rất nhiều không?",
      "questionEn": "Is there a game you used to play a lot?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một hoạt động đơn giản nào làm cậu thấy dễ thương?",
      "questionEn": "What is a simple activity that makes you feel cute?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi đi siêu thị, cậu hay ghé quầy nào trước?",
      "questionEn": "When you go to the supermarket, which counter do you visit first?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Một câu chuyện gia đình nào cậu kể thấy vui?",
      "questionEn": "What family story do you find fun to tell?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có việc gì cậu thích làm chậm rãi không?",
      "questionEn": "Is there anything you like to do slowly?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Bộ đồ nào làm cậu thấy tự tin nhất?",
      "questionEn": "Which outfit makes you feel most confident?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Môn thể thao nào cậu thích xem hoặc muốn thử?",
      "questionEn": "What sport do you like to watch or want to try?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu có một ngày không dùng điện thoại, cậu muốn làm gì?",
      "questionEn": "If you have a day without using your phone, what do you want to do?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích trêu nhau nhẹ không?",
      "questionEn": "Do you like to tease each other lightly?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Hôm nào cậu thấy mình lười nhưng vẫn rất vui?",
      "questionEn": "What day do you feel like you're lazy but still happy?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu hay mua đồ vì cần hay vì thích?",
      "questionEn": "Do you buy things because you need them or because you like them?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu có muốn cùng tớ đặt một mục tiêu nhỏ không?",
      "questionEn": "Do you want to set a small goal with me?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có kênh YouTube nào cậu hay xem lúc nghỉ không?",
      "questionEn": "Is there any YouTube channel you often watch during your breaks?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến một cuộc hẹn trôi qua rất nhanh?",
      "questionEn": "What makes a date go by so quickly?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Nhân vật phim nào cậu từng rất thích?",
      "questionEn": "Which movie character did you like a lot?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một món ăn nào cậu từng ghét rồi lại thích?",
      "questionEn": "What is a food you once hated and then loved?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi sáng hoàn hảo của cậu có mùi gì?",
      "questionEn": "What does your perfect morning smell like?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu từng nghĩ mình sẽ không thích nhưng lại thích không?",
      "questionEn": "Is there anything you thought you wouldn't like but ended up liking?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lần gần nhất cậu đi đâu một mình là khi nào?",
      "questionEn": "When was the last time you went somewhere alone?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một thứ nhỏ trong túi cậu luôn mang theo là gì?",
      "questionEn": "What's the one small thing in your bag that you always carry?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi không vui, cậu muốn tớ hỏi han thế nào?",
      "questionEn": "When you're not happy, how do you want me to ask?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có món ăn nào cậu muốn học nấu không?",
      "questionEn": "Is there a dish you want to learn to cook?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Buổi tối ở nhà, cậu thường làm gì để thư giãn?",
      "questionEn": "At home at night, what do you usually do to relax?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Bạn thân thường nói cậu giống kiểu người nào?",
      "questionEn": "What type of person do your friends often say you look like?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì về cậu mà tớ dễ hiểu sai không?",
      "questionEn": "Is there anything about you that I could easily misunderstand?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có ngại nói món mình không thích không?",
      "questionEn": "Are you afraid to say what you don't like?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi thấy một nơi đẹp, cậu muốn chụp lại cho ai?",
      "questionEn": "When you see a beautiful place, who do you want to take a photo of?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một kiểu thời tiết nào làm cậu muốn ra ngoài?",
      "questionEn": "What type of weather makes you want to go outside?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có thói quen nào của cậu khiến bạn bè hay nhắc không?",
      "questionEn": "Are there any habits of yours that your friends often mention?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy cuộc hẹn có chất riêng?",
      "questionEn": "What makes you find this appointment unique?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một món hồi nhỏ cậu rất thích là gì?",
      "questionEn": "What was a dish you loved when you were young?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có thích người khác hỏi nhiều về mình không?",
      "questionEn": "Do you like people asking a lot about you?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy buổi nhắn tin dễ chịu?",
      "questionEn": "What makes you find the texting session pleasant?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một việc đơn giản nào giúp cậu hết chán nhanh?",
      "questionEn": "What's one simple thing that helps you get rid of boredom quickly?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có kỷ niệm nào khiến cậu thích một mùi hương không?",
      "questionEn": "Is there a memory that makes you like a scent?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tớ nhắc nghỉ ngơi khi cậu làm nhiều không?",
      "questionEn": "Do you want me to remind you to rest when you work too much?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi phải chờ ai đó, cậu có dễ sốt ruột không?",
      "questionEn": "When you have to wait for someone, do you get impatient easily?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một bài hát nào cậu nghe là nhớ ngay một người?",
      "questionEn": "What song do you hear that instantly reminds you of someone?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì về gu ăn mặc của cậu tớ nên biết không?",
      "questionEn": "Is there anything about your dressing sense I should know?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một lời khen nào làm cậu nhớ lâu?",
      "questionEn": "What is a compliment that you will remember for a long time?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần nhất cậu thử món mới là khi nào?",
      "questionEn": "When was the last time you tried a new dish?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn cùng tớ tạo một thói quen nhỏ không?",
      "questionEn": "Do you want to create a small habit with me?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một quán nhỏ nào làm cậu thấy thân quen?",
      "questionEn": "Which small shop makes you feel familiar?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu cần bao lâu để thấy thân với một người?",
      "questionEn": "How long does it take for you to feel close to someone?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có câu nói vui nào bạn bè hay dùng với cậu không?",
      "questionEn": "Are there any funny sayings that your friends often use with you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy một người thật thà?",
      "questionEn": "What makes you see an honest person?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi đi dạo lý tưởng của cậu bắt đầu ở đâu?",
      "questionEn": "Where does your ideal walk start?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Kiểu ảnh nào cậu thấy mình đẹp nhất?",
      "questionEn": "What type of photo do you find yourself most beautiful in?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu dễ bình tĩnh lại nhờ âm nhạc, đồ ăn hay giấc ngủ?",
      "questionEn": "Do you calm down easily through music, food or sleep?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ngày tệ của cậu thường bắt đầu bằng dấu hiệu gì?",
      "questionEn": "What sign does your bad day usually start with?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu chọn một màu cho buổi hẹn, cậu chọn màu gì?",
      "questionEn": "If you were to choose a color for a date, what color would you choose?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì cậu thích tự làm hơn nhờ người khác không?",
      "questionEn": "Is there anything you would rather do yourself than ask someone else?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích sự đúng giờ đến mức nào?",
      "questionEn": "How much do you like punctuality?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích đi xem triển lãm hay đi xem phim hơn?",
      "questionEn": "Do you prefer going to exhibitions or movies?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Nếu có một buổi rảnh, cậu muốn lưu ảnh kỷ niệm hay lưu vé và giấy note?",
      "questionEn": "If you have a free session, do you want to save souvenir photos or save tickets and notes?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích đi dạo không cần điểm đến không?",
      "questionEn": "Do you like to go for a walk without a destination?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích thời tiết nào cho một buổi hẹn?",
      "questionEn": "What weather do you like for a date?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một điều đơn giản nào làm cậu thấy tớ quan tâm?",
      "questionEn": "What's one simple thing that makes you see that I care?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy tình cảm không bị vội?",
      "questionEn": "What makes you feel like your relationship is not in a hurry?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có nhóm bạn nào rất quan trọng với cậu không?",
      "questionEn": "Do you have a group of friends that are very important to you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có dấu hiệu nào cho thấy cậu cần nghỉ?",
      "questionEn": "Do you have any signs that you need a break?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích đi siêu thị cùng nhau hay đi chợ đêm hơn?",
      "questionEn": "Do you prefer going to the supermarket together or to the night market?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Nếu có một buổi rảnh, cậu muốn đi chùa đầu năm hay đi cà phê đầu năm?",
      "questionEn": "If you have a free day, do you want to go to the temple at the beginning of the year or go to the coffee shop at the beginning of the year?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì tớ nên tránh khi cậu đang mệt không?",
      "questionEn": "Is there anything I should avoid when you're tired?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu tớ đến trễ, cậu muốn tớ nói gì?",
      "questionEn": "If I'm late, what do you want me to say?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu thích tớ rủ đi chơi bằng tin nhắn hay gọi điện?",
      "questionEn": "Would you rather I ask you out by text or by calling?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì cậu chưa muốn nói ở giai đoạn này không?",
      "questionEn": "Is there anything you don't want to say at this stage?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có ngại đăng ảnh hai đứa không?",
      "questionEn": "Are you afraid to post pictures of the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu tớ buồn, cậu thường muốn làm gì cho tớ?",
      "questionEn": "If I'm sad, what do you usually want to do for me?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu thích nói chuyện trực tiếp hay nhắn tin trước hơn?",
      "questionEn": "Do you prefer to talk in person or text first?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu có một buổi rảnh, cậu muốn buổi hẹn nhiều hoạt động hay buổi hẹn chỉ ngồi trò chuyện?",
      "questionEn": "If you have a free date, do you want a date with lots of activities or a date that just sits and chats?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Buổi sáng cậu cần điều gì để bắt đầu dễ hơn?",
      "questionEn": "What do you need in the morning to start easier?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu hẹn vào buổi sáng, cậu muốn bắt đầu bằng gì?",
      "questionEn": "If you have an appointment in the morning, what do you want to start with?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích cùng nhau chọn playlist không?",
      "questionEn": "Do you like to choose playlists together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ để ý điều gì khi gặp bạn của cậu?",
      "questionEn": "What do you want me to notice when I meet your friends?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có thích viết thiệp tay không?",
      "questionEn": "Do you like writing handwritten cards?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn cùng nhau học nấu món nào trước?",
      "questionEn": "Which dish do you want to learn to cook together first?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích đồ ngọt hay đồ mặn hơn?",
      "questionEn": "Do you like sweets or salty things more?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Nếu có một buổi rảnh, cậu muốn đi chợ nấu ăn hay đặt đồ về nhà?",
      "questionEn": "If you have a free day, do you want to go to the market to cook or order food to take home?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thường làm gì khi có một giờ rảnh?",
      "questionEn": "What do you usually do when you have a free hour?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu thường lưu lại điều gì sau một chuyến đi?",
      "questionEn": "What do you usually leave behind after a trip?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Lời nói nào dễ làm cậu chạnh lòng?",
      "questionEn": "What words easily make you feel sad?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tớ hỏi về bạn bè thân của cậu không?",
      "questionEn": "Do you want me to ask about your close friends?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu thích đi mua sắm một mình hay đi cùng ai đó?",
      "questionEn": "Do you like to go shopping alone or with someone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tụi mình thử dậy sớm đi ăn sáng không?",
      "questionEn": "Do you want us to try waking up early to have breakfast?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thích nghe nhạc buồn hay nghe nhạc vui hơn?",
      "questionEn": "Do you prefer listening to sad music or listening to happy music?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu có một buổi rảnh, cậu muốn nói lời nhớ thẳng ra hay thể hiện bằng hành động?",
      "questionEn": "If you have a free day, do you want to say it directly or show it with actions?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thích xem phim một mình hay xem cùng người khác?",
      "questionEn": "Do you like watching movies alone or with others?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Kỷ niệm Tết nào cậu thích nhất?",
      "questionEn": "Which Tet memory do you like best?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có hay nhớ những chi tiết nhỏ người khác nói không?",
      "questionEn": "Do you often remember small details that other people say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy một buổi hẹn có duyên?",
      "questionEn": "What makes you feel like a date is a good one?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích học nhảy, vẽ hoặc đàn không?",
      "questionEn": "Do you like learning to dance, draw or play the piano?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích làm hòa bằng một món ăn không?",
      "questionEn": "Do you like to make peace with a dish?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu thích mua quà bất ngờ hay hỏi trước rồi mới mua hơn?",
      "questionEn": "Do you prefer buying surprise gifts or asking first before buying?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu có một buổi rảnh, cậu muốn một buổi hẹn bất ngờ hay một buổi hẹn được chuẩn bị kỹ?",
      "questionEn": "If you have a free date, do you want a surprise date or a carefully prepared date?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích nghe nhạc lúc nào nhất trong ngày?",
      "questionEn": "What time of day do you like listening to music the most?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Ở nhà, cậu là người yên lặng hay nói?",
      "questionEn": "At home, are you quiet or talkative?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ biết điều gì trước khi thân hơn?",
      "questionEn": "What do you want me to know before we get closer?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ góp ý nhẹ nếu chọn món chưa hợp không?",
      "questionEn": "Do you want me to give you some advice if you don't choose the right dish?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Cậu có món nào từng ăn một lần rồi nhớ mãi không?",
      "questionEn": "Do you have a dish you've eaten once and remembered forever?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có chủ đề nào dễ làm cậu buồn không?",
      "questionEn": "Do you have any topics that easily make you sad?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu thích đi chơi có kế hoạch hay đi đâu cũng được hơn?",
      "questionEn": "Do you prefer to go out with a plan or go anywhere?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Nếu có một buổi rảnh, cậu muốn mua đồ đôi nhỏ hay giữ đồ riêng?",
      "questionEn": "If you have a free day, do you want to buy small couple's clothes or keep your own clothes?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có món nào không ăn được không?",
      "questionEn": "Do you have any food you can't eat?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Chủ đề nào cậu có thể nói rất lâu?",
      "questionEn": "What topic can you talk about for a long time?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Ấn tượng đầu tiên của cậu về tớ là gì?",
      "questionEn": "What was your first impression of me?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu thấy việc chia tiền buổi hẹn nên nói trước không?",
      "questionEn": "Do you think we should discuss the money for the appointment in advance?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu có thích cùng nhau đi mua đồ ăn vặt không?",
      "questionEn": "Do you like to go shopping for snacks together?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thích được động viên bằng câu ngắn hay lời dài?",
      "questionEn": "Do you like to be encouraged in short sentences or long words?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích đi nơi đông vui hay ngồi ở chỗ vắng hơn?",
      "questionEn": "Do you prefer to go to crowded places or sit in quiet places?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu có một buổi rảnh, cậu muốn hẹn ở quán mới hay hẹn ở chỗ quen?",
      "questionEn": "If you have a free date, do you want to meet at a new place or meet at a familiar place?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Món ăn nào cậu có thể ăn nhiều lần mà không chán?",
      "questionEn": "What food can you eat many times without getting bored?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích được khen về ngoại hình hay tính cách hơn?",
      "questionEn": "Do you prefer to be complimented on your appearance or your personality?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích được gọi bằng biệt danh không?",
      "questionEn": "Do you like being called by a nickname?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn lần sau mình ăn món gì?",
      "questionEn": "What do you want me to eat next time?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích một buổi hẹn kéo dài cả ngày không?",
      "questionEn": "Would you like a date that lasts all day?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thường mở lòng nhanh hay chậm?",
      "questionEn": "Do you usually open up quickly or slowly?"
    }
  ],
  "yeu_mot_thoi_gian": [
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, điều gì làm cậu thấy tụi mình gần hơn?",
      "questionEn": "Lately, what makes you feel closer to us?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi giận, việc gì giúp cậu bình tĩnh lại nhanh nhất?",
      "questionEn": "When you're angry, what helps you calm down the fastest?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần hẹn gần nhất, điều gì làm cậu vui?",
      "questionEn": "On your last date, what made you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có chuyện nhỏ nào tớ nên để ý hơn không?",
      "questionEn": "Are there any small things I should pay more attention to?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy tụi mình đang hiểu nhau tốt ở điểm nào?",
      "questionEn": "At what point do you think we understand each other well?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần nhất cậu thấy tớ quan tâm là khi nào?",
      "questionEn": "When was the last time you saw me care?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có khoản chi nào cậu thấy không nên giấu nhau không?",
      "questionEn": "Are there any expenses that you feel should not be hidden from each other?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, chuyện công việc nào làm cậu mệt nhất?",
      "questionEn": "Lately, what work makes you the most tired?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tụi mình đang có thói quen nào đáng giữ nhất?",
      "questionEn": "What habits do we have that are most worth keeping?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có việc gì khiến cậu ngại nói với tớ không?",
      "questionEn": "Is there anything you're afraid to tell me?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Câu nói nào dễ làm cậu chạnh lòng?",
      "questionEn": "Which statement easily makes you feel sad?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi bận, kiểu hỏi thăm nào làm cậu dễ chịu?",
      "questionEn": "When you're busy, what kind of asking makes you feel comfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì ở tớ làm cậu muốn tiếp tục cố gắng?",
      "questionEn": "What is it about me that makes you want to keep trying?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có nhóm bạn nào tớ nên hiểu thêm không?",
      "questionEn": "Is there a group of friends I should understand more about?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Điều gì giúp cậu thấy tin tớ hơn?",
      "questionEn": "What helps you trust me more?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lúc đi với bạn bè, cậu muốn tớ tinh tế ở điểm nào?",
      "questionEn": "When going out with friends, what do you want me to be subtle about?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi hẹn gần đây có điều gì cậu thích?",
      "questionEn": "What did you like about a recent date?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Khi nói về gia đình, cậu muốn tớ hỏi đến đâu?",
      "questionEn": "When talking about family, where do you want me to ask?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào cậu thấy tụi mình hơi xa nhau không?",
      "questionEn": "Have you ever felt like we were a little far apart?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Việc nhỏ nào làm cậu thấy tớ nhớ tới cậu?",
      "questionEn": "What little thing makes you feel like I miss you?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nếu cậu không thích quà tớ tặng, cậu muốn nói ra sao?",
      "questionEn": "If you don't like the gift I gave you, what do you want to say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu đang giận mà phải gặp nhau, cậu muốn bắt đầu thế nào?",
      "questionEn": "If you're angry and have to meet, how do you want to start?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu thấy nhắn tin nhiều hay gọi điện ngắn dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to text a lot or make short calls?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một thói quen online nào tụi mình nên bớt lại?",
      "questionEn": "What is one online habit we should cut down on?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cãi nhau, điều gì làm câu chuyện nhẹ hơn?",
      "questionEn": "When arguing, what makes the story lighter?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi hẹn ít tốn kém của cậu là như thế nào?",
      "questionEn": "What's your cheap date like?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Gần đây, tụi mình cười nhiều nhất vì chuyện gì?",
      "questionEn": "Recently, what have we laughed the most about?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu ít nói, tớ nên hiểu thế nào cho đúng?",
      "questionEn": "When you don't talk much, how should I understand it correctly?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc nhỏ nào tụi mình làm đều mà không để ý?",
      "questionEn": "What's a small thing we do without even paying attention?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Gần đây, cậu muốn tụi mình dành thời gian cho điều gì?",
      "questionEn": "Recently, what do you want us to spend time on?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Cậu thấy đi ăn với gia đình hay gặp riêng từng người dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to eat with your family or meet each other individually?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người stress, dấu hiệu nào dễ nhận ra nhất?",
      "questionEn": "When a person is stressed, what signs are easiest to recognize?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Tin nhắn nào từ tớ làm cậu thấy được nhớ tới?",
      "questionEn": "Which message from me makes you feel missed?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Khi ghen, cậu muốn được trấn an bằng lời hay hành động?",
      "questionEn": "When you're jealous, do you want to be reassured by words or actions?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Có chuyện gia đình nào cậu muốn tớ hiểu thêm không?",
      "questionEn": "Is there any family story you want me to understand more about?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cách chia tiền nào làm tụi mình ít ngại nhất?",
      "questionEn": "Which way of dividing money makes us feel the least embarrassed?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy thoải mái khi góp ý cho tớ?",
      "questionEn": "What makes you feel comfortable giving me feedback?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Khi cần riêng tư, cậu muốn tớ nhận ra thế nào?",
      "questionEn": "When you need privacy, how do you want me to recognize it?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Cậu thấy hỏi trước khi chạm hay để ý phản ứng của nhau dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to ask before touching or to pay attention to each other's reactions?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì tớ hay làm muộn khiến cậu khó chịu không?",
      "questionEn": "Is there anything I do late that annoys you?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Câu nói nào từ tớ làm cậu nhớ lâu?",
      "questionEn": "What words from me make you remember for a long time?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một lời xin lỗi thế nào làm cậu thấy thật lòng?",
      "questionEn": "What kind of apology makes you feel sincere?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, việc gì làm cậu thấy mình quan trọng hơn?",
      "questionEn": "Lately, what makes you feel more important?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có hành động nào làm cậu thấy lời xin lỗi thật hơn không?",
      "questionEn": "Is there any action that makes your apology feel more genuine?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Một buổi hẹn cũ nào cậu muốn đổi cách làm lại?",
      "questionEn": "What old date would you like to change the way you do it again?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu im lặng, tớ nên hiểu theo hướng nào?",
      "questionEn": "When you are silent, how should I understand?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một ngày mệt, cậu muốn tụi mình gặp nhau ra sao?",
      "questionEn": "Tired day, how do you want us to meet?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nếu một người đang kẹt tiền, mình nên nói ra sao?",
      "questionEn": "If a person is stuck with money, what should I say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lúc gặp bạn của cậu, tớ nên tránh điều gì?",
      "questionEn": "When I meet your friend, what should I avoid?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Chuyện gì khiến cậu thấy tụi mình đang hiểu nhau hơn?",
      "questionEn": "What makes you feel like we're understanding each other better?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một kế hoạch nhỏ nào làm cậu thấy háo hức?",
      "questionEn": "What small plan makes you excited?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi gia đình góp ý, cậu muốn tớ phản ứng thế nào?",
      "questionEn": "When the family gives feedback, how do you want me to react?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu buồn, điều gì từ tớ dễ làm cậu nhẹ lòng?",
      "questionEn": "When you're sad, what's something from me that easily makes you feel better?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi cậu im lặng, tớ nên chờ hay hỏi nhẹ?",
      "questionEn": "When you're silent, should I wait or ask softly?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có ranh giới nào tụi mình nên nói rõ hơn không?",
      "questionEn": "Are there any boundaries we should make more clear?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần nhất tụi mình làm cậu vui là khi nào?",
      "questionEn": "When was the last time we made you happy?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi có chuyện khó nói, cậu muốn bắt đầu bằng tin nhắn hay nói trực tiếp?",
      "questionEn": "When something is difficult to talk about, do you want to start with a text message or talk in person?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì ở tớ khiến cậu thấy yên tâm hơn trước?",
      "questionEn": "What about me makes you feel more secure than before?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có thói quen nào của tớ làm cậu khó chịu không?",
      "questionEn": "Do any of my habits annoy you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình thiếu câu chuyện vui ở đâu?",
      "questionEn": "Lately, where are we lacking funny stories?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có thói quen ăn uống nào của nhau cần để ý hơn không?",
      "questionEn": "Are there any eating habits of each other that need more attention?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tụi mình nên làm gì khi một người quá bận?",
      "questionEn": "What should we do when one person is too busy?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Có lúc nào cậu không muốn bị chạm vào không?",
      "questionEn": "Are there times when you don't want to be touched?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một bữa ăn cùng nhau thế nào làm cậu thấy vui?",
      "questionEn": "How does a meal together make you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi tớ đang bận, điều gì giúp cậu đỡ chờ đợi?",
      "questionEn": "When I'm busy, what helps you stop waiting?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi nhớ nhau, cậu thường muốn nói ra thế nào?",
      "questionEn": "When you miss each other, how do you usually say it?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy đi chơi cùng bạn bè hay dành thời gian riêng hai đứa dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to hang out with friends or spend time alone?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một kế hoạch nhỏ nào mình cứ hẹn mà chưa làm?",
      "questionEn": "What's a small plan that I keep making appointments for but haven't done yet?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì trên mạng làm cậu dễ suy nghĩ nhiều không?",
      "questionEn": "Is there anything online that makes you think too much?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Lúc tụi mình im lặng, cậu thường nghĩ gì?",
      "questionEn": "When we're silent, what do you often think about?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy tớ thật sự lắng nghe?",
      "questionEn": "What makes you feel like I'm really listening?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có câu nào giúp cậu bớt căng khi bắt đầu nói chuyện khó không?",
      "questionEn": "Is there a phrase that helps you relax when you start having a difficult conversation?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có lúc nào cậu cần tớ hỏi thẳng hơn không?",
      "questionEn": "Are there times when you need me to ask more directly?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một cuộc nói chuyện khó nên bắt đầu thế nào cho nhẹ?",
      "questionEn": "How should a difficult conversation begin gently?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu thấy nói về tiền sớm hay đợi cần rồi nói dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to talk about money early or wait until you need it?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Dạo này, điều gì làm cậu thấy tự tin hơn?",
      "questionEn": "Lately, what makes you feel more confident?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc xa nhau, điều gì làm cậu thấy vẫn được quan tâm?",
      "questionEn": "When we're apart, what makes you feel like you're still cared for?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một câu đùa nào của tớ khiến cậu không thoải mái?",
      "questionEn": "What joke of mine makes you uncomfortable?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi gặp gia đình cậu, tớ nên chú ý điều gì?",
      "questionEn": "When meeting your family, what should I pay attention to?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Kiểu hẹn nào làm cậu thấy hai đứa thân hơn?",
      "questionEn": "What kind of date makes you feel like you two are closer?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Một món quà nhỏ nào hợp với cách cậu được yêu?",
      "questionEn": "What's a small gift that matches the way you are loved?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Tụi mình đang tránh nói chuyện gì quá lâu không?",
      "questionEn": "Are we avoiding talking for too long?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu thấy đi gặp bạn của nhau hay chỉ nghe kể về bạn bè dễ chịu hơn?",
      "questionEn": "Do you find it more pleasant to meet each other's friends or just hear about your friends?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có việc gì cậu muốn làm cùng tớ đều đặn hơn?",
      "questionEn": "Is there anything you want to do with me more regularly?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy mối quan hệ này dễ thở?",
      "questionEn": "What makes you find this relationship easy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy mối quan hệ này nhẹ nhàng?",
      "questionEn": "What makes you find this relationship light?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi tớ sai, cậu muốn tớ sửa bằng cách nào?",
      "questionEn": "When I'm wrong, how do you want me to correct it?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Tớ có điều gì khiến cậu thấy khó mở lòng không?",
      "questionEn": "Is there anything I do that makes it difficult for you to open up?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Gần đây, việc gì của cậu tớ chưa hỏi đủ?",
      "questionEn": "Lately, what about you haven't asked me enough questions?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Một lúc im lặng thế nào làm cậu thấy bình yên?",
      "questionEn": "How does a moment of silence make you feel peaceful?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Gần đây, cậu thấy tụi mình cần vui hơn ở đâu?",
      "questionEn": "Lately, where do you feel we need more fun?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có khoảng thời gian nào trong tuần cậu muốn dành cho riêng mình?",
      "questionEn": "Is there any time during the week you like to have for yourself?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Điều gì làm cậu dễ mệt trong một chuyến đi?",
      "questionEn": "What makes you tired easily during a trip?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi góp ý, cậu muốn tớ nói ví dụ cụ thể không?",
      "questionEn": "When giving comments, do you want me to give specific examples?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi cậu làm tốt điều gì, tớ nên phản ứng ra sao?",
      "questionEn": "When you do something well, how should I react?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi cần giúp, cậu muốn mở lời với tớ thế nào?",
      "questionEn": "When you need help, what do you want to say to me?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi đi chơi với nhóm đông, cậu muốn tụi mình cư xử ra sao?",
      "questionEn": "When going out with a large group, how do you want us to behave?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi lịch cả hai lệch nhau, mình nên sắp xếp ra sao?",
      "questionEn": "When our schedules are different, how should I arrange them?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy mình không phải một mình?",
      "questionEn": "What makes you feel like you're not alone?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một ngày kỷ niệm nhỏ nên có gì là đủ?",
      "questionEn": "What should be enough for a small anniversary?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có việc gì tụi mình nên thống nhất trước khi đi chơi không?",
      "questionEn": "Is there anything we should agree on before going out?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi hẹn rẻ nhưng vui của cậu gồm những gì?",
      "questionEn": "What does your cheap but fun date include?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Khi kế hoạch đổi phút cuối, cậu cần tớ làm gì?",
      "questionEn": "When plans change at the last minute, what do you need me for?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một lần tớ làm cậu bất ngờ là khi nào?",
      "questionEn": "When was the one time I surprised you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu muốn tớ nhớ về lịch trình của cậu?",
      "questionEn": "Is there anything you want me to remember about your schedule?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi hai đứa giận nhau, cậu sợ nhất điều gì?",
      "questionEn": "When you two are angry with each other, what are you most afraid of?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn một buổi tối chỉ ai làm việc nấy cạnh nhau không?",
      "questionEn": "Do you want an evening where everyone just does their own thing next to each other?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một điều tớ làm tốt mà cậu muốn giữ là gì?",
      "questionEn": "What is one thing I do well that you want to keep?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, tụi mình cần thêm điều gì vui hơn?",
      "questionEn": "These days, what more fun things do we need?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi xem phim cùng nhau, cậu thích bàn luận sau phim không?",
      "questionEn": "When watching movies together, do you like to discuss after the movie?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy nấu ăn ở nhà hay ra ngoài đổi gió dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to cook at home or go out for a change of scenery?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một món ăn chung nào đã thành thói quen của hai đứa?",
      "questionEn": "Is there a shared dish that has become a habit for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có sở thích nào của tớ cậu muốn hiểu hơn không?",
      "questionEn": "Are there any hobbies of mine you want to understand more about?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có chuyện vui nào của hai đứa cậu muốn ghi lại không?",
      "questionEn": "Is there any funny story between the two of you that you want to record?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Tụi mình nên dành khoảng riêng cho nhau thế nào?",
      "questionEn": "How should we set aside space for each other?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Chi tiết nhỏ nào cậu muốn tớ nhớ nhất?",
      "questionEn": "What little detail do you want me to remember the most?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy tình cảm không bị nhạt đi?",
      "questionEn": "What makes you feel like your feelings don't fade away?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu căng thẳng, tớ nên tránh làm gì?",
      "questionEn": "When you're stressed, what should I avoid doing?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu thấy đi chơi xa hay chưa vội đi xa dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to go out or not rush to go far?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có thói quen nào của tớ cậu muốn hiểu thêm không?",
      "questionEn": "Is there any habit of mine you want to understand more about?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì cậu muốn tớ tự nhìn ra hơn không?",
      "questionEn": "Is there anything you'd like me to see for myself?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Kỷ niệm nào của hai đứa cậu muốn in ra hoặc lưu lại?",
      "questionEn": "What memories of the two of you would like to print or save?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có món ăn nào hai đứa nên gọi lại lần nữa không?",
      "questionEn": "Is there any dish you two should order again?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Lúc cậu bận quá, tớ nên hỏi thăm vào lúc nào?",
      "questionEn": "When you're so busy, when should I ask?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một khác biệt nhỏ nào giữa tụi mình làm cậu thấy thú vị?",
      "questionEn": "What small difference between us do you find interesting?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình nên đi đâu để đổi không khí?",
      "questionEn": "Lately, where should we go to change the atmosphere?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy đi ngủ sớm hay thức khuya tâm sự dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to go to bed early or stay up late to talk?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi tớ sai, cậu muốn tớ xin lỗi thế nào?",
      "questionEn": "When I'm wrong, how do you want me to apologize?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có chuyện gì tớ tưởng nhỏ nhưng với cậu lại quan trọng không?",
      "questionEn": "Is there something that I think is small but is important to you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cần làm lành, cậu muốn bắt đầu bằng điều gì?",
      "questionEn": "When you need to make up, what do you want to start with?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Khi tụi mình đi xa, điều gì dễ làm cậu căng thẳng?",
      "questionEn": "When we go away, what makes you stressed?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu cùng ngồi làm việc, cậu muốn yên lặng hay trò chuyện?",
      "questionEn": "If we sit together to work, do you want to be quiet or talk?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, cậu đang cần ai đó cổ vũ chuyện gì?",
      "questionEn": "Lately, what do you need someone to cheer for?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có ranh giới nào với mạng xã hội tụi mình nên thống nhất không?",
      "questionEn": "Are there any boundaries with social networks that we should agree on?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi gặp bạn của nhau, cậu muốn tớ cư xử ra sao?",
      "questionEn": "When we meet each other's friends, how do you want me to behave?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy tình cảm của mình đang tốt lên?",
      "questionEn": "What makes you feel like your feelings are getting better?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có món nào cậu muốn nấu cho tớ thử không?",
      "questionEn": "Is there anything you want to cook for me to try?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Cậu có thích làm kỷ niệm bằng thư tay không?",
      "questionEn": "Do you like making memories with handwritten letters?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một ngày bình thường nào gần đây làm cậu thấy yêu hơn?",
      "questionEn": "Which ordinary day recently made you feel more in love?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy hai đứa đang đi đúng hướng?",
      "questionEn": "What makes you feel like you two are on the right track?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Lúc tớ góp ý, cách nào làm cậu dễ nghe hơn?",
      "questionEn": "When I give feedback, how can I make it easier for you to listen?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Có điều gì về bạn thân của cậu tớ nên tôn trọng không?",
      "questionEn": "Is there anything about your best friend that I should respect?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có muốn mình nói rõ kỳ vọng về thời gian không?",
      "questionEn": "Do you want me to clarify your expectations about the time?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Gần đây cậu có điều gì muốn tớ bớt làm không?",
      "questionEn": "Is there anything you want me to do less of lately?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu cả hai đều bận, cậu muốn giữ kết nối bằng cách nào?",
      "questionEn": "If you're both busy, how do you want to stay connected?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy tớ đứng về phía cậu?",
      "questionEn": "What makes you feel like I'm on your side?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người muốn ở nhà, người kia nên phản ứng thế nào?",
      "questionEn": "When one person wants to stay home, how should the other person react?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một việc nhỏ nào cậu mong tớ đừng quên nữa?",
      "questionEn": "What's one small thing you hope I don't forget?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Gần đây, tụi mình có đang ít chơi cùng nhau không?",
      "questionEn": "Have we been playing together less lately?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì tớ làm khiến cậu thấy bị so sánh không?",
      "questionEn": "Is there anything I do that makes you feel compared?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi lịch hẹn bị hủy, cậu cần tớ nói gì cho nhẹ?",
      "questionEn": "When the appointment is canceled, what do you need me to say to ease it?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lần gần đây nhất cậu thấy biết ơn tớ là khi nào?",
      "questionEn": "When was the last time you felt grateful to me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi cậu thấy bất an, tớ nên làm gì trước?",
      "questionEn": "When you feel insecure, what should I do first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một thói quen chăm sóc bản thân nào cậu muốn giữ?",
      "questionEn": "What is one self-care habit you want to keep?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi buồn, lời nói nào làm cậu dễ chịu hơn?",
      "questionEn": "When you're sad, what words make you feel better?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có chủ đề nào cậu muốn tụi mình nói ít căng hơn không?",
      "questionEn": "Is there a topic you'd like us to talk about less intensely?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có người bạn nào của cậu tớ nên biết nhiều hơn không?",
      "questionEn": "Is there a friend of yours I should know more about?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì trong cách yêu của tụi mình đã tốt hơn?",
      "questionEn": "Lately, what about the way we love has gotten better?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi đi ăn với nhau, thói quen nào nên đổi cho vui hơn?",
      "questionEn": "When going out to eat together, what habit should we change to make it more fun?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một khoảnh khắc nào làm cậu thấy tớ thật sự có mặt?",
      "questionEn": "What was a moment that made you feel like I was really there?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có muốn gọi điện để giải thích khi chuyện dễ lệch ý không?",
      "questionEn": "Do you want to call to explain when things easily go wrong?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có việc gì cậu muốn hai đứa cùng học để hiểu nhau hơn?",
      "questionEn": "Is there anything you want us to learn together to understand each other better?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu thấy mua đồ chung nhỏ hay chưa mua đồ chung dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to buy small items together or not to buy items together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc cậu cần yên tĩnh, tớ nên nhận ra từ đâu?",
      "questionEn": "When you need quiet, where should I know from?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu có ngại nói về giới hạn chi tiêu không?",
      "questionEn": "Are you afraid to talk about spending limits?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy tụi mình còn dễ lệch nhau ở điểm nào?",
      "questionEn": "Do you see where we are easily different from each other?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi tớ ít nói, cậu thường nghĩ gì?",
      "questionEn": "When I don't talk much, what do you often think?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một hiểu lầm nhỏ nào tụi mình nên cười rồi bỏ qua?",
      "questionEn": "Is there a small misunderstanding that we should laugh about and forget?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Gần đây, cậu muốn kể thêm về ai trong cuộc sống của cậu?",
      "questionEn": "Recently, who do you want to tell more about in your life?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì tớ đăng hoặc chia sẻ khiến cậu không thoải mái không?",
      "questionEn": "Is there anything I post or share that makes you uncomfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này điều gì làm cậu thấy tụi mình gần nhau hơn?",
      "questionEn": "What makes you feel closer to each other these days?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Lần gần nhất tụi mình cùng im lặng mà vẫn thoải mái là khi nào?",
      "questionEn": "When was the last time we were both silent and comfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi tụi mình đi cùng người khác, cậu cần tớ chú ý điều gì?",
      "questionEn": "When we go with other people, what do you need me to pay attention to?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc tớ làm đều đặn nào khiến cậu thấy yên tâm?",
      "questionEn": "What is one thing I do regularly that makes you feel secure?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có hôm nào cậu muốn gặp nhưng lại ngại nói không?",
      "questionEn": "Are there days when you want to meet but are afraid to say it?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người cần nghỉ, người kia nên làm gì?",
      "questionEn": "When one person needs a break, what should the other person do?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình nên tạo thêm kỷ niệm kiểu gì?",
      "questionEn": "These days, what kind of memories should we create?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi tớ quên một việc nhỏ, cậu muốn nhắc tớ ra sao?",
      "questionEn": "When I forget a small thing, how do you want to remind me?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Điều gì ở gia đình cậu làm cậu thấy tự hào?",
      "questionEn": "What about your family makes you proud?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Hành động nào của tớ làm cậu thấy mình được thương nhất?",
      "questionEn": "Which of my actions made you feel most loved?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Việc nhỏ nào trong ngày làm cậu thấy có người đồng hành?",
      "questionEn": "What small thing during the day makes you feel like you have companionship?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một phần trong ngày của cậu tớ nên hiểu rõ hơn là gì?",
      "questionEn": "What is one part of your day I should understand better?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu muốn tụi mình bớt nghiêm trọng hóa không?",
      "questionEn": "Is there anything you'd like us to take less seriously?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Lúc phải nói chuyện tiền, điều gì làm cậu dễ mở lời hơn?",
      "questionEn": "When you have to talk about money, what makes it easier for you to open up?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một lần đi cùng nhau gần đây cậu thấy rất thoải mái là khi nào?",
      "questionEn": "When was a time when you went together recently that you felt very comfortable?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có ngại nói thẳng món mình không muốn ăn không?",
      "questionEn": "Are you afraid to say directly what you don't want to eat?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì về cách tớ dùng điện thoại làm cậu chạnh lòng không?",
      "questionEn": "Is there anything about the way I use my phone that makes you feel bad?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu muốn cùng tớ làm trước sinh nhật tới không?",
      "questionEn": "Is there anything you want to do with me before my next birthday?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tớ hỏi lý do khi cậu đổi tâm trạng không?",
      "questionEn": "Do you want me to ask the reason when your mood changes?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi công việc của cậu áp lực, tớ nên làm gì?",
      "questionEn": "When your work is stressful, what should I do?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tớ hỏi nhiều về họ hàng của cậu không?",
      "questionEn": "Do you want me to ask more about your relatives?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có hoạt động riêng nào giúp cậu nạp lại năng lượng không?",
      "questionEn": "Are there any specific activities that help you recharge?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Lúc cậu mệt, tớ nên hỏi thế nào cho dễ chịu?",
      "questionEn": "When you're tired, how should I ask to feel comfortable?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu buồn vì tớ, cậu muốn nói ngay hay đợi sau?",
      "questionEn": "When you're sad because of me, do you want to say it now or wait later?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có hành động nào dễ làm cậu thấy không an tâm không?",
      "questionEn": "Are there any actions that easily make you feel insecure?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tụi mình có một buổi nhìn lại mỗi tháng không?",
      "questionEn": "Do you want us to have a look back every month?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu phải hủy hẹn, tớ nên nói thế nào?",
      "questionEn": "If I have to cancel an appointment, what should I say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì tớ có thể làm để cậu đỡ mệt hơn?",
      "questionEn": "Is there anything I can do to make you less tired?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu thấy giữ tin nhắn riêng tư hay chia sẻ thoải mái hơn dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to keep messages private or to share freely?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Với hai đứa, nói về điều khó chịu hay đợi có dịp phù hợp hợp hơn?",
      "questionEn": "For the two of you, is it more appropriate to talk about unpleasant things or wait for a suitable occasion?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Nếu gặp ba mẹ cậu, tớ nên chú ý điều gì?",
      "questionEn": "If I meet your parents, what should I pay attention to?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Cậu thích được ôm lúc nào nhất?",
      "questionEn": "When do you like to be hugged the most?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi tớ căng thẳng, cậu muốn tớ nói ra sao?",
      "questionEn": "When I'm stressed, what do you want me to say?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên xử lý thế nào khi gu hai đứa khác nhau?",
      "questionEn": "How should I handle it when our tastes are different?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu có muốn tụi mình nhắc lại điều đã học sau mỗi lần cãi không?",
      "questionEn": "Do you want us to repeat what we learned after each argument?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chọn hẹn cố định mỗi tuần hay hẹn khi cả hai rảnh?",
      "questionEn": "Should I choose a fixed date every week or make an appointment when we're both free?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy làm mới buổi hẹn hay giữ thói quen quen thuộc dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to renew your date or keep a familiar routine?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Nếu kế hoạch đổi đột ngột, cậu muốn tớ báo ra sao?",
      "questionEn": "If plans suddenly change, how would you like me to notify you?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên tặng quà theo ngân sách nào cho thoải mái?",
      "questionEn": "What budget should I give as a gift to be comfortable?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Mình nên chuẩn bị gì cho chuyến đi ngắn đầu tiên?",
      "questionEn": "What should I prepare for my first short trip?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu thích nói chuyện nghiêm túc ở quán, ở nhà hay khi đi dạo?",
      "questionEn": "Do you like to talk seriously at the bar, at home or when going for a walk?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Có mục tiêu cá nhân nào cậu muốn tớ cổ vũ không?",
      "questionEn": "Is there a personal goal you'd like me to support?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Có chuyện gia đình nào cậu muốn nói từ từ không?",
      "questionEn": "Is there any family matter you want to talk about slowly?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Mình nên chọn làm việc nhà cùng nhau hay chia việc theo khả năng?",
      "questionEn": "Should I choose to do housework together or divide the work according to ability?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì trong cách tớ nhắn tin làm cậu khó chịu không?",
      "questionEn": "Is there anything about the way I text that makes you uncomfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ nhắc lại điều gì để cậu thấy an tâm?",
      "questionEn": "What do you want me to repeat to make you feel reassured?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào một bài đăng làm cậu suy nghĩ quá nhiều không?",
      "questionEn": "Has there ever been a time when a post made you think too much?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Mình nên nói sao khi một người thấy tủi thân?",
      "questionEn": "What should I say when someone feels sorry for themselves?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn đổi kiểu hẹn mỗi tháng một lần không?",
      "questionEn": "Do you want to change your date to once a month?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một việc nhỏ nào khiến cậu thấy cuộc sống dễ chịu hơn?",
      "questionEn": "What's one small thing that makes life easier for you?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu thích khen nhau trực tiếp hay nhắn lời dễ thương hơn?",
      "questionEn": "Do you prefer complimenting each other in person or sending cute messages?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chọn thử đi chợ nấu ăn hay đặt món về nhà?",
      "questionEn": "Should I choose to try going to the market to cook or order food to take home?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Mình nên nói trước điều gì khi gặp người thân của nhau?",
      "questionEn": "What should we say in advance when meeting each other's relatives?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Mình nên hỏi nhau ra sao để cả hai thoải mái?",
      "questionEn": "What should we ask each other to make both of us feel comfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tụi mình tập một thói quen ngủ tốt hơn không?",
      "questionEn": "Do you want us to practice better sleeping habits?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có sở thích nào cậu muốn giữ cho riêng mình không?",
      "questionEn": "Are there any hobbies you want to keep to yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có điều gì cần tớ kiên nhẫn hơn không?",
      "questionEn": "Do you have anything that requires me to be more patient?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Với hai đứa, kể chuyện buồn ngay hay đợi nhẹ hơn rồi kể hợp hơn?",
      "questionEn": "For the two of you, is it more appropriate to tell a sad story right away or wait until it gets lighter before telling it?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cậu thích chia sẻ mục tiêu tháng hay giữ mục tiêu cá nhân hơn?",
      "questionEn": "Do you prefer sharing monthly goals or keeping personal goals?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có hoạt động nào cậu muốn thử cùng tớ tháng này không?",
      "questionEn": "Are there any activities you want to try with me this month?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có ngày nào cậu muốn tụi mình nhớ mỗi năm không?",
      "questionEn": "Is there a day you want us to remember every year?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi đi cùng nhau, cậu thích lịch trình chặt hay thoáng?",
      "questionEn": "When traveling together, do you like a tight or loose schedule?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ nhắc lại ý của cậu để chắc mình hiểu đúng không?",
      "questionEn": "Do you want me to repeat what you mean to make sure I understand correctly?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích được khen trước mặt người khác không?",
      "questionEn": "Do you like being complimented in front of others?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tớ đứng về phía cậu khi nào?",
      "questionEn": "When do you want me to be on your side?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Với hai đứa, đặt giới hạn rõ hay để mọi thứ tự nhiên hợp hơn?",
      "questionEn": "For two people, is it better to set clear limits or let things come naturally?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình gặp nhau bao nhiêu là vừa?",
      "questionEn": "How much do you want us to meet?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi bận, một tin nhắn thế nào là đủ với cậu?",
      "questionEn": "When you're busy, how much of a text message is enough for you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn giữ chuyện của hai đứa riêng đến mức nào?",
      "questionEn": "How much do you want to keep things between the two of you private?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có thói quen nào của hai đứa làm cậu thấy vui không?",
      "questionEn": "Are there any habits of the two of you that make you happy?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu muốn đi đâu khi chỉ có ít tiền?",
      "questionEn": "Where do you want to go when you only have a little money?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên nhắc nhau ăn uống thế nào cho không phiền?",
      "questionEn": "How should we remind each other to eat so we don't bother?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy làm việc riêng cạnh nhau hay dành trọn thời gian cho nhau dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable working alone together or spending all your time together?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Với hai đứa, nói về áp lực công việc hay giữ công việc ngoài buổi hẹn hợp hơn?",
      "questionEn": "For the two of you, is it better to talk about work pressure or keep work outside of dates?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Điều gì từ nhà cậu ảnh hưởng nhiều đến cách cậu yêu?",
      "questionEn": "What from your home greatly influences the way you love?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi cậu cần một mình, tớ nên nhận ra bằng cách nào?",
      "questionEn": "When you need to be alone, how should I recognize it?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì làm cậu thấy mình phải cố quá không?",
      "questionEn": "Is there anything that makes you feel like you have to try too hard?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu bạn bè rủ đúng ngày hẹn, mình nên ưu tiên thế nào?",
      "questionEn": "If my friends invite me on the date, what should I prioritize?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình hỏi nhau điều gì mỗi tuần?",
      "questionEn": "What do you want us to ask each other every week?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Mình nên chọn giữ đồ đôi hay giữ kỷ niệm riêng?",
      "questionEn": "Should I choose to keep matching items or keep separate memories?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy an ủi bằng đồ ăn hay an ủi bằng thời gian ở cạnh dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to be comforted by food or comforted by time spent together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Sở thích nào của cậu tớ nên thử một lần?",
      "questionEn": "Which of your hobbies should I try once?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tụi mình có album riêng không?",
      "questionEn": "Do you want us to have our own album?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu đi chơi mà một người cáu, mình nên làm gì?",
      "questionEn": "If I go out and someone gets angry, what should I do?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có dễ buồn khi người yêu quên chi tiết nhỏ không?",
      "questionEn": "Do you get upset easily when your lover forgets small details?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lời khen nào cậu nghe mãi vẫn vui không?",
      "questionEn": "Is there a compliment that makes you happy to hear over and over again?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Trong năm nay, cậu muốn hai đứa cùng làm điều gì?",
      "questionEn": "This year, what do you want the two of you to do together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chọn được nhắc nhớ lịch hay tự quản lý lịch của mình?",
      "questionEn": "Should I choose to be reminded of my calendar or manage my own calendar?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cậu muốn cuối tuần có thời gian riêng không?",
      "questionEn": "Do you want some alone time on the weekend?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình nói chuyện trước khi ngủ thường xuyên không?",
      "questionEn": "Do you want us to talk before bed often?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có lời khuyên nào từ bạn bè khiến cậu suy nghĩ không?",
      "questionEn": "Is there any advice from friends that makes you think?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mình nên chọn phim cùng nhau theo cách nào?",
      "questionEn": "How should we choose movies together?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Mình nên nói về tiền thế nào để không mất vui?",
      "questionEn": "How should I talk about money without losing the fun?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lúc mệt, cậu muốn tớ chăm sóc bằng cách nào?",
      "questionEn": "When you're tired, how do you want me to take care of you?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu thích nói về tương lai gần hay tập trung hiện tại hơn?",
      "questionEn": "Do you prefer to talk about the near future or focus on the present?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Mình nên chọn mừng ngày kỷ niệm nhỏ hay chỉ mừng dịp lớn?",
      "questionEn": "Should I choose to celebrate small anniversaries or just celebrate big occasions?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ làm gì đầu tiên sau một cuộc cãi nhau?",
      "questionEn": "What do you want me to do first after an argument?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Mình nên tôn trọng điện thoại riêng của nhau thế nào?",
      "questionEn": "How should we respect each other's private phones?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi không chắc ý nhau, mình nên hỏi lại ra sao?",
      "questionEn": "When we are not sure what each other means, how should we ask again?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy thoải mái về các mối quan hệ xung quanh?",
      "questionEn": "What makes you feel comfortable about the relationships around you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn một ngày của hai đứa ít điện thoại ra sao?",
      "questionEn": "How do you want your two days to be without phone calls?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Với hai đứa, lên kế hoạch từ sớm hay tùy hứng một chút hợp hơn?",
      "questionEn": "For the two of you, is it better to plan early or be a little spontaneous?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu thích nói nhớ nhau rõ ràng hay thể hiện bằng việc nhỏ hơn?",
      "questionEn": "Do you like to say you miss each other clearly or show it in smaller things?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có sở thích riêng nào cậu muốn kể cho tớ từ từ không?",
      "questionEn": "Is there any personal hobby you want to tell me about slowly?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Cậu muốn lần kỷ niệm tới đơn giản hay đặc biệt?",
      "questionEn": "Do you want your next anniversary to be simple or special?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một nơi cậu muốn đi cùng tớ trong năm nay là đâu?",
      "questionEn": "Where is one place you want to go with me this year?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tụi mình nhớ ngày đầu gặp hay ngày chính thức yêu?",
      "questionEn": "Do you want us to remember the day we first met or the day we officially fell in love?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người lỡ lời, mình nên dừng lại ra sao?",
      "questionEn": "When someone accidentally says something, how should I stop?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình bớt giận lâu bằng cách nào?",
      "questionEn": "How do you want us to be less angry for a long time?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Với hai đứa, giữ thói quen chúc ngủ ngon hay không cần nhắn mỗi tối hợp hơn?",
      "questionEn": "For two children, is it better to keep the habit of saying goodnight or not texting every night?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Thói quen nào của cậu tớ nên tôn trọng hơn?",
      "questionEn": "Which habit of yours should I respect more?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Việc gì làm cậu thấy mình quan trọng trong mối quan hệ này?",
      "questionEn": "What makes you feel important in this relationship?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Gần đây cậu có điều gì muốn tớ làm nhiều hơn không?",
      "questionEn": "Is there anything you want me to do more of lately?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình thử nấu bữa tối tại nhà không?",
      "questionEn": "Do you want us to try cooking dinner at home?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Khi một người muốn tiết kiệm, người kia nên hỗ trợ thế nào?",
      "questionEn": "When one person wants to save, how should the other person support?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi tớ ốm, cậu muốn tớ nói rõ điều gì?",
      "questionEn": "When I'm sick, what do you want me to say clearly?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu thấy đi mua quà cùng nhau hay tự chọn quà bất ngờ dễ chịu hơn?",
      "questionEn": "Do you find it more pleasant to buy gifts together or to choose surprise gifts yourself?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Với hai đứa, lập quỹ hẹn hò nhỏ hay trả riêng từng lần hợp hơn?",
      "questionEn": "For two children, is it better to set up a small dating fund or pay separately?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi tớ sai, lời nào làm cậu bớt khó chịu hơn?",
      "questionEn": "When I'm wrong, what words make you less upset?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình nói về người cũ ở mức nào?",
      "questionEn": "How much do you want us to talk about your ex?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Mình nên nói lời cảm ơn nhau thường hơn không?",
      "questionEn": "Should we say thank you to each other more often?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thích được trấn an bằng câu nào khi lo lắng?",
      "questionEn": "What words of reassurance do you like to say when you're worried?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có thích tớ xuất hiện bất ngờ ở chỗ cậu không?",
      "questionEn": "Would you like me to suddenly appear at your place?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Mình nên chọn nói chuyện khi mệt hay ngủ một giấc rồi nói?",
      "questionEn": "Should I choose to talk when I'm tired or take a nap and then talk?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu thấy ngồi nói chuyện lâu hay đi làm gì đó cùng nhau dễ chịu hơn?",
      "questionEn": "Do you find it more comfortable to sit and talk for a long time or to do something together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn tớ thân với bạn cậu không?",
      "questionEn": "Do you want me to be close to your friend?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dấu hiệu nào cho thấy tụi mình đang cần hẹn hò nhiều hơn?",
      "questionEn": "What are the signs that we need to date more?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tớ nấu món gì cho cậu?",
      "questionEn": "What do you want me to cook for you?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên chọn quà sinh nhật cho nhau thế nào?",
      "questionEn": "How should we choose birthday gifts for each other?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Mình nên xử lý thế nào nếu tin nhắn bị hiểu sai?",
      "questionEn": "How should I handle it if the message is misinterpreted?"
    }
  ],
  "yeu_lau": [
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Sau thời gian bên nhau, điều gì làm cậu tự hào nhất?",
      "questionEn": "After spending time together, what makes you most proud?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tụi mình đã thay đổi tốt hơn ở điểm nào?",
      "questionEn": "Where have we changed for the better?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có thói quen nào giúp tình yêu này bền hơn không?",
      "questionEn": "Is there any habit that helps this love last longer?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Khi nghĩ tới sống chung, cậu lo nhất việc gì?",
      "questionEn": "When thinking about living together, what are you most worried about?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Một chuyện cũ nào chứng minh tụi mình đã trưởng thành hơn?",
      "questionEn": "What old story proves that we have become more mature?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì khiến cậu thấy tụi mình vẫn mới mẻ?",
      "questionEn": "Lately, what makes you feel like we're still new?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Việc gì nên thống nhất trước khi ở chung?",
      "questionEn": "What should be agreed upon before living together?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Tụi mình nên giữ khoảng riêng bằng cách nào?",
      "questionEn": "How should we keep private space?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có giai đoạn nào tụi mình vượt qua tốt hơn cậu tưởng?",
      "questionEn": "Are there any stages we overcame better than you thought?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một lần vượt qua khó khăn nào cậu nhớ nhất?",
      "questionEn": "What difficulty do you remember the most when you overcome it?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc tình yêu quen thuộc, điều gì giữ mọi thứ ấm?",
      "questionEn": "When love is familiar, what keeps things warm?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một kế hoạch nào bị hoãn quá lâu rồi?",
      "questionEn": "Has a plan been postponed for too long?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi một người không muốn nói, người kia nên làm gì?",
      "questionEn": "When one person doesn't want to talk, what should the other person do?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Người ngoài hay hiểu sai điều gì về tụi mình?",
      "questionEn": "What do outsiders often misunderstand about us?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu thấy tiết kiệm mua nhà hay tiết kiệm đi du lịch hợp với hai đứa hơn?",
      "questionEn": "Do you think saving to buy a house or saving to travel is more suitable for you two?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì hai đứa cứ trì hoãn mãi không?",
      "questionEn": "Is there anything you two keep putting off?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nếu sống chung, mình nên xử lý khách đến nhà thế nào?",
      "questionEn": "If we live together, how should we handle guests coming to our house?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi đi cùng bạn bè lâu năm, mình nên giữ ranh giới nào?",
      "questionEn": "When traveling with long-time friends, what boundaries should I keep?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy tụi mình giỏi nhất khi cùng xử lý việc gì?",
      "questionEn": "What do you think we're best at doing together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi yêu lâu, điều gì dễ bị xem là hiển nhiên?",
      "questionEn": "When in love for a long time, what is easy to take for granted?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tụi mình nên làm gì để bớt quen quá hóa lơ là?",
      "questionEn": "What should we do to avoid becoming too familiar and neglectful?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Một kỷ niệm nào làm cậu muốn đi tiếp cùng tớ?",
      "questionEn": "What memory makes you want to continue walking with me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy giữ tài khoản riêng hay có thêm tài khoản chung hợp với hai đứa hơn?",
      "questionEn": "Do you think keeping separate accounts or having a joint account is more suitable for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích nhà có nhiều cây, nhiều ánh sáng hay ít đồ?",
      "questionEn": "Do you like a house with lots of plants, lots of light or few things?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi gia đình hai bên khác nhau, mình nên xử lý ra sao?",
      "questionEn": "When our families are different, how should we handle them?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình còn làm nhau bất ngờ ở điểm nào?",
      "questionEn": "Lately, where have we surprised each other?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có cách nào để cãi nhau mà vẫn tôn trọng nhau không?",
      "questionEn": "Is there a way to argue while still respecting each other?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, cậu muốn tụi mình học lại cách hẹn hò không?",
      "questionEn": "These days, do you want us to relearn how to date?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một thay đổi nào của cậu tớ nên theo kịp hơn?",
      "questionEn": "What is one change of yours that I should keep up with more?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi có bất đồng lớn, điều gì giúp cậu bình tĩnh hơn?",
      "questionEn": "When there is a big disagreement, what helps you calm down?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một góc nhà nào cậu muốn tự tay chuẩn bị?",
      "questionEn": "Which corner of the house do you want to prepare yourself?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một mục tiêu chung nào đáng bắt đầu trong năm nay?",
      "questionEn": "What's a common goal worth starting this year?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì tụi mình từng cãi nhưng giờ thấy buồn cười không?",
      "questionEn": "Is there anything we used to argue about but now find funny?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Tụi mình nên nói về chi tiêu chung lúc nào?",
      "questionEn": "When should we talk about shared expenses?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Sau nhiều năm, kỷ niệm nào vẫn làm cậu mỉm cười?",
      "questionEn": "After many years, what memories still make you smile?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc cuộc sống bận rộn, mình giữ kết nối bằng việc gì?",
      "questionEn": "When life is busy, what do we do to stay connected?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một việc nhỏ nào giúp tụi mình giữ lãng mạn?",
      "questionEn": "What's one small thing that helps us keep the romance alive?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi một người mệt dài ngày, người kia nên làm gì?",
      "questionEn": "When one person is tired for a long time, what should the other person do?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Nếu hai bên nhà có ý kiến khác nhau, mình nên ưu tiên điều gì?",
      "questionEn": "If both families have different opinions, what should I prioritize?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Dạo này, tụi mình có đang ít nói chuyện thật hơn không?",
      "questionEn": "Are we talking less and less these days?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Một chuyến đi cũ nào cho thấy tụi mình hợp nhau?",
      "questionEn": "What old trip shows that we are compatible?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Mình đã cùng nhau vượt qua chuyện nào đáng nhớ nhất?",
      "questionEn": "What's the most memorable thing we've gone through together?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy nuôi thú cưng hay chưa nuôi vội hợp với hai đứa hơn?",
      "questionEn": "Do you think having a pet or not having one is more suitable for the two of you?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có thói quen nào nên bỏ trước khi sống chung không?",
      "questionEn": "Are there any habits that should be broken before living together?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Có thói quen nào nếu sống chung sẽ dễ gây mệt không?",
      "questionEn": "Are there any habits that, if we live together, will easily cause fatigue?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Một chuyến đi nào có thể giúp tụi mình gần hơn?",
      "questionEn": "What trip can help us get closer?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi cả hai đều bận, mình nên giữ kết nối bằng việc gì?",
      "questionEn": "When we're both busy, what should we do to stay connected?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tụi mình nên bảo vệ thời gian riêng cho nhau ra sao?",
      "questionEn": "How should we protect each other's private time?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có ngày nào cậu muốn cảm ơn hai đứa ngày xưa không?",
      "questionEn": "Is there a day when you want to thank the two of you in the past?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Khi nói chuyện cưới xin, cậu muốn bắt đầu từ đâu?",
      "questionEn": "When talking about marriage, where do you want to start?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy nghỉ dưỡng xa hay ở nhà nghỉ thật kỹ hợp với hai đứa hơn?",
      "questionEn": "Do you think vacationing far away or staying at a motel is more suitable for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi một người muốn đổi hướng công việc, người kia nên hỗ trợ sao?",
      "questionEn": "When one person wants to change career direction, should the other person support?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Một lời hứa nào tụi mình cần giữ thực tế hơn?",
      "questionEn": "What's a promise we need to keep more realistic?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thích một buổi hẹn quen thuộc hay một trải nghiệm lạ?",
      "questionEn": "Do you prefer a familiar date or a strange experience?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, việc gì làm cậu thấy tớ đang đồng hành?",
      "questionEn": "Lately, what makes you feel like I'm accompanying you?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu gặp lại phiên bản lúc mới yêu, cậu muốn nói gì?",
      "questionEn": "If you met the version of yourself when you first fell in love, what would you say?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tụi mình nên xử lý khác biệt tính cách thế nào?",
      "questionEn": "How should we handle personality differences?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Dạo này, tụi mình cần nói rõ hơn về thời gian riêng nào?",
      "questionEn": "These days, do we need to talk more clearly about private time?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người cần yên tĩnh, người kia nên làm gì?",
      "questionEn": "When one person needs quiet, what should the other do?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Khi chăm sóc ba mẹ, cậu cần tớ hỗ trợ việc gì?",
      "questionEn": "When taking care of your parents, what do you need my help with?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi tình cảm bình lặng, điều gì làm cậu vẫn yên tâm?",
      "questionEn": "When your emotions are calm, what makes you feel secure?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một điều cậu biết ơn sau thời gian dài bên nhau là gì?",
      "questionEn": "What is one thing you are grateful for after spending so much time together?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Tụi mình nên nói với hai bên nhà bằng cách nào?",
      "questionEn": "How should we tell both sides of the house?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có khoản chi nào mình nên bàn trước cho đỡ căng không?",
      "questionEn": "Are there any expenses I should discuss in advance to avoid stress?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc nhỏ nào chứng minh tụi mình đã hiểu nhau hơn trước?",
      "questionEn": "What's one small thing that proves we understand each other better than before?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi cậu cần không gian riêng, tớ nên làm gì?",
      "questionEn": "When you need private space, what should I do?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Một việc trong nhà tương lai cậu không muốn gánh một mình là gì?",
      "questionEn": "What is one thing in the future that you don't want to handle alone?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình còn tò mò về nhau ở điểm nào?",
      "questionEn": "Lately, what are we still curious about each other?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Có chuyện gì về tiền bạc mình cứ né vì ngại không?",
      "questionEn": "Is there anything about money that I keep avoiding because I'm embarrassed?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi tình yêu không còn quá hồi hộp, điều gì vẫn đáng quý?",
      "questionEn": "When love is no longer so thrilling, what is still precious?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu thấy chia việc nhà theo lịch hay chia theo việc ai tiện làm hợp với hai đứa hơn?",
      "questionEn": "Do you think dividing housework according to schedule or according to who is more convenient to do is more suitable for both of you?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Một lời hứa cũ nào mình nên xem lại cho thực tế hơn?",
      "questionEn": "What old promise should I revisit to make it more realistic?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Món ăn nào có thể thành món quen của hai đứa?",
      "questionEn": "What dish can become a familiar dish for the two of you?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nếu nói về con cái, điều gì cậu muốn thống nhất trước?",
      "questionEn": "If talking about children, what do you want to agree on first?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Có điều gì từ gia đình hai bên mình cần chuẩn bị trước không?",
      "questionEn": "Is there anything from both families that I need to prepare in advance?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Tụi mình nên giữ ngày hẹn riêng ra sao?",
      "questionEn": "How should we keep our date separate?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Một món ăn nào gắn với nhiều kỷ niệm của tụi mình?",
      "questionEn": "What is a dish that is associated with many of our memories?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Lúc một người xuống tinh thần dài ngày, người kia nên làm gì trước?",
      "questionEn": "When one person is depressed for a long time, what should the other person do first?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu thấy tặng quà kỷ niệm hay cùng làm một trải nghiệm hợp với hai đứa hơn?",
      "questionEn": "Do you think giving an anniversary gift or doing an experience together is more suitable for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi ai đó trong nhà phản đối, mình nên xử lý thế nào?",
      "questionEn": "When someone in the house objects, how should we handle it?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu sợ nhất điều gì khi nghĩ đến làm cha mẹ?",
      "questionEn": "What do you fear most when thinking about becoming a parent?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, tụi mình nên bớt quen tay ở thói quen nào?",
      "questionEn": "Lately, what habits should we be less familiar with?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Một ngày kỷ niệm nào mình tổ chức rất đơn giản mà vẫn vui?",
      "questionEn": "What's an anniversary that I celebrated very simply but still had fun?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một giai đoạn khó nào đã dạy tụi mình điều quan trọng?",
      "questionEn": "What difficult period taught us something important?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Tụi mình nên tiết kiệm cho việc gì trước tiên?",
      "questionEn": "What should we save for first?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có điều gì về nơi ở tương lai cậu muốn nói kỹ hơn không?",
      "questionEn": "Is there anything about your future residence you'd like to talk about in more detail?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu một người ốm, người kia nên chăm thế nào?",
      "questionEn": "If one person is sick, how should the other person take care of them?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu mong nhà nhỏ của mình có không khí thế nào?",
      "questionEn": "What kind of atmosphere do you hope your small house has?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nếu tính chuyện cưới, điều gì cậu muốn rõ trước?",
      "questionEn": "If you're thinking about getting married, what do you want to know first?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Cậu có điều gì cần được hỏi trước trong sự gần gũi không?",
      "questionEn": "Do you have anything that needs to be asked first in intimacy?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Một lời hứa nào hai đứa nên giữ thật lâu?",
      "questionEn": "What's a promise the two of you should keep for a long time?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Dạo này, sự thân mật nào làm cậu thấy gần gũi nhất?",
      "questionEn": "Lately, which intimacy makes you feel closest?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi có quyết định lớn, mình nên nghe nhau theo thứ tự nào?",
      "questionEn": "When we have a big decision, in what order should we listen to each other?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi yêu lâu, cậu cần được khen về điều gì hơn?",
      "questionEn": "When in love for a long time, what do you need to be complimented on more?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Một niềm vui riêng nào của cậu tớ cần tôn trọng hơn?",
      "questionEn": "Which personal joy of yours should I respect more?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một quyết định lớn nào mình nên bàn thật kỹ?",
      "questionEn": "What's a big decision that I should discuss carefully?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Tụi mình nên nghỉ ngơi cùng nhau như thế nào?",
      "questionEn": "How should we rest together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu có một nghi thức nhỏ mỗi ngày, cậu chọn gì?",
      "questionEn": "If you had a small daily ritual, what would you choose?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu thấy nói hết chuyện khó hay chọn đúng thời điểm để nói hợp với hai đứa hơn?",
      "questionEn": "Do you find it difficult to say everything, or is choosing the right time to say it more suitable for both of you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào cậu thấy tụi mình giống bạn thân hơn người yêu không?",
      "questionEn": "Have there ever been times when you felt like we were more like best friends than lovers?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì làm cậu thấy mình vẫn được theo đuổi?",
      "questionEn": "Lately, what makes you feel like you're still being pursued?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Một thay đổi nào trong cách cãi nhau làm cậu thấy nhẹ hơn?",
      "questionEn": "What is one change in the way you argue that makes you feel better?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi tớ làm cậu thất vọng, cậu muốn tớ sửa ra sao?",
      "questionEn": "When I disappoint you, how do you want me to fix it?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Một thói quen giao tiếp nào nên thay đổi từ bây giờ?",
      "questionEn": "What is one communication habit that should change from now on?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì làm cậu thấy tụi mình cần chậm lại?",
      "questionEn": "Lately, what makes you feel like we need to slow down?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Có khoản tiết kiệm nào nên đặt tên rõ ràng hơn không?",
      "questionEn": "Are there any savings that should be more clearly named?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu thấy cùng lập kế hoạch nghỉ hưu hay tập trung vài năm tới hợp với hai đứa hơn?",
      "questionEn": "Do you think planning for retirement together or focusing on the next few years is better for you two?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi hai đứa quá quen nhau, điều gì dễ bị bỏ qua nhất?",
      "questionEn": "When two people are so familiar with each other, what is the easiest thing to overlook?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Có ký ức nào khiến cậu tin tụi mình hợp nhau không?",
      "questionEn": "Are there any memories that make you believe we're compatible?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Cậu sợ nhất áp lực nào khi nhắc đến cưới hỏi?",
      "questionEn": "What pressure are you most afraid of when it comes to marriage?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Một câu chuyện cũ nào cậu muốn kể lại theo góc nhìn mới?",
      "questionEn": "What old story do you want to tell from a new perspective?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Tụi mình nên chia sẻ áp lực tài chính ở mức nào?",
      "questionEn": "How much financial pressure should we share?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi tối ở nhà thế nào làm cậu thấy đủ vui?",
      "questionEn": "How does an evening at home make you feel happy?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có điều gì về việc cưới xin làm cậu muốn đơn giản hơn không?",
      "questionEn": "Is there anything about getting married that makes you want it simpler?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi công việc đổi hướng, cậu cần tớ bình tĩnh ra sao?",
      "questionEn": "When things change direction, how calm do you need me to be?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Khi tương lai chưa rõ, điều gì giúp cậu bớt lo?",
      "questionEn": "When the future is unclear, what helps you worry less?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Lúc người thân góp ý, tụi mình nên thống nhất phản ứng ra sao?",
      "questionEn": "When relatives give feedback, how should we agree on how to react?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thích sự lãng mạn bất ngờ hay đều đặn?",
      "questionEn": "Do you like sudden or regular romance?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Tụi mình nên học cách xin lỗi khác đi ở điểm nào?",
      "questionEn": "Where should we learn to apologize differently?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình nên dành thời gian cho sở thích chung nào?",
      "questionEn": "These days, what common interests should we spend time on?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một việc nhỏ nào của tớ làm cậu thấy mình được trân trọng?",
      "questionEn": "What small thing from me makes you feel appreciated?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu tớ muốn đổi hướng sự nghiệp, cậu muốn biết điều gì?",
      "questionEn": "If I wanted to change career direction, what would you like to know?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một nỗi lo dài hạn nào cậu muốn chia nhỏ ra để nói?",
      "questionEn": "What's a long-term worry you'd like to break down and talk about?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Dạo này, tụi mình có đang cần nói thật hơn không?",
      "questionEn": "Do we need to be more truthful these days?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Có thói quen chăm nhau nào nên giữ dù sau này bận hơn không?",
      "questionEn": "Are there any habits of taking care of each other that we should keep even if we get busier in the future?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Khi kế hoạch tương lai thay đổi, điều gì giúp cậu bớt hoang mang?",
      "questionEn": "When your future plans change, what helps you feel less confused?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Cậu thấy ưu tiên gia đình nhỏ hay cân bằng hai bên nhà hợp với hai đứa hơn?",
      "questionEn": "Do you think prioritizing a small family or balancing both sides of the house is more suitable for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Sau thời gian bên nhau, cậu thấy mình hiểu nhau hơn ở điểm nào?",
      "questionEn": "After spending time together, what do you think we understand each other better?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Khi bàn chuyện sống chung, cậu muốn nghe tớ nói gì?",
      "questionEn": "When talking about living together, what do you want to hear me say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có điều gì chưa muốn vội không?",
      "questionEn": "Is there anything you don't want to hurry?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Có dịp lễ nào của nhà cậu tớ nên nhớ không?",
      "questionEn": "Is there any holiday in your family that I should remember?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một truyền thống nhỏ nào tụi mình nên tạo cho riêng mình?",
      "questionEn": "What's a small tradition we should create for ourselves?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Tụi mình nên chăm sóc sức khỏe cùng nhau ra sao?",
      "questionEn": "How should we take care of our health together?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một lần tụi mình chọn nhau dù rất mệt là khi nào?",
      "questionEn": "When was the one time we chose each other even though we were tired?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có điều gì về bạn bè hai bên mình nên nói rõ trước không?",
      "questionEn": "Is there anything about our friends that we should clarify first?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Có ước mơ nào của cậu cần hai đứa cùng tính không?",
      "questionEn": "Is there any dream of yours that requires both of you to be of the same character?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình còn đủ tò mò để hỏi nhau chuyện mới không?",
      "questionEn": "These days, are we still curious enough to ask each other new things?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc thực tế nào cần giải quyết trước khi nghĩ xa hơn?",
      "questionEn": "What is one practical thing that needs to be resolved before thinking further?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một trải nghiệm nào cậu muốn thử trước khi quá bận?",
      "questionEn": "What's one experience you want to try before you get too busy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người thay đổi, người kia nên đón nhận thế nào?",
      "questionEn": "When one person changes, how should the other person receive it?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì ở nhịp sống hiện tại làm cậu muốn điều chỉnh không?",
      "questionEn": "Is there anything about the current pace of life that makes you want to adjust?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi một người cần ở một mình, người kia nên yên tâm bằng cách nào?",
      "questionEn": "When one person needs to be alone, how should the other feel secure?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một điều từng khó nói nhưng giờ cậu nói dễ hơn là gì?",
      "questionEn": "What is something that used to be difficult to say but is easier for you to say now?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Tụi mình nên giữ sự riêng tư trước người ngoài ra sao?",
      "questionEn": "How should we maintain privacy from outsiders?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có muốn giữ một ngày riêng cho hai đứa trong dịp lễ không?",
      "questionEn": "Do you want to keep a separate day for the two of you during the holidays?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một điều cậu từng nghĩ khó chấp nhận nhưng giờ thấy ổn hơn là gì?",
      "questionEn": "What is one thing you used to think was hard to accept but now feel better about?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Khi một người muốn đi xa vì công việc, mình nên tính gì trước?",
      "questionEn": "When a person wants to go away for work, what should he think about first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có quyết định nào tụi mình nên đặt hạn chót để bàn không?",
      "questionEn": "Are there any decisions we should set a deadline to discuss?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Dạo này, tụi mình cần một chuyến đi hay một buổi nghỉ thật sự?",
      "questionEn": "These days, do we need a trip or a real vacation?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Một thói quen tài chính nào nên sửa từ bây giờ?",
      "questionEn": "What is one financial habit that should be corrected from now on?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu lo, tớ nên hỏi gì để không làm cậu áp lực?",
      "questionEn": "When you're worried, what should I ask so as not to pressure you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì trong cách yêu lâu làm cậu thấy trưởng thành hơn không?",
      "questionEn": "Is there anything about being in love for a long time that makes you feel more mature?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi mối quan hệ bình lặng, mình nên tạo niềm vui nhỏ nào?",
      "questionEn": "When the relationship is calm, what little joy should I create?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một khác biệt nào của hai đứa hóa ra lại bổ sung cho nhau?",
      "questionEn": "What is one difference between the two that turns out to complement each other?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu thấy lên kế hoạch 5 năm hay đi từng bước một hợp với hai đứa hơn?",
      "questionEn": "Do you think it's better for you two to have a 5-year plan or to go step by step?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có chuyện cũ nào mình nên khép lại hẳn để đi tiếp không?",
      "questionEn": "Is there any old story that I should completely close and move on?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, điều gì làm cậu thấy tụi mình đang đi đúng hướng?",
      "questionEn": "Lately, what makes you feel like we're on the right track?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một việc nhà tương lai nào mình nên tập chia từ bây giờ?",
      "questionEn": "What future housework should I learn to divide from now on?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có mong muốn cá nhân nào cậu sợ sẽ bị bỏ quên khi yêu lâu không?",
      "questionEn": "Are there any personal wishes that you fear will be forgotten in a long-term relationship?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Khi bàn chuyện con cái, mình nên bắt đầu từ giá trị nào?",
      "questionEn": "When discussing children, what values ​​should we start with?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu sợ nhất điều gì khi không ở gần nhau?",
      "questionEn": "What are you most afraid of when you're not together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một khoảnh khắc nào khiến cậu nghĩ mình có thể đi rất xa?",
      "questionEn": "What was one moment that made you think you could go very far?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Trong ba năm tới, cậu muốn tụi mình ưu tiên điều gì?",
      "questionEn": "In the next three years, what do you want us to prioritize?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người thất bại, người kia nên phản ứng thế nào?",
      "questionEn": "When one person fails, how should the other person react?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Bạn bè riêng của mỗi người nên được tôn trọng ra sao?",
      "questionEn": "How should each person's personal friends be respected?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì mình cần bớt chứng minh với người ngoài không?",
      "questionEn": "Is there anything I need to prove less to outsiders?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu một người chi quá tay, mình nên nhắc ra sao?",
      "questionEn": "If someone spends too much, how should I warn them?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi xa nhau, lịch gọi điện thế nào là vừa?",
      "questionEn": "When we are apart, what is the appropriate calling schedule?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, tụi mình nên làm mới cuộc hẹn bằng cách nào đơn giản?",
      "questionEn": "These days, what simple way should we renew our appointment?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một kỹ năng sống nào hai đứa nên học trước khi ở chung?",
      "questionEn": "What life skill should the two of you learn before living together?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Có giới hạn nào trong chuyện gia đình hai bên mình cần bảo vệ không?",
      "questionEn": "Is there any limit to how both families need to be protected?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cả hai đều chán, việc gì giúp tụi mình không đổ lỗi cho nhau?",
      "questionEn": "When we're both bored, what helps us not blame each other?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Mình nên bảo vệ nhau trước những câu hỏi khó như thế nào?",
      "questionEn": "How should we protect each other from difficult questions?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ biết khoản chi nào là ưu tiên của cậu?",
      "questionEn": "You want me to know which expenses are your priorities?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu muốn tớ gửi hình, gọi video hay nhắn ngắn?",
      "questionEn": "Do you want me to send a picture, video call or short message?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chọn đổi thành phố sống hay ở lại nơi quen thuộc?",
      "questionEn": "Should I choose to change cities or stay in a familiar place?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên bàn chuyện tiền chung ra sao cho dễ chịu?",
      "questionEn": "How should we discuss money together comfortably?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lãng mạn với cậu bây giờ nằm ở việc nhỏ nào?",
      "questionEn": "Romance for you now lies in the small things?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình có nguyên tắc nào về mạng xã hội?",
      "questionEn": "What rules do you want us to have about social networks?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn sống gần gia đình đến mức nào?",
      "questionEn": "How close to family do you want to live?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Mình nên xử lý quà cáp cho gia đình hai bên thế nào?",
      "questionEn": "How should I handle gifts for both families?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chuẩn bị gì nếu một người phải chuyển việc?",
      "questionEn": "What should I prepare if one has to change jobs?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy ở căn hộ nhỏ hay ở nhà rộng hơn nhưng xa hợp với hai đứa hơn?",
      "questionEn": "Do you think a small apartment or a larger house that's far away is better for the two of you?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có khoản chi nào mình cần nói trước với nhau không?",
      "questionEn": "Are there any expenses we need to discuss in advance?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy tình yêu vẫn mới?",
      "questionEn": "What makes you feel like love is still new?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi một người cảm thấy ghen, mình nên nói ra sao?",
      "questionEn": "When someone feels jealous, what should we say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu phải chuyển xa, điều gì cậu muốn bàn trước nhất?",
      "questionEn": "If you have to move away, what do you want to discuss first?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu có muốn có quỹ giúp đỡ gia đình không?",
      "questionEn": "Do you want a fund to help your family?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cậu muốn hai đứa có kế hoạch nghỉ phép chung không?",
      "questionEn": "Do you want the two of you to have a joint vacation plan?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Chăm sóc ba mẹ nên bắt đầu bằng việc thực tế nào?",
      "questionEn": "Taking care of parents should start with what practical things?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn quản lý tiền hẹn hò thế nào?",
      "questionEn": "How do you want to manage your dating money?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn có một buổi hẹn riêng mỗi tháng không?",
      "questionEn": "Do you want to have a private date every month?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì dễ khiến cậu bất an dù yêu lâu?",
      "questionEn": "What easily makes you insecure even though you've been in love for a long time?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên bàn chuyện thuê nhà hay mua nhà từ khi nào?",
      "questionEn": "When should I discuss renting or buying a house?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Giới hạn hỗ trợ người thân của hai đứa nên là gì?",
      "questionEn": "What should be the limit of support for relatives between the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một năm lý tưởng của hai đứa có những điểm mốc nào?",
      "questionEn": "What are the milestones in an ideal year for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Về lâu dài, cậu nghiêng về gặp bạn bè chung hay giữ bạn bè riêng?",
      "questionEn": "In the long run, are you more inclined to meet mutual friends or keep your own friends?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Khi một người muốn mua đồ lớn, người kia nên biết gì?",
      "questionEn": "When one person wants to make a big purchase, what should the other person know?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có kỷ niệm nào cậu muốn hai đứa làm lại?",
      "questionEn": "Is there any memory you want the two of you to recreate?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ làm gì để cậu không phải đoán?",
      "questionEn": "What do you want me to do so you don't have to guess?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn nhà chung ưu tiên bếp, phòng ngủ hay góc làm việc?",
      "questionEn": "Do you want a shared house to prioritize the kitchen, bedroom or work corner?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Mình nên nói trước ra sao nếu người thân mượn tiền?",
      "questionEn": "What should I say in advance if a relative borrows money?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu muốn già đi cùng tớ theo cách bình yên hay nhiều trải nghiệm?",
      "questionEn": "Do you want to grow old with me in a peaceful way or with many experiences?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chọn làm việc cùng phòng hay mỗi người có góc riêng?",
      "questionEn": "Should I choose to work in the same room or do we each have our own corner?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu có muốn tụi mình ghi lại chi tiêu chung không?",
      "questionEn": "Do you want us to record joint expenses?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một nơi cậu muốn quay lại cùng tớ là đâu?",
      "questionEn": "Where is the one place you want to return to with me?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Mình nên nói thật điều khó nói như thế nào?",
      "questionEn": "How should I tell the truth about something difficult to say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một món đồ đầu tiên cho nhà chung nên là gì?",
      "questionEn": "What should be the first item for a shared home?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn giữ minh bạch khoản vay như thế nào?",
      "questionEn": "How do you want to keep the loan transparent?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Mình nên nói về tuổi già bằng câu hỏi nào dễ chịu?",
      "questionEn": "What pleasant question should I use to talk about old age?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Cậu thấy giữ thói quen ôm mỗi ngày hay không ép nếu một người mệt hợp với hai đứa hơn?",
      "questionEn": "Do you think keeping the habit of hugging every day or not forcing it if one person is tired is more suitable for the two of you?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên xử lý nợ cũ như thế nào nếu có?",
      "questionEn": "How should I handle old debt, if any?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ngày lễ riêng của hai đứa nên có gì?",
      "questionEn": "What should a private holiday for the two of you have?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu muốn tớ nghe mà không vội góp ý không?",
      "questionEn": "Is there anything you want me to hear without commenting?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn cùng chọn chăn, ly hoặc bàn ăn không?",
      "questionEn": "Do you want to choose a blanket, a cup or a dining table together?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu mất việc một thời gian, mình nên chuẩn bị gì?",
      "questionEn": "If I lose my job for a while, what should I prepare?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn hai đứa chăm sóc nhau ra sao khi không còn trẻ?",
      "questionEn": "How do you want the two of you to take care of each other when you're no longer young?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu phải chọn, cậu muốn giải quyết mâu thuẫn trong ngày hay cho nhau thời gian nghỉ?",
      "questionEn": "If you had to choose, would you rather resolve the day's conflicts or give each other time off?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ rõ ràng điều gì về thu nhập?",
      "questionEn": "What do you want me to clarify about income?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Ngày kỷ niệm nên đơn giản hay có điểm nhấn?",
      "questionEn": "Should an anniversary be simple or have a highlight?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình nhắc nhau yêu nhẹ nhàng hơn bằng cách nào?",
      "questionEn": "How do you want us to remind each other to love more gently?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên giữ nhà sạch theo tiêu chuẩn nào?",
      "questionEn": "To what standard should I keep my house clean?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cậu muốn kế hoạch dự phòng của hai đứa gồm những gì?",
      "questionEn": "What do you want your backup plan to include?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy tình yêu lâu năm vẫn đáng mong?",
      "questionEn": "What makes you think long-term love is still desirable?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Về lâu dài, cậu nghiêng về lưu ảnh kỷ niệm hay viết nhật ký chung?",
      "questionEn": "In the long run, are you more inclined to save souvenir photos or write a joint diary?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Khi tiền bạc căng, cậu muốn mình nói chuyện ra sao?",
      "questionEn": "When money is tight, how do you want us to talk?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên tặng quà kỷ niệm theo cách nào?",
      "questionEn": "How should I give an anniversary gift?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên làm gì khi tình cảm bước vào giai đoạn bình lặng?",
      "questionEn": "What should I do when my feelings enter a calm period?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu khó chịu nhất với kiểu bừa bộn nào?",
      "questionEn": "What type of mess are you most uncomfortable with?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên bảo hiểm, tiết kiệm hay học thêm trước?",
      "questionEn": "Should I insure, save or learn more first?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên điều chỉnh điều gì ngay từ bây giờ?",
      "questionEn": "What should I adjust now?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mình nên chọn đi khám sức khỏe cùng nhau hay tự theo lịch cá nhân?",
      "questionEn": "Should I choose to go for a health check-up together or follow my own individual schedule?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên giữ tiền riêng của mỗi người thế nào?",
      "questionEn": "How should we keep each person's own money?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn lưu giữ hành trình yêu nhau bằng gì?",
      "questionEn": "How do you want to preserve your love journey?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tìm trải nghiệm mới nào cho hai đứa?",
      "questionEn": "What new experiences do you want to find for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn chia việc giặt đồ, rửa bát và dọn dẹp ra sao?",
      "questionEn": "How do you want to divide the laundry, dishes, and cleaning?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn chăm sóc sức khỏe tinh thần bằng cách nào?",
      "questionEn": "How do you want to take care of your mental health?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn giữ điều gì của hiện tại cho nhiều năm sau?",
      "questionEn": "What do you want to keep from now for many years to come?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy cùng học nấu ăn hay mỗi người phụ trách món mạnh hợp với hai đứa hơn?",
      "questionEn": "Do you think learning to cook together or each person being in charge of the dishes is more suitable for the two of you?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn có một quỹ cho trải nghiệm chung không?",
      "questionEn": "Do you want a fund for shared experiences?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Sau nhiều năm, điều gì ở tớ vẫn làm cậu thích?",
      "questionEn": "After many years, what is it about me that still makes you like it?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu có một tháng để đổi gió, cậu muốn làm gì?",
      "questionEn": "If you had a month to change things up, what would you like to do?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Mình nên làm gì nếu một người lười việc nhà hơn?",
      "questionEn": "What should I do if one person is more lazy about housework?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mình nên nhận ra dấu hiệu quá tải của nhau ra sao?",
      "questionEn": "How should we recognize each other's signs of overload?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình có một danh sách điều muốn làm cùng nhau không?",
      "questionEn": "Do you want us to have a list of things we want to do together?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Nếu phải chọn, cậu muốn dành tiền cho trải nghiệm hay dành tiền cho an toàn?",
      "questionEn": "If you had to choose, would you rather spend money on experience or money on safety?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Quỹ dự phòng của hai đứa nên dùng cho việc gì?",
      "questionEn": "What should our emergency fund be used for?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy cậu đã thay đổi thế nào từ khi yêu tớ?",
      "questionEn": "Do you see how you have changed since you fell in love with me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình đi học một lớp nào cùng nhau không?",
      "questionEn": "Do you want us to take a class together?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn có ngày tổng dọn nhà chung không?",
      "questionEn": "Do you want to have a general house cleaning day?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tớ nhắc nghỉ bằng câu nào để không khó chịu?",
      "questionEn": "What do you want me to say to remind you to rest so you don't get upset?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ góp mặt thế nào trong những quyết định lớn của cậu?",
      "questionEn": "How do you want me to be part of your big decisions?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Về lâu dài, cậu nghiêng về bàn việc lớn mỗi tháng hay bàn khi có vấn đề?",
      "questionEn": "In the long run, are you more inclined to discuss big things every month or when there are problems?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Nếu sống chung, cậu sợ nhất điều gì?",
      "questionEn": "If you live together, what are you most afraid of?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu thấy tớ trưởng thành hơn ở việc gì?",
      "questionEn": "What do you think I'm more mature about?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Một chuyến đi dài của hai đứa cần chuẩn bị gì?",
      "questionEn": "What do you need to prepare for a long trip?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi sống gần nhau, cậu sợ mất tự do ở điểm nào?",
      "questionEn": "When living close together, at what point are you afraid of losing your freedom?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi cậu ốm lâu ngày, tớ nên giúp việc gì nhất?",
      "questionEn": "When you're sick for a long time, what should I do best to help?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi một người thay đổi mục tiêu, mình nên nói với nhau ra sao?",
      "questionEn": "When one person changes their goals, how should we tell each other?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chọn giữ mật khẩu riêng hay chia sẻ khi cần?",
      "questionEn": "Should I choose to keep my password private or share it when needed?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi ở chung, chuyện bếp núc nên chia thế nào?",
      "questionEn": "When living together, how should cooking matters be divided?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Điều gì hai đứa từng vượt qua khiến cậu nhớ nhất?",
      "questionEn": "What do you remember the most that the two of you went through?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn thử sống ở nơi khác một thời gian không?",
      "questionEn": "Do you want to try living somewhere else for a while?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên giữ thời gian riêng hằng tuần ra sao?",
      "questionEn": "How should I keep personal time each week?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Nếu tớ ốm, cậu muốn tớ nói rõ nhu cầu nào?",
      "questionEn": "If I'm sick, what needs do you want me to clearly state?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn hai đứa giữ niềm vui nhỏ nào mỗi tuần?",
      "questionEn": "What little joy do you want the two of you to keep each week?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu thấy mua xe trước hay mua nhà trước hợp với hai đứa hơn?",
      "questionEn": "Do you think buying a car first or buying a house first is more suitable for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn nhà chung gọn đến mức nào?",
      "questionEn": "How compact do you want your house to be?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có hiểu lầm nào cũ mà giờ nghĩ lại thấy buồn cười không?",
      "questionEn": "Are there any old misunderstandings that you now think about and find funny?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy tương lai đáng mong chờ?",
      "questionEn": "What makes you find the future worth looking forward to?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có muốn có phòng hoặc góc riêng không?",
      "questionEn": "Do you want your own room or corner?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên có hộp thuốc hoặc đồ dự phòng ở nhà không?",
      "questionEn": "Should I have a medicine box or extra supplies at home?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên nhắc nhau về lòng biết ơn bằng cách nào?",
      "questionEn": "How should we remind each other of gratitude?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu phải chọn, cậu muốn làm việc xa một thời gian hay chỉ chọn gần nhau?",
      "questionEn": "If you had to choose, would you like to work far away for a while or just choose to be close together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chia việc nấu ăn ra sao?",
      "questionEn": "How should I divide the cooking?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Mình đã học được gì sau lần cãi nhau khó nhất?",
      "questionEn": "What did I learn from my hardest argument?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu muốn tớ hỏi điều gì thường xuyên hơn?",
      "questionEn": "What do you want me to ask more often?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu một người muốn đi chơi riêng, mình nên nói thế nào?",
      "questionEn": "If someone wants to go out alone, what should I say?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình tập thể dục cùng nhau ra sao?",
      "questionEn": "How do you want us to exercise together?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cậu muốn tớ hiểu điều gì về áp lực tương lai của cậu?",
      "questionEn": "What do you want me to understand about your future pressure?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Về lâu dài, cậu nghiêng về chăm con theo lịch hay linh hoạt theo sức của mỗi người?",
      "questionEn": "In the long run, do you prefer taking care of your children according to a schedule or being flexible according to each person's strengths?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn mỗi người có một góc riêng trong nhà không?",
      "questionEn": "Do you want each person to have their own corner in the house?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tụi mình bớt lặp lại lỗi nào?",
      "questionEn": "What mistakes do you want us to avoid repeating?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ bớt làm điều gì để mối quan hệ nhẹ hơn?",
      "questionEn": "What do you want me to do less to make the relationship easier?"
    },
    {
      "category": "niem_tin",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình tin nhau bằng nguyên tắc nào?",
      "questionEn": "What principles do you want us to trust each other with?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một thói quen xấu nào hai đứa nên giảm dần?",
      "questionEn": "What is a bad habit that the two of you should gradually reduce?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Nếu có một năm khó khăn, mình nên dựa vào nhau thế nào?",
      "questionEn": "If we have a difficult year, how should we rely on each other?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Mình nên nói chuyện gia đình định kỳ hay nói tự nhiên khi ăn?",
      "questionEn": "Should I talk to my family periodically or talk naturally while eating?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy một nơi giống nhà?",
      "questionEn": "What makes a place feel like home to you?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi tranh luận, cậu muốn tớ dừng ở đâu?",
      "questionEn": "When arguing, where do you want me to stop?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu một ngày tình cảm chùng xuống, mình nên bắt đầu lại thế nào?",
      "questionEn": "If one day my feelings sag, how should I start again?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy bị kiểm soát?",
      "questionEn": "What makes you feel controlled?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ góp ý về sức khỏe ở mức nào?",
      "questionEn": "What level of health advice do you want me to give you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tụi mình bắt đầu lại từ điều gì khi thấy xa nhau?",
      "questionEn": "What do you want us to start over when we feel far apart?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy chọn nơi sống yên tĩnh hay chọn nơi nhiều tiện ích hợp với hai đứa hơn?",
      "questionEn": "Do you think choosing a quiet place to live or choosing a place with many amenities is more suitable for the two of you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu chuyển chỗ ở, cậu cần điều kiện gì để thoải mái?",
      "questionEn": "If you move, what conditions do you need to be comfortable?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có chủ đề nào mình nên nói kỹ hơn không?",
      "questionEn": "Are there any topics I should talk about in more detail?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cậu muốn hai đứa giữ điều gì dù sau này bận rộn?",
      "questionEn": "What do you want the two of you to keep even though you're busy in the future?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy mình được tôn trọng?",
      "questionEn": "What makes you feel respected?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên giữ bữa ăn chung vì sức khỏe hay vì kết nối?",
      "questionEn": "Should I keep meals together for health or connection?"
    }
  ],
  "da_cuoi": [
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Tiền điện nước tháng này có khiến cậu áp lực không?",
      "questionEn": "Is this month's electricity and water bills putting you under pressure?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Việc giặt đồ nào nhà mình cứ để dồn?",
      "questionEn": "Which laundry should we leave behind at home?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Dạo này, việc nhà nào làm cậu mệt nhất?",
      "questionEn": "Lately, which housework makes you the most tired?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Bữa sáng vội vàng nào vẫn làm cậu vui?",
      "questionEn": "Which quick breakfast still makes you happy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu cần thời gian một mình vào lúc nào?",
      "questionEn": "When do you need time alone?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nhà mình nên làm gì khi cả hai đều căng vì tiền?",
      "questionEn": "What should my family do when both of us are stressed about money?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Có thói quen nào của nhà cậu mình nên học theo không?",
      "questionEn": "Is there any family habit I should follow?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Từ ngày cưới nhau, điều gì làm cậu biết ơn nhất?",
      "questionEn": "Since the day you got married, what are you most grateful for?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Tủ lạnh nhà mình đang thiếu món gì?",
      "questionEn": "What's missing in my refrigerator?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có góc nào trong nhà cứ làm cậu khó chịu không?",
      "questionEn": "Is there a corner in the house that keeps making you uncomfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tháng này, mình nên thử điều gì mới cùng nhau?",
      "questionEn": "This month, what new thing should we try together?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có việc nhà nào cậu thấy mình đang để cậu gánh nhiều quá không?",
      "questionEn": "Are there any household chores that you feel are letting you take on too much?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Bữa cơm nào gần đây làm cậu thấy nhà mình ấm hơn?",
      "questionEn": "Which meal recently made you feel warmer in your home?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chia vai khi con ốm hoặc cần học bài ra sao?",
      "questionEn": "How should our family divide roles when our child is sick or needs to study?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Tối nào mình nên mặc kệ việc nhà để nghỉ thật sự?",
      "questionEn": "Which night should I ignore housework and truly rest?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Lúc đi chợ, mình thường quên mua gì?",
      "questionEn": "When I go to the market, I often forget what to buy?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Từ khi sống chung, cậu hiểu thêm gì về tớ?",
      "questionEn": "Since living together, what have you learned about me?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có việc gì nhà mình nên tự quyết, không hỏi quá nhiều người?",
      "questionEn": "Is there anything our family should decide on their own, without asking too many people?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi bạn bè rủ đi riêng, mình nên báo với nhau thế nào?",
      "questionEn": "When friends invite us to go out separately, how should we inform each other?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Buổi sáng nào khiến cậu thấy nhà mình dễ chịu nhất?",
      "questionEn": "Which morning makes you feel the most comfortable in your home?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi đang cáu, cậu muốn tớ tránh làm gì?",
      "questionEn": "When you're angry, what do you want me to avoid doing?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Cậu còn ước mơ nào muốn theo đuổi sau cưới không?",
      "questionEn": "Do you still have any dreams you want to pursue after marriage?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì trong nhà làm cậu thấy vui?",
      "questionEn": "Lately, what makes you happy at home?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình nên giữ một buổi tối riêng ra sao?",
      "questionEn": "How should my husband and I keep a private evening?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một tối cả hai cùng mệt nên được xử lý thế nào?",
      "questionEn": "How should we handle it one night when both of us are tired?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có món nào hai vợ chồng nên nấu lần đầu không?",
      "questionEn": "Are there any dishes that the couple should cook for the first time?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Sau cưới, cậu thấy tình yêu của mình thực tế hơn ở điểm nào?",
      "questionEn": "After getting married, in what ways do you find your love more realistic?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lần nào hai đứa vụng về nhưng rất vui không?",
      "questionEn": "Have there ever been times when you two were clumsy but had fun?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một kỷ niệm nào của hai vợ chồng cậu muốn làm lại?",
      "questionEn": "What is a memory of the couple that you would like to recreate?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình có đang ăn uống quá qua loa không?",
      "questionEn": "Is your family eating too much?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Dạo này, giấc ngủ của vợ chồng mình cần chỉnh gì?",
      "questionEn": "Lately, what do we need to adjust to our sleep?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, cậu muốn mình phụ việc nào chủ động hơn?",
      "questionEn": "These days, what task do you want me to be more proactive about?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Có chuyện gì với hai bên gia đình làm cậu khó xử không?",
      "questionEn": "Is there anything with both families that makes you feel uncomfortable?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc nào mình cứ hứa làm rồi để đó không?",
      "questionEn": "Is there anything I keep promising to do and then leave it at that?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi ăn cơm, cậu muốn để điện thoại xa bàn không?",
      "questionEn": "When eating, do you want to keep your phone away from the table?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc nhỏ nào làm cậu thấy mình vẫn được yêu?",
      "questionEn": "What's one small thing that makes you feel like you're still loved?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Bữa cơm nào làm cậu thấy nhà mình giống một đội?",
      "questionEn": "What meal makes you feel like your family is like a team?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi nhà bừa bộn, việc đầu tiên nên dọn là gì?",
      "questionEn": "When the house is messy, what is the first thing to clean?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi về nhà sau ngày dài, cậu cần điều gì nhất?",
      "questionEn": "When you come home after a long day, what do you need most?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi tớ quá tải, cậu muốn tớ nói ra sao?",
      "questionEn": "When I'm overloaded, what do you want me to say?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, giấc ngủ của cậu có đang bị ảnh hưởng không?",
      "questionEn": "Has your sleep been affected lately?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình nên giữ không gian riêng thế nào?",
      "questionEn": "How should my husband and I keep private space?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có khoản chi nào mình cần bàn lại cho rõ hơn không?",
      "questionEn": "Are there any expenses I need to discuss more clearly?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Buổi sáng nào nhà mình dễ bị vội nhất?",
      "questionEn": "Which morning is my family most likely to be rushed?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Một khoản mua nhỏ nào đang làm tiền tháng nặng hơn?",
      "questionEn": "What small purchase is making your monthly bill heavier?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có lúc nào cậu muốn cả nhà im lặng một chút không?",
      "questionEn": "Are there times when you want the whole family to be quiet for a bit?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có nơi nào cậu muốn quay lại cùng tớ không?",
      "questionEn": "Is there any place you want to go back to with me?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có câu nào tớ hay nói làm cậu khó chịu không?",
      "questionEn": "Is there anything I often say that annoys you?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Từ khi cưới, cậu thấy mình thay đổi ở điểm nào?",
      "questionEn": "Since getting married, in what ways do you feel you have changed?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu chưa có con, mình nên tận hưởng giai đoạn này thế nào?",
      "questionEn": "If I don't have children, how should I enjoy this stage?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, việc gì làm cậu thấy mình có người đồng hành?",
      "questionEn": "Lately, what makes you feel like you have a companion?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Lịch về thăm hai bên nhà có đang làm cậu mệt không?",
      "questionEn": "Is the schedule of visiting both sides of the house making you tired?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Từ ngày cưới, thói quen nào làm nhà mình ấm hơn?",
      "questionEn": "Since the wedding day, what habits make your home warmer?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, mình nên bớt nhận lời với ai?",
      "questionEn": "These days, who should I accept less?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Có hoạt động nào làm cậu thấy hai vợ chồng trẻ lại không?",
      "questionEn": "Are there any activities that make you feel like you and your husband are young again?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nếu chọn một câu cho năm nay của hai vợ chồng, cậu chọn câu gì?",
      "questionEn": "If you were to choose one sentence for this year as a couple, what would you choose?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên sắp xếp lại góc nào cho dễ sống hơn?",
      "questionEn": "Which corner should I rearrange in my house to make it easier to live in?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi có khách hoặc người thân tới, cậu cần mình hỗ trợ gì?",
      "questionEn": "When guests or relatives come, what support do you need from me?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một ngày không kế hoạch của vợ chồng mình nên ra sao?",
      "questionEn": "What should a day with no plans be like for my husband and me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, mình có đang quên hẹn hò với nhau không?",
      "questionEn": "Lately, are we forgetting to date each other?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu có áp lực gì về tiền mà chưa nói không?",
      "questionEn": "Do you have any pressure about money that you haven't mentioned?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Một việc trong nhà cậu muốn mình học làm cho đúng?",
      "questionEn": "What is one thing at home that you want me to learn to do correctly?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Nhà mình nên xử lý những ngày cả hai cùng mệt thế nào?",
      "questionEn": "How should our family handle days when both are tired?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Việc gì trong nhà cậu muốn mình tự để ý hơn?",
      "questionEn": "What do you want me to pay more attention to in the house?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một bữa ăn đơn giản nào làm cậu thấy đủ ấm?",
      "questionEn": "What simple meal makes you feel warm enough?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình cần một góc nghỉ ngơi riêng ở đâu?",
      "questionEn": "Where does my family need a private resting corner?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có ngày nào cậu thấy mình chỉ đang chạy việc không?",
      "questionEn": "Are there days when you find yourself just running errands?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có món ăn nào gắn với kỷ niệm của hai vợ chồng không?",
      "questionEn": "Is there any dish associated with the couple's memories?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có thói quen nào đang làm sức khỏe hai đứa tệ hơn không?",
      "questionEn": "Are there any habits that are making your health worse?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu muốn yên tĩnh, tớ nên làm gì?",
      "questionEn": "When you want quiet, what should I do?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tối nay, việc gì có thể để sang mai?",
      "questionEn": "Tonight, what can be put off until tomorrow?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Có thói quen nào của nhà tớ làm cậu chưa quen không?",
      "questionEn": "Is there any habit of my family that you are not used to?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Dạo này, cậu cần mình lắng nghe nhiều hơn ở chuyện gì?",
      "questionEn": "Lately, what do you need me to listen to more?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một thói quen trước khi ngủ nào nên giữ lại?",
      "questionEn": "What is one pre-sleep habit that should be kept?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nhà mình nên dành tiền cho trải nghiệm nào trước?",
      "questionEn": "Which experience should my family spend money on first?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Cậu thích được ôm lúc về nhà không?",
      "questionEn": "Do you like to be hugged when you get home?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có món nào nhà mình nên nấu thường xuyên hơn không?",
      "questionEn": "Are there any dishes we should cook more often?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Khi một người quên việc nhà, người kia nên nhắc ra sao?",
      "questionEn": "When one person forgets to do housework, how should the other person remind them?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi hai bên gia đình có ý kiến, mình nên thống nhất gì trước?",
      "questionEn": "When both families have opinions, what should we agree on first?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chuẩn bị gì cho những biến động bất ngờ?",
      "questionEn": "What should my home prepare for unexpected changes?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Dạo này, mình có còn hỏi nhau ăn gì thật lòng không?",
      "questionEn": "Lately, do we still honestly ask each other what to eat?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Cậu thấy tớ thay đổi tốt hơn ở điểm nào sau cưới?",
      "questionEn": "What do you think I changed for the better after getting married?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một thói quen sau cưới nào làm cậu thấy bình yên?",
      "questionEn": "What is one post-wedding habit that makes you feel peaceful?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Một ngày nghỉ không tiêu tiền của nhà mình sẽ ra sao?",
      "questionEn": "What would a day off without spending my family's money be like?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì cậu muốn thuê ngoài để đỡ mệt không?",
      "questionEn": "Is there anything you want to outsource to reduce fatigue?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Có việc gì cậu thấy mình đang ôm quá nhiều không?",
      "questionEn": "Is there anything you feel like you're hugging too much?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Tớ nên hỗ trợ cậu học hoặc làm điều mới thế nào?",
      "questionEn": "How should I support him in learning or doing new things?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Dạo này, điều gì làm cậu nhớ lại ngày mới cưới?",
      "questionEn": "Lately, what makes you remember your newlywed day?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình đang cần bớt đồ ở góc nào?",
      "questionEn": "In which corner of your house do you need to remove stuff?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Khi một bên gia đình cần hỗ trợ tiền, mình nên bàn ra sao?",
      "questionEn": "When one side of the family needs financial support, how should we discuss it?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi có người thân ghé bất ngờ, cậu cần mình phụ gì?",
      "questionEn": "When a relative comes by unexpectedly, what do you need me to help you with?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Một câu nói nào từ mình làm cậu nhẹ lòng hơn?",
      "questionEn": "Is there a word from me that makes you feel better?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi cãi nhau ở nhà, mình nên dừng lại lúc nào?",
      "questionEn": "When arguing at home, when should I stop?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có hoạt động nào khiến cậu thấy mình không chỉ là bạn cùng nhà?",
      "questionEn": "Are there any activities that make you feel like you're more than just a housemate?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một chuyện nhỏ nào trong bếp làm cậu hay bực?",
      "questionEn": "What little thing in the kitchen makes you angry?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình nên chia sẻ việc chăm sóc gia đình hai bên ra sao?",
      "questionEn": "How should my husband and I share the care of our families?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có khoản nào cậu thấy nên cắt bớt không?",
      "questionEn": "Is there anything you think should be cut?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu chưa muốn có con, mình nên nói với người ngoài thế nào?",
      "questionEn": "If I don't want to have children, how should I tell outsiders?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Phòng ngủ của mình nên thay đổi gì để dễ nghỉ hơn?",
      "questionEn": "What should I change in my bedroom to make it easier to rest?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Dạo này, nhà mình thiếu tiếng cười ở đâu?",
      "questionEn": "Lately, where is our family lacking laughter?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi về thăm nhà, cậu muốn tớ hỗ trợ việc gì?",
      "questionEn": "When you come home to visit, what do you want me to help you with?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc cùng làm nào giúp cậu thấy gần nhau hơn?",
      "questionEn": "What's one thing you do together that helps you feel closer to each other?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có hóa đơn nào mình nên theo dõi kỹ hơn không?",
      "questionEn": "Are there any bills I should monitor more closely?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Dạo này, vợ chồng mình nên cười với nhau nhiều hơn ở đâu?",
      "questionEn": "These days, where should we laugh together more?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên có dấu hiệu nào để biết một người cần nghỉ?",
      "questionEn": "What signs should my home have to know if someone needs a break?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì tớ làm âm thầm mà cậu muốn nhắc tới không?",
      "questionEn": "Is there anything I do secretly that you want to mention?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc chăm sóc sức khỏe nào mình hay bỏ qua?",
      "questionEn": "What health care do I often ignore?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Từ ngày cưới, chuyện gì làm cậu thấy mình trưởng thành hơn?",
      "questionEn": "Since your wedding day, what has made you feel more mature?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Có hôm nào cậu thấy mình thiếu một cái ôm không?",
      "questionEn": "Are there days when you feel like you're missing a hug?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên thống nhất giờ ngủ ra sao?",
      "questionEn": "How should our family agree on bedtime?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Việc nhà nào cậu muốn chia lại cho công bằng hơn?",
      "questionEn": "Which housework do you want to divide more equally?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, mình nên đi đâu chỉ để đổi gió?",
      "questionEn": "These days, where should I go just for a change of scenery?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có việc nào trong nhà làm cậu thấy không được lắng nghe không?",
      "questionEn": "Is there anything at home that makes you feel unheard?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khoản chi nào làm cậu thấy vui dù hơi tốn?",
      "questionEn": "What expense makes you happy even though it's a bit expensive?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Khi mua đồ cho nhà, mình nên hỏi nhau trước mức nào?",
      "questionEn": "When buying things for the house, how much should we ask each other in advance?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người kiệt sức, người kia nên làm gì ngay?",
      "questionEn": "When one person is exhausted, what should the other person do immediately?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một món đồ nào trong nhà nên sửa hoặc bỏ đi?",
      "questionEn": "What item in the house should be repaired or thrown away?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Kỷ niệm nào sau cưới cậu vẫn muốn nhắc lại?",
      "questionEn": "What post-marriage memories do you still want to recall?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Dịp lễ, cậu muốn nhà mình giữ nguyên tắc nào?",
      "questionEn": "During the holidays, what principles do you want your family to keep?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Một món đồ trong nhà gợi cho cậu kỷ niệm nào?",
      "questionEn": "What memory does an item in your house remind you of?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì về việc nuôi dạy con mình nên nói từ trải nghiệm thật không?",
      "questionEn": "Is there anything about raising children that should be said from real experience?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi cậu im lặng sau giờ làm, tớ nên hiểu thế nào?",
      "questionEn": "When you're quiet after work, what should I understand?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì làm cậu thấy yên tâm ở mình?",
      "questionEn": "Lately, what makes you feel secure about yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, mình có đang để việc nhỏ thành chuyện lớn không?",
      "questionEn": "Lately, am I letting small things become big things?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một buổi tối không dọn dẹp có làm cậu thấy nhẹ hơn không?",
      "questionEn": "Does an evening of not cleaning make you feel lighter?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nhà mình nên giữ tiền dự phòng cho chuyện gì trước?",
      "questionEn": "What should my family keep in reserve for first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu chưa có con, mình nên dùng thời gian này cho điều gì?",
      "questionEn": "If I don't have children, what should I use this time for?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một buổi tối yên bình của vợ chồng mình cần gì?",
      "questionEn": "What do you need for a peaceful evening as a couple?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Bài hát nào làm cậu nhớ thời mới yêu?",
      "questionEn": "Which song reminds you of when you first fell in love?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Khi con cái hoặc kế hoạch con cái gây áp lực, mình nên nói thế nào?",
      "questionEn": "When children or child plans cause pressure, what should I say?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Dạo này, mình cần xin lỗi nhau về điều gì không?",
      "questionEn": "Lately, do we need to apologize to each other for anything?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nhà mình nên giữ tiền riêng và tiền chung ra sao?",
      "questionEn": "How should my family keep separate and shared money?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi một người cần đi chơi riêng, người kia cần biết gì?",
      "questionEn": "When one person needs to go out alone, what does the other person need to know?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình có đang dành đủ thời gian cho nhau không?",
      "questionEn": "Are we spending enough time together?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình có đang để công việc chiếm quá nhiều chỗ không?",
      "questionEn": "Is my home letting work take up too much space?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Có việc nào của hai bên gia đình mình cần nói trước cho rõ không?",
      "questionEn": "Is there anything between both sides of our family that we need to clarify in advance?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một điều nhỏ nào cậu muốn mình làm đều đặn hơn?",
      "questionEn": "What's one small thing you wish you could do more regularly?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Dạo này, việc gì khiến cậu thấy nhà mình đáng yêu?",
      "questionEn": "Lately, what makes you think your house is lovely?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một món ăn nhà làm nào cậu nhớ nhất?",
      "questionEn": "Which home-made dish do you miss the most?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cả hai đều mệt, việc nào có thể để sau?",
      "questionEn": "When both of you are tired, what can be done later?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu mệt, tớ nên chăm sóc bằng việc gì?",
      "questionEn": "When you're tired, what should I do to take care of you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu cần yên tĩnh, mình nên nhận ra bằng cách nào?",
      "questionEn": "When you need quiet, how should I recognize it?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nếu có thêm thu nhập, mình nên dùng vào việc gì?",
      "questionEn": "If I have extra income, what should I use it for?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, cậu có cần mình bớt than phiền không?",
      "questionEn": "Lately, do you need me to complain less?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu một người thất nghiệp, người kia nên hỗ trợ thế nào?",
      "questionEn": "If one person is unemployed, how should the other person support them?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên tạo một nghi thức nhỏ vào cuối tuần không?",
      "questionEn": "Should our family create a small ritual on the weekend?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có lúc nào cậu muốn mình nghe mà đừng sửa lỗi không?",
      "questionEn": "Are there times when you want me to listen without correcting you?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Một chuyện sau cưới làm cậu thấy mình chín chắn hơn là gì?",
      "questionEn": "What is one thing that happened after your wedding that made you feel more mature?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi nhà có quá nhiều việc, mình nên chọn ba việc quan trọng nào?",
      "questionEn": "When there are too many things at home, what three important things should I choose?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có kỷ niệm nào sau cưới cậu muốn lưu giữ kỹ hơn không?",
      "questionEn": "Are there any post-marriage memories you want to preserve more carefully?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Nếu có con, mình nên làm gương khi cãi nhau thế nào?",
      "questionEn": "If I have children, how should I set an example when arguing?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, chúng mình có cần hẹn hò lại từ đầu không?",
      "questionEn": "These days, do we need to start dating again?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có việc gì cậu thấy mình đang chịu thay cả hai không?",
      "questionEn": "Is there anything you can see yourself doing for both of them?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Nhà mình nên bàn lại cách dùng tiền thưởng ra sao?",
      "questionEn": "Should our family discuss how to use the bonus?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Ranh giới tài chính với hai bên nhà nên rõ ở điểm nào?",
      "questionEn": "At what point should the financial boundary between the two sides of the house be clear?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một chuyến đi ngắn của nhà mình nên có gì?",
      "questionEn": "What should a short trip at home include?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Mình đã vượt qua chuyện nào đáng để ghi nhớ?",
      "questionEn": "What have I overcome that is worth remembering?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Sau cưới, điều gì làm cậu thấy tình yêu bớt màu mè hơn?",
      "questionEn": "After getting married, what makes you feel like love is less colorful?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ngày mưa ở nhà thế nào là đủ ấm với cậu?",
      "questionEn": "How is a rainy day at home warm enough for you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Dạo này, mình có đang để chuyện ngoài nhà ảnh hưởng quá nhiều không?",
      "questionEn": "Lately, am I letting things outside the home influence me too much?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Khi bố mẹ hai bên góp ý, mình cần bảo vệ nhau ở đâu?",
      "questionEn": "When parents on both sides give feedback, where do we need to protect each other?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khoản nào cậu thấy xứng đáng chi thêm?",
      "questionEn": "What do you think is worth spending more on?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Có thói quen nào khiến nhà mình vui hơn mà không tốn tiền không?",
      "questionEn": "Is there any habit that makes your home happier without spending money?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Góc nào trong nhà cần làm lại cho ấm hơn?",
      "questionEn": "Which corner of the house needs to be redone to make it warmer?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, việc đi ngủ cùng giờ có còn quan trọng với cậu không?",
      "questionEn": "Nowadays, is it still important to you to go to bed at the same time?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một điều nhỏ nào trong phòng ngủ cần thay đổi?",
      "questionEn": "What's one small thing in the bedroom that needs changing?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một lời cảm ơn nào cậu muốn nghe từ mình?",
      "questionEn": "What's one word of thanks you'd like to hear from me?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi mâu thuẫn kéo dài, mình nên nhờ ai hoặc làm gì?",
      "questionEn": "When conflicts persist, who should I ask or what should I do?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Món nào nên thành món quen của nhà mình?",
      "questionEn": "Which dish should become a familiar dish in our house?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên xử lý chuyện ăn ngoài quá nhiều thế nào?",
      "questionEn": "How should my family handle eating out too much?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình nên giữ góc riêng của mỗi người thế nào?",
      "questionEn": "How should my husband and I keep each other's privacy?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Có kỷ niệm sau cưới nào bị bỏ quên trong ảnh không?",
      "questionEn": "Are there any post-wedding memories left out in the photos?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Khi có người góp ý về hôn nhân của mình, mình nên nghe ra sao?",
      "questionEn": "When someone gives comments about my marriage, how should I listen?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nếu được làm lại một ngày sau cưới, cậu chọn ngày nào?",
      "questionEn": "If you could do it again the day after your wedding, which day would you choose?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cả hai đều cáu, ai nên là người tạm dừng trước?",
      "questionEn": "When both of you are angry, who should stop first?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một ngày chỉ ở nhà mà vẫn vui cần những gì?",
      "questionEn": "What does it take to just stay at home and still have fun?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, cậu mong mình chủ động chăm sóc bản thân hơn ở đâu?",
      "questionEn": "These days, where do you hope to proactively take care of yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc gì mình cần làm để nhà ít ồn hơn không?",
      "questionEn": "Is there anything I need to do to make the house less noisy?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khoản chi nào làm cậu tiếc nhất gần đây?",
      "questionEn": "What recent expense do you regret the most?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Dạo này, sự quan tâm nào trong hôn nhân bị thiếu đi?",
      "questionEn": "What attention in marriage is lacking these days?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Nhà mình nên nói về tuổi già bằng câu chuyện nào nhẹ nhất?",
      "questionEn": "Which story should my family talk about old age in the lightest way?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Một chuyến đi ngắn nào hợp với sức và tiền của mình?",
      "questionEn": "Which short trip is suitable for your energy and money?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có khoảnh khắc nào khiến cậu thấy mình đúng là một nhà không?",
      "questionEn": "Was there a moment that made you feel like you were truly a family?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi hai bên góp ý khác nhau, mình nên xử lý thế nào?",
      "questionEn": "When two sides give different opinions, how should I handle it?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có muốn mời bạn thân đến nhà ăn một bữa không?",
      "questionEn": "Do you want to invite your best friend to your house for a meal?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Một ngày bình thường nào làm cậu thấy hôn nhân đáng giá?",
      "questionEn": "What ordinary day makes you feel that marriage is worth it?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có lúc nào cậu cần được hỏi: hôm nay ổn không?",
      "questionEn": "Are there times when you need to be asked: is today okay?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Điều gì cậu làm cho nhà mình mà ít ai biết?",
      "questionEn": "What do you do for your family that few people know about?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi lương về, khoản nào nên được ưu tiên trước?",
      "questionEn": "When salary comes in, which item should be prioritized first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một món đồ nhỏ nào làm cậu thấy căn nhà có hồn hơn?",
      "questionEn": "What small item makes your house feel more soulful?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu tháng này khó khăn, mình nên giảm khoản nào trước?",
      "questionEn": "If this month is difficult, which amount should I reduce first?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Khi bố mẹ hai bên cần hỗ trợ, mình nên bàn trước điều gì?",
      "questionEn": "When both parents need support, what should we discuss in advance?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Khi nhìn lại ảnh cưới, cậu nhớ điều gì nhất?",
      "questionEn": "When you look back at your wedding photos, what do you remember most?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Kỷ niệm hẹn hò nào cậu muốn kể lại cho con cháu sau này?",
      "questionEn": "What dating memories do you want to tell your children and grandchildren in the future?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình nên giữ truyền thống nhỏ nào mỗi tháng?",
      "questionEn": "What small tradition should my husband and I keep every month?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có việc gì cậu thấy mình cần nói thẳng nhưng nói mềm hơn?",
      "questionEn": "Is there anything you feel you need to say straight but softer?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình có đang để khách khứa làm mình quá sức không?",
      "questionEn": "Is your home letting guests overwhelm you?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khoản chi nào trong nhà cần rõ ràng hơn?",
      "questionEn": "Which household expenses need more clarity?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Nếu có con, điều gì mình cần thống nhất trước?",
      "questionEn": "If I have children, what do I need to agree on first?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Dạo này, mình nên nói lời cảm ơn nhau về việc gì?",
      "questionEn": "Lately, what should we say thank you to each other for?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Dạo này, việc gì làm cậu thấy mình vẫn quan trọng?",
      "questionEn": "Lately, what makes you feel important?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Có việc nhà nào nên đổi vai trong một tháng không?",
      "questionEn": "Are there any household chores that should be swapped for a month?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên giữ bữa cơm nào là quan trọng nhất?",
      "questionEn": "Which meal should be the most important for my family?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Một món ăn nào gắn với cảm giác gia đình của cậu?",
      "questionEn": "What is a dish associated with your sense of family?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Nhà mình nên có một ngày nghỉ thật sự không?",
      "questionEn": "Should our family have a real day off?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có điều gì tớ làm khiến cậu nghỉ ngơi dễ hơn không?",
      "questionEn": "Is there anything I can do to help you rest easier?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Khi ai đó góp ý về nhà mình, cậu muốn mình phản ứng thế nào?",
      "questionEn": "When someone makes comments about your house, how do you want me to react?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Nếu phải thắt chặt chi tiêu, cậu muốn bắt đầu từ đâu?",
      "questionEn": "If you have to tighten spending, where do you want to start?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình nên làm gì để cuối ngày bớt lạnh nhạt?",
      "questionEn": "What should my husband and I do to feel less cold at the end of the day?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Nếu phải chăm người thân lâu dài, mình nên bàn điều gì?",
      "questionEn": "If I have to take care of a loved one long term, what should I discuss?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cuối ngày, một câu nào giúp mình bớt xa nhau?",
      "questionEn": "At the end of the day, what one sentence helps us feel less apart?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một việc nhỏ nào của tớ làm nhà mình ấm hơn?",
      "questionEn": "What small thing can I do to make my house warmer?"
    },
    {
      "category": "tuong_lai",
      "level": "nhe_nhang",
      "question": "Cuối tuần nào mình nên tắt bớt việc để nghỉ?",
      "questionEn": "Which weekend should I turn off work to rest?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu muốn tớ nghe cậu đến đâu khi cậu kể chuyện mệt?",
      "questionEn": "Where do you want me to listen to you when you're tired of telling stories?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người quên việc, cách nhắc nào đỡ căng nhất?",
      "questionEn": "When someone forgets something, what is the least stressful way to remind them?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn nhà mình dạy con về tiền bằng cách nào?",
      "questionEn": "How do you want your family to teach your children about money?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Cậu muốn có một chuyến đi riêng một mình không?",
      "questionEn": "Do you want to take a private trip alone?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình hợp với đón khách thường xuyên hay giữ nhà yên tĩnh hơn?",
      "questionEn": "Is it better for my husband and I to welcome guests often or keep the house quiet?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Thời gian tới, mình nên ưu tiên xem lại ảnh cũ hay ra ngoài tạo ảnh mới?",
      "questionEn": "Next time, should I prioritize reviewing old photos or go out and create new ones?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Cậu muốn tớ đứng cạnh cậu thế nào khi nói chuyện với gia đình?",
      "questionEn": "How would you like me to stand next to you when talking to your family?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn thử một ngày không điện thoại cùng tớ không?",
      "questionEn": "Do you want to try a day without your phone with me?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu muốn năm tới của nhà mình khác năm nay ở điểm nào?",
      "questionEn": "In what way do you want your family's next year to be different from this year?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Điều gì sau cưới làm cậu thấy khó hơn mong đợi?",
      "questionEn": "What did you find after getting married that was more difficult than you expected?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ hẹn hò với cậu như hồi mới yêu ở điểm nào?",
      "questionEn": "What do you want me to date you like when we first fell in love?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chọn tiết kiệm dài hạn hay ưu tiên trải nghiệm hiện tại?",
      "questionEn": "Should my family choose long-term savings or prioritize current experiences?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Vợ chồng mình hợp với giữ nhà tối giản hay giữ đồ kỷ niệm hơn?",
      "questionEn": "Is it better for my husband and I to keep a minimalist home or keep souvenirs?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Tiền riêng nên dùng cho những nhu cầu nào?",
      "questionEn": "What needs should private money be used for?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chia trách nhiệm chăm con theo cách nào?",
      "questionEn": "How should my family divide child care responsibilities?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Cậu muốn mua món đồ nhỏ nào cho nhà mình?",
      "questionEn": "What small item do you want to buy for your home?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Cậu thích cùng tớ xem phim hay trò chuyện sau bữa tối?",
      "questionEn": "Do you like to watch movies with me or chat after dinner?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu muốn nhà mình tạo kỷ niệm riêng vào ngày lễ không?",
      "questionEn": "Do you want your family to create their own memories on the holidays?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Mình nên bắt đầu một kỷ niệm mới từ cuối tuần này không?",
      "questionEn": "Should I start a new memory from this weekend?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chọn mời bạn đến nhà hay ra ngoài gặp bạn?",
      "questionEn": "Should my family choose to invite friends to their house or go out to meet them?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn cùng tớ nấu lại món nào?",
      "questionEn": "What dish do you want to cook with me again?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn cùng tớ đi khám định kỳ không?",
      "questionEn": "Do you want to go with me for a regular checkup?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Mình nên giữ khoảng riêng trong hôn nhân thế nào?",
      "questionEn": "How should I keep private space in marriage?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn có một quỹ bất ngờ cho niềm vui nhỏ không?",
      "questionEn": "Do you want a surprise fund for a little joy?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lời khuyên nào từ người lớn cậu thấy đáng giữ không?",
      "questionEn": "Is there any advice from adults that you feel is worth keeping?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu muốn tiếp tục xây nhà này mỗi ngày?",
      "questionEn": "What makes you want to continue building this house every day?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Một việc giúp nhau nào cậu muốn duy trì mỗi ngày?",
      "questionEn": "What is one thing you want to help each other do every day?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có việc nào cậu làm nhiều quá mà tớ chưa để ý không?",
      "questionEn": "Is there anything you do too much that I haven't noticed?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy vợ chồng mình vẫn còn lãng mạn?",
      "questionEn": "What makes you feel that you and your husband are still romantic?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi một người lỡ lời, mình nên sửa ra sao?",
      "questionEn": "When someone makes a mistake, how should I correct it?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Mình nên mua đồ cho nhà theo nhu cầu hay cảm hứng?",
      "questionEn": "Should I buy things for my home based on need or inspiration?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu có muốn giữ vài quyết định nuôi con chỉ trong nhà mình không?",
      "questionEn": "Do you want to keep some child-rearing decisions just in your home?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên cân bằng tự do và trách nhiệm ra sao?",
      "questionEn": "How should we balance freedom and responsibility?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Thời gian tới, mình nên ưu tiên đi du lịch kỷ niệm hay ở nhà làm bữa tối đặc biệt?",
      "questionEn": "Next time, should I prioritize going on an anniversary trip or staying home to make a special dinner?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Điều gì ở cuộc sống hôn nhân khác với điều cậu từng nghĩ?",
      "questionEn": "What about married life is different from what you thought?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn giữ riêng điều gì cho gia đình nhỏ của mình?",
      "questionEn": "What do you want to keep private for your small family?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn giữ tình bạn riêng của mỗi người ra sao?",
      "questionEn": "How do you want to keep your friendship private?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên chia việc sáng sớm ra sao cho bớt vội?",
      "questionEn": "How should I divide my work early in the morning so I'm less rushed?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Cậu muốn được ôm trong bao lâu khi về nhà?",
      "questionEn": "How long do you want to be hugged when you get home?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Mình nên dành thời gian nói về ước mơ cá nhân không?",
      "questionEn": "Should I spend time talking about my personal dreams?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Vợ chồng mình hợp với ngủ sớm cùng nhau hay tôn trọng giờ ngủ riêng hơn?",
      "questionEn": "Is it better for my husband and I to sleep early together or respect separate bedtimes?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Thời gian tới, mình nên ưu tiên đi khám chung hay tự theo dõi sức khỏe?",
      "questionEn": "Next time, should I prioritize going to the doctor or monitoring my own health?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Nhà mình nên ưu tiên trả nợ, tiết kiệm hay trải nghiệm?",
      "questionEn": "Should my family prioritize paying off debt, saving or experiencing?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên học một kỹ năng chung nào?",
      "questionEn": "What general skill should I learn?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Có lời hứa nào ngày cưới mình nên nhắc lại không?",
      "questionEn": "Are there any wedding promises I should repeat?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Một chuyến đi nào của hai đứa làm cậu nhớ lâu nhất?",
      "questionEn": "Which trip between the two of you makes you remember the longest?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên lên danh sách trải nghiệm muốn thử trong năm không?",
      "questionEn": "Should I make a list of experiences I want to try this year?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chọn đi chơi riêng hai vợ chồng hay đi cùng gia đình?",
      "questionEn": "Should my family choose to go out alone as a couple or with the family?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Vợ chồng mình hợp với thử lớp học chung hay mỗi người học riêng hơn?",
      "questionEn": "Is it better for my husband and I to take classes together or to study separately?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên bàn ngân sách sinh hoạt vào ngày nào?",
      "questionEn": "On what day should I discuss the living budget?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu muốn nhà mình nói về con cái nhẹ nhàng ra sao?",
      "questionEn": "How gently do you want your family to talk about their children?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu muốn bữa tối không nói chuyện công việc không?",
      "questionEn": "Do you want to have dinner without talking about work?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Mình nên đặt giờ tắt việc để ở bên nhau không?",
      "questionEn": "Should we set a time off from work to be together?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên đi quà hai bên thế nào cho vừa sức?",
      "questionEn": "How should I give gifts to both sides so that I can afford them?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Có điều gì cậu muốn hai vợ chồng học cách buông bớt không?",
      "questionEn": "Is there anything you want both of you to learn to let go of?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên chọn giữ nghi thức gia đình hay tạo cách riêng của hai vợ chồng?",
      "questionEn": "Should my family choose to keep family rituals or create our own way as a couple?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn buổi tối sau giờ làm diễn ra thế nào?",
      "questionEn": "How do you want your evening after work to go?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tớ giúp gì trong những ngày cậu quá tải?",
      "questionEn": "What do you want me to help you with on your overloaded days?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu có điều gì muốn tớ nhìn nhận công bằng hơn không?",
      "questionEn": "Is there anything you want me to see more fairly?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Mình nên nói với nhau ra sao khi một người lo tiền?",
      "questionEn": "What should we say to each other when one person is worried about money?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì cậu muốn tớ đừng kể với người ngoài không?",
      "questionEn": "Is there anything you want me to not tell outsiders?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Cậu muốn tớ cùng gánh việc nào thay vì để cậu tự lo?",
      "questionEn": "What do you want me to do together instead of letting you take care of it yourself?"
    },
    {
      "category": "tai_chinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn nhà mình mua nhà trước hay giữ tài chính linh hoạt?",
      "questionEn": "Do you want to buy a house first or keep your finances flexible?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Có thói quen nào của nhà mình làm cậu thấy yên tâm không?",
      "questionEn": "Are there any habits of our family that make you feel secure?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu muốn một buổi hẹn vợ chồng trong tháng này như thế nào?",
      "questionEn": "How would you like a couple's date this month?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Khi góp ý, cậu muốn tớ nói ngắn hay nói kỹ?",
      "questionEn": "When giving feedback, do you want me to say it briefly or elaborately?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Mình nên có bảng việc nhà hay chỉ nói miệng?",
      "questionEn": "Should I have a chore chart or just say it verbally?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn con thấy ba mẹ yêu nhau qua việc gì?",
      "questionEn": "What do you want your child to see their parents love each other through?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Nếu một người cần đi chơi riêng, mình nên sắp xếp thế nào?",
      "questionEn": "If one person needs to go out alone, how should I arrange it?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Thời gian tới, mình nên ưu tiên mua đồ dùng tốt hay mua vừa đủ dùng?",
      "questionEn": "Next time, should I prioritize buying good appliances or buying just enough?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Cậu muốn nhà mình lên kế hoạch nghỉ lễ sớm hay linh hoạt đến gần ngày?",
      "questionEn": "Do you want your family to plan their holidays early or be flexible until closer to the date?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Có điều gì về nhà nội ngoại làm cậu áp lực không?",
      "questionEn": "Is there anything about your family that puts pressure on you?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Mình nên làm gì để cuối tuần không trôi qua vô nghĩa?",
      "questionEn": "What should I do so that the weekend doesn't pass meaninglessly?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Mục tiêu chung gần nhất của nhà mình nên là gì?",
      "questionEn": "What should our family's immediate common goal be?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Mình nên nói thật hơn về mệt mỏi hằng ngày ra sao?",
      "questionEn": "Should I talk more honestly about daily fatigue?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có lời nhắn nào cậu muốn nhận trong ngày không?",
      "questionEn": "Is there a message you would like to receive during the day?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Vợ chồng mình hợp với giữ ngày hẹn vợ chồng hay hẹn khi thấy cần gần nhau hơn?",
      "questionEn": "Is it appropriate for my husband and I to keep dates as husband and wife or make dates when we feel we need to be closer together?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Thời gian tới, mình nên ưu tiên làm việc chung một phòng hay mỗi người một góc?",
      "questionEn": "Next time, should I prioritize working in the same room or each person in a corner?"
    },
    {
      "category": "tai_chinh",
      "level": "sau_sac",
      "question": "Khi một người mua món lớn, người kia nên được báo trước thế nào?",
      "questionEn": "When one person makes a large purchase, how should the other person be informed in advance?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Cậu muốn con lớn lên trong không khí gia đình thế nào?",
      "questionEn": "What kind of family atmosphere do you want your child to grow up in?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có món đồ nào trong nhà mang nhiều kỷ niệm không?",
      "questionEn": "Is there an item in your home that holds a lot of memories?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có bộ phim nào mình nên xem lại cùng nhau không?",
      "questionEn": "Are there any movies we should watch again together?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Một truyền thống nhỏ của nhà mình nên bắt đầu từ đâu?",
      "questionEn": "Where should I start a small family tradition?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Nhà mình nên giữ một ngày nghỉ thật sự mỗi tháng không?",
      "questionEn": "Should our family keep a real day off every month?"
    },
    {
      "category": "hon_nhan",
      "level": "sau_sac",
      "question": "Vợ chồng mình muốn kỷ niệm năm nay theo cách nào?",
      "questionEn": "How do you and your husband want to celebrate this year?"
    },
    {
      "category": "hon_nhan",
      "level": "nhe_nhang",
      "question": "Dạo này, điều gì làm cậu thấy nhà mình cần chậm lại?",
      "questionEn": "Lately, what makes you feel like your family needs to slow down?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Một việc nhỏ nào giúp cậu thấy hôn nhân này vẫn ấm?",
      "questionEn": "What's one small thing that helps you see that this marriage is still warm?"
    }
  ],
  "cau_hoi_sau": [
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có chuyện nào cậu từng muốn nói nhưng lại thôi không?",
      "questionEn": "Is there anything you wanted to say but didn't?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi bị hiểu sai, cậu muốn người kia làm gì?",
      "questionEn": "When misunderstood, what do you want the other person to do?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi thấy cô đơn, cậu thường cần điều gì nhất?",
      "questionEn": "When you feel lonely, what do you often need the most?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Lần nào cậu thấy xấu hổ nhưng không nói với ai?",
      "questionEn": "Have you ever felt embarrassed but didn't tell anyone?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Cậu có hay nghi ngờ khi ai đó đối xử tốt với mình không?",
      "questionEn": "Are you often suspicious when someone treats you well?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có lời nào cậu cần nghe từ chính mình không?",
      "questionEn": "Are there any words you need to hear from yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có ký ức nào vẫn ảnh hưởng đến cách cậu yêu không?",
      "questionEn": "Are there any memories that still influence the way you love?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu mong tớ hiểu điều gì mà trước giờ chưa nói rõ?",
      "questionEn": "What do you hope I understand that hasn't been made clear before?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Ký ức nào làm cậu sợ mình không đủ tốt?",
      "questionEn": "What memory makes you afraid you're not good enough?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lần gần nhất cậu thấy thật sự buồn là khi nào?",
      "questionEn": "When was the last time you felt truly sad?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có nỗi sợ nào liên quan đến việc bị thay thế không?",
      "questionEn": "Do you have any fears related to being replaced?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Niềm tin nào của cậu đã thay đổi vì tình yêu?",
      "questionEn": "Which of your beliefs has changed because of love?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Ranh giới nào cậu đặt ra để tự bảo vệ mình?",
      "questionEn": "What boundaries do you set to protect yourself?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi thất vọng, cậu thường im lặng vì điều gì?",
      "questionEn": "When you are disappointed, why do you often stay silent?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có thói quen cảm xúc nào cậu muốn thay đổi không?",
      "questionEn": "Are there any emotional habits you want to change?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Khi tức giận, điều cậu thật sự cần là gì?",
      "questionEn": "When you're angry, what do you really need?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Chuyện nào cậu muốn bỏ qua nhưng chưa làm được?",
      "questionEn": "What do you want to let go of but haven't been able to?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy lòng tự trọng bị chạm vào?",
      "questionEn": "What makes you feel your self-esteem is being affected?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì cậu tiếc vì đã không nói sớm hơn không?",
      "questionEn": "Is there anything you regret not saying sooner?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một chuyện cũ nào khiến cậu khó nhận lời khen?",
      "questionEn": "What is an old story that makes it difficult for you to accept compliments?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có lời xin lỗi nào cậu vẫn mong được nghe không?",
      "questionEn": "Is there an apology you still hope to hear?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Khi mất niềm tin, điều gì giúp cậu mở lòng lại?",
      "questionEn": "When you lost faith, what helped you open your heart again?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một nỗi sợ nào cậu ít khi kể với ai?",
      "questionEn": "What is a fear you rarely tell anyone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi bị so sánh, cậu thường giấu cảm xúc nào?",
      "questionEn": "When being compared, what emotions do you often hide?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Khi cần dựa vào ai đó, điều gì khiến cậu ngại?",
      "questionEn": "When you need to rely on someone, what makes you shy?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu từng làm chỉ để được công nhận không?",
      "questionEn": "Is there anything you've ever done just to get recognition?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi một người thay đổi, cậu sợ điều gì sẽ mất?",
      "questionEn": "When a person changes, what are you afraid of losing?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Bài học nào từ một mối quan hệ cũ còn ở lại với cậu?",
      "questionEn": "What lessons from a past relationship have stayed with you?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi không ổn, cậu muốn được hỏi theo cách nào?",
      "questionEn": "When something goes wrong, how do you want to be asked?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi không được ưu tiên, cậu thường nghĩ gì?",
      "questionEn": "When you are not given priority, what do you often think about?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Điều gì khiến cậu thấy mình đang thay đổi thật sự?",
      "questionEn": "What makes you feel like you're really changing?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu từng giấu vì sợ làm người khác buồn không?",
      "questionEn": "Is there anything you've ever hidden because you were afraid of making others sad?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi bị hiểu lầm, cậu thường cần điều gì trước tiên?",
      "questionEn": "When misunderstood, what do you usually need first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có phần nào của cậu sợ bị người khác nhìn thấy không?",
      "questionEn": "Is there any part of you that is afraid of being seen by others?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một điều cậu chưa tha thứ cho bản thân là gì?",
      "questionEn": "What is one thing you have not forgiven yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có ký ức nào làm cậu vừa buồn vừa biết ơn không?",
      "questionEn": "Are there any memories that make you both sad and grateful?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi phải lựa chọn, cậu sợ làm ai thất vọng nhất?",
      "questionEn": "When you have to choose, who are you most afraid of disappointing?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi yêu một người, điều gì làm cậu sợ nhất?",
      "questionEn": "When you love someone, what scares you the most?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Cậu từng cảm thấy mình không đủ tốt vào lúc nào?",
      "questionEn": "When have you ever felt like you weren't good enough?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi phải đặt ranh giới, cậu sợ mất điều gì?",
      "questionEn": "When you have to set boundaries, what are you afraid of losing?"
    },
    {
      "category": "gia_dinh",
      "level": "nhe_nhang",
      "question": "Có câu nói nào từ gia đình làm cậu mang theo đến giờ không?",
      "questionEn": "Is there a saying from your family that you carry with you to this day?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu muốn kể lại từ đầu không?",
      "questionEn": "Is there any story you want to tell from the beginning?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Khi ghen, bên dưới cảm xúc đó thường là nỗi sợ gì?",
      "questionEn": "When jealous, what fear is usually underneath that emotion?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu im lặng lâu, điều gì thường đang xảy ra bên trong?",
      "questionEn": "When you're silent for a long time, what's usually going on inside?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một lời nói nào từng ở lại với cậu rất lâu?",
      "questionEn": "What one word has stayed with you for a long time?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có lời xin lỗi nào cậu vẫn còn chờ không?",
      "questionEn": "Is there an apology you're still waiting for?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lần nào cậu thấy mình mạnh hơn sau một chuyện buồn không?",
      "questionEn": "Have you ever felt stronger after something sad?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một lời khen nào cậu rất cần nhưng ít khi nhận được?",
      "questionEn": "What's a compliment you really need but rarely receive?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có phần nào của cậu ít được ai nhìn thấy không?",
      "questionEn": "Is there a part of you that no one sees?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào cậu thấy mình thua kém người khác không?",
      "questionEn": "Have you ever felt like you were inferior to others?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi phải lựa chọn khó, cậu sợ mất điều gì nhất?",
      "questionEn": "When you have to make a difficult choice, what are you most afraid of losing?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có sợ trở thành gánh nặng của người khác không?",
      "questionEn": "Are you afraid of becoming someone else's burden?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì làm cậu khó tin rằng mình xứng đáng được yêu?",
      "questionEn": "What makes it difficult for you to believe that you are worthy of love?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có ai từng làm cậu thay đổi cách nhìn về tình yêu không?",
      "questionEn": "Has anyone ever made you change your perspective on love?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi thấy bị bỏ lại, cậu thường tự bảo mình điều gì?",
      "questionEn": "When you feel left behind, what do you often tell yourself?"
    },
    {
      "category": "qua_khu",
      "level": "nhe_nhang",
      "question": "Có lời nào ngày xưa vẫn khiến cậu nhớ không?",
      "questionEn": "Are there any words from the past that still make you remember?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một nỗi buồn nào cậu đã quen giấu đi?",
      "questionEn": "What sadness are you used to hiding?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Cậu học được gì từ người từng làm cậu đau?",
      "questionEn": "What did you learn from the person who hurt you?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Ký ức gia đình nào khiến cậu cẩn thận hơn trong tình yêu?",
      "questionEn": "Which family memory makes you more careful in love?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Khi thấy ghen, điều cậu sợ nhất thật ra là gì?",
      "questionEn": "When you feel jealous, what is the thing you fear the most?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu tổn thương, điều gì làm cậu đóng lòng lại?",
      "questionEn": "When you are hurt, what makes you close your heart?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Khi người khác quan tâm, cậu dễ đón nhận hay nghi ngờ?",
      "questionEn": "When others care, are you receptive or suspicious?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một nỗi buồn nào cậu chỉ nhận ra khi ở một mình?",
      "questionEn": "What sadness do you only realize when you are alone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu vẫn muốn hiểu rõ hơn về chính mình không?",
      "questionEn": "Is there anything you still want to understand better about yourself?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Khi nhớ một người cũ hoặc chuyện cũ, cậu thường nhớ điều gì?",
      "questionEn": "When you miss an old person or something old, what do you usually remember?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy mình phải giấu sự yếu đuối?",
      "questionEn": "What makes you feel like you have to hide your weakness?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thường che giấu cảm xúc bằng cách nào?",
      "questionEn": "How do you usually hide your emotions?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Một điều cậu cần được tôn trọng tuyệt đối là gì?",
      "questionEn": "What is one thing you need to absolutely respect?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào cậu sợ tình yêu làm mình mất tự do không?",
      "questionEn": "Are you ever afraid that love will make you lose your freedom?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có cảm xúc nào cậu thường giấu vì thấy nó không hợp lý không?",
      "questionEn": "Are there any emotions you often hide because you find them inappropriate?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu thất vọng về bản thân, điều gì giúp cậu đứng dậy?",
      "questionEn": "When you're disappointed in yourself, what helps you get up?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu muốn tha thứ cho mình trước không?",
      "questionEn": "Is there anything you want to forgive me first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi bị từ chối, cậu thường tự kết luận điều gì?",
      "questionEn": "When you are rejected, what do you usually conclude?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi thất bại, cậu muốn được an ủi hay được để yên?",
      "questionEn": "When you fail, do you want to be comforted or left alone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một giá trị nào cậu không muốn đánh đổi trong tình yêu?",
      "questionEn": "What value do you not want to sacrifice in love?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có câu nào cậu muốn nghe trong những ngày rất tệ không?",
      "questionEn": "Is there a sentence you want to hear on very bad days?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi phải nói lời khó, cậu cần người kia làm gì?",
      "questionEn": "When you have to say difficult words, what do you need the other person to do?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Có ai từng khiến cậu khó tin vào lời hứa không?",
      "questionEn": "Has anyone ever made it difficult for you to believe in a promise?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì cậu sợ sẽ làm người khác thất vọng không?",
      "questionEn": "Is there anything you fear will disappoint others?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu nói “không sao”, thường có thật không?",
      "questionEn": "When you say “it's okay”, is it true?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi nói thật, cậu cần cảm giác an toàn từ đâu?",
      "questionEn": "When telling the truth, where do you need to feel safe from?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Một điều trong gia đình cũ còn ảnh hưởng đến cậu là gì?",
      "questionEn": "What is one thing about your old family that still affects you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu sợ nhất điều gì khi mở lòng với ai đó?",
      "questionEn": "What are you most afraid of when opening up to someone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có nỗi lo nào cậu thường cười cho qua không?",
      "questionEn": "Is there any worry that you often laugh off?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có ai từng cho cậu cảm giác được hiểu rất sâu không?",
      "questionEn": "Has anyone ever made you feel deeply understood?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có lúc nào cậu muốn được ai đó chăm sóc mà không phải xin không?",
      "questionEn": "Have you ever wanted someone to take care of you without having to ask?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi yêu lâu, điều gì làm cậu sợ bị xem nhẹ?",
      "questionEn": "When you love for a long time, what makes you afraid of being overlooked?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Một điều cậu từng tin rất lâu nhưng giờ không còn chắc là gì?",
      "questionEn": "What is something you once believed for a long time but are no longer sure about?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu sợ điều gì khi phải nói “tớ cần cậu”?",
      "questionEn": "What are you afraid of when you have to say \"I need you\"?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi người yêu hỏi nhiều, cậu thấy ấm áp hay áp lực?",
      "questionEn": "When your lover asks a lot of questions, do you feel warm or pressured?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có khoảnh khắc nào làm cậu thấy mình lớn lên rất nhanh không?",
      "questionEn": "Was there any moment that made you feel like you grew up very quickly?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu thấy được tôn trọng mà không cần giải thích nhiều?",
      "questionEn": "What makes you feel respected without needing much explanation?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu mong người khác đừng đùa về nó không?",
      "questionEn": "Is there anything you wish other people wouldn't joke about?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có khi nào cậu sợ nói thật sẽ làm người khác rời đi không?",
      "questionEn": "Are you ever afraid that telling the truth will make someone leave?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Gia đình dạy cậu điều gì về cách giữ khoảng cách?",
      "questionEn": "What did your family teach you about keeping distance?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi yêu, cậu sợ lặp lại sai lầm nào?",
      "questionEn": "When in love, what mistakes are you afraid of repeating?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi muốn rời khỏi một cuộc nói chuyện, cậu thường im lặng vì sao?",
      "questionEn": "When you want to leave a conversation, why do you often stay silent?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có ai từng nhìn thấy cậu yếu đuối mà vẫn ở lại không?",
      "questionEn": "Has anyone ever seen you weak and still stayed?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu thấy mình sai, điều gì giúp cậu nhận lỗi dễ hơn?",
      "questionEn": "When you feel you are wrong, what makes it easier for you to admit your mistakes?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một phần nào của cậu ít người được thấy nhất?",
      "questionEn": "Which part of you is the least seen by people?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một nỗi sợ nào của cậu trông rất nhỏ với người khác?",
      "questionEn": "What is one of your fears that seems small to others?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có lời nào cậu từng nghe và mất rất lâu mới quên được không?",
      "questionEn": "Is there a word you've heard that took a long time to forget?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì khiến cậu khó nhờ người khác giúp?",
      "questionEn": "What makes it difficult for you to ask others for help?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Khi cảm thấy không được chọn, cậu thường bảo vệ mình ra sao?",
      "questionEn": "When you feel like you're not chosen, how do you usually protect yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi ai đó rời đi, cậu thường nghĩ gì về bản thân?",
      "questionEn": "When someone leaves, what do you usually think about yourself?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một phần quá khứ nào cậu muốn người yêu biết từ từ?",
      "questionEn": "What part of your past do you want your lover to know slowly?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có điều gì cậu đang học cách nói thẳng hơn không?",
      "questionEn": "Is there anything you're learning to say more directly?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Cậu cần bao nhiêu thời gian để tin lại sau khi bị tổn thương?",
      "questionEn": "How long does it take you to trust again after being hurt?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi yêu, cậu sợ đánh mất phiên bản nào của mình?",
      "questionEn": "When you love, which version of yourself are you afraid of losing?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Lúc cô đơn, điều gì khiến cậu thấy đỡ lạc lõng?",
      "questionEn": "When you're lonely, what makes you feel less lost?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có giới hạn nào của cậu từng bị xem nhẹ không?",
      "questionEn": "Have any of your limitations ever been overlooked?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Một điều cậu muốn được tin tưởng mà không phải chứng minh là gì?",
      "questionEn": "What is one thing you want to believe without having to prove it?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi phải làm người hiểu chuyện, cậu mệt ở đâu?",
      "questionEn": "When you have to be an understanding person, where do you get tired?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có ký ức nào khiến cậu học cách tự bảo vệ mình không?",
      "questionEn": "Are there any memories that made you learn how to protect yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cần khóc, cậu muốn ở một mình hay có người cạnh bên?",
      "questionEn": "When you need to cry, do you want to be alone or have someone by your side?"
    },
    {
      "category": "than_mat",
      "level": "nhe_nhang",
      "question": "Có lúc nào cậu muốn được ôm nhưng không dám nói không?",
      "questionEn": "Have you ever wanted to be hugged but didn't dare say it?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu cần khoảng riêng như thế nào khi tâm trạng xuống?",
      "questionEn": "How much privacy do you need when you're feeling down?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Có chuyện nào làm cậu mất niềm tin vào lời hứa không?",
      "questionEn": "Is there anything that makes you lose faith in your promise?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi tâm trạng rối, câu hỏi nào giúp cậu dễ trả lời nhất?",
      "questionEn": "When you're in a confused mood, what question is easiest for you to answer?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì giúp cậu tin một người đang ở lại thật lòng?",
      "questionEn": "What helps you believe that someone is truly staying?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cảm thấy mình sai, cậu sợ bị đối xử thế nào?",
      "questionEn": "When you feel you are wrong, how are you afraid of being treated?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Cậu từng học được gì từ một lần thất vọng?",
      "questionEn": "What have you ever learned from a disappointment?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một mong muốn nào nghe đơn giản nhưng rất quan trọng với cậu?",
      "questionEn": "Which wish sounds simple but is very important to you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi chia sẻ chuyện riêng, cậu cần người nghe giữ điều gì?",
      "questionEn": "When sharing personal stories, what do you need the listener to keep?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có ký ức nào khiến cậu khó nhận sự chăm sóc không?",
      "questionEn": "Are there any memories that make it difficult for you to receive care?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Điều gì làm cậu thấy mình không được lắng nghe từ nhỏ?",
      "questionEn": "What made you feel like you weren't listened to since childhood?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi thất vọng, cậu thường rút lui hay cố giải thích?",
      "questionEn": "When you're disappointed, do you often retreat or try to explain?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Có ước mơ nào cậu sợ nói ra vì sợ bị cười không?",
      "questionEn": "Is there a dream you're afraid to say because you're afraid of being laughed at?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi phải mở lòng, cậu thường cần bao nhiêu thời gian?",
      "questionEn": "When you have to open up, how much time do you usually need?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có kỳ vọng nào của người khác làm cậu mệt lâu rồi không?",
      "questionEn": "Have there been other people's expectations that have made you tired for a long time?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Trong chuyện sâu hơn, cậu cần nói về quá khứ hay tập trung hiện tại trước?",
      "questionEn": "In deeper matters, do you need to talk about the past or focus on the present first?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Cậu sợ bị bỏ rơi trong tình huống nào nhất?",
      "questionEn": "In what situation are you most afraid of being abandoned?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một điều cậu từng giấu vì sợ bị xem là phiền là gì?",
      "questionEn": "What is one thing you used to hide because you were afraid of being considered annoying?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Có ai từng khiến cậu phải học cách mạnh mẽ quá sớm không?",
      "questionEn": "Has anyone ever made you learn to be strong too early?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi tình yêu thành áp lực, cậu thường nhận ra bằng dấu hiệu nào?",
      "questionEn": "When love becomes pressure, what signs do you usually recognize?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Nếu được nói thật hoàn toàn, cậu muốn bắt đầu từ đâu?",
      "questionEn": "If you were to be completely honest, where would you like to start?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Ký ức nào làm cậu tin mình đã mạnh mẽ hơn?",
      "questionEn": "What memory makes you believe you are stronger?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi thấy người khác thất vọng, cậu có dễ tự trách mình không?",
      "questionEn": "When you see others disappointed, do you easily blame yourself?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Một điều cậu muốn buông nhưng vẫn còn giữ trong lòng là gì?",
      "questionEn": "What is one thing you want to let go but still keep in your heart?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu từng im lặng vì sợ làm mất hòa khí chưa?",
      "questionEn": "Have you ever been silent because you were afraid of losing the peace?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu sợ phụ thuộc vào một người?",
      "questionEn": "What makes you afraid of depending on one person?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy cần thời gian hay cần một câu trả lời khó hơn với mình?",
      "questionEn": "Do you think you need time or do you need an answer that is more difficult for you?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu cần điều gì để cảm thấy an toàn khi nói chuyện khó?",
      "questionEn": "What do you need to feel safe when having difficult conversations?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào sự quan tâm làm cậu thấy ngợp không?",
      "questionEn": "Have there ever been times when the attention overwhelmed you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi nghe một sự thật khó, cậu cần điều gì trước?",
      "questionEn": "When you hear a difficult truth, what do you need first?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có lúc nào cậu thấy mình không biết phải cần gì không?",
      "questionEn": "Do you ever find yourself not knowing what you need?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Trong chuyện sâu hơn, cậu cần được ôm hay cần được lắng nghe trước?",
      "questionEn": "In the deeper story, do you need to be hugged or need to be listened to first?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu muốn được lắng nghe theo cách nào khi nói chuyện buồn?",
      "questionEn": "How do you want to be listened to when you talk about sadness?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì làm cậu khó tin vào tình yêu lâu dài?",
      "questionEn": "What makes it hard for you to believe in lasting love?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu sợ người khác nhìn thấy điểm yếu nào của mình?",
      "questionEn": "Are you afraid that others will see your weakness?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có chuyện nào cậu kể ra rồi hối hận không?",
      "questionEn": "Is there anything you've told and regretted?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi nhìn lại một năm khó khăn, cậu tự hào điều gì?",
      "questionEn": "When you look back on a difficult year, what are you proud of?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Một điều cậu từng sợ nói ra nhưng rất cần được nói là gì?",
      "questionEn": "What is one thing you were afraid to say but really needed to say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tớ biết điều gì về những ngày cậu không ổn?",
      "questionEn": "What do you want me to know about the days when you're not okay?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy cuộc sống đáng tin hơn?",
      "questionEn": "What makes you find life more trustworthy?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có lúc nào cậu thấy mình bị quên mất trong mối quan hệ không?",
      "questionEn": "Have you ever felt like you were forgotten in a relationship?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu thấy mình không đủ giỏi, tớ nên nói gì?",
      "questionEn": "When you feel like you're not good enough, what should I say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu thấy đối diện nỗi sợ hay đi chậm hơn khó hơn với mình?",
      "questionEn": "Do you find it more difficult for you to face your fears or go slower?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Khi cậu im lặng, trong lòng cậu thường xảy ra điều gì?",
      "questionEn": "When you are silent, what often happens in your heart?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Khi nói về gia đình, cậu sợ người khác đánh giá điều gì?",
      "questionEn": "When talking about family, what do you fear others will judge?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có hay tự đoán điều xấu trước để đỡ đau không?",
      "questionEn": "Do you often predict bad things in advance to avoid pain?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu có sợ nói ra mong muốn rồi vẫn không được đáp lại không?",
      "questionEn": "Are you afraid of expressing your wishes and still not having them reciprocated?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu có điều gì muốn nói nhưng sợ làm người kia buồn không?",
      "questionEn": "Do you have something to say but are afraid of making the other person sad?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì cậu muốn tớ kiên nhẫn hơn không?",
      "questionEn": "Is there anything you want me to be more patient with?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy mình được tôn trọng thật sự?",
      "questionEn": "What makes you feel truly respected?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có nỗi sợ nào cậu đang học cách sống cùng không?",
      "questionEn": "Are there any fears you are learning to live with?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy khó nói về nhu cầu của mình?",
      "questionEn": "What makes it difficult for you to talk about your needs?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn người kia kéo cậu lại hay đứng chờ?",
      "questionEn": "Do you want the other person to pull you back or wait?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Một bài học cũ nào cậu không muốn học lại nữa?",
      "questionEn": "What's an old lesson you don't want to learn again?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu dễ phòng thủ trong tình yêu?",
      "questionEn": "What makes you so defensive in love?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Điều gì giúp cậu thấy an toàn hơn?",
      "questionEn": "What makes you feel safer?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn tình yêu này giúp cậu bình yên ở điểm nào?",
      "questionEn": "At what point do you want this love to help you feel at peace?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Cậu muốn được rủ đi cùng hay được hỏi trước?",
      "questionEn": "Do you want to be invited along or asked first?"
    },
    {
      "category": "niem_tin",
      "level": "sau_sac",
      "question": "Cậu thấy sợ bị bỏ rơi hay sợ bị hiểu sai khó hơn với mình?",
      "questionEn": "Do you find the fear of being abandoned or the fear of being misunderstood more difficult for you?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu đã vượt qua nhưng vẫn còn nhói không?",
      "questionEn": "Is there anything you've gotten over but still hurts?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có hành động nào giúp cậu tin hơn lời nói không?",
      "questionEn": "Are there any actions that help you believe more than words?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có phần nào trong con người cậu cần được yêu dịu hơn không?",
      "questionEn": "Is there any part of you that needs to be loved more tenderly?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy tình yêu này hợp với mình?",
      "questionEn": "What makes you think this love is right for you?"
    },
    {
      "category": "giao_tiep",
      "level": "sau_sac",
      "question": "Câu chuyện nào cậu muốn được tha thứ hơn là bị giải thích?",
      "questionEn": "What story would you rather be forgiven than explained?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi không ổn, cậu nghiêng về nghe sự thật hay nghe lời an ủi trước?",
      "questionEn": "When you're not feeling well, do you lean towards hearing the truth or comforting words first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có nỗi buồn nào cậu chỉ hiểu rõ khi ở một mình không?",
      "questionEn": "Is there any sadness you only understand clearly when you are alone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu có muốn được nhắc rằng mình không phải một mình không?",
      "questionEn": "Do you want to be reminded that you're not alone?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn được công nhận nỗ lực nào?",
      "questionEn": "What efforts do you want to be recognized for?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn được nhắc rằng mình quan trọng bằng cách nào?",
      "questionEn": "How would you like to be reminded that you matter?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có chuyện nào cậu muốn tha thứ nhưng vẫn còn đau không?",
      "questionEn": "Is there anything you want to forgive that still hurts?"
    },
    {
      "category": "giao_tiep",
      "level": "nhe_nhang",
      "question": "Có điều gì cậu cần thời gian mới kể được không?",
      "questionEn": "Is there anything you need time to tell?"
    },
    {
      "category": "gia_dinh",
      "level": "sau_sac",
      "question": "Có điều gì từ nhà cậu không muốn lặp lại trong tình yêu?",
      "questionEn": "Is there anything from home that you don't want to repeat in love?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn được nhắc nhớ điều gì khi bắt đầu suy nghĩ quá nhiều?",
      "questionEn": "What do you want to be reminded of when you start thinking too much?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi thất vọng, cậu muốn người kia nhận ra điều gì?",
      "questionEn": "When you're disappointed, what do you want the other person to realize?"
    },
    {
      "category": "tuong_lai",
      "level": "sau_sac",
      "question": "Khi không biết tương lai ra sao, cậu cần điều gì để bình tĩnh?",
      "questionEn": "When you don't know what the future holds, what do you need to calm down?"
    },
    {
      "category": "tinh_cach",
      "level": "nhe_nhang",
      "question": "Có câu nào cậu viết ra rồi lại xóa đi không?",
      "questionEn": "Are there any sentences you wrote and then deleted?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi yêu sâu, cậu sợ mất điều gì ở bản thân?",
      "questionEn": "When you love deeply, what are you afraid of losing about yourself?"
    },
    {
      "category": "than_mat",
      "level": "sau_sac",
      "question": "Nếu được ôm lại mình lúc nhỏ, cậu muốn nói gì?",
      "questionEn": "If you could hug your younger self again, what would you say?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn một người ở lại bằng cách nào?",
      "questionEn": "How do you want someone to stay?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi cậu cư xử lạnh đi, bên trong thường là gì?",
      "questionEn": "When you act cold, what's usually inside?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Khi không ổn, cậu thường tự xử lý hay cần ai đó ở cạnh?",
      "questionEn": "When something goes wrong, do you usually handle it yourself or do you need someone by your side?"
    },
    {
      "category": "qua_khu",
      "level": "sau_sac",
      "question": "Khi nhớ lại một sai lầm cũ, cậu muốn được nghe gì?",
      "questionEn": "When you remember an old mistake, what do you want to hear?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Cậu muốn người yêu ở cạnh hay giúp tìm giải pháp trước?",
      "questionEn": "Do you want your lover to stay by your side or help you find a solution first?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Có điều gì cậu đang cố học lại từ đầu không?",
      "questionEn": "Is there anything you're trying to learn from scratch?"
    },
    {
      "category": "tinh_cach",
      "level": "sau_sac",
      "question": "Điều gì làm cậu thấy mình đang bị bỏ lại phía sau?",
      "questionEn": "What makes you feel like you're being left behind?"
    }
  ]
};
