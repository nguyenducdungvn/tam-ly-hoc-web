---
title: "Mẫu, tổng thể và khoảng tin cậy"
description: "Sai số lấy mẫu, phân bố mẫu, luật số nhỏ, khoảng tin cậy và cách hiểu đúng, những cách hiểu sai thường gặp, trí tuệ đám đông."
order: 4
sources: [S-TK-14, S-TK-02, S-TK-04, S-TK-13, S-TK-10, S-PP-21, S-NM-11, S-NM-02, S-ND-04]
dieuCanNho:
  - "Ta hầu như không đo được cả tổng thể, nên phải đoán từ một mẫu. Hai mẫu ngẫu nhiên lấy từ cùng một tổng thể cho hai con số khác nhau dù không ai làm sai: đó là sai số lấy mẫu. Mẫu càng lớn, sai số lấy mẫu càng nhỏ; nhưng mẫu lớn không sửa được một mẫu lệch."
  - "Phân bố mẫu là hình ảnh tưởng tượng: nếu lấy mẫu rất nhiều lần, các con số của mẫu sẽ rải ra thế nào quanh giá trị thật. Muốn độ rải hẹp đi một nửa, cỡ mẫu phải tăng khoảng bốn lần."
  - "Người ta, kể cả nhà nghiên cứu, hay tin rằng mẫu nhỏ cũng giống tổng thể như mẫu lớn: đó là niềm tin vào \"luật số nhỏ\" [[S-TK-14]]. Mẫu nhỏ thường cho những con số rất cao hoặc rất thấp chỉ vì may rủi."
  - "Khoảng tin cậy 95% là kết quả của một phương pháp mà, nếu lặp lại việc lấy mẫu rất nhiều lần, sẽ bắt được giá trị thật trong khoảng 95% số lần [[S-TK-02]] [[S-TK-04]]. Khoảng hẹp là ước lượng chính xác hơn; khoảng không tính đến mẫu lệch hay đo sai."
  - "Cách hiểu sai khoảng tin cậy rất phổ biến, kể cả ở nhà nghiên cứu [[S-TK-13]]. Khoảng tin cậy nói về một con số của cả nhóm (như trung bình), không nói 95% số người nằm trong khoảng ấy."
  - "Trung vị của nhiều ước đoán độc lập có thể rất gần sự thật, như con bò ở hội chợ của Galton [[S-TK-10]]; điều này cần các ước đoán thật sự độc lập."
---

## Mở đầu: chị Lam muốn biết mọi người đi làm mất bao lâu

Chị Lam làm nhân sự ở một công ty may tại Bình Dương, công ty có khoảng 1.200 công nhân và nhân viên. Ban giám đốc đang tính cho mọi người vào ca linh hoạt hơn, và hỏi chị một câu tưởng đơn giản: "Trung bình mỗi người đi từ nhà đến công ty mất bao nhiêu phút?" (Chị Lam, anh Toàn, chị Diệp và cậu Huy trong ba bài 4, 5, 6 đều là nhân vật hư cấu; mọi con số về họ là số giả để minh họa.)

Hỏi hết 1.200 người thì mất vài tuần, nên chị Lam định hỏi 10 người ở phòng mình. Anh Toàn, chồng chị, nhắc: "Hỏi 10 người thì con số nhảy lung tung lắm. Mà toàn người phòng em, nhà gần công ty cả."

Anh Toàn vừa chạm vào hai ý lớn của bài này. Thứ nhất, con số từ một nhóm nhỏ **dao động** theo may rủi. Thứ hai, nhóm được chọn có thể **lệch** so với toàn bộ công ty. Ở Học phần 4, bài 3, ta đã gặp ý thứ hai (mẫu thuận tiện, sai lệch chọn mẫu). Bài này đi sâu vào ý thứ nhất: con số từ mẫu dao động đến đâu, làm sao đo độ dao động ấy, và làm sao đọc một khoảng tin cậy cho đúng.

Bài dùng ba nhãn mức chắc chắn như các học phần trước: <span class="tag tag-vung">Kết quả vững</span> (đã được nhiều nghiên cứu hay tổng quan xác nhận), <span class="tag tag-tranh">Còn tranh cãi</span> và <span class="tag tag-y">Nhận định chung</span> (cách giáo trình thường trình bày, ý của người viết, hoặc kết quả một nghiên cứu đơn lẻ chưa được nhiều nghiên cứu khác xác nhận). Những điều là định nghĩa hay phép tính toán học thì không gắn nhãn, vì chúng đúng theo cách định nghĩa.

## Tổng thể, mẫu và con số ta thật sự muốn biết

Nhắc lại ngắn: **tổng thể** (population) là toàn bộ nhóm mà ta muốn kết luận về họ, ở đây là 1.200 người của công ty. Còn **mẫu** (sample) là những người ta thật sự hỏi. Số người trong mẫu là **cỡ mẫu** (sample size).

Con số ta muốn biết là thời gian đi làm trung bình của cả 1.200 người. Gọi nó là giá trị thật. Giá trị thật có tồn tại, nhưng ta không biết, vì ta không hỏi hết. Con số ta tính được là trung bình của mẫu. Toàn bộ thống kê suy luận xoay quanh một câu hỏi: **từ con số của mẫu, ta nói được gì về giá trị thật, và nói chắc đến đâu?**

Để trả lời câu ấy một cách dễ thấy, bài này dùng một **tổng thể giả**: ta tự đặt ra rằng thời gian đi làm của cả công ty có trung bình là 35 phút, độ lệch chuẩn 15 phút (về độ lệch chuẩn, xem bài 2). Trong đời thật, ta không bao giờ biết hai con số này; ở đây ta biết, nên có thể so con số của mẫu với sự thật.

## Sai số lấy mẫu: không ai làm sai mà con số vẫn lệch

Giả sử chị Lam làm đúng bài bản: lấy danh sách cả công ty, bốc thăm ngẫu nhiên 10 người, hỏi thời gian đi làm, tính trung bình. Rồi làm lại, bốc 10 người khác. Rồi làm thêm ba lần nữa. Bảng dưới là kết quả của năm lần bốc như vậy, đặt theo kiểu một máy tính có thể sinh ra từ tổng thể giả (số giả để minh họa). Cột bên phải là năm lần bốc, mỗi lần 100 người.

| Lần bốc | Trung bình của mẫu 10 người | Trung bình của mẫu 100 người |
|---|---|---|
| 1 | 41 phút | 37 phút |
| 2 | 36 phút | 36 phút |
| 3 | 37 phút | 32 phút |
| 4 | 44 phút | 35 phút |
| 5 | 38 phút | 33 phút |

Giá trị thật là 35 phút. Không lần bốc nào "sai cách": ai cũng có cơ hội được chọn như nhau, ai cũng trả lời thật. Vậy mà mẫu 10 người cho con số từ 36 đến 44 phút. Mẫu 100 người cũng không trúng đúng 35 mọi lần, nhưng các con số đứng gần nhau hơn hẳn, từ 32 đến 37 phút.

Phần chênh lệch giữa con số của mẫu và giá trị thật, sinh ra chỉ vì ta tình cờ chọn những người này chứ không phải những người khác, gọi là **sai số lấy mẫu** (sampling error). Chữ "sai số" ở đây không có nghĩa là ai làm sai. Nó là cái giá phải trả khi chỉ hỏi một phần.

Cần phân biệt rõ hai thứ:

- Sai số lấy mẫu là dao động do may rủi. Nó lúc cao lúc thấp, không thiên về phía nào, và **nhỏ đi khi mẫu lớn lên**.
- Sai lệch chọn mẫu (sampling bias, Học phần 4, bài 3) là lệch có hệ thống do cách chọn: ví dụ chỉ hỏi người phòng mình, nhà gần công ty. Nó luôn đẩy con số về một phía, và **mẫu lớn không sửa được**. Hỏi 500 người ở khu nhà trọ cạnh công ty vẫn cho con số thấp hơn thật.

<span class="tag tag-y">Nhận định chung</span> Trong thực tế, mẫu ngẫu nhiên thật sự hiếm khi làm được (người được chọn có thể từ chối, có thể nghỉ làm hôm đó), và phần lớn nghiên cứu tâm lý học dùng mẫu thuận tiện, nhiều khi từ các nước phương Tây [[S-NM-11]]. Những công cụ trong bài này, như khoảng tin cậy, chỉ đo được phần sai số lấy mẫu. Phần sai lệch thì phải nhìn vào cách chọn người.

## Phân bố mẫu: tưởng tượng lấy mẫu hàng nghìn lần

Bây giờ hãy tưởng tượng chị Lam có phép thuật: bốc 10 người, tính trung bình, ghi lại; rồi làm như thế hàng nghìn lần. Nếu vẽ tất cả các trung bình ấy thành biểu đồ tần suất (bài 1), ta sẽ thấy một hình núi: phần lớn các trung bình nằm gần 35 phút, càng xa 35 càng ít. Hình núi ấy gọi là **phân bố mẫu** (sampling distribution): phân bố của một con số (ở đây là trung bình) qua rất nhiều lần lấy mẫu cùng cỡ.

Không ai thật sự lấy mẫu hàng nghìn lần. Phân bố mẫu là một **hình ảnh tưởng tượng**, nhưng then chốt: nó cho biết một lần lấy mẫu có thể trượt xa giá trị thật đến đâu.

Hai điều về phân bố mẫu của trung bình (đúng theo toán học khi mẫu là ngẫu nhiên):

1. Đỉnh núi nằm ở giá trị thật. Tức là về lâu dài, trung bình mẫu không thiên cao hay thiên thấp.
2. Núi hẹp lại khi mẫu lớn lên. Độ rộng của núi được đo bằng **sai số chuẩn** (standard error): nó bằng độ lệch chuẩn của tổng thể chia cho căn bậc hai của cỡ mẫu.

Với tổng thể giả (độ lệch chuẩn 15 phút):

- Mẫu 10 người: sai số chuẩn bằng 15 chia căn 10, khoảng 4,7 phút.
- Mẫu 100 người: 15 chia 10, bằng 1,5 phút.
- Mẫu 400 người: 15 chia 20, bằng 0,75 phút.

Chú ý con đường từ 100 lên 400 người: cỡ mẫu tăng **bốn lần** thì sai số chuẩn chỉ giảm **một nửa**. Đây là lý do khảo sát lớn tốn kém: muốn chính xác gấp đôi, phải hỏi gấp bốn số người.

## "Luật số nhỏ": vì sao ta tin mẫu nhỏ quá mức

Nếu mẫu nhỏ dao động mạnh như vậy, tại sao ta vẫn hay tin vào chúng? Năm 1971, Tversky và Kahneman gọi hiện tượng này là niềm tin vào **luật số nhỏ** (law of small numbers). <span class="tag tag-y">Nhận định chung</span> Họ thấy người ta, kể cả nhà nghiên cứu tâm lý được đào tạo về thống kê, hay kỳ vọng một mẫu nhỏ cũng phản ánh tổng thể gần như một mẫu lớn, và vì thế tin vào kết quả từ mẫu nhỏ nhiều hơn mức đáng tin [[S-TK-14]].

Một phép tính nhỏ cho thấy mẫu nhỏ "thất thường" đến đâu. Tung một đồng xu cân đối:

- Tung 10 lần, khả năng được từ 7 mặt sấp trở lên là 176 trên 1.024, khoảng 17%. Chuyện này xảy ra khá thường.
- Tung 100 lần, khả năng được từ 70 mặt sấp trở lên chỉ khoảng 4 trên 100.000.

Cùng tỉ lệ 70%, với 10 lần tung là chuyện thường, với 100 lần tung gần như không xảy ra nếu đồng xu cân đối.

<span class="tag tag-y">Nhận định chung</span> Trong đời sống, luật số nhỏ hiện ra ở nhiều chỗ:

- "Quán này ngon lắm, mình ăn hai lần rồi." Hai lần là mẫu 2.
- "Đồng xu ra sấp ba lần liền rồi, lần này chắc chắn ngửa." Với đồng xu cân đối, mỗi lần tung vẫn là một nửa sấp, một nửa ngửa; ba lần sấp liền xảy ra trong khoảng 1 trên 8 lượt tung ba lần, không phải chuyện lạ cần "bù lại". Người ta chờ một chuỗi ngắn cũng phải "cân bằng" như về lâu dài.
- Bảng xếp hạng: các trường, các lớp, các xã có ít người thường nằm ở **cả hai đầu** bảng (rất cao và rất thấp). Không phải vì đơn vị nhỏ tốt hơn hay kém hơn, mà vì con số của nhóm nhỏ dao động mạnh hơn. Đây là hệ quả trực tiếp của sai số chuẩn ở phần trên.

Ở Học phần 4, ta đã thấy mẫu nhỏ làm lực thống kê thấp và độ lớn hiệu ứng dễ bị phóng đại [[S-PP-21]]. Luật số nhỏ là mặt tâm lý của cùng vấn đề: không chỉ mẫu nhỏ có hạn chế, mà ta còn có xu hướng không nhận ra hạn chế ấy.

## Khoảng tin cậy: một con số kèm một biên độ

Quay lại chị Lam. Giả sử chị bốc ngẫu nhiên 100 người và được trung bình 37 phút. Nói "trung bình là 37 phút" thì nghe chắc chắn quá, trong khi ta biết một mẫu 100 người có thể trượt vài phút. Cách báo cáo tốt hơn là kèm một **khoảng tin cậy** (confidence interval).

Cách tính thường gặp cho trung bình, ở mức ý niệm: lấy con số của mẫu, cộng và trừ khoảng hai lần sai số chuẩn (chính xác hơn là 1,96 lần, khi biết độ lệch chuẩn và mẫu đủ lớn). Phần cộng trừ ấy gọi là **biên sai số** (margin of error).

Với mẫu 100 người: sai số chuẩn 1,5 phút, biên sai số khoảng 1,96 × 1,5 ≈ 2,9 phút. Khoảng tin cậy 95% là từ khoảng 34 đến 40 phút. Báo cáo của chị Lam nên viết: "Trung bình 37 phút (khoảng tin cậy 95%: 34 đến 40 phút)."

So sánh cỡ mẫu (cùng tổng thể giả):

| Cỡ mẫu | Biên sai số khoảng | Ví dụ khoảng tin cậy nếu trung bình mẫu là 37 phút |
|---|---|---|
| 10 người | ± 9,3 phút | 27,7 đến 46,3 phút |
| 100 người | ± 2,9 phút | 34,1 đến 39,9 phút |
| 400 người | ± 1,5 phút | 35,5 đến 38,5 phút |

Khoảng càng hẹp, ước lượng càng chính xác. Một khoảng rộng từ khoảng 28 đến 46 phút gần như không giúp ban giám đốc quyết định gì; một khoảng hẹp từ 35,5 đến 38,5 phút thì có ích. Cumming đề nghị các nghiên cứu báo cáo khoảng tin cậy và độ lớn hiệu ứng thay vì chỉ nói "có ý nghĩa" hay "không" [[S-TK-02]], vì độ rộng của khoảng cho người đọc thấy ngay kết quả chắc đến đâu.

### Cách hiểu đúng: con số 95% thuộc về phương pháp

"95%" trong khoảng tin cậy 95% **không phải** là một tính chất của riêng khoảng 34 đến 40 phút. Nó là tính chất của **cách làm**: nếu chị Lam lặp lại cả quy trình (bốc 100 người ngẫu nhiên, tính trung bình, cộng trừ biên sai số) rất nhiều lần, mỗi lần sẽ ra một khoảng hơi khác; về lâu dài, khoảng 95% trong số các khoảng ấy sẽ chứa giá trị thật, khoảng 5% sẽ trượt [[S-TK-02]] [[S-TK-04]].

Nhìn lại bảng năm lần bốc 100 người ở đầu bài. Lần thứ ba cho trung bình 32 phút; khoảng tin cậy của nó là từ khoảng 29 đến 35 phút, mép trên vừa chạm tới nhưng thật ra hơi hụt giá trị thật 35 phút (32 + 2,94 = 34,94). Đó có thể chính là một lần thuộc nhóm "khoảng 5% trượt". Trong đời thật, chị Lam không biết lần của mình có thuộc nhóm trượt hay không; chị chỉ biết phương pháp của mình bắt trúng trong khoảng 95% số lần.

Minh họa dưới đây cho bạn tự làm việc mà chị Lam không làm được: lấy mẫu nhiều lần từ một tổng thể giả, vẽ từng khoảng tin cậy 95%, và đếm xem bao nhiêu khoảng chứa giá trị thật. Hãy thử với cỡ mẫu nhỏ rồi cỡ mẫu lớn.

[[MH:lay-mau]]

Khi chạy minh họa đủ nhiều lần, tỉ lệ khoảng chứa giá trị thật sẽ dao động quanh 95%, dù cỡ mẫu nhỏ hay lớn. Điều thay đổi theo cỡ mẫu là **độ rộng** của các khoảng: mẫu nhỏ cho những khoảng dài, mẫu lớn cho những khoảng ngắn. Tức là cỡ mẫu không thay đổi "tỉ lệ bắt trúng", mà thay đổi "lưới bắt rộng hay hẹp". (Các bảng trong bài giả sử đã biết độ lệch chuẩn của tổng thể. Trong thực tế không biết, người ta ước lượng nó từ chính mẫu và dùng một hệ số lớn hơn 1,96 một chút khi mẫu nhỏ, ví dụ khoảng 2,26 với mẫu 10 người, để giữ được mức 95%.)

### Những cách hiểu sai thường gặp

<span class="tag tag-y">Nhận định chung</span> Năm 2014, Hoekstra và cộng sự hỏi sinh viên và nhà nghiên cứu tâm lý học về cách diễn giải một khoảng tin cậy, và thấy cách hiểu sai rất phổ biến ở cả hai nhóm [[S-TK-13]]. Đây là một nghiên cứu, nhưng nó khớp với danh sách các cách hiểu sai mà Greenland và cộng sự tổng hợp [[S-TK-04]]. Dưới đây là những cách hiểu hay gặp.

**1. "Có 95% khả năng giá trị thật nằm trong khoảng 34 đến 40 phút."** Đây là cách nói phổ biến nhất, kể cả trong sách báo. Theo cách hiểu thống kê dùng để xây dựng khoảng tin cậy, giá trị thật là một con số cố định; một khi khoảng đã tính xong thì nó hoặc chứa giá trị thật, hoặc không. Con số 95% nói về tỉ lệ thành công của phương pháp qua nhiều lần lặp, không nói về một khoảng cụ thể [[S-TK-04]]. Lưu ý: có những cách tiếp cận thống kê khác (như thống kê Bayes) tính được "khả năng giá trị thật nằm trong khoảng" theo nghĩa đó, nhưng cần thêm giả định và cách tính riêng; khoảng tin cậy thông thường không tự cho ta điều này.

**2. "95% số người đi làm mất từ 34 đến 40 phút."** Sai về đối tượng. Khoảng tin cậy nói về **trung bình** của cả công ty, không nói về từng người. Thời gian đi làm của từng người rải rộng hơn nhiều: có người 5 phút, có người hơn một giờ.

**3. "Con số chính giữa, 37 phút, chắc chắn là đúng nhất; hai đầu khoảng là không đáng kể."** Con số chính giữa là ước lượng tốt nhất ta có, nhưng giá trị thật có thể nằm ở bất cứ đâu trong khoảng, và đôi khi nằm ngoài.

**4. "Khoảng tin cậy đã tính hết mọi sai sót."** Không. Khoảng tin cậy chỉ tính sai số lấy mẫu. Nếu chị Lam chỉ hỏi người phòng mình, hay câu hỏi khiến người ta nói giảm thời gian đi làm, khoảng tin cậy vẫn hẹp đẹp mà vẫn lệch.

**5. "Hai khoảng tin cậy chồng lên nhau thì hai nhóm chắc chắn không khác nhau."** Chồng lên nhau một ít vẫn có thể đi cùng một khác biệt đáng chú ý; đọc so sánh hai nhóm cần nhìn khoảng tin cậy của chính **khác biệt** giữa hai nhóm [[S-TK-04]]. Bài 5 sẽ trở lại ý này.

### Biên sai số trong các cuộc thăm dò

Khi đọc tin "khảo sát 1.000 người, 52% ủng hộ, sai số ±3%", con số ±3% chính là biên sai số của một khoảng tin cậy, thường là 95%. Với một tỉ lệ gần 50% và 1.000 người được hỏi ngẫu nhiên, biên sai số khoảng ±3 điểm phần trăm (1,96 nhân căn của 0,5 × 0,5 chia 1.000, xấp xỉ 0,031).

Hai điều cần nhớ khi đọc con số này:

- ±3% chỉ đúng nếu mẫu là ngẫu nhiên. Một khảo sát trên trang mạng, ai thích thì trả lời, không có biên sai số đúng nghĩa, dù bài báo vẫn ghi.
- Biên sai số áp cho cả mẫu. Khi tin tách riêng một nhóm nhỏ hơn (chỉ người trên 60 tuổi, chỉ một tỉnh), biên sai số của nhóm ấy lớn hơn nhiều.

## Trí tuệ đám đông: khi trung bình của nhiều người giỏi hơn từng người

Sai số lấy mẫu có một mặt dễ chịu: khi gộp nhiều ước đoán độc lập, những lỗi riêng lẻ (người đoán cao, người đoán thấp) có xu hướng bù trừ cho nhau.

<span class="tag tag-y">Nhận định chung</span> Năm 1907, Francis Galton kể lại một cuộc thi ở một hội chợ tại Anh: người tham dự viết ra ước đoán của mình về cân nặng của một con bò. Galton thu lại gần tám trăm lượt đoán và thấy con số đứng giữa (trung vị) của chúng rất gần cân nặng thật [[S-TK-10]]. Ông đặt tên bài là "Vox populi", tức "tiếng nói của dân chúng". Đây là một ví dụ lịch sử, một lần đo, không phải phép thử có kiểm soát.

Ý tưởng này về sau được gọi là **trí tuệ đám đông** (wisdom of crowds). Ví dụ trong nhà, số giả để minh họa: mười người trong một gia đình đoán số hạt lạc trong một hũ thủy tinh, được các số 250, 300, 340, 380, 400, 440, 470, 520, 600 và 750. Đếm thật được 418 hạt.

- Trung bình của mười lượt đoán là 445, lệch 27 hạt. Chỉ hai người đoán gần hơn trung bình (400 và 440, lệch 18 và 22 hạt).
- Trung vị là 420 (trung bình của hai số đứng giữa, 400 và 440), lệch chỉ 2 hạt, gần hơn cả mười người.

<span class="tag tag-y">Nhận định chung</span> "Đám đông" chỉ khôn khi có ba điều kiện. Một là các ước đoán phải **độc lập**: nếu mọi người nghe ông nội đoán trước rồi đoán theo, lỗi không còn bù trừ. Hai là không có **lệch chung**: nếu hũ làm cả nhà tưởng nhỏ hơn thật (đáy dày, chẳng hạn), mọi người cùng đoán thấp và trung bình cũng thấp. Ba là đủ nhiều lượt đoán. Và cũng không phải lần nào con số chung cũng thắng; ví dụ trên chỉ cho thấy điều thường xảy ra, không phải điều chắc chắn. Hoạt động gia đình "Đoán số hạt cả nhà" của học phần này cho cả nhà tự thử.

Nói gọn: gộp nhiều lượt đoán độc lập làm giảm dao động ngẫu nhiên, giống mẫu lớn làm sai số chuẩn nhỏ đi; nhưng gộp không xóa được lệch chung, giống mẫu lớn không sửa được mẫu lệch.

## Bài tập đọc con số: "70% phụ huynh ủng hộ, sai số ±3%"

*Bản tin dưới đây là **hư cấu**, do người viết đặt ra để luyện tập; mọi con số là số giả.*

> **Đa số phụ huynh muốn bỏ bài tập về nhà ở tiểu học**
> Một khảo sát vừa thực hiện cho thấy 70% phụ huynh ủng hộ việc bỏ bài tập về nhà cho học sinh tiểu học. Khảo sát được đăng trên một nhóm Facebook của phụ huynh, có 50 người trả lời trong hai ngày. Sai số của khảo sát là ±3%. Riêng phụ huynh có con lớp 1, tỉ lệ ủng hộ lên tới 90% (9 trên 10 người).

Hãy trả lời:

1. Với 50 người và tỉ lệ khoảng 70%, nếu mẫu là ngẫu nhiên thì biên sai số 95% khoảng bao nhiêu? Gợi ý: 1,96 × căn(0,7 × 0,3 / 50). Con số ±3% có hợp lý không?
2. Kể cả khi tính đúng biên sai số, vì sao nó vẫn chưa nói hết độ không chắc chắn của khảo sát này?
3. Con số 90% "phụ huynh lớp 1" dựa trên bao nhiêu người? Luật số nhỏ nói gì về con số này?
4. Hãy viết lại câu tiêu đề cho trung thực hơn, trong một dòng.

<details>
<summary>Gợi ý trả lời</summary>

1. 0,7 × 0,3 = 0,21; chia 50 được 0,0042; căn bậc hai khoảng 0,065; nhân 1,96 khoảng 0,127. Biên sai số khoảng ±13 điểm phần trăm, tức khoảng từ 57% đến 83%, không phải ±3%. Con số ±3% chỉ hợp với cỡ mẫu khoảng 1.000 người được chọn ngẫu nhiên.
2. Người trả lời là thành viên một nhóm Facebook, tự chọn trả lời: đây là mẫu thuận tiện, dễ lệch có hệ thống (người bức xúc với bài tập về nhà có thể hăng hái trả lời hơn). Biên sai số chỉ đo sai số lấy mẫu, không đo sai lệch chọn mẫu.
3. Chỉ 10 người. Với mẫu 10, tỉ lệ dao động rất mạnh theo may rủi; 9 trên 10 hay 6 trên 10 đều dễ xảy ra. Không nên kết luận "phụ huynh lớp 1 ủng hộ mạnh hơn" từ con số này.
4. Ví dụ: "Trong 50 phụ huynh tự nguyện trả lời trên một nhóm Facebook, khoảng 70% ủng hộ bỏ bài tập về nhà ở tiểu học; con số chưa đại diện cho phụ huynh nói chung."
</details>

## Giới hạn của những gì ta vừa học

- Bài trình bày khoảng tin cậy cho một trung bình và một tỉ lệ, theo cách tính đơn giản nhất. Nghiên cứu thật dùng nhiều cách tính khác nhau tùy loại dữ liệu; ý chung (con số kèm biên độ, 95% thuộc về phương pháp) vẫn giữ nguyên.
- Các phép tính trên giả định mẫu ngẫu nhiên; nghiên cứu thật hiếm khi có mẫu như vậy.
- Câu chuyện con bò của Galton là một lần đo trong lịch sử [[S-TK-10]]; trí tuệ đám đông là xu hướng, không phải quy luật luôn đúng.

## Cách học bài này

- Chạy minh họa lấy mẫu ít nhất ba lần với cỡ mẫu nhỏ và ba lần với cỡ mẫu lớn. Ghi lại: bao nhiêu khoảng chứa giá trị thật? Các khoảng dài hay ngắn?
- Tập nói thành lời, không nhìn bài, câu "khoảng tin cậy 95% nghĩa là..." cho một người trong nhà nghe. Nếu bạn lỡ nói "95% khả năng", hãy tự sửa.
- Tuần này, tìm một tin có "sai số ±..." hoặc "khảo sát ... người". Kiểm tra: mẫu chọn thế nào? Biên sai số có hợp với cỡ mẫu không?
- Đọc thêm: phần phương pháp nghiên cứu trong giáo trình *Tâm lý học đại cương* [[S-NM-02]]; chương Psychological Research trong giáo trình mở OpenStax *Psychology 2e* (tiếng Anh, tự đọc) [[S-ND-04]].
- Làm các câu tự kiểm tra của chủ đề 4 trên trang học phần.
