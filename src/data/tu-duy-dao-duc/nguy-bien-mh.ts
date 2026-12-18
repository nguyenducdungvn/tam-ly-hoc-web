// Dữ liệu chữ cho minh họa "nguy-bien" của Học phần 6 (bài 2 "Lập luận và ngụy biện"; SPEC §13c, §20).
// Cách chèn vào bài: một dòng riêng [[MH:nguy-bien]]. Kỹ sư làm phần giao diện; chủ dự án sửa chữ ở đây.
// Mọi đoạn hội thoại là HƯ CẤU, không nêu người, tổ chức, sản phẩm có thật; không chủ đề chính trị, tôn giáo.
// dapAn và mọi phần tử của luaChon dùng ĐÚNG tên Việt như trong src/data/tu-duy-dao-duc/thuat-ngu-1-3.ts
// (công kích cá nhân, người rơm, dựa dẫm thẩm quyền, dựa vào số đông, khái quát vội, sau đó nên do đó, lựa chọn sai, dốc trượt).
// Các đoạn khác với ví dụ trong bài để người học tự luyện. dapAn luôn nằm trong luaChon; giao diện có thể xáo thứ tự luaChon.

export const doanNguyBien: { id: string; doan: string; dapAn: string; luaChon: string[]; giaiThich: string }[] = [
  {
    id: 'nb-01',
    doan: 'Thu: "Em nghĩ tổ mình nên đổi giờ họp sang buổi sáng, chiều ai cũng mệt."\nKhánh: "Em mới vào công ty được ba tháng thì đã hiểu gì về nhịp làm việc ở đây mà đòi đổi."',
    dapAn: 'công kích cá nhân',
    luaChon: ['công kích cá nhân', 'người rơm', 'dựa vào số đông', 'lựa chọn sai'],
    giaiThich: 'Khánh không bàn về đề xuất (họp buổi sáng có tốt hơn không) mà nhắm vào người nói (mới vào công ty). Thời gian làm việc có thể là thông tin, nhưng không thay được việc xem lý do "chiều ai cũng mệt" có đúng không.',
  },
  {
    id: 'nb-02',
    doan: 'Liên: "Cuối tuần anh bớt chút thời gian xem điện thoại để chơi với con được không?"\nHưng: "Tức là em muốn anh vứt điện thoại đi, không liên lạc với ai, mất việc luôn chứ gì?"',
    dapAn: 'người rơm',
    luaChon: ['dốc trượt', 'người rơm', 'công kích cá nhân', 'khái quát vội'],
    giaiThich: 'Liên chỉ đề nghị bớt một chút thời gian; Hưng biến nó thành "vứt điện thoại đi" rồi phản đối phiên bản cực đoan ấy. Đây là người rơm. Câu này có dáng dốc trượt ("mất việc luôn"), nhưng lỗi chính là bóp méo ý của Liên.',
  },
  {
    id: 'nb-03',
    doan: 'Khánh: "Một ca sĩ có hàng triệu người theo dõi vừa nói trẻ con không cần ăn sáng, nhịn cho quen là khỏe. Người nổi tiếng như thế chắc phải tìm hiểu kỹ rồi."',
    dapAn: 'dựa dẫm thẩm quyền',
    luaChon: ['dựa vào số đông', 'sau đó nên do đó', 'dựa dẫm thẩm quyền', 'khái quát vội'],
    giaiThich: 'Danh tiếng của ca sĩ không làm người ấy thành chuyên gia dinh dưỡng. Coi một điều là đúng vì người nổi tiếng nói, nhất là ngoài chuyên môn của họ, là dựa dẫm thẩm quyền. Chuyện ăn uống của trẻ nên hỏi thầy thuốc hoặc chuyên gia dinh dưỡng. "Hàng triệu người theo dõi" gợi số đông, nhưng lập luận dựa chủ yếu vào uy tín của một người.',
  },
  {
    id: 'nb-04',
    doan: 'Hưng: "Video mẹo tiết kiệm điện này có hai triệu lượt xem và cả nghìn bình luận khen. Nhiều người tin thế thì chắc là đúng, nhà mình làm theo đi."',
    dapAn: 'dựa vào số đông',
    luaChon: ['dựa dẫm thẩm quyền', 'dựa vào số đông', 'lựa chọn sai', 'công kích cá nhân'],
    giaiThich: 'Lượt xem và lời khen cho biết video được ưa chuộng, không cho biết mẹo có đúng không. Nhiều người có thể cùng tin mà không ai kiểm tra. Đây là dựa vào số đông; muốn biết thì nên xem hóa đơn điện trước và sau khi thử, hoặc tìm thông tin từ nơi có chuyên môn.',
  },
  {
    id: 'nb-05',
    doan: 'Thu: "Hôm qua tớ đi taxi của hãng mới, tài xế đi vòng mất cả cây số. Hãng đó tài xế toàn gian, đừng ai đi nữa."',
    dapAn: 'khái quát vội',
    luaChon: ['khái quát vội', 'sau đó nên do đó', 'công kích cá nhân', 'người rơm'],
    giaiThich: 'Từ một chuyến đi với một tài xế, Thu kết luận về toàn bộ tài xế của hãng. Trải nghiệm của Thu có thật, nhưng một trường hợp quá ít để nói về tất cả. Đây là khái quát vội.',
  },
  {
    id: 'nb-06',
    doan: 'Liên: "Từ hôm em đổi cho con dùng loại gối mới, bé út nhà mình hết hẳn quấy đêm. Gối này đúng là chữa quấy khóc cho trẻ."',
    dapAn: 'sau đó nên do đó',
    luaChon: ['khái quát vội', 'dốc trượt', 'sau đó nên do đó', 'dựa vào số đông'],
    giaiThich: 'Bé hết quấy sau khi đổi gối không có nghĩa là do gối. Trẻ nhỏ thay đổi giấc ngủ theo tuổi, theo thời tiết, theo bệnh vặt vừa khỏi. Kết luận A gây ra B chỉ vì B xảy ra sau A là ngụy biện sau đó nên do đó. Nếu trẻ quấy đêm kéo dài, nên hỏi thầy thuốc.',
  },
  {
    id: 'nb-07',
    doan: 'Hưng: "Một là con nghe bố, thi vào ngành y. Hai là con theo cái nghề vẽ vời ấy rồi sau này đói. Con chọn đi."',
    dapAn: 'lựa chọn sai',
    luaChon: ['người rơm', 'lựa chọn sai', 'dốc trượt', 'dựa dẫm thẩm quyền'],
    giaiThich: 'Hưng trình bày như thể chỉ có hai đường: ngành y hoặc "đói". Thực tế còn nhiều ngành khác, nhiều cách sống bằng nghề vẽ, và nhiều cách kết hợp. Đây là lựa chọn sai. Nỗi lo về thu nhập của con là có thật và đáng bàn cụ thể.',
  },
  {
    id: 'nb-08',
    doan: 'Khánh: "Cho con tự đi xe đạp đến trường hôm nay thì mai nó đòi đi chơi tối một mình, rồi đòi đi phượt xa, rồi bỏ nhà đi lúc nào không biết."',
    dapAn: 'dốc trượt',
    luaChon: ['dốc trượt', 'lựa chọn sai', 'khái quát vội', 'sau đó nên do đó'],
    giaiThich: 'Khánh cho rằng một bước nhỏ (tự đạp xe đến trường) chắc chắn kéo theo chuỗi hậu quả ngày càng tệ, mà không nêu lý do vì sao mỗi bước sẽ dẫn đến bước sau. Đây là dốc trượt. Lo cho an toàn của con là chính đáng; có thể bàn cụ thể về đường đi, giờ giấc.',
  },
];
