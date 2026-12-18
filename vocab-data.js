/* ============================================================================
 * KHO DỮ LIỆU & TIỆN ÍCH DÙNG CHUNG — HỌC TIẾNG TRUNG CÙNG TRẦN BÌNH (TNUT)
 * Giáo trình Hán ngữ 1 (Quyển thượng - 修订本 汉语教程 第一册 上, Bài 1 – 15)
 * Đặt file này CÙNG THƯ MỤC với 6 file HTML:
 *   index.html | luyen-viet.html | luyen-tap.html
 *   luyen-nghe.html | thi-thu.html | mini-game.html
 * ============================================================================ */
(function (w) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. TIÊU ĐỀ 15 BÀI HỌC
  // --------------------------------------------------------------------------
  const LESSONS = [
    '',
    '你好！ (Xin chào)',
    '汉语不太难 (Tiếng Hán không khó lắm)',
    '明天见 (Ngày mai gặp lại)',
    '你去哪儿？ (Bạn đi đâu đấy?)',
    '这是王老师 (Đây là thầy giáo Vương)',
    '我学习汉语 (Tôi học tiếng Hán)',
    '你吃什么？ (Bạn ăn gì?)',
    '苹果一斤多少钱？ (Một cân táo bao nhiêu tiền?)',
    '我换人民币 (Tôi đổi tiền Nhân dân tệ)',
    '他住哪儿？ (Ông ấy sống ở đâu?)',
    '我们都是留学生 (Chúng tôi đều là lưu học sinh)',
    '你在哪儿学习汉语？ (Bạn học tiếng Hán ở đâu?)',
    '这是不是中药？ (Đây có phải thuốc Đông y không?)',
    '你的车是新的还是旧的？ (Xe bạn mới hay cũ?)',
    '你们公司有多少职员？ (Công ty bạn có bao nhiêu nhân viên?)'
  ];

  // --------------------------------------------------------------------------
  // 2. TOÀN BỘ TỪ VỰNG BÀI 1 – 15 (CHUẨN GIÁO TRÌNH + TỪ BỔ SUNG + TÊN RIÊNG)
  // Cấu trúc tuple: [bài, chữ Hán, pinyin, từ loại, nghĩa tiếng Việt]
  // Đã kiểm soát không trùng lặp key chữ Hán để đồng bộ SRS / Quiz / Game.
  // --------------------------------------------------------------------------
  const RAW_VOCAB = [
    // === BÀI 1: 你好！ ===
    [1, '你', 'nǐ', 'Đại từ', 'bạn, anh, chị, cậu'],
    [1, '好', 'hǎo', 'Tính từ', 'tốt, khỏe, đẹp'],
    [1, '你好', 'nǐ hǎo', 'Cụm từ', 'xin chào'],
    [1, '一', 'yī', 'Số từ', 'số một (1)'],
    [1, '五', 'wǔ', 'Số từ', 'số năm (5)'],
    [1, '八', 'bā', 'Số từ', 'số tám (8)'],
    [1, '大', 'dà', 'Tính từ', 'to, lớn'],
    [1, '不', 'bù', 'Phó từ', 'không (biến thành bú trước thanh 4)'],
    [1, '口', 'kǒu', 'Danh/Lượng', 'miệng; nhân khẩu'],
    [1, '白', 'bái', 'Tính từ', 'màu trắng'],
    [1, '女', 'nǚ', 'Tính từ', 'nữ, giới nữ, con gái'],
    [1, '马', 'mǎ', 'Danh từ', 'con ngựa (cũng là họ Mã)'],

    // === BÀI 2: 汉语不太难 ===
    [2, '忙', 'máng', 'Tính từ', 'bận, bận rộn'],
    [2, '吗', 'ma', 'Trợ từ', 'không? (cuối câu hỏi có/không)'],
    [2, '很', 'hěn', 'Phó từ', 'rất'],
    [2, '汉语', 'Hànyǔ', 'Danh từ', 'tiếng Hán, tiếng Trung'],
    [2, '难', 'nán', 'Tính từ', 'khó'],
    [2, '太', 'tài', 'Phó từ', 'quá, lắm'],
    [2, '爸爸', 'bàba', 'Danh từ', 'bố, ba'],
    [2, '妈妈', 'māma', 'Danh từ', 'mẹ, má'],
    [2, '他', 'tā', 'Đại từ', 'anh ấy, ông ấy'],
    [2, '她', 'tā', 'Đại từ', 'cô ấy, bà ấy'],
    [2, '男', 'nán', 'Tính từ', 'nam, nam giới, con trai'],
    [2, '哥哥', 'gēge', 'Danh từ', 'anh trai'],
    [2, '弟弟', 'dìdi', 'Danh từ', 'em trai'],
    [2, '妹妹', 'mèimei', 'Danh từ', 'em gái'],

    // === BÀI 3: 明天见 ===
    [3, '学', 'xué', 'Động từ', 'học'],
    [3, '英语', 'Yīngyǔ', 'Danh từ', 'tiếng Anh'],
    [3, '阿拉伯语', 'Ālābóyǔ', 'Danh từ', 'tiếng Ả Rập'],
    [3, '德语', 'Déyǔ', 'Danh từ', 'tiếng Đức'],
    [3, '俄语', 'Éyǔ', 'Danh từ', 'tiếng Nga'],
    [3, '法语', 'Fǎyǔ', 'Danh từ', 'tiếng Pháp'],
    [3, '韩国语', 'Hánguóyǔ', 'Danh từ', 'tiếng Hàn Quốc'],
    [3, '日语', 'Rìyǔ', 'Danh từ', 'tiếng Nhật'],
    [3, '西班牙语', 'Xībānyáyǔ', 'Danh từ', 'tiếng Tây Ban Nha'],
    [3, '对', 'duì', 'Tính từ', 'đúng, phải'],
    [3, '明天', 'míngtiān', 'Danh từ', 'ngày mai'],
    [3, '见', 'jiàn', 'Động từ', 'gặp, thấy'],
    [3, '去', 'qù', 'Động từ', 'đi, đến'],
    [3, '邮局', 'yóujú', 'Danh từ', 'bưu điện'],
    [3, '寄', 'jì', 'Động từ', 'gửi (thư/đồ)'],
    [3, '信', 'xìn', 'Danh từ', 'bức thư, tín thư'],
    [3, '银行', 'yínháng', 'Danh từ', 'ngân hàng'],
    [3, '取', 'qǔ', 'Động từ', 'rút, lấy'],
    [3, '钱', 'qián', 'Danh từ', 'tiền'],
    [3, '六', 'liù', 'Số từ', 'số sáu (6)'],
    [3, '七', 'qī', 'Số từ', 'số bảy (7)'],
    [3, '九', 'jiǔ', 'Số từ', 'số chín (9)'],
    [3, '北京', 'Běijīng', 'Tên riêng', 'Bắc Kinh'],

    // === BÀI 4: 你去哪儿？ ===
    [4, '今天', 'jīntiān', 'Danh từ', 'hôm nay'],
    [4, '天', 'tiān', 'Danh từ', 'ngày, bầu trời'],
    [4, '昨天', 'zuótiān', 'Danh từ', 'hôm qua'],
    [4, '星期', 'xīngqī', 'Danh từ', 'tuần, thứ'],
    [4, '星期一', 'xīngqīyī', 'Danh từ', 'thứ Hai'],
    [4, '星期二', 'xīngqī\'èr', 'Danh từ', 'thứ Ba'],
    [4, '星期三', 'xīngqīsān', 'Danh từ', 'thứ Tư'],
    [4, '星期四', 'xīngqīsì', 'Danh từ', 'thứ Năm'],
    [4, '星期五', 'xīngqīwǔ', 'Danh từ', 'thứ Sáu'],
    [4, '星期六', 'xīngqīliù', 'Danh từ', 'thứ Bảy'],
    [4, '星期天', 'xīngqītiān', 'Danh từ', 'Chủ nhật'],
    [4, '几', 'jǐ', 'Đại từ', 'mấy, vài (số nhỏ)'],
    [4, '二', 'èr', 'Số từ', 'số hai (2)'],
    [4, '三', 'sān', 'Số từ', 'số ba (3)'],
    [4, '四', 'sì', 'Số từ', 'số bốn (4)'],
    [4, '哪儿', 'nǎr', 'Đại từ', 'đâu, ở đâu'],
    [4, '那儿', 'nàr', 'Đại từ', 'chỗ đó, ở kia'],
    [4, '我', 'wǒ', 'Đại từ', 'tôi, mình'],
    [4, '回', 'huí', 'Động từ', 'về, quay lại'],
    [4, '学校', 'xuéxiào', 'Danh từ', 'trường học'],
    [4, '再见', 'zàijiàn', 'Cụm từ', 'tạm biệt, hẹn gặp lại'],
    [4, '对不起', 'duìbuqǐ', 'Cụm từ', 'xin lỗi'],
    [4, '没关系', 'méi guānxi', 'Cụm từ', 'không sao, không có gì'],
    [4, '天安门', 'Tiān\'ānmén', 'Tên riêng', 'Thiên An Môn'],

    // === BÀI 5: 这是王老师 ===
    [5, '这', 'zhè', 'Đại từ', 'đây, này'],
    [5, '是', 'shì', 'Động từ', 'là, đúng'],
    [5, '老师', 'lǎoshī', 'Danh từ', 'thầy giáo, cô giáo'],
    [5, '您', 'nín', 'Đại từ', 'ngài, ông/bà (kính trọng)'],
    [5, '请', 'qǐng', 'Động từ', 'mời, xin'],
    [5, '进', 'jìn', 'Động từ', 'vào'],
    [5, '坐', 'zuò', 'Động từ', 'ngồi'],
    [5, '喝', 'hē', 'Động từ', 'uống'],
    [5, '茶', 'chá', 'Danh từ', 'trà, nước chè'],
    [5, '谢谢', 'xièxie', 'Động từ', 'cảm ơn'],
    [5, '不客气', 'bú kèqi', 'Cụm từ', 'đừng khách sáo, không có gì'],
    [5, '客气', 'kèqi', 'Tính từ', 'khách sáo, lịch sự'],
    [5, '工作', 'gōngzuò', 'Động/Danh', 'làm việc, công việc'],
    [5, '身体', 'shēntǐ', 'Danh từ', 'sức khỏe, cơ thể'],
    [5, '十', 'shí', 'Số từ', 'số mười (10)'],
    [5, '日', 'rì', 'Danh từ', 'ngày, mặt trời'],
    [5, '王', 'Wáng', 'Tên riêng', 'họ Vương'],

    // === BÀI 6: 我学习汉语 ===
    [6, '请问', 'qǐngwèn', 'Động từ', 'xin hỏi, cho tôi hỏi'],
    [6, '问', 'wèn', 'Động từ', 'hỏi'],
    [6, '贵姓', 'guìxìng', 'Cụm từ', 'quý danh (hỏi họ lịch sự)'],
    [6, '姓', 'xìng', 'Động/Danh', 'họ, mang họ'],
    [6, '叫', 'jiào', 'Động từ', 'gọi, tên là'],
    [6, '名字', 'míngzi', 'Danh từ', 'tên'],
    [6, '哪', 'nǎ', 'Đại từ', 'nào'],
    [6, '国', 'guó', 'Danh từ', 'nước, quốc gia'],
    [6, '中国', 'Zhōngguó', 'Tên riêng', 'Trung Quốc'],
    [6, '德国', 'Déguó', 'Tên riêng', 'nước Đức'],
    [6, '俄国', 'Éguó', 'Tên riêng', 'nước Nga'],
    [6, '法国', 'Fǎguó', 'Tên riêng', 'nước Pháp'],
    [6, '韩国', 'Hánguó', 'Tên riêng', 'Hàn Quốc'],
    [6, '美国', 'Měiguó', 'Tên riêng', 'nước Mỹ'],
    [6, '日本', 'Rìběn', 'Tên riêng', 'Nhật Bản'],
    [6, '英国', 'Yīngguó', 'Tên riêng', 'nước Anh'],
    [6, '越南', 'Yuènán', 'Tên riêng', 'Việt Nam'],
    [6, '越南语', 'Yuènányǔ', 'Danh từ', 'tiếng Việt'],
    [6, '人', 'rén', 'Danh từ', 'người'],
    [6, '学习', 'xuéxí', 'Động từ', 'học tập'],
    [6, '汉字', 'Hànzì', 'Danh từ', 'chữ Hán'],
    [6, '发音', 'fāyīn', 'Danh/Động', 'phát âm'],
    [6, '什么', 'shénme', 'Đại từ', 'cái gì, gì'],
    [6, '书', 'shū', 'Danh từ', 'sách'],
    [6, '谁', 'shéi', 'Đại từ', 'ai (còn đọc shuí)'],
    [6, '的', 'de', 'Trợ từ', 'của (trợ từ kết cấu)'],
    [6, '那', 'nà', 'Đại từ', 'kia, đó, đấy'],
    [6, '杂志', 'zázhì', 'Danh từ', 'tạp chí'],
    [6, '文', 'wén', 'Danh từ', 'văn tự, chữ viết'],
    [6, '中文', 'Zhōngwén', 'Danh từ', 'Trung văn, chữ Trung'],
    [6, '阿拉伯文', 'Ālābówén', 'Danh từ', 'chữ Ả Rập'],
    [6, '德文', 'Déwén', 'Danh từ', 'chữ Đức'],
    [6, '俄文', 'Éwén', 'Danh từ', 'chữ Nga'],
    [6, '法文', 'Fǎwén', 'Danh từ', 'chữ Pháp'],
    [6, '韩文', 'Hánwén', 'Danh từ', 'chữ Hàn'],
    [6, '日文', 'Rìwén', 'Danh từ', 'chữ Nhật'],
    [6, '西班牙文', 'Xībānyáwén', 'Danh từ', 'chữ Tây Ban Nha'],
    [6, '英文', 'Yīngwén', 'Danh từ', 'chữ Anh, tiếng Anh'],
    [6, '朋友', 'péngyou', 'Danh từ', 'bạn bè'],
    [6, '麦克', 'Màikè', 'Tên riêng', 'Mike (Mai-cơ)'],
    [6, '张东', 'Zhāng Dōng', 'Tên riêng', 'Trương Đông'],

    // === BÀI 7: 你吃什么？ ===
    [7, '中午', 'zhōngwǔ', 'Danh từ', 'buổi trưa'],
    [7, '吃', 'chī', 'Động từ', 'ăn'],
    [7, '饭', 'fàn', 'Danh từ', 'cơm, bữa ăn'],
    [7, '食堂', 'shítáng', 'Danh từ', 'nhà ăn, căng tin'],
    [7, '馒头', 'mántou', 'Danh từ', 'bánh màn thầu (không nhân)'],
    [7, '米饭', 'mǐfàn', 'Danh từ', 'cơm trắng'],
    [7, '米', 'mǐ', 'Danh từ', 'gạo'],
    [7, '要', 'yào', 'Động từ', 'muốn, cần, gọi món'],
    [7, '个', 'gè', 'Lượng từ', 'cái, chiếc, người'],
    [7, '碗', 'wǎn', 'Lượng/Danh', 'bát, cái bát'],
    [7, '鸡蛋', 'jīdàn', 'Danh từ', 'trứng gà'],
    [7, '鸡', 'jī', 'Danh từ', 'con gà'],
    [7, '蛋', 'dàn', 'Danh từ', 'trứng'],
    [7, '汤', 'tāng', 'Danh từ', 'canh, súp'],
    [7, '啤酒', 'píjiǔ', 'Danh từ', 'bia'],
    [7, '酒', 'jiǔ', 'Danh từ', 'rượu'],
    [7, '这些', 'zhèxiē', 'Đại từ', 'những cái này'],
    [7, '些', 'xiē', 'Lượng từ', 'vài, một số, những'],
    [7, '一些', 'yìxiē', 'Số lượng', 'một ít, một số'],
    [7, '那些', 'nàxiē', 'Đại từ', 'những cái kia'],
    [7, '饺子', 'jiǎozi', 'Danh từ', 'sủi cảo, há cảo'],
    [7, '包子', 'bāozi', 'Danh từ', 'bánh bao (có nhân)'],
    [7, '面条', 'miàntiáo', 'Danh từ', 'mì sợi'],
    [7, '玛丽', 'Mǎlì', 'Tên riêng', 'Mary (Ma-li)'],

    // === BÀI 8: 苹果一斤多少钱？ ===
    [8, '买', 'mǎi', 'Động từ', 'mua'],
    [8, '水果', 'shuǐguǒ', 'Danh từ', 'hoa quả, trái cây'],
    [8, '果', 'guǒ', 'Danh từ', 'quả, trái'],
    [8, '苹果', 'píngguǒ', 'Danh từ', 'quả táo'],
    [8, '斤', 'jīn', 'Lượng từ', 'cân Trung Quốc (500g)'],
    [8, '公斤', 'gōngjīn', 'Lượng từ', 'kilôgam (1 kg = 2 cân TQ)'],
    [8, '贵', 'guì', 'Tính từ', 'đắt, quý'],
    [8, '便宜', 'piányi', 'Tính từ', 'rẻ'],
    [8, '了', 'le', 'Trợ từ', 'rồi (trợ từ ngữ khí)'],
    [8, '吧', 'ba', 'Trợ từ', 'đi, nhé, nhỉ (thương lượng)'],
    [8, '多少', 'duōshao', 'Đại từ', 'bao nhiêu'],
    [8, '多', 'duō', 'Tính từ', 'nhiều; hơn'],
    [8, '少', 'shǎo', 'Tính từ', 'ít'],
    [8, '块', 'kuài', 'Lượng từ', 'đồng, tệ (khẩu ngữ)'],
    [8, '元', 'yuán', 'Lượng từ', 'tệ, nguyên (văn viết)'],
    [8, '毛', 'máo', 'Lượng từ', 'hào (1/10 tệ, khẩu ngữ)'],
    [8, '角', 'jiǎo', 'Lượng từ', 'giác, hào (văn viết)'],
    [8, '分', 'fēn', 'Lượng từ', 'xu, phân (1/100 tệ)'],
    [8, '盾', 'dùn', 'Lượng từ', 'đồng (đơn vị tiền tệ VN)'],
    [8, '还', 'hái', 'Phó từ', 'vẫn, còn, thêm'],
    [8, '别的', 'biéde', 'Đại từ', 'cái khác, thứ khác'],
    [8, '橘子', 'júzi', 'Danh từ', 'quả quýt'],
    [8, '怎么', 'zěnme', 'Đại từ', 'thế nào, như thế nào'],
    [8, '卖', 'mài', 'Động từ', 'bán'],
    [8, '两', 'liǎng', 'Số từ', 'hai (trước lượng từ, 千/万)'],
    [8, '一共', 'yígòng', 'Phó từ', 'tổng cộng, tất cả'],
    [8, '给', 'gěi', 'Động/Giới', 'đưa cho, tặng cho'],
    [8, '找', 'zhǎo', 'Động từ', 'trả lại tiền thừa; tìm kiếm'],
    [8, '半', 'bàn', 'Số từ', 'một nửa, rưỡi'],
    [8, '西瓜', 'xīguā', 'Danh từ', 'dưa hấu'],
    [8, '香蕉', 'xiāngjiāo', 'Danh từ', 'quả chuối'],
    [8, '梨', 'lí', 'Danh từ', 'quả lê'],
    [8, '草莓', 'cǎoméi', 'Danh từ', 'dâu tây'],

    // === BÀI 9: 我换人民币 ===
    [9, '下午', 'xiàwǔ', 'Danh từ', 'buổi chiều'],
    [9, '上午', 'shàngwǔ', 'Danh từ', 'buổi sáng'],
    [9, '图书馆', 'túshūguǎn', 'Danh từ', 'thư viện'],
    [9, '换', 'huàn', 'Động từ', 'đổi, thay đổi'],
    [9, '小姐', 'xiǎojiě', 'Danh từ', 'cô gái, tiểu thư'],
    [9, '营业员', 'yíngyèyuán', 'Danh từ', 'nhân viên giao dịch/bán hàng'],
    [9, '人民币', 'Rénmínbì', 'Danh từ', 'Nhân dân tệ (RMB)'],
    [9, '人民', 'rénmín', 'Danh từ', 'nhân dân'],
    [9, '美元', 'Měiyuán', 'Danh từ', 'Đô la Mỹ (USD)'],
    [9, '港币', 'Gǎngbì', 'Danh từ', 'Đô la Hồng Kông (HKD)'],
    [9, '日元', 'Rìyuán', 'Danh từ', 'Yên Nhật (JPY)'],
    [9, '欧元', 'Ōuyuán', 'Danh từ', 'Đồng Euro (EUR)'],
    [9, '英镑', 'Yīngbàng', 'Danh từ', 'Bảng Anh (GBP)'],
    [9, '法郎', 'Fǎláng', 'Danh từ', 'Đồng Franc (phụ lục)'],
    [9, '越南盾', 'Yuènándùn', 'Danh từ', 'Đồng Việt Nam (VND)'],
    [9, '百', 'bǎi', 'Số từ', 'trăm (100)'],
    [9, '千', 'qiān', 'Số từ', 'nghìn (1.000)'],
    [9, '万', 'wàn', 'Số từ', 'vạn, mười nghìn (10.000)'],
    [9, '等', 'děng', 'Động từ', 'đợi, chờ'],
    [9, '一会儿', 'yíhuìr', 'Cụm từ', 'một lát, một lúc'],
    [9, '先生', 'xiānsheng', 'Danh từ', 'ông, ngài, tiên sinh'],
    [9, '数', 'shǔ', 'Động từ', 'đếm (tiền/số lượng)'],

    // === BÀI 10: 他住哪儿？ ===
    [10, '办公室', 'bàngōngshì', 'Danh từ', 'văn phòng'],
    [10, '办公', 'bàngōng', 'Động từ', 'làm việc công sở'],
    [10, '职员', 'zhíyuán', 'Danh từ', 'nhân viên'],
    [10, '在', 'zài', 'Động/Giới', 'ở, tại, đang'],
    [10, '家', 'jiā', 'Danh từ', 'nhà, gia đình'],
    [10, '呢', 'ne', 'Trợ từ', 'đâu, đấy, thế còn...?'],
    [10, '住', 'zhù', 'Động từ', 'sống, cư trú, trọ'],
    [10, '楼', 'lóu', 'Danh từ', 'tòa nhà, lầu, tầng'],
    [10, '门', 'mén', 'Danh từ', 'cổng, cửa'],
    [10, '房间', 'fángjiān', 'Danh từ', 'phòng, căn phòng'],
    [10, '号', 'hào', 'Danh từ', 'số (phòng/nhà/điện thoại)'],
    [10, '知道', 'zhīdào', 'Động từ', 'biết'],
    [10, '电话', 'diànhuà', 'Danh từ', 'điện thoại'],
    [10, '电', 'diàn', 'Danh từ', 'điện'],
    [10, '话', 'huà', 'Danh từ', 'lời nói, câu nói'],
    [10, '号码', 'hàomǎ', 'Danh từ', 'mã số, con số'],
    [10, '零', 'líng', 'Số từ', 'số không (0)'],
    [10, '手机', 'shǒujī', 'Danh từ', 'điện thoại di động'],
    [10, '手', 'shǒu', 'Danh từ', 'bàn tay, tay'],
    [10, '李昌浩', 'Lǐ Chānghào', 'Tên riêng', 'Lý Xương Hạo'],

    // === BÀI 11: 我们都是留学生 ===
    [11, '秘书', 'mìshū', 'Danh từ', 'thư ký'],
    [11, '先', 'xiān', 'Phó từ', 'trước, trước tiên'],
    [11, '介绍', 'jièshào', 'Động từ', 'giới thiệu'],
    [11, '一下儿', 'yíxiàr', 'Số lượng', 'một chút, một tí'],
    [11, '位', 'wèi', 'Lượng từ', 'vị (chỉ người, lịch sự)'],
    [11, '教授', 'jiàoshòu', 'Danh từ', 'giáo sư'],
    [11, '校长', 'xiàozhǎng', 'Danh từ', 'hiệu trưởng'],
    [11, '欢迎', 'huānyíng', 'Động từ', 'hoan nghênh, chào đón'],
    [11, '留学生', 'liúxuéshēng', 'Danh từ', 'lưu học sinh, du học sinh'],
    [11, '留学', 'liúxué', 'Động từ', 'du học'],
    [11, '也', 'yě', 'Phó từ', 'cũng'],
    [11, '我们', 'wǒmen', 'Đại từ', 'chúng tôi, chúng ta'],
    [11, '你们', 'nǐmen', 'Đại từ', 'các bạn'],
    [11, '他们', 'tāmen', 'Đại từ', 'họ (nam hoặc cả nam nữ)'],
    [11, '她们', 'tāmen', 'Đại từ', 'họ (toàn nữ)'],
    [11, '都', 'dōu', 'Phó từ', 'đều'],
    [11, '俩', 'liǎ', 'Số lượng', 'hai người (không kèm 个)'],
    [11, '学生', 'xuéshēng', 'Danh từ', 'học sinh, sinh viên'],
    [11, '没什么', 'méi shénme', 'Cụm từ', 'không có gì đâu'],
    [11, '田芳', 'Tián Fāng', 'Tên riêng', 'Điền Phương'],
    [11, '罗兰', 'Luólán', 'Tên riêng', 'Roland'],
    [11, '爱德华', 'Àidéhuá', 'Tên riêng', 'Edward'],

    // === BÀI 12: 你在哪儿学习汉语？ ===
    [12, '语言', 'yǔyán', 'Danh từ', 'ngôn ngữ'],
    [12, '大学', 'dàxué', 'Danh từ', 'trường đại học'],
    [12, '学院', 'xuéyuàn', 'Danh từ', 'học viện'],
    [12, '觉得', 'juéde', 'Động từ', 'cảm thấy, cho rằng'],
    [12, '怎么样', 'zěnmeyàng', 'Đại từ', 'như thế nào?'],
    [12, '语法', 'yǔfǎ', 'Danh từ', 'ngữ pháp'],
    [12, '听', 'tīng', 'Động từ', 'nghe'],
    [12, '说', 'shuō', 'Động từ', 'nói'],
    [12, '读', 'dú', 'Động từ', 'đọc'],
    [12, '写', 'xiě', 'Động từ', 'viết'],
    [12, '和', 'hé', 'Liên từ', 'và, với'],
    [12, '比较', 'bǐjiào', 'Phó từ', 'tương đối, khá'],
    [12, '容易', 'róngyì', 'Tính từ', 'dễ dàng'],
    [12, '但是', 'dànshì', 'Liên từ', 'nhưng, nhưng mà'],
    [12, '新', 'xīn', 'Tính từ', 'mới'],
    [12, '同学', 'tóngxué', 'Danh từ', 'bạn cùng lớp'],
    [12, '同屋', 'tóngwū', 'Danh từ', 'bạn cùng phòng'],
    [12, '班', 'bān', 'Danh từ', 'lớp, ban'],
    [12, '北京语言大学', 'Běijīng Yǔyán Dàxué', 'Tên riêng', 'ĐH Ngôn ngữ Bắc Kinh'],
    [12, '林', 'Lín', 'Tên riêng', 'họ Lâm (rừng)'],

    // === BÀI 13: 这是不是中药？ ===
    [13, '箱子', 'xiāngzi', 'Danh từ', 'vali, rương, hòm'],
    [13, '有', 'yǒu', 'Động từ', 'có'],
    [13, '没有', 'méiyǒu', 'Động từ', 'không có'],
    [13, '没', 'méi', 'Phó từ', 'không (dùng trước 有)'],
    [13, '重', 'zhòng', 'Tính từ', 'nặng'],
    [13, '轻', 'qīng', 'Tính từ', 'nhẹ'],
    [13, '黑', 'hēi', 'Tính từ', 'màu đen'],
    [13, '红', 'hóng', 'Tính từ', 'màu đỏ'],
    [13, '旧', 'jiù', 'Tính từ', 'cũ (đồ vật)'],
    [13, '老', 'lǎo', 'Tính từ', 'già, lâu đời'],
    [13, '药', 'yào', 'Danh từ', 'thuốc, dược phẩm'],
    [13, '中药', 'zhōngyào', 'Danh từ', 'thuốc Đông y, thuốc Bắc'],
    [13, '西药', 'xīyào', 'Danh từ', 'thuốc Tây y'],
    [13, '茶叶', 'cháyè', 'Danh từ', 'lá trà, chè khô'],
    [13, '里', 'lǐ', 'Phương vị', 'bên trong, ở trong'],
    [13, '东西', 'dōngxi', 'Danh từ', 'đồ vật, đồ đạc'],
    [13, '日用品', 'rìyòngpǐn', 'Danh từ', 'đồ dùng hằng ngày'],
    [13, '件', 'jiàn', 'Lượng từ', 'chiếc, bộ (quần áo)'],
    [13, '衣服', 'yīfu', 'Danh từ', 'quần áo'],
    [13, '毛衣', 'máoyī', 'Danh từ', 'áo len'],
    [13, '把', 'bǎ', 'Lượng từ', 'chiếc (ô, ghế, vật có tay cầm)'],
    [13, '雨伞', 'yǔsǎn', 'Danh từ', 'cái ô, cây dù'],
    [13, '瓶', 'píng', 'Lượng từ', 'chai, lọ, bình'],
    [13, '香水', 'xiāngshuǐ', 'Danh từ', 'nước hoa'],
    [13, '本', 'běn', 'Lượng từ', 'quyển, cuốn (sách/từ điển)'],
    [13, '本子', 'běnzi', 'Danh từ', 'quyển vở'],
    [13, '词典', 'cídiǎn', 'Danh từ', 'từ điển'],
    [13, '张', 'zhāng', 'Lượng từ', 'tờ, tấm, chiếc (ảnh/đĩa CD)'],
    [13, '光盘', 'guāngpán', 'Danh từ', 'đĩa quang, đĩa CD'],
    [13, '支', 'zhī', 'Lượng từ', 'cây, chiếc (bút, vật dài)'],
    [13, '笔', 'bǐ', 'Danh từ', 'cây bút'],
    [13, '椅子', 'yǐzi', 'Danh từ', 'cái ghế'],
    [13, '地图', 'dìtú', 'Danh từ', 'bản đồ'],

    // === BÀI 14: 你的车是新的还是旧的？ ===
    [14, '经理', 'jīnglǐ', 'Danh từ', 'giám đốc'],
    [14, '好久', 'hǎojiǔ', 'Cụm từ', 'lâu lắm, rất lâu'],
    [14, '啊', 'a', 'Thán từ', 'à, a (biểu cảm ngạc nhiên)'],
    [14, '马马虎虎', 'mǎmahūhū', 'Thành ngữ', 'tạm tạm, bình thường'],
    [14, '最近', 'zuìjìn', 'Danh từ', 'gần đây, dạo này'],
    [14, '刚', 'gāng', 'Phó từ', 'vừa mới'],
    [14, '开学', 'kāixué', 'Động từ', 'khai giảng, nhập học'],
    [14, '开', 'kāi', 'Động từ', 'mở, khai mạc, lái xe'],
    [14, '有点儿', 'yǒudiǎnr', 'Phó từ', 'hơi (trước tính từ chưa ưng ý)'],
    [14, '点儿', 'diǎnr', 'Số lượng', 'một chút, một ít'],
    [14, '还是', 'háishi', 'Liên từ', 'hay là (câu hỏi lựa chọn)'],
    [14, '咖啡', 'kāfēi', 'Danh từ', 'cà phê'],
    [14, '杯', 'bēi', 'Lượng/Danh', 'cốc, ly'],
    [14, '颜色', 'yánsè', 'Danh từ', 'màu sắc'],
    [14, '蓝', 'lán', 'Tính từ', 'màu xanh lam'],
    [14, '黄', 'huáng', 'Tính từ', 'màu vàng'],
    [14, '绿', 'lǜ', 'Tính từ', 'màu xanh lá cây'],
    [14, '紫', 'zǐ', 'Tính từ', 'màu tím'],
    [14, '灰', 'huī', 'Tính từ', 'màu xám'],
    [14, '粉红', 'fěnhóng', 'Tính từ', 'màu hồng phấn'],
    [14, '辆', 'liàng', 'Lượng từ', 'chiếc (xe cộ)'],
    [14, '车', 'chē', 'Danh từ', 'xe'],
    [14, '自行车', 'zìxíngchē', 'Danh từ', 'xe đạp'],
    [14, '汽车', 'qìchē', 'Danh từ', 'xe hơi, ô tô'],
    [14, '摩托车', 'mótuōchē', 'Danh từ', 'xe máy, mô tô'],
    [14, '出租车', 'chūzūchē', 'Danh từ', 'xe taxi'],
    [14, '公共汽车', 'gōnggòng qìchē', 'Danh từ', 'xe buýt'],
    [14, '飞机', 'fēijī', 'Danh từ', 'máy bay'],
    [14, '火车', 'huǒchē', 'Danh từ', 'tàu hỏa'],
    [14, '关', 'Guān', 'Tên riêng', 'họ Quan'],

    // === BÀI 15: 你们公司有多少职员？ / 你家有几口人？ ===
    [15, '全', 'quán', 'Tính từ', 'toàn bộ, cả'],
    [15, '照片', 'zhàopiàn', 'Danh từ', 'bức ảnh, tấm hình'],
    [15, '看', 'kàn', 'Động từ', 'xem, nhìn, đọc'],
    [15, '姐姐', 'jiějie', 'Danh từ', 'chị gái'],
    [15, '只', 'zhǐ', 'Phó từ', 'chỉ, chỉ có (khác zhī: con)'],
    [15, '做', 'zuò', 'Động từ', 'làm'],
    [15, '大夫', 'dàifu', 'Danh từ', 'bác sĩ, đại phu'],
    [15, '医生', 'yīshēng', 'Danh từ', 'bác sĩ'],
    [15, '医院', 'yīyuàn', 'Danh từ', 'bệnh viện'],
    [15, '护士', 'hùshi', 'Danh từ', 'y tá'],
    [15, '公司', 'gōngsī', 'Danh từ', 'công ty'],
    [15, '商店', 'shāngdiàn', 'Danh từ', 'cửa hàng'],
    [15, '律师', 'lǜshī', 'Danh từ', 'luật sư'],
    [15, '外贸', 'wàimào', 'Danh từ', 'ngoại thương, thương mại QT'],
    [15, '小', 'xiǎo', 'Tính từ', 'nhỏ, bé'],
    [15, '大概', 'dàgài', 'Phó từ', 'khoảng, đại khái'],
    [15, '外国', 'wàiguó', 'Danh từ', 'nước ngoài'],
    [15, '员工', 'yuángōng', 'Danh từ', 'nhân viên, công nhân viên'],
    [15, '几口人', 'jǐ kǒu rén', 'Cụm từ', 'mấy người (trong gia đình)'],
    [15, '爱人', 'àiren', 'Danh từ', 'vợ/chồng, bạn đời'],
    [15, '猫', 'māo', 'Danh từ', 'con mèo'],
    [15, '狗', 'gǒu', 'Danh từ', 'con chó'],
  ];

  // --------------------------------------------------------------------------
  // 3. KHO CHỮ HÁN LUYỆN VIẾT (ĐẦY ĐỦ BỘ THỦ & MẸO NHỚ CHO TOÀN BỘ BÀI 1–15)
  // Cấu trúc tuple: [bài, chữ, pinyin, nghĩa ngắn, từ ghép, gợi ý bộ thủ/số nét]
  // --------------------------------------------------------------------------
  const RAW_CHARS = [
    // Bài 1
    [1, '你', 'nǐ', 'bạn, cậu', '你好 (xin chào)', 'Bộ Nhân đứng (亻) + 尔 (7 nét)'],
    [1, '好', 'hǎo', 'tốt, khỏe', '你好 (xin chào)', 'Bộ Nữ (女) + Tử (子) (6 nét)'],
    [1, '一', 'yī', 'một', '一个 (1 cái)', '1 nét ngang duy nhất'],
    [1, '五', 'wǔ', 'năm', '五斤 (5 cân)', '4 nét: ngang, sổ, ngang gập, ngang'],
    [1, '八', 'bā', 'tám', '八月 (tháng 8)', '2 nét: phẩy trái, mác phải mở rộng'],
    [1, '大', 'dà', 'to, lớn', '大学 (đại học)', 'Hình người dang rộng tay chân (3 nét)'],
    [1, '不', 'bù', 'không', '不好 (không tốt)', '4 nét: ngang, phẩy, sổ, chấm'],
    [1, '口', 'kǒu', 'miệng, nhân khẩu', '几口人 (mấy người)', 'Khung vuông: sổ, ngang gập, đóng đáy (3 nét)'],
    [1, '白', 'bái', 'màu trắng', '白色 (màu trắng)', 'Phẩy ngắn trên + chữ 日 (5 nét)'],
    [1, '女', 'nǚ', 'nữ, con gái', '女孩 (cô gái)', '3 nét: phẩy chấm, phẩy, ngang cuối'],
    [1, '马', 'mǎ', 'con ngựa', '马马虎虎 (tạm tạm)', 'Hình con ngựa cách điệu (3 nét)'],
    // Bài 2
    [2, '忙', 'máng', 'bận', '很忙 (rất bận)', 'Bộ Tâm đứng (忄) + 亡 (6 nét)'],
    [2, '吗', 'ma', 'không? (hỏi)', '好吗 (khỏe không)', 'Bộ Khẩu (口) + 马 (6 nét)'],
    [2, '很', 'hěn', 'rất', '很好 (rất tốt)', 'Bộ Xích (彳) + 艮 (9 nét)'],
    [2, '汉', 'Hàn', 'Hán', '汉语 (tiếng Hán)', 'Bộ Thủy (氵) + 又 (5 nét)'],
    [2, '语', 'yǔ', 'ngôn ngữ', '汉语 (tiếng Hán)', 'Bộ Ngôn (讠) + 吾 (9 nét)'],
    [2, '难', 'nán', 'khó', '不太难 (không khó lắm)', '又 bên trái + bộ Chuy (隹) (10 nét)'],
    [2, '太', 'tài', 'quá, lắm', '太好了 (tốt quá)', 'Chữ 大 thêm dấu chấm dưới (4 nét)'],
    [2, '爸', 'bà', 'bố, ba', '爸爸 (bố)', 'Bộ Phụ (父) + 巴 (8 nét)'],
    [2, '妈', 'mā', 'mẹ, má', '妈妈 (mẹ)', 'Bộ Nữ (女) + 马 (mượn âm) (6 nét)'],
    [2, '他', 'tā', 'anh ấy', '他们 (họ)', 'Bộ Nhân đứng (亻) + 也 (5 nét)'],
    [2, '她', 'tā', 'cô ấy', '她们 (các cô ấy)', 'Bộ Nữ (女) + 也 (6 nét)'],
    [2, '男', 'nán', 'nam giới', '男同学 (bạn nam)', 'Trên ruộng 田, dưới sức lực 力 (7 nét)'],
    [2, '哥', 'gē', 'anh trai', '哥哥 (anh trai)', 'Hai chữ 可 chồng lên nhau (10 nét)'],
    [2, '弟', 'dì', 'em trai', '弟弟 (em trai)', 'Chú ý hai chấm đầu và nét phẩy dài (7 nét)'],
    [2, '妹', 'mèi', 'em gái', '妹妹 (em gái)', 'Bộ Nữ (女) + 未 (8 nét)'],
    // Bài 3
    [3, '学', 'xué', 'học', '学习 (học tập)', 'Đứa trẻ 子 ngồi dưới mái nhà học (8 nét)'],
    [3, '英', 'Yīng', 'Anh, anh hùng', '英语 (tiếng Anh)', 'Bộ Thảo (艹) + 央 (8 nét)'],
    [3, '阿', 'ā', 'Ả (phiên âm)', '阿拉伯语 (tiếng Ả Rập)', 'Bộ Phụ (阝) + 可 (7 nét)'],
    [3, '拉', 'lā', 'kéo, La (phiên âm)', '阿拉伯语', 'Bộ Tài gẩy (扌) + 立 (8 nét)'],
    [3, '伯', 'bó', 'bác, Bá', '阿拉伯语', 'Bộ Nhân đứng (亻) + 白 (7 nét)'],
    [3, '德', 'dé', 'Đức, đạo đức', '德语 (tiếng Đức)', 'Bộ Xích (彳) + phần phải có 心 (15 nét)'],
    [3, '俄', 'É', 'Nga', '俄语 (tiếng Nga)', 'Bộ Nhân đứng (亻) + 我 (9 nét)'],
    [3, '法', 'fǎ', 'Pháp, phép tắc', '法语 (tiếng Pháp)', 'Bộ Thủy (氵) + 去 (8 nét)'],
    [3, '韩', 'Hán', 'Hàn (Hàn Quốc)', '韩国 (Hàn Quốc)', 'Trái chữ trên dưới 十+日+十, phải 韦 (12 nét)'],
    [3, '日', 'rì', 'ngày, Nhật', '日语 (tiếng Nhật)', 'Hình mặt trời vuông (4 nét)'],
    [3, '西', 'xī', 'tây, Tây', '西瓜 (dưa hấu)', 'Khung có hai nét trong, đóng đáy (6 nét)'],
    [3, '班', 'bān', 'lớp, ban', '103班 (lớp 103)', 'Hai chữ 王 kẹp nét chấm phẩy ở giữa (10 nét)'],
    [3, '牙', 'yá', 'răng, Nha', '西班牙 (Tây Ban Nha)', 'Ngang, sổ gập, sổ móc, phẩy (4 nét)'],
    [3, '对', 'duì', 'đúng, đối', '对不起 (xin lỗi)', 'Chữ 又 + 寸 (5 nét)'],
    [3, '明', 'míng', 'sáng, mai', '明天 (ngày mai)', 'Bộ Nhật (日) + Nguyệt (月) (8 nét)'],
    [3, '天', 'tiān', 'trời, ngày', '今天 (hôm nay)', 'Ngang trên chữ 大 (4 nét)'],
    [3, '见', 'jiàn', 'gặp, thấy', '明天见 (mai gặp)', 'Khung mắt đơn + hai chân dưới (4 nét)'],
    [3, '去', 'qù', 'đi', '去银行 (đi ngân hàng)', 'Bộ Thổ (土) trên + 厶 dưới (5 nét)'],
    [3, '邮', 'yóu', 'bưu điện', '邮局 (bưu điện)', 'Chữ 由 + bộ Ấp (阝) phải (7 nét)'],
    [3, '局', 'jú', 'cục, sở', '邮局 (bưu điện)', 'Khung 尸 + ngang gập móc + 口 (7 nét)'],
    [3, '寄', 'jì', 'gửi', '寄信 (gửi thư)', 'Mái nhà (宀) + 大 + 可 (11 nét)'],
    [3, '信', 'xìn', 'thư, tin', '寄信 (gửi thư)', 'Bộ Nhân đứng (亻) + 言 (9 nét)'],
    [3, '银', 'yín', 'bạc, ngân', '银行 (ngân hàng)', 'Bộ Kim (钅) + 艮 (11 nét)'],
    [3, '行', 'háng', 'hàng, đi', '银行 (ngân hàng)', 'Bộ Xích (彳) + 二+亅 (6 nét)'],
    [3, '取', 'qǔ', 'rút, lấy', '取钱 (rút tiền)', 'Bộ Nhĩ (耳) + 又 (8 nét)'],
    [3, '钱', 'qián', 'tiền', '多少钱 (bao nhiêu tiền)', 'Bộ Kim (钅) + 戋 (10 nét)'],
    [3, '六', 'liù', 'sáu', '星期六 (thứ Bảy)', 'Chấm, ngang, phẩy trái, chấm phải (4 nét)'],
    [3, '七', 'qī', 'bảy', '七斤 (7 cân)', '2 nét: ngang hơi hất lên + sổ cong móc'],
    [3, '九', 'jiǔ', 'chín', '九块 (9 tệ)', '2 nét: phẩy + ngang gập cong móc'],
    [3, '北', 'běi', 'bắc', '北京 (Bắc Kinh)', 'Hai người quay lưng vào nhau (5 nét)'],
    [3, '京', 'jīng', 'kinh đô', '北京 (Bắc Kinh)', 'Đầu 亠 + 口 + 小 (8 nét)'],
    // Bài 4
    [4, '今', 'jīn', 'nay', '今天 (hôm nay)', 'Mái 人 + chấm + ngang gập (4 nét)'],
    [4, '昨', 'zuó', 'hôm qua', '昨天 (hôm qua)', 'Bộ Nhật (日) + 乍 (9 nét)'],
    [4, '星', 'xīng', 'ngôi sao', '星期 (tuần, thứ)', 'Bộ Nhật (日) trên + 生 dưới (9 nét)'],
    [4, '期', 'qī', 'kỳ, thời kỳ', '星期天 (Chủ nhật)', 'Chữ 其 + 月 (12 nét)'],
    [4, '几', 'jǐ', 'mấy', '几口人 (mấy người)', '2 nét: phẩy + ngang gập cong móc'],
    [4, '二', 'èr', 'hai', '星期二 (thứ Ba)', '2 nét ngang: ngắn trên, dài dưới'],
    [4, '三', 'sān', 'ba', '三块 (3 tệ)', '3 nét ngang: giữa ngắn nhất'],
    [4, '四', 'sì', 'bốn', '四十 (40)', 'Khung vuông chứa 儿 (vào trước đóng sau) (5 nét)'],
    [4, '哪', 'nǎ', 'nào, đâu', '哪儿 (ở đâu)', 'Bộ Khẩu (口) + 那 (9 nét)'],
    [4, '那', 'nà', 'kia, đó', '那儿 (chỗ kia)', 'Bên trái khung hai ngang + 阝 phải (6 nét)'],
    [4, '儿', 'ér', 'con, âm uốn lưỡi', '哪儿 (ở đâu)', '2 nét: phẩy + sổ cong móc'],
    [4, '我', 'wǒ', 'tôi, mình', '我们 (chúng tôi)', '7 nét: phẩy, ngang, sổ móc, hất, nghiêng móc, phẩy, chấm'],
    [4, '回', 'huí', 'về, quay lại', '回学校 (về trường)', 'Hai khung vuông 口 lồng nhau (6 nét)'],
    [4, '校', 'xiào', 'trường học', '学校 (trường học)', 'Bộ Mộc (木) + 交 (10 nét)'],
    [4, '再', 'zài', 'lại, lần nữa', '再见 (tạm biệt)', 'Ngang + khung + sổ giữa + 2 ngang (6 nét)'],
    [4, '起', 'qǐ', 'dậy, lên', '对不起 (xin lỗi)', 'Bộ Tẩu (走) + 己 (10 nét)'],
    [4, '没', 'méi', 'không có', '没关系 (không sao)', 'Bộ Thủy (氵) + 几 + 又 (7 nét)'],
    [4, '关', 'guān', 'đóng, họ Quan', '没关系 (không sao)', 'Hai chấm trên + 天 (6 nét)'],
    [4, '系', 'xì', 'quan hệ, khoa', '没关系 (không sao)', 'Nét phẩy trên + 糸 dưới (7 nét)'],
    [4, '安', 'ān', 'yên bình', '天安门 (Thiên An Môn)', 'Mái nhà (宀) che người phụ nữ (女) (6 nét)'],
    [4, '门', 'mén', 'cửa, cổng', '一门 (cổng 1)', '3 nét: chấm, sổ, ngang gập móc'],
    // Bài 5
    [5, '这', 'zhè', 'đây, này', '这是 (đây là)', 'Viết 文 trước, bộ Quai xước (辶) sau (7 nét)'],
    [5, '是', 'shì', 'là, đúng', '不是 (không phải)', 'Trên 日 + dưới 疋 biến thể (9 nét)'],
    [5, '老', 'lǎo', 'già, lâu, thầy', '老师 (giáo viên)', 'Bộ Lão (老) có phẩy chéo dài (6 nét)'],
    [5, '师', 'shī', 'thầy, sư', '老师 (giáo viên)', 'Trái sổ+phẩy, phải 币 (6 nét)'],
    [5, '您', 'nín', 'ngài (kính trọng)', '您好 (chào ngài)', 'Chữ 你 đặt trên bộ Tâm (心) (11 nét)'],
    [5, '请', 'qǐng', 'mời, xin', '请坐 (mời ngồi)', 'Bộ Ngôn (讠) + 青 (10 nét)'],
    [5, '进', 'jìn', 'vào', '请进 (mời vào)', 'Chữ 井 trước + bộ Quai xước (辶) sau (7 nét)'],
    [5, '坐', 'zuò', 'ngồi', '请坐 (mời ngồi)', 'Hai người (人人) ngồi trên đất (土) (7 nét)'],
    [5, '喝', 'hē', 'uống', '喝茶 (uống trà)', 'Bộ Khẩu (口) + 曷 (12 nét)'],
    [5, '茶', 'chá', 'trà, chè', '茶叶 (lá trà)', 'Bộ Thảo (艹) + 人 + 木 (9 nét)'],
    [5, '谢', 'xiè', 'cảm ơn', '谢谢 (cảm ơn)', 'Bộ Ngôn (讠) + 身 + 寸 (12 nét)'],
    [5, '客', 'kè', 'khách', '不客气 (đừng khách sáo)', 'Mái nhà (宀) + 各 (9 nét)'],
    [5, '气', 'qì', 'khí, hơi', '不客气', 'Phẩy, ngang, ngang, ngang nghiêng móc (4 nét)'],
    [5, '工', 'gōng', 'công việc', '工作 (làm việc)', '3 nét: ngang, sổ, ngang đáy'],
    [5, '作', 'zuò', 'làm', '工作 (làm việc)', 'Bộ Nhân đứng (亻) + 乍 (7 nét)'],
    [5, '身', 'shēn', 'thân thể', '身体 (sức khỏe)', '7 nét có phẩy dài cắt ngang qua'],
    [5, '体', 'tǐ', 'cơ thể, thể', '身体 (sức khỏe)', 'Bộ Nhân đứng (亻) + 本 (7 nét)'],
    [5, '十', 'shí', 'mười', '十块 (10 tệ)', '2 nét: ngang trước, sổ thẳng sau'],
    [5, '王', 'Wáng', 'vua, họ Vương', '王老师 (thầy Vương)', 'Ngang, ngang, sổ giữa, ngang đáy (4 nét)'],
    // Bài 6
    [6, '问', 'wèn', 'hỏi', '请问 (xin hỏi)', 'Khẩu (口) trong cánh cửa (门) (6 nét)'],
    [6, '贵', 'guì', 'đắt, quý', '贵姓 (quý danh)', 'Trên 中 + ngang + dưới 贝 (9 nét)'],
    [6, '姓', 'xìng', 'họ', '我姓陈 (tôi họ Trần)', 'Bộ Nữ (女) + 生 (8 nét)'],
    [6, '叫', 'jiào', 'tên là, gọi', '叫什么 (tên gì)', 'Bộ Khẩu (口) + 丩 (5 nét)'],
    [6, '名', 'míng', 'tên, danh', '名字 (tên)', '夕 (chiều tối) + 口 (miệng) (6 nét)'],
    [6, '字', 'zì', 'chữ', '汉字 (chữ Hán)', 'Mái nhà (宀) che đứa trẻ (子) (6 nét)'],
    [6, '国', 'guó', 'quốc gia', '中国 (Trung Quốc)', 'Viên ngọc (玉) trong khung biên giới (口) (8 nét)'],
    [6, '中', 'Zhōng', 'giữa, Trung', '中国 (Trung Quốc)', 'Khung 口 + sổ thẳng xuyên giữa (4 nét)'],
    [6, '美', 'Měi', 'đẹp, Mỹ', '美国 (nước Mỹ)', 'Chữ 羊 (dê) đặt trên 大 (lớn) (9 nét)'],
    [6, '本', 'běn', 'gốc, quyển', '日本 / 一本书', 'Chữ 木 thêm ngang đánh dấu gốc (5 nét)'],
    [6, '越', 'Yuè', 'Việt, vượt qua', '越南 (Việt Nam)', 'Bộ Tẩu (走) + 戉 (12 nét)'],
    [6, '南', 'nán', 'nam, phía nam', '越南 (Việt Nam)', 'Thập 十 + khung + 羊 thiếu trên (9 nét)'],
    [6, '人', 'rén', 'người', '越南人 (người VN)', '2 nét: phẩy trước, mác sau'],
    [6, '习', 'xí', 'luyện tập', '学习 (học tập)', '3 nét: ngang gập móc, chấm, hất'],
    [6, '发', 'fā', 'phát ra', '发音 (phát âm)', '5 nét: phẩy gập, phẩy, ngang phẩy, mác, chấm'],
    [6, '音', 'yīn', 'âm thanh', '发音 (phát âm)', 'Trên 立, dưới 日 (9 nét)'],
    [6, '什', 'shén', 'cái gì', '什么 (gì)', 'Bộ Nhân đứng (亻) + 十 (4 nét)'],
    [6, '么', 'me', 'hậu tố', '什么 (gì)', '3 nét: phẩy, phẩy gập, chấm'],
    [6, '书', 'shū', 'sách', '看书 (đọc sách)', '4 nét: ngang gập, ngang gập móc, sổ, chấm'],
    [6, '谁', 'shéi', 'ai', '他是谁 (anh ấy là ai)', 'Bộ Ngôn (讠) + 隹 (10 nét)'],
    [6, '的', 'de', 'của', '我的书 (sách của tôi)', 'Bộ Bạch (白) + 勺 (8 nét)'],
    [6, '杂', 'zá', 'tạp, lẫn lộn', '杂志 (tạp chí)', 'Trên 九, dưới 木 (6 nét)'],
    [6, '志', 'zhì', 'chí, báo chí', '杂志 (tạp chí)', 'Trên 士, dưới 心 (7 nét)'],
    [6, '文', 'wén', 'văn tự', '中文 (chữ Trung)', '4 nét: chấm, ngang, phẩy, mác'],
    [6, '朋', 'péng', 'bạn bè', '朋友 (bạn bè)', 'Hai chữ 月 đứng song song (8 nét)'],
    [6, '友', 'yǒu', 'bạn hữu', '朋友 (bạn bè)', 'Ngang, phẩy + 又 (4 nét)'],
    [6, '麦', 'mài', 'lúa mì, Mike', '麦克 (Mike)', 'Trên 丰 thiếu sổ xuyên dưới + 夂 (7 nét)'],
    [6, '克', 'kè', 'gam, khắc', '麦克 (Mike)', 'Trên 十 + 口 + dưới 儿 (7 nét)'],
    [6, '张', 'zhāng', 'tờ, họ Trương', '张东 / 一张照片', 'Bộ Cung (弓) + 长 (7 nét)'],
    [6, '东', 'dōng', 'đông, phía đông', '东西 (đồ đạc)', '5 nét: ngang, phẩy gập, sổ móc, 2 chấm'],
    // Bài 7
    [7, '午', 'wǔ', 'buổi trưa', '中午 (buổi trưa)', '4 nét: sổ không vượt lên nét ngang đầu'],
    [7, '吃', 'chī', 'ăn', '吃饭 (ăn cơm)', 'Bộ Khẩu (口) + 乞 (6 nét)'],
    [7, '饭', 'fàn', 'cơm', '米饭 (cơm trắng)', 'Bộ Thực (饣) + 反 (7 nét)'],
    [7, '食', 'shí', 'đồ ăn', '食堂 (nhà ăn)', 'Mái 人 + 良 (9 nét)'],
    [7, '堂', 'táng', 'nhà lớn', '食堂 (nhà ăn)', 'Trên 小 biến + 冖 + 口 + 土 (11 nét)'],
    [7, '馒', 'mán', 'màn thầu', '馒头 (bánh màn thầu)', 'Bộ Thực (饣) + 曼 (14 nét)'],
    [7, '头', 'tóu', 'đầu', '馒头', 'Hai chấm + 大 (5 nét)'],
    [7, '米', 'mǐ', 'gạo', '米饭 (cơm)', 'Chấm, phẩy + 木 (6 nét)'],
    [7, '要', 'yào', 'muốn, cần', '要两斤 (cần 2 cân)', 'Trên 西 biến + dưới 女 (9 nét)'],
    [7, '个', 'gè', 'cái (lượng từ)', '一个 (1 cái)', 'Phẩy, mác + sổ giữa (3 nét)'],
    [7, '碗', 'wǎn', 'cái bát', '一碗汤 (1 bát canh)', 'Bộ Thạch (石) + 宛 (13 nét)'],
    [7, '鸡', 'jī', 'con gà', '鸡蛋 (trứng gà)', 'Chữ 又 + bộ Điểu (鸟) (7 nét)'],
    [7, '蛋', 'dàn', 'trứng', '鸡蛋汤 (canh trứng)', 'Trên 疋 + dưới 虫 (sâu/vỏ) (11 nét)'],
    [7, '汤', 'tāng', 'canh, súp', '鸡蛋汤', 'Bộ Thủy (氵) + 扬 phải (6 nét)'],
    [7, '啤', 'pí', 'bia', '啤酒 (bia)', 'Bộ Khẩu (口) + 卑 (11 nét)'],
    [7, '酒', 'jiǔ', 'rượu', '啤酒 (bia)', 'Bộ Thủy (氵) + 酉 (bình rượu) (10 nét)'],
    [7, '些', 'xiē', 'vài, những', '这些 (những cái này)', 'Trên 此 + dưới 二 (8 nét)'],
    [7, '饺', 'jiǎo', 'sủi cảo', '饺子 (sủi cảo)', 'Bộ Thực (饣) + 交 (9 nét)'],
    [7, '包', 'bāo', 'gói, bánh bao', '包子 (bánh bao)', 'Bộ Bao (勹) + 巳 (5 nét)'],
    [7, '面', 'miàn', 'mặt, mì', '面条 (mì sợi)', 'Khung có hai sổ, chia ô ngang (9 nét)'],
    [7, '条', 'tiáo', 'sợi, dải', '面条 (mì sợi)', 'Trên 夂 + dưới 木 (7 nét)'],
    [7, '玛', 'mǎ', 'mã não, Mary', '玛丽 (Mary)', 'Bộ Vương (王) + 马 (7 nét)'],
    [7, '丽', 'lì', 'đẹp, lệ', '玛丽 (Mary)', 'Ngang trên + hai khung có chấm (7 nét)'],
    // Bài 8
    [8, '买', 'mǎi', 'mua', '买水果 (mua quả)', '乛 + 头 (6 nét)'],
    [8, '卖', 'mài', 'bán', '怎么卖 (bán thế nào)', '买 đội thêm 十 ở trên (8 nét)'],
    [8, '水', 'shuǐ', 'nước', '水果 (hoa quả)', 'Sổ móc giữa + trái gập + phải phẩy mác (4 nét)'],
    [8, '果', 'guǒ', 'quả', '苹果 (quả táo)', 'Trên 日 + dưới 木 (8 nét)'],
    [8, '苹', 'píng', 'táo', '苹果 (quả táo)', 'Bộ Thảo (艹) + 平 (8 nét)'],
    [8, '斤', 'jīn', 'cân TQ (500g)', '一斤 (1 cân)', 'Phẩy ngắn, phẩy dài, ngang, sổ (4 nét)'],
    [8, '公', 'gōng', 'công, chung', '公司 / 公斤', '八 trên + 厶 dưới (4 nét)'],
    [8, '便', 'pián', 'rẻ, tiện', '便宜 (rẻ)', 'Bộ Nhân đứng (亻) + 更 (9 nét)'],
    [8, '宜', 'yí', 'thích hợp', '便宜 (rẻ)', 'Mái nhà (宀) + 且 (8 nét)'],
    [8, '了', 'le', 'rồi', '太贵了 (đắt quá)', '2 nét: ngang phẩy + sổ móc'],
    [8, '吧', 'ba', 'đi, nhé', '好吧 (được thôi)', 'Bộ Khẩu (口) + 巴 (7 nét)'],
    [8, '多', 'duō', 'nhiều', '多少 (bao nhiêu)', 'Hai chữ 夕 chồng lên nhau (6 nét)'],
    [8, '少', 'shǎo', 'ít', '多少钱 (mấy tiền)', '小 + phẩy dài dưới (4 nét)'],
    [8, '块', 'kuài', 'đồng, tệ', '三块 (3 tệ)', 'Bộ Thổ (土) + 夬 (7 nét)'],
    [8, '元', 'yuán', 'tệ, nguyên', '美元 (USD)', 'Trên 二 + dưới 儿 (4 nét)'],
    [8, '毛', 'máo', 'lông, hào', '两毛 (2 hào)', '4 nét: phẩy, ngang, ngang, sổ cong móc'],
    [8, '角', 'jiǎo', 'góc, hào', '五角 (5 hào)', 'Trên ⺈ + dưới 用 có sổ giữa (7 nét)'],
    [8, '分', 'fēn', 'xu, chia, phút', '五分 (5 xu)', 'Trên 八 + dưới 刀 (4 nét)'],
    [8, '盾', 'dùn', 'đồng (tiền VN)', '越南盾 (VNĐ)', 'Khung 厂 + 十 + 目 (9 nét)'],
    [8, '还', 'hái', 'vẫn, hay là', '还是 (hay là)', 'Chữ 不 trong + bộ Quai xước (辶) ngoài (7 nét)'],
    [8, '别', 'bié', 'khác, đừng', '别的 (cái khác)', '口 + 力 + bộ Đao đứng (刂) (7 nét)'],
    [8, '橘', 'jú', 'quả quýt', '橘子 (quả quýt)', 'Bộ Mộc (木) + 矞 (16 nét)'],
    [8, '怎', 'zěn', 'thế nào', '怎么 (sao thế)', 'Trên 乍 + dưới 心 (9 nét)'],
    [8, '两', 'liǎng', 'hai (lượng từ)', '两斤 (2 cân)', 'Khung có 2 chữ 人 bên trong (7 nét)'],
    [8, '共', 'gòng', 'chung, cộng', '一共 (tổng cộng)', 'Trên 廿 biến + ngang + 八 dưới (6 nét)'],
    [8, '给', 'gěi', 'đưa, cho', '给你 (gửi bạn)', 'Bộ Mịch (纟) + 合 (9 nét)'],
    [8, '找', 'zhǎo', 'tìm, trả thừa', '找钱 (trả tiền thừa)', 'Bộ Tài gẩy (扌) + 戈 (7 nét)'],
    [8, '半', 'bàn', 'nửa, rưỡi', '半斤 (nửa cân)', 'Chấm, phẩy, 2 ngang, sổ xuyên giữa (5 nét)'],
    [8, '瓜', 'guā', 'quả dưa', '西瓜 (dưa hấu)', '5 nét: phẩy, phẩy, sổ hất, chấm, mác'],
    [8, '香', 'xiāng', 'thơm', '香水 (nước hoa)', 'Trên 禾 (lúa) + dưới 日 (9 nét)'],
    [8, '蕉', 'jiāo', 'chuối', '香蕉 (quả chuối)', 'Bộ Thảo (艹) + 焦 (15 nét)'],
    [8, '梨', 'lí', 'quả lê', '一斤梨 (1 cân lê)', 'Trên 利 + dưới 木 (11 nét)'],
    [8, '草', 'cǎo', 'cỏ', '草莓 (dâu tây)', 'Bộ Thảo (艹) + 早 (9 nét)'],
    [8, '莓', 'méi', 'quả mọng', '草莓 (dâu tây)', 'Bộ Thảo (艹) + 每 (10 nét)'],
    // Bài 9
    [9, '下', 'xià', 'dưới, chiều', '下午 (buổi chiều)', '3 nét: ngang, sổ, chấm'],
    [9, '上', 'shàng', 'trên, sáng', '上午 (buổi sáng)', '3 nét: sổ, ngang ngắn, ngang đáy'],
    [9, '图', 'tú', 'bản đồ, hình', '图书馆 (thư viện)', 'Khung 口 + 冬 (8 nét)'],
    [9, '馆', 'guǎn', 'quán, viện', '图书馆 (thư viện)', 'Bộ Thực (饣) + 官 (11 nét)'],
    [9, '换', 'huàn', 'đổi', '换钱 (đổi tiền)', 'Bộ Tài gẩy (扌) + 奂 (10 nét)'],
    [9, '小', 'xiǎo', 'nhỏ, bé', '小姐 (cô gái)', 'Sổ móc giữa + 2 chấm hai bên (3 nét)'],
    [9, '姐', 'jiě', 'chị gái', '姐姐 (chị gái)', 'Bộ Nữ (女) + 且 (8 nét)'],
    [9, '营', 'yíng', 'kinh doanh', '营业员', 'Bộ Thảo (艹) + 冖 + 吕 (11 nét)'],
    [9, '业', 'yè', 'nghề nghiệp', '营业员', '5 nét: hai sổ giữa + 2 chấm + ngang đáy'],
    [9, '员', 'yuán', 'nhân viên', '职员 (nhân viên)', 'Trên 口 + dưới 贝 (7 nét)'],
    [9, '民', 'mín', 'dân', '人民币 (NDT)', '5 nét có nghiêng móc dài bên phải'],
    [9, '币', 'bì', 'tiền tệ', '人民币', '4 nét: phẩy ngắn + 巾'],
    [9, '港', 'Gǎng', 'cảng, Hồng Kông', '港币 (HKD)', 'Bộ Thủy (氵) + 巷 (12 nét)'],
    [9, '欧', 'Ōu', 'châu Âu', '欧元 (Euro)', 'Trái 区 + phải 欠 (8 nét)'],
    [9, '镑', 'bàng', 'bảng Anh', '英镑 (GBP)', 'Bộ Kim (钅) + 旁 (15 nét)'],
    [9, '朗', 'lǎng', 'sáng, Franc', '法郎 (Franc)', 'Trái 良 + phải 月 (10 nét)'],
    [9, '百', 'bǎi', 'trăm', '一百 (100)', 'Một (一) trên chữ 白 (6 nét)'],
    [9, '千', 'qiān', 'nghìn', '一千 (1.000)', 'Phẩy trên chữ 十 (3 nét)'],
    [9, '万', 'wàn', 'vạn (10.000)', '一万 (10.000)', 'Ngang, ngang gập móc, phẩy (3 nét)'],
    [9, '等', 'děng', 'đợi, chờ', '等一会儿 (đợi chút)', 'Bộ Trúc (⺮) + 寺 (12 nét)'],
    [9, '会', 'huì', 'lát, biết, họp', '一会儿 (một lát)', 'Mái 人 + 云 dưới (6 nét)'],
    [9, '先', 'xiān', 'trước, tiên', '先生 (ông, ngài)', 'Trên 牛 biến + dưới 儿 (6 nét)'],
    [9, '生', 'shēng', 'sinh, học sinh', '学生 (học sinh)', '5 nét: phẩy, ngang, ngang, sổ, ngang đáy'],
    [9, '数', 'shǔ', 'đếm / số', '数钱 (đếm tiền)', 'Trái 米+女 + phải 攵 (13 nét)'],
    // Bài 10
    [10, '办', 'bàn', 'làm, xử lý', '办公室 (văn phòng)', 'Chữ 力 + 2 chấm hai bên (4 nét)'],
    [10, '室', 'shì', 'phòng', '办公室', 'Mái nhà (宀) + 至 (9 nét)'],
    [10, '职', 'zhí', 'chức vụ', '职员 (nhân viên)', 'Bộ Nhĩ (耳) + 只 (8 nét)'],
    [10, '在', 'zài', 'ở, tại, đang', '在家 (ở nhà)', 'Ngang, phẩy, sổ + 土 trong (6 nét)'],
    [10, '家', 'jiā', 'nhà, gia đình', '我家 (nhà tôi)', 'Mái nhà (宀) + con lợn (豕) (10 nét)'],
    [10, '呢', 'ne', 'đâu, nhỉ', '在哪儿呢', 'Bộ Khẩu (口) + 尼 (8 nét)'],
    [10, '住', 'zhù', 'sống, cư trú', '住哪儿 (ở đâu)', 'Bộ Nhân đứng (亻) + 主 (7 nét)'],
    [10, '楼', 'lóu', 'tòa nhà, lầu', '十号楼 (tòa 10)', 'Bộ Mộc (木) + 米 + 女 (13 nét)'],
    [10, '房', 'fáng', 'căn nhà, phòng', '房间 (phòng)', 'Bộ Hộ (户) + 方 (8 nét)'],
    [10, '间', 'jiān', 'khoảng, gian', '房间 (phòng)', 'Cửa 门 chứa mặt trời 日 (7 nét)'],
    [10, '号', 'hào', 'số', '号码 (mã số)', 'Trên 口 + dưới 丂 (5 nét)'],
    [10, '知', 'zhī', 'biết', '知道 (biết)', '矢 (mũi tên) + 口 (miệng) (8 nét)'],
    [10, '道', 'dào', 'con đường, biết', '知道 (biết)', '首 trước + bộ Quai xước (辶) sau (12 nét)'],
    [10, '电', 'diàn', 'điện', '电话 (điện thoại)', 'Chữ 日 thêm sổ cong móc giữa (5 nét)'],
    [10, '话', 'huà', 'lời nói', '电话 (điện thoại)', 'Bộ Ngôn (讠) + 舌 (lưỡi) (8 nét)'],
    [10, '码', 'mǎ', 'mã số', '号码 (số)', 'Bộ Thạch (石) + 马 (8 nét)'],
    [10, '零', 'líng', 'số 0', '六零一 (601)', 'Bộ Vũ (雨) + 令 (13 nét)'],
    [10, '手', 'shǒu', 'bàn tay', '手机 (điện thoại di động)', '4 nét: phẩy, ngang, ngang, sổ móc'],
    [10, '机', 'jī', 'máy móc', '手机 / 飞机', 'Bộ Mộc (木) + 几 (6 nét)'],
    [10, '李', 'Lǐ', 'cây mận, họ Lý', '李昌浩', 'Trên 木 + dưới 子 (7 nét)'],
    [10, '昌', 'Chāng', 'hưng thịnh', '李昌浩', 'Hai chữ 日 xếp chồng (8 nét)'],
    [10, '浩', 'Hào', 'rộng lớn', '李昌浩', 'Bộ Thủy (氵) + 告 (10 nét)'],
    // Bài 11
    [11, '秘', 'mì', 'bí mật', '秘书 (thư ký)', 'Bộ Hòa (禾) + 必 (10 nét)'],
    [11, '介', 'jiè', 'giới thiệu', '介绍 (giới thiệu)', 'Mái 人 + phẩy trái + sổ phải (4 nét)'],
    [11, '绍', 'shào', 'nối tiếp', '介绍 (giới thiệu)', 'Bộ Mịch (纟) + 召 (8 nét)'],
    [11, '位', 'wèi', 'vị (kính trọng)', '这位 (vị này)', 'Bộ Nhân đứng (亻) + 立 (7 nét)'],
    [11, '教', 'jiào', 'dạy học', '教授 (giáo sư)', 'Trái 孝 + phải 攵 (11 nét)'],
    [11, '授', 'shòu', 'truyền dạy', '教授 (giáo sư)', 'Bộ Tài gẩy (扌) + 受 (11 nét)'],
    [11, '长', 'zhǎng', 'trưởng, dài', '校长 (hiệu trưởng)', '4 nét: phẩy, ngang, sổ hất, mác'],
    [11, '欢', 'huān', 'vui mừng', '欢迎 (chào đón)', 'Chữ 又 + 欠 (6 nét)'],
    [11, '迎', 'yíng', 'đón tiếp', '欢迎 (chào đón)', '卬 trước + bộ Quai xước (辶) sau (7 nét)'],
    [11, '留', 'liú', 'lưu lại', '留学生 (du học sinh)', 'Dưới là chữ 田 (10 nét)'],
    [11, '也', 'yě', 'cũng', '也是 (cũng là)', '3 nét: ngang gập móc, sổ, sổ cong móc'],
    [11, '们', 'men', 'các (số nhiều)', '我们 (chúng tôi)', 'Bộ Nhân đứng (亻) + 门 (5 nét)'],
    [11, '都', 'dōu', 'đều', '都是 (đều là)', 'Trái 者 + phải 阝 (10 nét)'],
    [11, '俩', 'liǎ', 'hai người', '他们俩 (hai người họ)', 'Bộ Nhân đứng (亻) + 两 (9 nét)'],
    [11, '田', 'tián', 'ruộng, họ Điền', '田芳', 'Khung vuông chia chữ thập (5 nét)'],
    [11, '芳', 'Fāng', 'thơm, Phương', '田芳', 'Bộ Thảo (艹) + 方 (7 nét)'],
    [11, '罗', 'luó', 'lưới, họ La', '罗兰 (Roland)', 'Trên 四 dẹt + dưới 夕 (8 nét)'],
    [11, '兰', 'lán', 'hoa lan', '罗兰 (Roland)', 'Hai chấm trên + 三 ngang (5 nét)'],
    [11, '爱', 'ài', 'yêu thương', '爱人 / 爱德华', 'Trên 爫 + 冖 + dưới 友 (10 nét)'],
    [11, '华', 'huá', 'hoa lệ, Trung Hoa', '爱德华', 'Trên 化 + dưới 十 (6 nét)'],
    // Bài 12
    [12, '言', 'yán', 'lời nói', '语言 (ngôn ngữ)', 'Chấm, 3 ngang + 口 đáy (7 nét)'],
    [12, '院', 'yuàn', 'viện, sân', '学院 / 医院', 'Bộ Phụ (阝) + 完 (9 nét)'],
    [12, '觉', 'jué', 'cảm giác', '觉得 (cảm thấy)', 'Trên ba chấm + 冖 + dưới 见 (9 nét)'],
    [12, '得', 'de', 'được, trợ từ', '觉得 (cảm thấy)', 'Bộ Xích (彳) + 日 + 一 + 寸 (11 nét)'],
    [12, '样', 'yàng', 'dạng, kiểu', '怎么样 (thế nào)', 'Bộ Mộc (木) + 羊 (10 nét)'],
    [12, '听', 'tīng', 'nghe', '听写 (nghe viết)', 'Bộ Khẩu (口) + 斤 (7 nét)'],
    [12, '说', 'shuō', 'nói', '说话 (nói chuyện)', 'Bộ Ngôn (讠) + 兑 (9 nét)'],
    [12, '读', 'dú', 'đọc', '读书 (đọc sách)', 'Bộ Ngôn (讠) + 卖 (10 nét)'],
    [12, '写', 'xiě', 'viết', '写汉字 (viết chữ Hán)', 'Bộ Mịch (冖) + 与 (5 nét)'],
    [12, '和', 'hé', 'và', '听和说 (nghe và nói)', 'Bộ Hòa (禾) + 口 (8 nét)'],
    [12, '比', 'bǐ', 'so sánh', '比较 (khá, tương đối)', 'Hai phần sát nhau bên trái móc/phải móc (4 nét)'],
    [12, '较', 'jiào', 'so sánh', '比较', 'Bộ Xa (车) + 交 (10 nét)'],
    [12, '容', 'róng', 'chứa, dễ', '容易 (dễ dàng)', 'Mái nhà (宀) + 谷 (10 nét)'],
    [12, '易', 'yì', 'dễ dàng', '容易', 'Trên 日 + dưới 勿 (8 nét)'],
    [12, '但', 'dàn', 'nhưng', '但是 (nhưng mà)', 'Bộ Nhân đứng (亻) + 旦 (7 nét)'],
    [12, '新', 'xīn', 'mới', '新书 (sách mới)', 'Trái 亲 + phải 斤 (13 nét)'],
    [12, '同', 'tóng', 'cùng, đồng', '同学 (bạn học)', 'Khung 冂 + ngang + 口 (6 nét)'],
    [12, '屋', 'wū', 'căn phòng', '同屋 (bạn cùng phòng)', 'Bộ Thi (尸) + 至 (9 nét)'],
    [12, '林', 'lín', 'rừng, họ Lâm', '林老师', 'Hai chữ 木 đứng cạnh nhau (8 nét)'],
    // Bài 13
    [13, '箱', 'xiāng', 'vali, rương', '箱子 (vali)', 'Bộ Trúc (⺮) + 相 (15 nét)'],
    [13, '子', 'zi', 'con, hậu tố', '箱子 / 橘子', '3 nét: ngang phẩy, cong móc, ngang'],
    [13, '有', 'yǒu', 'có', '没有 (không có)', 'Ngang, phẩy + 月 (6 nét)'],
    [13, '重', 'zhòng', 'nặng', '很重 (rất nặng)', 'Phẩy, ngang + 日/田 xuyên sổ + 2 ngang (9 nét)'],
    [13, '轻', 'qīng', 'nhẹ', '很轻 (rất nhẹ)', 'Bộ Xa (车) + 圣 (9 nét)'],
    [13, '黑', 'hēi', 'màu đen', '黑箱子 (vali đen)', 'Dưới cùng có bộ Hỏa 4 chấm (灬) (12 nét)'],
    [13, '红', 'hóng', 'màu đỏ', '红茶 (hồng trà)', 'Bộ Mịch (纟) + 工 (6 nét)'],
    [13, '旧', 'jiù', 'cũ', '旧车 (xe cũ)', '1 nét sổ đứng bên trái 日 (5 nét)'],
    [13, '药', 'yào', 'thuốc', '中药 (thuốc Đông y)', 'Bộ Thảo (艹) + 约 (9 nét)'],
    [13, '叶', 'yè', 'lá cây', '茶叶 (lá trà)', 'Bộ Khẩu (口) + 十 (5 nét)'],
    [13, '里', 'lǐ', 'bên trong', '箱子里', 'Trên 田 + dưới 土 (7 nét)'],
    [13, '用', 'yòng', 'dùng', '日用品 (đồ dùng)', 'Khung 冂 + 2 ngang + sổ giữa (5 nét)'],
    [13, '品', 'pǐn', 'vật phẩm', '日用品', 'Ba chữ 口 xếp hình tam giác (9 nét)'],
    [13, '件', 'jiàn', 'bộ, chiếc', '一件衣服', 'Bộ Nhân đứng (亻) + 牛 (6 nét)'],
    [13, '衣', 'yī', 'áo', '衣服 (quần áo)', 'Đầu 亠 + dưới 4 nét xòe (6 nét)'],
    [13, '服', 'fú', 'quần áo', '衣服 (quần áo)', 'Trái 月 + phải 卩+又 (8 nét)'],
    [13, '把', 'bǎ', 'lượng từ (ô)', '一把雨伞', 'Bộ Tài gẩy (扌) + 巴 (7 nét)'],
    [13, '雨', 'yǔ', 'mưa', '雨伞 (cái ô)', 'Khung có 4 giọt mưa rơi bên trong (8 nét)'],
    [13, '伞', 'sǎn', 'cái ô', '雨伞 (cái ô)', 'Hình cái ô xòe có cán thẳng (6 nét)'],
    [13, '瓶', 'píng', 'chai, lọ', '一瓶香水', 'Trái 并 + phải 瓦 (10 nét)'],
    [13, '词', 'cí', 'từ ngữ', '词典 (từ điển)', 'Bộ Ngôn (讠) + 司 (7 nét)'],
    [13, '典', 'diǎn', 'điển tịch', '词典 (từ điển)', 'Trên 曲 biến + ngang + 八 dưới (8 nét)'],
    [13, '光', 'guāng', 'ánh sáng', '光盘 (đĩa CD)', 'Trên 小 biến + ngang + 儿 dưới (6 nét)'],
    [13, '盘', 'pán', 'cái đĩa', '光盘 (đĩa CD)', 'Trên 舟 + dưới 皿 (11 nét)'],
    [13, '支', 'zhī', 'cây (bút)', '一支笔', 'Trên 十 + dưới 又 (4 nét)'],
    [13, '笔', 'bǐ', 'cây bút', '毛笔 (bút lông)', 'Bộ Trúc (⺮) + 毛 (lông) (10 nét)'],
    [13, '椅', 'yǐ', 'cái ghế', '椅子 (cái ghế)', 'Bộ Mộc (木) + 奇 (12 nét)'],
    [13, '地', 'dì', 'đất, địa', '地图 (bản đồ)', 'Bộ Thổ (土) + 也 (6 nét)'],
    // Bài 14
    [14, '经', 'jīng', 'kinh qua', '经理 (giám đốc)', 'Bộ Mịch (纟) + 圣 (8 nét)'],
    [14, '理', 'lǐ', 'quản lý', '经理 (giám đốc)', 'Bộ Vương (王) + 里 (11 nét)'],
    [14, '久', 'jiǔ', 'lâu', '好久不见', '3 nét: phẩy, ngang phẩy, mác'],
    [14, '啊', 'a', 'à, a!', '啊，在这儿！', 'Bộ Khẩu (口) + 阿 (10 nét)'],
    [14, '虎', 'hǔ', 'con hổ', '马马虎虎 (tạm tạm)', 'Bộ Hổ (虍) + 几 (8 nét)'],
    [14, '最', 'zuì', 'nhất', '最近 (gần đây)', 'Trên 日 + dưới 取 (12 nét)'],
    [14, '近', 'jìn', 'gần', '最近 (gần đây)', '斤 trước + bộ Quai xước (辶) sau (7 nét)'],
    [14, '刚', 'gāng', 'vừa mới', '刚开学', 'Trái 冈 + phải 刂 (6 nét)'],
    [14, '开', 'kāi', 'mở, khai', '开学 (khai giảng)', 'Ngang, ngang, phẩy, sổ (4 nét)'],
    [14, '点', 'diǎn', 'chút, giờ', '有点儿 (hơi)', 'Trên 占 + dưới bộ Hỏa 4 chấm (灬) (9 nét)'],
    [14, '咖', 'kā', 'cà (phiên âm)', '咖啡 (cà phê)', 'Bộ Khẩu (口) + 加 (8 nét)'],
    [14, '啡', 'fēi', 'phê', '咖啡 (cà phê)', 'Bộ Khẩu (口) + 非 (11 nét)'],
    [14, '杯', 'bēi', 'cốc, ly', '一杯茶 (1 cốc trà)', 'Bộ Mộc (木) + 不 (8 nét)'],
    [14, '颜', 'yán', 'màu sắc', '颜色 (màu sắc)', 'Trái 彦 + phải 页 (15 nét)'],
    [14, '色', 'sè', 'sắc màu', '颜色 (màu sắc)', 'Trên ⺈ + dưới 巴 (6 nét)'],
    [14, '蓝', 'lán', 'xanh lam', '蓝色 (xanh dương)', 'Bộ Thảo (艹) + 监 (13 nét)'],
    [14, '黄', 'huáng', 'màu vàng', '黄色 (màu vàng)', '廿 + 由 + 八 dưới (11 nét)'],
    [14, '绿', 'lǜ', 'xanh lá', '绿色 (xanh lá)', 'Bộ Mịch (纟) + 录 (11 nét)'],
    [14, '紫', 'zǐ', 'màu tím', '紫色 (màu tím)', 'Trên 此 + dưới 糸 (12 nét)'],
    [14, '灰', 'huī', 'màu xám', '灰色 (màu xám)', '厂 che ngọn lửa 火 (6 nét)'],
    [14, '粉', 'fěn', 'hồng phấn, bột', '粉红 (hồng phấn)', 'Bộ Mễ (米) + 分 (10 nét)'],
    [14, '辆', 'liàng', 'chiếc (xe)', '一辆车', 'Bộ Xa (车) + 两 (11 nét)'],
    [14, '车', 'chē', 'xe', '自行车 (xe đạp)', 'Ngang, phẩy gập, ngang, sổ (4 nét)'],
    [14, '自', 'zì', 'tự, bản thân', '自行车', 'Phẩy trên + 目 (6 nét)'],
    [14, '汽', 'qì', 'hơi, xăng', '汽车 (ô tô)', 'Bộ Thủy (氵) + 气 (7 nét)'],
    [14, '摩', 'mó', 'mô tô', '摩托车', 'Bộ Ma (麻) + 手 (15 nét)'],
    [14, '托', 'tuō', 'nâng, tô', '摩托车', 'Bộ Tài gẩy (扌) + 乇 (6 nét)'],
    [14, '出', 'chū', 'ra ngoài', '出租车 (taxi)', 'Hai chữ 山 xếp chồng (5 nét)'],
    [14, '租', 'zū', 'thuê', '出租车 (taxi)', 'Bộ Hòa (禾) + 且 (10 nét)'],
    [14, '飞', 'fēi', 'bay', '飞机 (máy bay)', '3 nét: ngang gập cong móc, phẩy, chấm'],
    [14, '火', 'huǒ', 'lửa', '火车 (tàu hỏa)', 'Chấm trái, phẩy phải, phẩy giữa, mác (4 nét)'],
    // Bài 15
    [15, '全', 'quán', 'toàn bộ, cả', '全家 (cả nhà)', 'Mái 人 che 王 (6 nét)'],
    [15, '照', 'zhào', 'chụp, soi', '照片 (bức ảnh)', 'Trên 昭 + dưới 灬 (13 nét)'],
    [15, '片', 'piàn', 'tấm, mảnh', '照片 (bức ảnh)', '4 nét: phẩy, sổ, ngang, ngang gập'],
    [15, '看', 'kàn', 'xem, nhìn', '看照片 (xem ảnh)', 'Bàn tay trên mắt (目) che nắng (9 nét)'],
    [15, '只', 'zhǐ', 'chỉ có', '只有两个 (chỉ có 2)', 'Trên 口 + dưới 八 (5 nét)'],
    [15, '做', 'zuò', 'làm', '做什么 (làm gì)', 'Bộ Nhân đứng (亻) + 故 (11 nét)'],
    [15, '夫', 'fū', 'phu, thầy', '大夫 (bác sĩ)', 'Chữ 大 thêm 1 nét ngang trên (4 nét)'],
    [15, '医', 'yī', 'y tế', '医院 (bệnh viện)', 'Khung 匚 + mũi tên 矢 (7 nét)'],
    [15, '护', 'hù', 'bảo vệ', '护士 (y tá)', 'Bộ Tài gẩy (扌) + 户 (7 nét)'],
    [15, '士', 'shì', 'sĩ', '护士 (y tá)', 'Ngang dài trên, sổ, ngang ngắn dưới (3 nét)'],
    [15, '司', 'sī', 'công ty', '公司 (công ty)', 'Ngang gập móc + ngang + 口 (5 nét)'],
    [15, '商', 'shāng', 'thương mại', '商店 (cửa hàng)', 'Đầu 亠 + 八 + 冂 + 八+口 (11 nét)'],
    [15, '店', 'diàn', 'cửa hàng', '商店 (cửa hàng)', 'Bộ Nghiễm (广) + 占 (8 nét)'],
    [15, '律', 'lǜ', 'luật pháp', '律师 (luật sư)', 'Bộ Xích (彳) + 聿 (9 nét)'],
    [15, '外', 'wài', 'ngoài', '外贸 / 外国', 'Trái 夕 + phải 卜 (5 nét)'],
    [15, '贸', 'mào', 'thương mại', '外贸 (ngoại thương)', 'Trên 卯 biến + dưới 贝 (9 nét)'],
    [15, '概', 'gài', 'đại khái', '大概 (khoảng)', 'Bộ Mộc (木) + 既 (13 nét)'],
    [15, '猫', 'māo', 'con mèo', '小猫 (mèo con)', 'Bộ Khuyển (犭) + 苗 (11 nét)'],
    [15, '狗', 'gǒu', 'con chó', '小狗 (chó con)', 'Bộ Khuyển (犭) + 句 (8 nét)'],
  ];

  // --------------------------------------------------------------------------
  // 4. HỘI THOẠI GIÁO TRÌNH BÀI 1 – 15 (GỒM ĐỦ HỘI THOẠI PHỤ Ở BÀI 11–15)
  // --------------------------------------------------------------------------
  const DIALOGS = [
    { l: 1, title: 'Bài 1: 你好！ (Xin chào)', lines: [
      { sp: 'A', hz: '你好！', py: 'Nǐ hǎo!', vi: 'Chào bạn!' },
      { sp: 'B', hz: '你好！', py: 'Nǐ hǎo!', vi: 'Chào bạn!' },
      { sp: 'A', hz: '您好！你们好！', py: 'Nín hǎo! Nǐmen hǎo!', vi: 'Chào ngài! Chào các bạn!' },
      { sp: 'B', hz: '对不起！', py: 'Duìbuqǐ!', vi: 'Xin lỗi!' },
      { sp: 'A', hz: '没关系。', py: 'Méi guānxi.', vi: 'Không có gì.' },
    ]},
    { l: 2, title: 'Bài 2: 汉语不太难 (Tiếng Hán không khó lắm)', lines: [
      { sp: 'A', hz: '你忙吗？', py: 'Nǐ máng ma?', vi: 'Bạn có bận không?' },
      { sp: 'B', hz: '很忙。', py: 'Hěn máng.', vi: 'Rất bận.' },
      { sp: 'A', hz: '汉语难吗？', py: 'Hànyǔ nán ma?', vi: 'Tiếng Hán có khó không?' },
      { sp: 'B', hz: '不太难。', py: 'Bú tài nán.', vi: 'Không khó lắm.' },
    ]},
    { l: 3, title: 'Bài 3: 明天见 (Ngày mai gặp lại)', lines: [
      { sp: 'A', hz: '你学英语吗？', py: 'Nǐ xué Yīngyǔ ma?', vi: 'Bạn học tiếng Anh à?' },
      { sp: 'B', hz: '不，学汉语。', py: 'Bù, xué Hànyǔ.', vi: 'Không, học tiếng Hán.' },
      { sp: 'A', hz: '你去邮局寄信吗？', py: 'Nǐ qù yóujú jì xìn ma?', vi: 'Bạn ra bưu điện gửi thư à?' },
      { sp: 'B', hz: '不去，我去银行取钱。明天见！', py: 'Bú qù, wǒ qù yínháng qǔ qián. Míngtiān jiàn!', vi: 'Không đi, tôi ra ngân hàng rút tiền. Ngày mai gặp!' },
    ]},
    { l: 4, title: 'Bài 4: 你去哪儿？ (Bạn đi đâu đấy?)', lines: [
      { sp: 'A', hz: '今天星期几？', py: 'Jīntiān xīngqī jǐ?', vi: 'Hôm nay thứ mấy?' },
      { sp: 'B', hz: '今天星期二。你去哪儿？', py: 'Jīntiān xīngqī èr. Nǐ qù nǎr?', vi: 'Hôm nay thứ Ba. Bạn đi đâu?' },
      { sp: 'A', hz: '我回学校。再见！', py: 'Wǒ huí xuéxiào. Zàijiàn!', vi: 'Tôi quay về trường. Tạm biệt!' },
      { sp: 'B', hz: '再见！', py: 'Zàijiàn!', vi: 'Tạm biệt!' },
    ]},
    { l: 5, title: 'Bài 5: 这是王老师 (Đây là thầy giáo Vương)', lines: [
      { sp: 'A', hz: '这是王老师，这是我爸爸。', py: 'Zhè shì Wáng lǎoshī, zhè shì wǒ bàba.', vi: 'Đây là thầy Vương, đây là bố em.' },
      { sp: 'B', hz: '王老师，您好！请进，请坐，请喝茶！', py: 'Wáng lǎoshī, nín hǎo! Qǐng jìn, qǐng zuò, qǐng hē chá!', vi: 'Chào thầy Vương! Mời vào, mời ngồi, mời uống trà!' },
      { sp: 'A', hz: '谢谢！', py: 'Xièxie!', vi: 'Cảm ơn!' },
      { sp: 'B', hz: '不客气。您工作忙吗？', py: 'Bú kèqi. Nín gōngzuò máng ma?', vi: 'Đừng khách sáo. Công việc thầy bận không?' },
      { sp: 'A', hz: '不太忙。你身体好吗？', py: 'Bú tài máng. Nǐ shēntǐ hǎo ma?', vi: 'Không bận lắm. Sức khỏe bạn tốt không?' },
    ]},
    { l: 6, title: 'Bài 6: 我学习汉语 (Tôi học tiếng Hán)', lines: [
      { sp: 'A', hz: '请问，您贵姓？', py: 'Qǐngwèn, nín guìxìng?', vi: 'Xin hỏi, quý danh của ngài là gì?' },
      { sp: 'B', hz: '我姓陈，叫陈文平。', py: 'Wǒ xìng Chén, jiào Chén Wénpíng.', vi: 'Tôi họ Trần, tên Trần Văn Bình.' },
      { sp: 'A', hz: '你是哪国人？', py: 'Nǐ shì nǎ guó rén?', vi: 'Bạn là người nước nào?' },
      { sp: 'B', hz: '我是越南人，我学习汉语。', py: 'Wǒ shì Yuènán rén, wǒ xuéxí Hànyǔ.', vi: 'Tôi là người Việt Nam, tôi học tiếng Hán.' },
      { sp: 'A', hz: '这是什么书？是谁的杂志？', py: 'Zhè shì shénme shū? Shì shéi de zázhì?', vi: 'Đây là sách gì? Là tạp chí của ai?' },
      { sp: 'B', hz: '这是中文书，那是我朋友的英文杂志。', py: 'Zhè shì Zhōngwén shū, nà shì wǒ péngyou de Yīngwén zázhì.', vi: 'Đây là sách Trung văn, kia là tạp chí tiếng Anh của bạn tôi.' },
    ]},
    { l: 7, title: 'Bài 7: 你吃什么？ (Bạn ăn gì?)', lines: [
      { sp: 'A', hz: '中午你去哪儿吃饭？', py: 'Zhōngwǔ nǐ qù nǎr chī fàn?', vi: 'Buổi trưa bạn đi đâu ăn cơm?' },
      { sp: 'B', hz: '我去食堂。你吃什么？', py: 'Wǒ qù shítáng. Nǐ chī shénme?', vi: 'Tôi ra nhà ăn. Bạn ăn gì?' },
      { sp: 'A', hz: '我吃馒头。你吃米饭吗？', py: 'Wǒ chī mántou. Nǐ chī mǐfàn ma?', vi: 'Tôi ăn màn thầu. Bạn ăn cơm không?' },
      { sp: 'B', hz: '不吃，我吃米饭，要一碗鸡蛋汤，还喝啤酒。', py: 'Bù chī, wǒ chī mǐfàn, yào yì wǎn jīdàn tāng, hái hē píjiǔ.', vi: 'Tôi ăn cơm, gọi bát canh trứng gà và uống bia.' },
      { sp: 'A', hz: '这些是什么？', py: 'Zhèxiē shì shénme?', vi: 'Những thứ này là gì?' },
      { sp: 'B', hz: '这是饺子，这是包子，那是面条。', py: 'Zhè shì jiǎozi, zhè shì bāozi, nà shì miàntiáo.', vi: 'Đây là sủi cảo, bánh bao, kia là mì sợi.' },
    ]},
    { l: 8, title: 'Bài 8: 苹果一斤多少钱？ (Một cân táo bao nhiêu tiền?)', lines: [
      { sp: 'A', hz: '你买什么？', py: 'Nǐ mǎi shénme?', vi: 'Bạn mua gì?' },
      { sp: 'B', hz: '我买水果。苹果一斤多少钱？', py: 'Wǒ mǎi shuǐguǒ. Píngguǒ yì jīn duōshao qián?', vi: 'Tôi mua hoa quả. Táo một cân bao nhiêu tiền?' },
      { sp: 'A', hz: '三块。', py: 'Sān kuài.', vi: 'Ba đồng.' },
      { sp: 'B', hz: '太贵了，两块五吧！我要五斤。', py: 'Tài guì le, liǎng kuài wǔ ba! Wǒ yào wǔ jīn.', vi: 'Đắt quá, 2 tệ rưỡi đi! Tôi lấy 5 cân.' },
      { sp: 'A', hz: '你还要别的吗？', py: 'Nǐ hái yào biéde ma?', vi: 'Bạn còn lấy gì khác không?' },
      { sp: 'B', hz: '橘子怎么卖？要两斤。一共多少钱？', py: 'Júzi zěnme mài? Yào liǎng jīn. Yígòng duōshao qián?', vi: 'Quýt bán sao? Lấy 2 cân. Tổng bao nhiêu?' },
      { sp: 'A', hz: '一共十六块五毛，你给十六块吧。找您三十四块。', py: 'Yígòng shíliù kuài wǔ máo, nǐ gěi shíliù kuài ba. Zhǎo nín sānshísì kuài.', vi: 'Tổng 16 tệ 5 hào, gửi 16 tệ thôi. Trả lại 34 tệ.' },
    ]},
    { l: 9, title: 'Bài 9: 我换人民币 (Tôi đổi tiền Nhân dân tệ)', lines: [
      { sp: 'A', hz: '下午我去图书馆，你去不去？', py: 'Xiàwǔ wǒ qù túshūguǎn, nǐ qù bu qù?', vi: 'Chiều tôi đi thư viện, bạn đi không?' },
      { sp: 'B', hz: '我不去，我要去银行换钱。', py: 'Wǒ bú qù, wǒ yào qù yínháng huàn qián.', vi: 'Không đi, tôi ra ngân hàng đổi tiền.' },
      { sp: 'A', hz: '小姐，我换人民币。', py: 'Xiǎojiě, wǒ huàn Rénmínbì.', vi: 'Cô ơi, tôi đổi tiền Nhân dân tệ.' },
      { sp: 'B', hz: '您换什么钱？换多少？', py: 'Nín huàn shénme qián? Huàn duōshao?', vi: 'Ngài đổi tiền gì? Đổi bao nhiêu?' },
      { sp: 'A', hz: '二百美元。', py: 'Èrbǎi Měiyuán.', vi: 'Hai trăm đô la Mỹ.' },
      { sp: 'B', hz: '请等一会儿。先生，给您钱，请数一数。', py: 'Qǐng děng yíhuìr. Xiānsheng, gěi nín qián, qǐng shǔ yì shǔ.', vi: 'Xin đợi một lát. Gửi ông tiền, mời đếm lại.' },
    ]},
    { l: 10, title: 'Bài 10: 他住哪儿？ (Ông ấy sống ở đâu?)', lines: [
      { sp: 'A', hz: '请问，这是办公室吗？', py: 'Qǐngwèn, zhè shì bàngōngshì ma?', vi: 'Xin hỏi đây có phải văn phòng không?' },
      { sp: 'B', hz: '是，你找谁？', py: 'Shì, nǐ zhǎo shéi?', vi: 'Đúng vậy, bạn tìm ai?' },
      { sp: 'A', hz: '王老师在吗？我是他的学生。', py: 'Wáng lǎoshī zài ma? Wǒ shì tā de xuéshēng.', vi: 'Thầy Vương có ở đây không? Em là học trò của thầy.' },
      { sp: 'B', hz: '他不在，他在家呢。他住十八楼一门601号。', py: 'Tā bú zài, tā zài jiā ne. Tā zhù shíbā lóu yī mén liù líng yāo hào.', vi: 'Thầy không ở đây, thầy ở nhà. Thầy ở tòa 18 cổng 1 phòng 601.' },
      { sp: 'A', hz: '您知道他的电话号码吗？他的手机号码是多少？', py: 'Nín zhīdào tā de diànhuà hàomǎ ma? Tā de shǒujī hàomǎ shì duōshao?', vi: 'Bạn biết số điện thoại bàn và di động thầy không?' },
      { sp: 'B', hz: '电话是62931074，手机我不知道。', py: 'Diànhuà shì liù èr jiǔ sān yāo líng qī sì, shǒujī wǒ bù zhīdào.', vi: 'Điện thoại bàn là 62931074, di động tôi không rõ.' },
    ]},
    { l: 11, title: 'Bài 11: 我们都是留学生 (3 hội thoại)', lines: [
      { sp: 'A', sec: 'Hội thoại 1', hz: '我先介绍一下儿，这位是王教授，这是马校长。', py: 'Wǒ xiān jièshào yíxiàr, zhè wèi shì Wáng jiàoshòu, zhè shì Mǎ xiàozhǎng.', vi: 'Tôi xin giới thiệu: đây là GS Vương, đây là hiệu trưởng Mã.' },
      { sp: 'B', hz: '欢迎您，王教授！', py: 'Huānyíng nín, Wáng jiàoshòu!', vi: 'Hoan nghênh ngài, giáo sư Vương!' },
      { sp: 'A', sec: 'Hội thoại 2', hz: '你是留学生吗？她们也都是留学生吗？', py: 'Nǐ shì liúxuéshēng ma? Tāmen yě dōu shì liúxuéshēng ma?', vi: 'Bạn là du học sinh à? Họ cũng đều là du học sinh sao?' },
      { sp: 'B', hz: '我们都是留学生，他们俩不是，都是中国学生。', py: 'Wǒmen dōu shì liúxuéshēng, tāmen liǎ bú shì, dōu shì Zhōngguó xuéshēng.', vi: 'Chúng tôi đều là du học sinh, 2 người họ là sinh viên TQ.' },
      { sp: 'A', sec: 'Hội thoại 3', hz: '你也是中国人吗？', py: 'Nǐ yě shì Zhōngguó rén ma?', vi: 'Bạn cũng là người TQ phải không?' },
      { sp: 'B', hz: '不是，我是韩国人。——对不起！——没什么。', py: 'Bú shì, wǒ shì Hánguó rén. —Duìbuqǐ! —Méi shénme.', vi: 'Không, tôi là người Hàn Quốc. —Xin lỗi! —Không có gì.' },
    ]},
    { l: 12, title: 'Bài 12: 你在哪儿学习汉语？ (2 hội thoại)', lines: [
      { sp: 'A', sec: 'Hội thoại 1', hz: '你在哪儿学习汉语？', py: 'Nǐ zài nǎr xuéxí Hànyǔ?', vi: 'Bạn học tiếng Hán ở đâu?' },
      { sp: 'B', hz: '在北京语言大学。', py: 'Zài Běijīng Yǔyán Dàxué.', vi: 'Ở Đại học Ngôn ngữ Bắc Kinh.' },
      { sp: 'A', hz: '你觉得学习汉语难吗？', py: 'Nǐ juéde xuéxí Hànyǔ nán ma?', vi: 'Bạn thấy học tiếng Hán có khó không?' },
      { sp: 'B', hz: '语法不太难，听和说比较容易，但是读和写很难。', py: 'Yǔfǎ bú tài nán, tīng hé shuō bǐjiào róngyì, dànshì dú hé xiě hěn nán.', vi: 'Ngữ pháp không khó lắm, nghe nói khá dễ, nhưng đọc viết rất khó.' },
      { sp: 'A', sec: 'Hội thoại 2', hz: '我给你们介绍一下儿，这位是新同学，是我的同屋。', py: 'Wǒ gěi nǐmen jièshào yíxiàr, zhè wèi shì xīn tóngxué, shì wǒ de tóngwū.', vi: 'Giới thiệu với các bạn: đây là bạn mới cùng phòng tôi.' },
      { sp: 'B', hz: '你在哪个班学习？你们的老师是谁？', py: 'Nǐ zài nǎge bān xuéxí? Nǐmen de lǎoshī shì shéi?', vi: 'Bạn học lớp nào? Giáo viên là ai?' },
      { sp: 'C', hz: '在103班，我们的老师是林老师。', py: 'Zài yāo líng sān bān, wǒmen de lǎoshī shì Lín lǎoshī.', vi: 'Lớp 103, giáo viên là cô/thầy Lâm.' },
    ]},
    { l: 13, title: 'Bài 13: 这是不是中药？ (2 hội thoại)', lines: [
      { sp: 'A', sec: 'Hội thoại 1', hz: '你没有箱子吗？你的重不重？', py: 'Nǐ méiyǒu xiāngzi ma? Nǐ de zhòng bu zhòng?', vi: 'Bạn không có vali à? Của bạn có nặng không?' },
      { sp: 'B', hz: '有啊。这个黑的很重，那个红的比较轻。', py: 'Yǒu a. Zhège hēi de hěn zhòng, nàge hóng de bǐjiào qīng.', vi: 'Có chứ. Cái đen rất nặng, cái đỏ khá nhẹ.' },
      { sp: 'A', sec: 'Hội thoại 2', hz: '先生，这些黑的是什么东西？是不是中药？', py: 'Xiānsheng, zhèxiē hēi de shì shénme dōngxi? Shì bu shì zhōngyào?', vi: 'Thưa ngài, mấy thứ đen này là gì? Phải thuốc Bắc không?' },
      { sp: 'B', hz: '不是药，是茶叶。', py: 'Bú shì yào, shì cháyè.', vi: 'Không phải thuốc, là lá chè.' },
      { sp: 'A', hz: '那个箱子里是什么？', py: 'Nàge xiāngzi lǐ shì shénme?', vi: 'Trong vali kia có gì?' },
      { sp: 'B', hz: '都是日用品：两件衣服、一把雨伞、一瓶香水、一本书、一本词典、两张光盘和三支笔。', py: 'Dōu shì rìyòngpǐn: liǎng jiàn yīfu, yì bǎ yǔsǎn, yì píng xiāngshuǐ, yì běn shū, yì běn cídiǎn, liǎng zhāng guāngpán hé sān zhī bǐ.', vi: 'Đều là đồ dùng hằng ngày: 2 bộ áo quần, 1 ô, 1 nước hoa, 1 sách, 1 từ điển, 2 đĩa CD và 3 bút.' },
    ]},
    { l: 14, title: 'Bài 14: 你的车是新的还是旧的？ (2 hội thoại)', lines: [
      { sp: 'A', sec: 'Hội thoại 1', hz: '王老师，好久不见！最近工作忙不忙？', py: 'Wáng lǎoshī, hǎojiǔ bú jiàn! Zuìjìn gōngzuò máng bu máng?', vi: 'Thầy Vương, lâu rồi không gặp! Dạo này thầy bận không?' },
      { sp: 'B', hz: '刚开学，有点儿忙。喝点儿什么？茶还是咖啡？', py: 'Gāng kāixué, yǒudiǎnr máng. Hē diǎnr shénme? Chá háishi kāfēi?', vi: 'Mới khai giảng nên hơi bận. Uống gì? Trà hay cà phê?' },
      { sp: 'A', hz: '喝杯茶吧！马马虎虎。', py: 'Hē bēi chá ba! Mǎmahūhū.', vi: 'Cho cốc trà đi! Sức khỏe tôi cũng tạm.' },
      { sp: 'A', sec: 'Hội thoại 2', hz: '你的自行车是什么颜色的？是新的还是旧的？', py: 'Nǐ de zìxíngchē shì shénme yánsè de? Shì xīn de háishi jiù de?', vi: 'Xe đạp bạn màu gì? Mới hay cũ?' },
      { sp: 'B', hz: '是新的，蓝色的。啊，我的车在那儿呢！', py: 'Shì xīn de, lán sè de. A, wǒ de chē zài nàr ne!', vi: 'Xe mới màu xanh lam. À, xe tôi ở đằng kia kìa!' },
    ]},
    { l: 15, title: 'Bài 15: 你们公司有多少职员？ (2 hội thoại)', lines: [
      { sp: 'A', sec: 'Hội thoại 1', hz: '这是你全家的照片吗？你家有几口人？', py: 'Zhè shì nǐ quánjiā de zhàopiàn ma? Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Đây là ảnh cả nhà bạn à? Nhà bạn có mấy người?' },
      { sp: 'B', hz: '对。我只有两个弟弟。我爸爸是医院的大夫，我妈妈是老师。', py: 'Duì. Wǒ zhǐyǒu liǎng ge dìdi. Wǒ bàba shì yīyuàn de dàifu, wǒ māma shì lǎoshī.', vi: 'Đúng. Tôi chỉ có 2 em trai. Bố là bác sĩ, mẹ là giáo viên.' },
      { sp: 'A', sec: 'Hội thoại 2', hz: '你们是一家什么公司？大概有多少职员？', py: 'Nǐmen shì yì jiā shénme gōngsī? Dàgài yǒu duōshao zhíyuán?', vi: 'Công ty các ông là công ty gì? Có khoảng bao nhiêu nhân viên?' },
      { sp: 'B', hz: '是一家外贸公司，大概有一百多个职员，不都是中国职员，也有外国职员。', py: 'Shì yì jiā wàimào gōngsī, dàgài yǒu yìbǎi duō ge zhíyuán, bù dōu shì Zhōngguó zhíyuán, yě yǒu wàiguó zhíyuán.', vi: 'Là công ty ngoại thương, hơn 100 nhân viên, có cả nhân viên nước ngoài.' },
    ]},
  ];

  // --------------------------------------------------------------------------
  // 5. KHO ÂM TIẾT PHÂN BIỆT 4 THANH ĐIỆU (48 ÂM TIẾT ĐA DẠNG)
  // --------------------------------------------------------------------------
  const RAW_TONES = [
    ['妈','ma','mā',1],['麻','ma','má',2],['马','ma','mǎ',3],['骂','ma','mà',4],
    ['八','ba','bā',1],['拔','ba','bá',2],['把','ba','bǎ',3],['爸','ba','bà',4],
    ['书','shu','shū',1],['茶','cha','chá',2],['水','shui','shuǐ',3],['去','qu','qù',4],
    ['吃','chi','chī',1],['人','ren','rén',2],['买','mai','mǎi',3],['卖','mai','mài',4],
    ['天','tian','tiān',1],['钱','qian','qián',2],['好','hao','hǎo',3],['贵','gui','guì',4],
    ['喝','he','hē',1],['和','he','hé',2],['酒','jiu','jiǔ',3],['旧','jiu','jiù',4],
    ['新','xin','xīn',1],['学','xue','xué',2],['写','xie','xiě',3],['谢','xie','xiè',4],
    ['听','ting','tīng',1],['读','du','dú',2],['你','ni','nǐ',3],['大','da','dà',4],
    ['高','gao','gāo',1],['忙','mang','máng',2],['口','kou','kǒu',3],['看','kan','kàn',4],
    ['开','kai','kāi',1],['回','hui','huí',2],['给','gei','gěi',3],['重','zhong','zhòng',4],
    ['班','ban','bān',1],['蓝','lan','lán',2],['笔','bi','bǐ',3],['币','bi','bì',4],
    ['猫','mao','māo',1],['梨','li','lí',2],['狗','gou','gǒu',3],['换','huan','huàn',4],
  ];

  // --------------------------------------------------------------------------
  // 6. KHO NGHE CHÉP CHÍNH TẢ CÂU GIAO TIẾP (45 CÂU BÀI 1–15)
  // --------------------------------------------------------------------------
  const RAW_DICTATION = [
    [1,'你好','nǐ hǎo','ni hao','xin chào'],
    [1,'你们好','nǐmen hǎo','nimen hao','chào các bạn'],
    [1,'不客气','bú kèqi','bu keqi','đừng khách sáo'],
    [2,'你忙吗','nǐ máng ma','ni mang ma','bạn bận không'],
    [2,'汉语不太难','Hànyǔ bú tài nán','hanyu bu tai nan','tiếng Hán không khó lắm'],
    [2,'爸爸妈妈','bàba māma','baba mama','bố mẹ'],
    [3,'我学汉语','wǒ xué Hànyǔ','wo xue hanyu','tôi học tiếng Hán'],
    [3,'明天见','míngtiān jiàn','mingtian jian','ngày mai gặp'],
    [3,'去邮局寄信','qù yóujú jì xìn','qu youju ji xin','đi bưu điện gửi thư'],
    [3,'去银行取钱','qù yínháng qǔ qián','qu yinhang qu qian','đi ngân hàng rút tiền'],
    [4,'今天星期几','jīntiān xīngqī jǐ','jintian xingqi ji','hôm nay thứ mấy'],
    [4,'你去哪儿','nǐ qù nǎr','ni qu nar','bạn đi đâu đấy'],
    [4,'我回学校','wǒ huí xuéxiào','wo hui xuexiao','tôi về trường'],
    [4,'对不起','duìbuqǐ','duibuqi','xin lỗi'],
    [4,'没关系','méi guānxi','mei guanxi','không có gì'],
    [5,'这是王老师','zhè shì Wáng lǎoshī','zhe shi wang laoshi','đây là thầy Vương'],
    [5,'请进请坐','qǐng jìn qǐng zuò','qing jin qing zuo','mời vào mời ngồi'],
    [5,'请喝茶','qǐng hē chá','qing he cha','mời uống trà'],
    [5,'谢谢您','xièxie nín','xiexie nin','cảm ơn ngài'],
    [6,'请问您贵姓','qǐngwèn nín guìxìng','qingwen nin guixing','xin hỏi quý danh'],
    [6,'你叫什么名字','nǐ jiào shénme míngzi','ni jiao shenme mingzi','bạn tên gì'],
    [6,'我是越南人','wǒ shì Yuènán rén','wo shi yuenan ren','tôi là người Việt Nam'],
    [6,'学习汉字','xuéxí Hànzì','xuexi hanzi','học chữ Hán'],
    [7,'去食堂吃饭','qù shítáng chī fàn','qu shitang chi fan','ra nhà ăn ăn cơm'],
    [7,'吃米饭','chī mǐfàn','chi mifan','ăn cơm trắng'],
    [7,'一碗鸡蛋汤','yì wǎn jīdàn tāng','yi wan jidan tang','1 bát canh trứng gà'],
    [7,'包子和饺子','bāozi hé jiǎozi','baozi he jiaozi','bánh bao và sủi cảo'],
    [8,'买水果','mǎi shuǐguǒ','mai shuiguo','mua hoa quả'],
    [8,'苹果多少钱','píngguǒ duōshao qián','pingguo duoshao qian','táo bao nhiêu tiền'],
    [8,'橘子怎么卖','júzi zěnme mài','juzi zenme mai','quýt bán thế nào'],
    [8,'一共多少钱','yígòng duōshao qián','yigong duoshao qian','tổng cộng bao nhiêu tiền'],
    [9,'下午去图书馆','xiàwǔ qù túshūguǎn','xiawu qu tushuguan','chiều đi thư viện'],
    [9,'换人民币','huàn Rénmínbì','huan renminbi','đổi Nhân dân tệ'],
    [9,'请等一会儿','qǐng děng yíhuìr','qing deng yihuir','xin đợi một lát'],
    [10,'电话号码','diànhuà hàomǎ','dianhua haoma','số điện thoại'],
    [10,'他在家呢','tā zài jiā ne','ta zai jia ne','anh ấy ở nhà'],
    [10,'手机号码','shǒujī hàomǎ','shouji haoma','số di động'],
    [11,'我先介绍一下儿','wǒ xiān jièshào yíxiàr','wo xian jieshao yixiar','tôi xin giới thiệu trước'],
    [11,'我们都是留学生','wǒmen dōu shì liúxuéshēng','women dou shi liuxuesheng','chúng tôi đều là du học sinh'],
    [12,'你在哪儿学习','nǐ zài nǎr xuéxí','ni zai nar xuexi','bạn học ở đâu'],
    [12,'语法比较容易','yǔfǎ bǐjiào róngyì','yufa bijiao rongyi','ngữ pháp khá dễ'],
    [13,'这是不是中药','zhè shì bu shì zhōngyào','zhe shi bu shi zhongyao','đây phải thuốc Bắc không'],
    [13,'箱子很重','xiāngzi hěn zhòng','xiangzi hen zhong','vali rất nặng'],
    [14,'茶还是咖啡','chá háishi kāfēi','cha haishi kafei','trà hay cà phê'],
    [15,'你家有几口人','nǐ jiā yǒu jǐ kǒu rén','ni jia you ji kou ren','nhà bạn có mấy người'],
  ];

  // --------------------------------------------------------------------------
  // 7. BÀI TẬP SẮP XẾP CÂU (30 CÂU — MỖI BÀI 2 CÂU TỪ BÀI 1 ĐẾN 15)
  // --------------------------------------------------------------------------
  const ARRANGE = [
    { l: 1, vi: 'Xin chào các bạn!', words: ['你们', '好', '！'], py: 'Nǐmen hǎo!' },
    { l: 1, vi: 'Không to lắm.', words: ['不', '太', '大', '。'], py: 'Bú tài dà.' },
    { l: 2, vi: 'Tiếng Hán không khó lắm.', words: ['汉语', '不太', '难', '。'], py: 'Hànyǔ bú tài nán.' },
    { l: 2, vi: 'Bố mẹ bạn có bận không?', words: ['你', '爸爸妈妈', '忙', '吗', '？'], py: 'Nǐ bàba māma máng ma?' },
    { l: 3, vi: 'Ngày mai tôi đi ngân hàng rút tiền.', words: ['明天', '我', '去', '银行', '取钱', '。'], py: 'Míngtiān wǒ qù yínháng qǔ qián.' },
    { l: 3, vi: 'Bạn ra bưu điện gửi thư phải không?', words: ['你', '去', '邮局', '寄信', '吗', '？'], py: 'Nǐ qù yóujú jì xìn ma?' },
    { l: 4, vi: 'Hôm nay là thứ mấy?', words: ['今天', '星期', '几', '？'], py: 'Jīntiān xīngqī jǐ?' },
    { l: 4, vi: 'Chiều hôm nay tôi về trường học.', words: ['今天', '下午', '我', '回', '学校', '。'], py: 'Jīntiān xiàwǔ wǒ huí xuéxiào.' },
    { l: 5, vi: 'Đây là thầy giáo Vương.', words: ['这', '是', '王老师', '。'], py: 'Zhè shì Wáng lǎoshī.' },
    { l: 5, vi: 'Mời thầy vào, mời ngồi uống trà!', words: ['请进', '，', '请坐', '，', '请喝茶', '！'], py: 'Qǐng jìn, qǐng zuò, qǐng hē chá!' },
    { l: 6, vi: 'Bạn tên là gì?', words: ['你', '叫', '什么', '名字', '？'], py: 'Nǐ jiào shénme míngzi?' },
    { l: 6, vi: 'Đây là sách tiếng Trung của bạn tôi.', words: ['这', '是', '我朋友的', '中文书', '。'], py: 'Zhè shì wǒ péngyou de Zhōngwén shū.' },
    { l: 7, vi: 'Tôi muốn một bát canh trứng gà.', words: ['我', '要', '一碗', '鸡蛋汤', '。'], py: 'Wǒ yào yì wǎn jīdàn tāng.' },
    { l: 7, vi: 'Buổi trưa bạn ra nhà ăn ăn cơm không?', words: ['中午', '你', '去', '食堂', '吃饭', '吗', '？'], py: 'Zhōngwǔ nǐ qù shítáng chī fàn ma?' },
    { l: 8, vi: 'Táo một cân bao nhiêu tiền?', words: ['苹果', '一斤', '多少钱', '？'], py: 'Píngguǒ yì jīn duōshao qián?' },
    { l: 8, vi: 'Tôi muốn mua hai cân quýt.', words: ['我', '要', '买', '两斤', '橘子', '。'], py: 'Wǒ yào mǎi liǎng jīn júzi.' },
    { l: 9, vi: 'Buổi chiều tôi đi đổi tiền Nhân dân tệ.', words: ['下午', '我', '去', '换', '人民币', '。'], py: 'Xiàwǔ wǒ qù huàn Rénmínbì.' },
    { l: 9, vi: 'Xin vui lòng đợi một lát.', words: ['请', '等', '一会儿', '。'], py: 'Qǐng děng yíhuìr.' },
    { l: 10, vi: 'Bạn biết số điện thoại của anh ấy không?', words: ['你', '知道', '他的', '电话号码', '吗', '？'], py: 'Nǐ zhīdào tā de diànhuà hàomǎ ma?' },
    { l: 10, vi: 'Thầy Vương đang ở nhà.', words: ['王老师', '在', '家', '呢', '。'], py: 'Wáng lǎoshī zài jiā ne.' },
    { l: 11, vi: 'Chúng tôi đều là lưu học sinh.', words: ['我们', '都', '是', '留学生', '。'], py: 'Wǒmen dōu shì liúxuéshēng.' },
    { l: 11, vi: 'Họ cũng đều là người Việt Nam.', words: ['他们', '也', '都', '是', '越南人', '。'], py: 'Tāmen yě dōu shì Yuènán rén.' },
    { l: 12, vi: 'Bạn học tiếng Hán ở đâu?', words: ['你', '在', '哪儿', '学习', '汉语', '？'], py: 'Nǐ zài nǎr xuéxí Hànyǔ?' },
    { l: 12, vi: 'Tôi thấy ngữ pháp khá dễ.', words: ['我', '觉得', '语法', '比较', '容易', '。'], py: 'Wǒ juéde yǔfǎ bǐjiào róngyì.' },
    { l: 13, vi: 'Đây có phải là thuốc Đông y không?', words: ['这', '是不是', '中药', '？'], py: 'Zhè shì bu shì zhōngyào?' },
    { l: 13, vi: 'Trong vali có hai bộ quần áo.', words: ['箱子里', '有', '两件', '衣服', '。'], py: 'Xiāngzi lǐ yǒu liǎng jiàn yīfu.' },
    { l: 14, vi: 'Xe đạp của bạn mới hay cũ?', words: ['你的', '自行车', '是', '新的', '还是', '旧的', '？'], py: 'Nǐ de zìxíngchē shì xīn de háishi jiù de?' },
    { l: 14, vi: 'Dạo này công việc tôi hơi bận.', words: ['最近', '我', '工作', '有点儿', '忙', '。'], py: 'Zuìjìn wǒ gōngzuò yǒudiǎnr máng.' },
    { l: 15, vi: 'Nhà bạn có mấy người?', words: ['你家', '有', '几口', '人', '？'], py: 'Nǐ jiā yǒu jǐ kǒu rén?' },
    { l: 15, vi: 'Công ty chúng tôi có hơn một trăm nhân viên.', words: ['我们', '公司', '大概有', '一百多', '职员', '。'], py: 'Wǒmen gōngsī dàgài yǒu yìbǎi duō zhíyuán.' },
  ];

  // --------------------------------------------------------------------------
  // 8. NGÂN HÀNG 45 CÂU HỎI THI THỬ CHUẨN TNUT (BÀI 1 – 15)
  // --------------------------------------------------------------------------
  const QUESTIONS = [
    { id: 1, l: 1, part: 'Nghe hiểu', audio: '你好！请问您贵姓？', q: 'Nghe đoạn âm thanh và chọn nội dung phù hợp nhất:', opts: ['Chào bạn! Xin hỏi quý danh của ngài?', 'Cảm ơn ngài nhiều lắm!', 'Bạn đi đâu đấy?', 'Tạm biệt, ngày mai gặp!'], ans: 0, exp: '你好 (xin chào) + 请问您贵姓 (xin hỏi quý danh của ngài).' },
    { id: 2, l: 1, part: 'Phát âm', q: 'Trong cụm “你好 (nǐ hǎo)”, âm tiết đầu thực tế đọc biến điệu thành thanh mấy?', opts: ['Thanh 1', 'Thanh 2 (ní hǎo)', 'Thanh 3', 'Thanh 4'], ans: 1, exp: 'Quy tắc biến điệu: 3 + 3 → 2 + 3 (đọc là ní hǎo).' },
    { id: 3, l: 1, part: 'Từ vựng', q: 'Từ “对不起 (duìbuqǐ)” thường được đáp lại bằng câu nào?', opts: ['谢谢', '不客气', '没关系', '再见'], ans: 2, exp: '对不起 (xin lỗi) đáp bằng 没关系 (không sao đâu).' },
    { id: 4, l: 2, part: 'Ngữ pháp', q: 'Chọn câu đúng ngữ pháp nghĩa "Tiếng Hán không khó lắm":', opts: ['汉语是不太难。', '汉语不太难。', '汉语难不太。', '不太难汉语。'], ans: 1, exp: 'Câu vị ngữ tính từ tiếng Trung KHÔNG dùng 是. Trật tự: S + 不太 + Adj.' },
    { id: 5, l: 2, part: 'Từ vựng', q: 'Trong các từ chỉ người thân sau, từ nào nghĩa là "em gái"?', opts: ['哥哥', '弟弟', '姐姐', '妹妹'], ans: 3, exp: '妹妹 (mèimei) = em gái; 姐姐 = chị gái; 哥哥 = anh trai; 弟弟 = em trai.' },
    { id: 6, l: 2, part: 'Ngữ pháp', q: 'Trợ từ “吗 (ma)” đứng ở đâu trong câu?', opts: ['Đầu câu', 'Sau chủ ngữ', 'Trước động từ', 'Cuối câu trần thuật'], ans: 3, exp: 'Câu trần thuật + 吗 tạo thành câu hỏi Có/Không.' },
    { id: 7, l: 3, part: 'Phát âm', q: 'Chữ 不 trong cụm nào đọc biến điệu thành “bú”?', opts: ['不好 (hǎo)', '不忙 (máng)', '不去 (qù)', '不难 (nán)'], ans: 2, exp: '不 đứng trước thanh 4 (qù) biến điệu thành thanh 2 (bú qù).' },
    { id: 8, l: 3, part: 'Từ vựng', q: '“我去银行取钱。” có nghĩa là gì?', opts: ['Tôi ra bưu điện gửi thư.', 'Tôi ra ngân hàng rút tiền.', 'Tôi đi thư viện đọc sách.', 'Tôi đi nhà ăn ăn cơm.'], ans: 1, exp: '银行 = ngân hàng; 取钱 = rút tiền.' },
    { id: 9, l: 3, part: 'Từ vựng', q: '“邮局 (yóujú)” là địa điểm nào?', opts: ['Bệnh viện', 'Trường học', 'Bưu điện', 'Ngân hàng'], ans: 2, exp: '邮局 = bưu điện (寄信 gửi thư).' },
    { id: 10, l: 4, part: 'Nghe hiểu', audio: '今天星期五，我回学校。', q: 'Nghe và cho biết hôm nay là thứ mấy?', opts: ['Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], ans: 2, exp: '星期五 = thứ Sáu. 回学校 = về trường học.' },
    { id: 11, l: 4, part: 'Từ vựng', q: '“星期天 (xīngqītiān)” nghĩa là ngày nào trong tuần?', opts: ['Thứ Hai', 'Thứ Tư', 'Thứ Bảy', 'Chủ nhật'], ans: 3, exp: '星期天 / 星期日 đều chỉ Chủ nhật.' },
    { id: 12, l: 4, part: 'Ngữ pháp', q: 'Hỏi "Hôm nay thứ mấy?" bằng tiếng Trung nói như thế nào?', opts: ['今天星期多少？', '今天星期几？', '今天几星期？', '明天星期几？'], ans: 1, exp: 'Hỏi thứ dùng 星期几 (xīngqī jǐ).' },
    { id: 13, l: 5, part: 'Giao tiếp', q: 'Khi có người nói “谢谢你！”, đáp lại lịch sự nhất là:', opts: ['没关系！', '不客气！', '对不起！', '再见！'], ans: 1, exp: '谢谢 đáp bằng 不客气 (đừng khách sáo).' },
    { id: 14, l: 5, part: 'Từ vựng', q: 'Đại từ “您 (nín)” dùng để gọi ai?', opts: ['Bạn bè bằng tuổi', 'Em nhỏ', 'Thầy cô, người lớn tuổi (kính trọng)', 'Cả nhóm đông người'], ans: 2, exp: '您 là dạng kính trọng của 你.' },
    { id: 15, l: 5, part: 'Từ vựng', q: '“请进，请坐，请喝茶” nghĩa là:', opts: ['Mời ra, mời đứng, mời về', 'Mời vào, mời ngồi, mời uống trà', 'Xin hỏi, cảm ơn, tạm biệt', 'Mời ăn, mời uống, mời ngủ'], ans: 1, exp: '进 (vào), 坐 (ngồi), 喝茶 (uống trà).' },
    { id: 16, l: 6, part: 'Từ vựng', q: 'Điền từ đúng: “这是 ______ 的书？” (Đây là sách của ai?)', opts: ['什么', '哪儿', '谁', '几'], ans: 2, exp: '谁 (shéi) = ai.' },
    { id: 17, l: 6, part: 'Ngữ pháp', q: '“你叫什么名字？” dùng để hỏi thông tin gì?', opts: ['Quốc tịch', 'Tên gọi', 'Số điện thoại', 'Địa chỉ nhà'], ans: 1, exp: '叫什么名字 = tên là gì?' },
    { id: 18, l: 6, part: 'Từ vựng', q: 'Từ “杂志 (zázhì)” có nghĩa là:', opts: ['Từ điển', 'Bản đồ', 'Tạp chí', 'Bức ảnh'], ans: 2, exp: '杂志 = tạp chí; 书 = sách.' },
    { id: 19, l: 7, part: 'Từ vựng', q: 'Chọn lượng từ đúng: “一 ______ 鸡蛋汤” (một bát canh trứng)', opts: ['个', '本', '碗', '支'], ans: 2, exp: '碗 (wǎn) là lượng từ "bát".' },
    { id: 20, l: 7, part: 'Nghe hiểu', audio: '中午我在食堂吃米饭和饺子。', q: 'Nghe và chọn món người nói ăn buổi trưa:', opts: ['Mì sợi và bia', 'Cơm và sủi cảo', 'Bánh bao và canh trứng', 'Hoa quả và trà'], ans: 1, exp: '米饭 (cơm) và 饺子 (sủi cảo) tại 食堂 (nhà ăn).' },
    { id: 21, l: 7, part: 'Phát âm', q: 'Chữ “一” trong từ nào đọc thành thanh 2 (yí)?', opts: ['一杯 (bēi)', '一年 (nián)', '一碗 (wǎn)', '一个 (gè)'], ans: 3, exp: '一 đứng trước thanh 4 (hoặc ge biến gốc thanh 4) đọc là yí (yí gè).' },
    { id: 22, l: 8, part: 'Ngữ pháp', q: 'Cách nói "hai cân táo" đúng trong tiếng Trung là:', opts: ['二斤苹果', '两斤苹果', '两个苹果', '二两苹果'], ans: 1, exp: 'Số 2 đứng trước lượng từ bắt buộc dùng 两 (liǎng).' },
    { id: 23, l: 8, part: 'Từ vựng', q: '“一共多少钱？” có nghĩa là gì?', opts: ['Bạn mua gì?', 'Tổng cộng bao nhiêu tiền?', 'Một cân bán thế nào?', 'Táo có đắt không?'], ans: 1, exp: '一共 (tổng cộng) + 多少钱 (bao nhiêu tiền).' },
    { id: 24, l: 8, part: 'Từ vựng', q: 'Từ trái nghĩa với “贵 (đắt)” là:', opts: ['重', '便宜', '旧', '多'], ans: 1, exp: '贵 (guì - đắt) >< 便宜 (piányi - rẻ).' },
    { id: 25, l: 9, part: 'Ngữ pháp', q: 'Vị trí đúng của từ chỉ thời gian “下午” (buổi chiều):', opts: ['我去银行换钱下午。', '我下午去银行换钱。', '我去下午银行换钱。', '我去银行下午换钱。'], ans: 1, exp: 'Thời gian đứng trước động từ: S + Thời gian + V + O.' },
    { id: 26, l: 9, part: 'Từ vựng', q: '“欧元 (Ōuyuán)” là đơn vị tiền tệ nào?', opts: ['Đô la Mỹ', 'Đồng Euro', 'Đô la Hồng Kông', 'Bảng Anh'], ans: 1, exp: '欧元 = Euro; 美元 = USD; 港币 = HKD; 英镑 = GBP.' },
    { id: 27, l: 9, part: 'Từ vựng', q: '“一万 (yí wàn)” tương ứng con số nào?', opts: ['100', '1.000', '10.000', '100.000'], ans: 2, exp: '百 (100), 千 (1.000), 万 (10.000).' },
    { id: 28, l: 10, part: 'Ngữ pháp', q: 'Điền trợ từ thích hợp: “王老师在办公室，李老师 ______？”', opts: ['吗', '呢', '吧', '了'], ans: 1, exp: 'Danh từ + 呢？ hỏi ngược lại tình huống/vị trí.' },
    { id: 29, l: 10, part: 'Nghe hiểu', audio: '他住十号楼二门房间。', q: 'Nghe và chọn số tòa nhà người ấy ở:', opts: ['Tòa số 2', 'Tòa số 8', 'Tòa số 10', 'Tòa số 12'], ans: 2, exp: '十号楼 = tòa nhà số 10.' },
    { id: 30, l: 10, part: 'Phát âm', q: 'Khi đọc số điện thoại, số 1 (一) thường được đọc là:', opts: ['yī', 'yāo', 'yì', 'èr'], ans: 1, exp: 'Trong số phòng, mã số, số điện thoại, số 1 thường đọc là yāo để tránh nhầm với qī (7).' },
    { id: 31, l: 11, part: 'Ngữ pháp', q: 'Chọn câu có thứ tự đúng của “也” và “都”:', opts: ['我们都是也越南人。', '我们也都越南人是。', '我们也都是越南人。', '都我们也是越南人。'], ans: 2, exp: 'Thứ tự bắt buộc: 也 luôn đứng TRƯỚC 都.' },
    { id: 32, l: 11, part: 'Từ vựng', q: '“他们俩” nghĩa là gì?', opts: ['Tất cả họ', 'Hai người bọn họ', 'Các bạn', 'Họ (toàn nữ)'], ans: 1, exp: '俩 (liǎ) = hai người (không đi kèm lượng từ 个).' },
    { id: 33, l: 11, part: 'Từ vựng', q: 'Chức danh “校长 (xiàozhǎng)” nghĩa là:', opts: ['Giáo sư', 'Thư ký', 'Hiệu trưởng', 'Giám đốc'], ans: 2, exp: '校长 = hiệu trưởng; 教授 = giáo sư; 秘书 = thư ký; 经理 = giám đốc.' },
    { id: 34, l: 12, part: 'Ngữ pháp', q: 'Chọn câu đúng nghĩa "Bạn học tiếng Hán ở đâu?":', opts: ['你学习汉语在哪儿？', '你在哪儿学习汉语？', '你汉语学习在哪儿？', '哪儿你在学习汉语？'], ans: 1, exp: 'Cấu trúc nơi chốn diễn ra hành động: S + 在 + Địa điểm + V + O.' },
    { id: 35, l: 12, part: 'Đọc hiểu', q: 'Đọc: “听和说比较容易，但是读和写很难。” — Điều gì khó?', opts: ['Nghe', 'Nói', 'Đọc và viết', 'Ngữ pháp'], ans: 2, exp: '但是 (nhưng) 读和写很难 (đọc và viết rất khó).' },
    { id: 36, l: 12, part: 'Từ vựng', q: 'Từ “同屋 (tóngwū)” chỉ ai?', opts: ['Bạn cùng lớp', 'Bạn cùng phòng', 'Bạn thân', 'Hàng xóm'], ans: 1, exp: '同屋 = bạn cùng phòng; 同学 = bạn cùng lớp.' },
    { id: 37, l: 13, part: 'Ngữ pháp', q: 'Phủ định đúng của câu “我有词典。” là:', opts: ['我不有词典。', '我没有词典。', '我不是词典。', '词典不有我。'], ans: 1, exp: 'Phủ định của 有 LUÔN là 没有 (không dùng 不有).' },
    { id: 38, l: 13, part: 'Từ vựng', q: 'Chọn lượng từ đúng cho cái ô: “一 ______ 雨伞”', opts: ['件', '本', '把', '张'], ans: 2, exp: '把 (bǎ) dùng cho đồ có tay cầm như ô (雨伞), ghế (椅子).' },
    { id: 39, l: 13, part: 'Từ vựng', q: '“一把雨伞、两件衣服、三支笔” có nghĩa là:', opts: ['1 ô, 2 bộ quần áo, 3 bút', '1 quyển sách, 2 chai nước hoa, 3 đĩa CD', '1 vali, 2 đôi giày, 3 bản đồ', '1 ghế, 2 áo len, 3 từ điển'], ans: 0, exp: '雨伞 (ô), 衣服 (quần áo), 笔 (bút).' },
    { id: 40, l: 14, part: 'Ngữ pháp', q: 'Điền vào câu hỏi lựa chọn: “你喝茶 ______ 咖啡？”', opts: ['或者', '但是', '还是', '比较'], ans: 2, exp: 'Câu hỏi lựa chọn ("hay là") luôn dùng 还是.' },
    { id: 41, l: 14, part: 'Ngữ pháp', q: 'Phó từ “有点儿 (hơi)” thường đứng trước loại tính từ nào?', opts: ['Tính từ tích cực', 'Tính từ mang nghĩa chưa vừa ý/hơi bất lợi', 'Danh từ', 'Đại từ'], ans: 1, exp: 'VD: 有点儿忙 (hơi bận), 有点儿贵 (hơi đắt), 有点儿重 (hơi nặng).' },
    { id: 42, l: 14, part: 'Từ vựng', q: 'Lượng từ nào đi với xe đạp/ô tô (自行车/汽车)?', opts: ['把', '辆', '张', '支'], ans: 1, exp: '辆 (liàng) là lượng từ dành cho xe cộ.' },
    { id: 43, l: 15, part: 'Đọc hiểu', q: 'Đọc: “他们公司不都是中国职员。” nghĩa là:', opts: ['Công ty họ không có nhân viên TQ nào.', 'Không phải tất cả đều là nhân viên TQ.', 'Công ty họ toàn là nhân viên nước ngoài.', 'Họ đều là nhân viên TQ.'], ans: 1, exp: '不都是 = phủ định bộ phận (không phải tất cả đều...). 都不是 mới là phủ định toàn bộ.' },
    { id: 44, l: 15, part: 'Từ vựng', q: 'Nghề nghiệp “律师 (lǜshī)” là:', opts: ['Bác sĩ', 'Y tá', 'Luật sư', 'Giám đốc'], ans: 2, exp: '律师 = luật sư; 大夫/医生 = bác sĩ; 护士 = y tá; 经理 = giám đốc.' },
    { id: 45, l: 15, part: 'Ngữ pháp', q: '“大概有一百多职员” dùng “多” sau 百 để biểu thị:', opts: ['Ít hơn 100', 'Đúng 100', 'Hơn 100 (ước lượng)', 'Gấp đôi 100'], ans: 2, exp: 'Số từ chẵn + 多 biểu thị con số lớn hơn một chút (hơn 100).' },
  ];

  // Chuyển tuple thành object chuẩn để các file HTML sử dụng trực tiếp
  w.HTTB_LESSONS = LESSONS;
  w.HTTB_VOCAB = RAW_VOCAB.map(([l, hz, py, pos, vi]) => ({ l, hz, py, pos, vi }));
  w.HTTB_CHARS = RAW_CHARS.map(([l, c, py, vi, wEx, hint]) => ({ l, c, py, vi, w: wEx, hint }));
  w.HTTB_DIALOGS = DIALOGS;
  w.HTTB_TONES = RAW_TONES.map(([hz, base, py, t]) => ({ hz, base, py, t }));
  w.HTTB_DICTATION = RAW_DICTATION.map(([l, hz, py, plain, vi]) => ({ l, hz, py, plain, vi }));
  w.HTTB_ARRANGE = ARRANGE;
  w.HTTB_QUESTIONS = QUESTIONS;

  // --------------------------------------------------------------------------
  // 9. CÁC HÀM TIỆN ÍCH DÙNG CHUNG (TIẾN ĐỘ, ÂM THANH, CHUẨN HÓA, CHỐNG TRÙNG)
  // --------------------------------------------------------------------------
  const PROGRESS_KEY = 'httb_progress';
  let speechSeq = 0;

  function getDateStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultProgress() {
    return {
      writtenChars: [],
      reviewChars: [],
      learnedWords: [],
      listeningDone: [],
      examHistory: [],
      gameBest: { match: 0, speed: 0, drop: 0 },
      streak: { count: 1, lastDate: getDateStr(0) },
      xp: 0,
      dailyGoal: { date: getDateStr(0), count: 0, target: 20 },
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return defaultProgress();
      const base = defaultProgress();
      const parsed = JSON.parse(raw);
      const p = { ...base, ...parsed };
      if (!Array.isArray(p.writtenChars)) p.writtenChars = [];
      if (!Array.isArray(p.reviewChars)) p.reviewChars = [];
      if (!Array.isArray(p.learnedWords)) p.learnedWords = [];
      if (!Array.isArray(p.listeningDone)) p.listeningDone = [];
      if (!Array.isArray(p.examHistory)) p.examHistory = [];
      if (!p.gameBest || typeof p.gameBest !== 'object') p.gameBest = { match: 0, speed: 0, drop: 0 };
      const today = getDateStr(0);
      if (!p.dailyGoal || p.dailyGoal.date !== today) {
        p.dailyGoal = { date: today, count: 0, target: p.dailyGoal?.target || 20 };
      }
      if (!p.streak || typeof p.streak !== 'object') p.streak = { count: 1, lastDate: today };
      return p;
    } catch (e) {
      return defaultProgress();
    }
  }

  function saveProgress(p) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
    } catch (e) {}
    try {
      if (w.parent && w.parent !== w) w.parent.postMessage({ type: 'HTTB_PROGRESS_UPDATED' }, '*');
    } catch (e) {}
  }

  function addActivity(xpGain = 5) {
    const p = loadProgress();
    const today = getDateStr(0);
    const yesterday = getDateStr(-1);
    if (p.streak.lastDate === yesterday) {
      p.streak = { count: (p.streak.count || 0) + 1, lastDate: today };
    } else if (p.streak.lastDate !== today) {
      p.streak = { count: 1, lastDate: today };
    }
    if (p.dailyGoal.date !== today) {
      p.dailyGoal = { date: today, count: 0, target: p.dailyGoal.target || 20 };
    }
    p.dailyGoal.count += 1;
    p.xp = (p.xp || 0) + xpGain;
    saveProgress(p);
    return p;
  }

  function norm(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .replace(/[đ]/g, 'd')
      .replace(/[üǖǘǚǜ]/g, 'u')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function normNoSpace(str) {
    return norm(str).replace(/[\s.,!?;:'"()，。！？；：、（）·\-]/g, '');
  }

  function escHtml(str) {
    return (str || '').toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function speakZh(text, rate = 0.85, onEnd = null) {
    const mySeq = ++speechSeq;
    let finished = false;
    const done = () => {
      if (finished || mySeq !== speechSeq) return;
      finished = true;
      if (typeof onEnd === 'function') onEnd();
    };
    try {
      if (!('speechSynthesis' in w) || !text) return done();
      w.speechSynthesis.cancel();
      const safeRate = Math.max(0.5, Math.min(1.5, Number(rate) || 0.85));
      const fallbackMs = Math.max(3500, Math.round((text.length * 950) / safeRate));
      const timer = onEnd ? setTimeout(done, fallbackMs) : null;
      setTimeout(() => {
        if (mySeq !== speechSeq) { if (timer) clearTimeout(timer); return; }
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'zh-CN';
        u.rate = safeRate;
        const voices = w.speechSynthesis.getVoices();
        const zh = voices.find(v => v.lang && v.lang.toLowerCase().includes('zh-cn'))
                || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('zh'));
        if (zh) u.voice = zh;
        u.onend = () => { if (timer) clearTimeout(timer); done(); };
        u.onerror = () => { if (timer) clearTimeout(timer); done(); };
        w.speechSynthesis.speak(u);
      }, 35);
    } catch (e) {
      done();
    }
  }

  function stopSpeech() {
    speechSeq++;
    try { w.speechSynthesis?.cancel(); } catch (e) {}
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Chọn đáp án nhiễu không trùng chữ Hán VÀ không trùng nghĩa tiếng Việt
  function uniqueDistractors(target, pool, count = 3) {
    const targetVi = norm(target.vi);
    const seenVi = new Set([targetVi]);
    const candidates = shuffle(pool.filter(item => item.hz !== target.hz));
    const out = [];
    for (const c of candidates) {
      const nv = norm(c.vi);
      if (seenVi.has(nv)) continue;
      seenVi.add(nv);
      out.push(c);
      if (out.length >= count) break;
    }
    return out;
  }

  w.HTTB_UTILS = {
    PROGRESS_KEY,
    getDateStr,
    defaultProgress,
    loadProgress,
    saveProgress,
    addActivity,
    norm,
    normNoSpace,
    escHtml,
    speakZh,
    stopSpeech,
    shuffle,
    uniqueDistractors,
  };
})(window);
