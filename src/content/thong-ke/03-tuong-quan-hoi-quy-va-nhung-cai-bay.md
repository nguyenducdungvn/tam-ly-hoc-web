---
title: "Tương quan, hồi quy và những cái bẫy"
description: "Hệ số r và r², đường hồi quy, hồi quy về trung bình, nghịch lý Simpson qua tuyển sinh Berkeley, và tương quan bị giới hạn khoảng."
order: 3
sources: [S-TK-11, S-UD-03, S-TK-01, S-TK-08, S-TK-09, S-PP-22, S-NM-02, S-ND-04]
dieuCanNho:
  - "Hệ số tương quan r đi từ −1 đến +1: dấu cho biết chiều, độ lớn cho biết các điểm bám sát một đường thẳng đến đâu. r chỉ đo quan hệ theo đường thẳng, và một vài điểm lạ có thể tạo ra hay xóa đi một tương quan [[S-TK-09]]."
  - "r² (hệ số xác định) cho biết, ở mức cả nhóm, bao nhiêu phần độ biến thiên của một biến đi cùng với biến kia theo đường thẳng: r = 0,5 thì r² = 0,25. Nó không nói về từng người và không nói về nhân quả."
  - "Hồi quy về trung bình: khi hai lần đo không tương quan hoàn toàn, những người cực đoan ở lần đo đầu thường gần trung bình hơn ở lần sau, dù không có gì thay đổi. Galton đặt tên cho hiện tượng này khi nghiên cứu chiều cao cha mẹ và con [[S-TK-11]]."
  - "Bỏ qua hồi quy về trung bình dẫn đến kết luận sai như \"chê có tác dụng, khen làm hỏng\" trong ví dụ người tập bay [[S-UD-03]] [[S-TK-01]]. Muốn biết một can thiệp có tác dụng, cần nhóm đối chứng được chọn cùng cách."
  - "Nghịch lý Simpson: xu hướng trong từng nhóm có thể biến mất hoặc đảo chiều khi gộp các nhóm lại, như số liệu tuyển sinh Berkeley [[S-TK-08]]. Tương quan bị giới hạn khoảng: chỉ nhìn một khoảng hẹp làm tương quan trông yếu hơn thực tế."
---

## Mở đầu: "Mắng có tác dụng hơn khen"

Anh Trí (nhân vật hư cấu) là trưởng một nhóm bán hàng gồm 12 người ở một siêu thị điện máy tại Vinh. Cuối mỗi tháng, anh xem bảng doanh số. Ai đứng đầu, anh khen trước cả nhóm. Ai đứng cuối, anh gọi riêng ra nhắc nhở nặng lời. Sau một năm, anh rút ra kinh nghiệm: "Người được khen thì tháng sau hay tụt xuống. Người bị mắng thì tháng sau thường khá lên. Vậy mắng hiệu quả hơn khen."

Điều anh Trí quan sát có thể hoàn toàn đúng. Nhưng kết luận "mắng hiệu quả hơn" có thể sai, theo một cách rất quen thuộc mà các nhà tâm lý học đã mô tả từ lâu. Cuối bài, ta sẽ quay lại với anh.

Nhãn mức chắc chắn dùng như các bài trước:

- <span class="tag tag-vung">Kết quả vững</span>: điều có nguồn đã đối chiếu, được nhiều nghiên cứu hoặc tổng quan ghi nhận.
- <span class="tag tag-tranh">Còn tranh cãi</span>: giới nghiên cứu chưa thống nhất, hoặc bằng chứng còn yếu.
- <span class="tag tag-y">Nhận định chung</span>: cách giáo trình thường trình bày, ý của người viết, hoặc kết quả của một nghiên cứu đơn lẻ chưa được nhiều nghiên cứu khác xác nhận.

Định nghĩa và kết quả toán học không gắn nhãn. Mọi con số trong các ví dụ là **số giả để minh họa**, trừ khi có ghi nguồn.

## Phần 1. Hệ số r: nhắc lại và đi thêm một bước

Ở Học phần 4, bài 3, bạn đã gặp **tương quan** (correlation), tức việc hai biến có xu hướng thay đổi cùng nhau, và **hệ số tương quan** (correlation coefficient) r ở mức ý niệm: r nằm từ −1 đến +1, dấu cho biết chiều, độ lớn cho biết mức chặt chẽ. Bạn cũng đã gặp **biểu đồ phân tán** (scatterplot), nơi mỗi người là một chấm. Phần này thêm một ý và một con số mới.

**r chỉ đo quan hệ theo đường thẳng.** Nếu hai biến liên quan theo đường cong (ví dụ hư cấu: mức hồi hộp vừa phải giúp làm bài tốt, còn quá ít hay quá nhiều đều làm bài kém hơn), r có thể gần 0 dù quan hệ rất rõ. Nhớ lại bộ tứ Anscombe ở bài 1: bốn bộ dữ liệu cùng hệ số tương quan nhưng hình rất khác nhau, trong đó có một bộ là đường cong và một bộ mà toàn bộ "tương quan" do một điểm duy nhất tạo ra [[S-TK-09]]. Vì vậy: **luôn nhìn biểu đồ phân tán trước khi tin vào r**.

### r² ở mức ý niệm

Bình phương của r có tên riêng: **hệ số xác định** (coefficient of determination), viết là r². Ở mức ý niệm, nó cho biết bao nhiêu phần độ biến thiên của một biến "đi cùng" với biến kia theo đường thẳng, trong cả nhóm được đo.

- r = 0,5 thì r² = 0,25: khoảng một phần tư.
- r = 0,3 thì r² = 0,09: chưa tới một phần mười.
- r = 0,1 thì r² = 0,01: một phần trăm.

<span class="tag tag-y">Nhận định chung</span> Ba điều hay bị hiểu sai về r²:

- r² = 0,25 **không** có nghĩa là "25% số người" theo quy luật này, cũng không phải "điểm của mỗi người do giờ học quyết định 25%". Nó là con số về cả nhóm.
- Nhiều người viết "giờ học **giải thích** 25% điểm số". Chữ "giải thích" ở đây là cách nói thống kê, không có nghĩa giờ học **gây ra** phần điểm ấy. Tương quan vẫn chưa phải nhân quả.
- r² nhỏ chưa chắc là vô nghĩa trong đời sống. Bài 6 sẽ bàn cách đánh giá một quan hệ là lớn hay nhỏ.

## Phần 2. Đường hồi quy: dùng tương quan để dự đoán

Khi hai biến tương quan, ta có thể dùng biến này để dự đoán biến kia. Đường thẳng đi "giữa" đám chấm trên biểu đồ phân tán, sao cho các chấm nhìn chung lệch khỏi nó ít nhất, gọi là **đường hồi quy** (regression line). Bốn bộ của Anscombe có cùng một đường hồi quy [[S-TK-09]], nên đường này cũng cần được kiểm bằng mắt.

Có một tính chất của đường hồi quy rất quan trọng cho phần sau. Nếu đổi cả hai biến sang điểm z (bài 2), thì:

> điểm z dự đoán của biến thứ hai = r × điểm z của biến thứ nhất

Ví dụ: điểm kiểm tra giữa kỳ và cuối kỳ của một lớp có r = 0,5 (số giả). Một học sinh có điểm giữa kỳ cao hơn trung bình 2 độ lệch chuẩn (z = 2). Dự đoán tốt nhất cho điểm cuối kỳ của em không phải z = 2, mà là 0,5 × 2 = 1: vẫn trên trung bình, nhưng **gần trung bình hơn**. Chỉ khi r = 1 (tương quan hoàn toàn) thì dự đoán mới cực đoan bằng điểm gốc. Khi r = 0, dự đoán tốt nhất cho mọi người đều là trung bình.

Ý này là chìa khóa cho phần tiếp theo.

## Phần 3. Hồi quy về trung bình

### Galton và chiều cao cha mẹ, con cái

<span class="tag tag-vung">Kết quả vững</span> Năm 1886, Francis Galton công bố một nghiên cứu về chiều cao của cha mẹ và con cái. Ông nhận thấy con của những cha mẹ rất cao thường cũng cao, nhưng tính trung bình thì ít cao hơn cha mẹ; con của những cha mẹ rất thấp thường cũng thấp, nhưng gần mức trung bình hơn. Ông gọi hiện tượng này là "regression towards mediocrity", tạm dịch là "lùi về mức tầm thường" [[S-TK-11]]. Chữ "hồi quy" (regression) trong thống kê bắt nguồn từ cách gọi này.

Ngày nay hiện tượng này được gọi là **hồi quy về trung bình** (regression to the mean): khi hai lần đo không tương quan hoàn toàn, những giá trị cực đoan ở lần đo thứ nhất thường gần trung bình hơn ở lần đo thứ hai. Đây là một kết quả toán học, không phải một quy luật sinh học hay tâm lý.

### Vì sao lại như vậy?

Hãy nghĩ mỗi kết quả là tổng của **phần ổn định**, như năng lực và thói quen, với **phần may rủi**, như đề hợp hay không, hôm ấy ngủ ngon hay không. Với điểm thi:

> điểm thi = năng lực + may rủi

Xét những người đạt điểm cao nhất ở lần thi thứ nhất. Họ cao nhất vì hai lý do cộng lại: nhiều người trong số họ có năng lực cao, **và** nhiều người trong số họ hôm ấy gặp may. Đến lần thi thứ hai, năng lực vẫn còn, nhưng vận may thì không ai giữ được: có người vẫn may, có người hết may. Tính trung bình, nhóm này sẽ có điểm lần hai **thấp hơn** lần một, dù không ai học kém đi. Điều ngược lại xảy ra với nhóm thấp nhất lần một: phần xui xẻo của họ không lặp lại, nên lần hai họ thường khá lên, dù không ai làm gì cả.

Một ví dụ nhỏ, số giả: Đạt và Ngân (hư cấu) có năng lực như nhau, cùng ở mức 7 điểm. Lần thi thứ nhất, Đạt gặp đề hợp, được 9 (may rủi +2); Ngân bị sốt, được 5 (may rủi −2). Lần thi thứ hai, cả hai đều bình thường, cùng được 7. Nhìn bảng điểm, có vẻ như "Đạt sa sút, Ngân tiến bộ", nhưng thực ra không ai thay đổi.

Minh họa dưới đây mô phỏng một lớp thi hai lần với điểm = năng lực + may rủi (số giả, tạo ngẫu nhiên). Bạn chọn nhóm có điểm cao nhất lần một và xem điểm của chính nhóm ấy ở lần hai; thử tăng hay giảm phần may rủi để thấy hồi quy mạnh lên hay yếu đi.

[[MH:ve-trung-binh]]

Từ đó rút ra ba điều:

- **Phần may rủi càng lớn**, tức tương quan giữa hai lần đo càng thấp, thì hồi quy về trung bình càng mạnh. Nếu điểm chỉ do năng lực (r = 1), không có hồi quy; nếu điểm chỉ do may rủi (r = 0), nhóm cao nhất lần một, tính trung bình, sẽ về đúng mức trung bình của cả lớp ở lần hai.
- **Hồi quy xảy ra theo cả hai chiều thời gian.** Những người cao điểm nhất ở lần thi thứ hai, nhìn ngược lại, cũng thường có điểm lần một thấp hơn.
- **Cả nhóm không "dồn về giữa".** Lớp học không ngày càng đồng đều hơn sau mỗi lần thi, vì lần nào cũng có người mới gặp may và người mới gặp xui. Chỉ những người **được chọn vì cực đoan** mới có xu hướng quay về gần trung bình.

### Những người hướng dẫn bay

<span class="tag tag-y">Nhận định chung</span> Tversky và Kahneman, trong bài báo năm 1974 về các lối tắt khi phán đoán, kể một ví dụ từ việc huấn luyện phi công [[S-UD-03]]. Những người hướng dẫn giàu kinh nghiệm nhận thấy: khi khen một học viên vừa hạ cánh đặc biệt êm, lần sau học viên ấy thường hạ cánh kém hơn; khi chê nặng một lần hạ cánh tồi, lần sau thường khá hơn. Họ kết luận rằng khen làm hại việc học, còn chê thì có ích, trái với những gì tâm lý học thường khuyên.

Tversky và Kahneman chỉ ra rằng điều những người hướng dẫn thấy có thể được giải thích phần lớn bằng hồi quy về trung bình. Một lần hạ cánh đặc biệt êm thường có phần may; lần sau, dù được khen hay không, khả năng cao là kém hơn. Một lần hạ cánh đặc biệt tồi thường có phần xui; lần sau, dù bị chê hay không, khả năng cao là khá hơn [[S-UD-03]].

<span class="tag tag-y">Nhận định chung</span> Kahneman và Tversky lập luận rằng khi dự đoán, người ta thường dựa vào việc một trường hợp "trông giống" kết quả nào, và bỏ qua những thông tin như hồi quy về trung bình hay tỉ lệ chung trong tổng thể [[S-TK-01]]. Hồi quy khó nhận ra vì ta luôn có sẵn một câu chuyện nhân quả: "tại được khen nên chủ quan", "tại bị chê nên cố gắng". Câu chuyện nghe hợp lý, trong khi lời giải thích thật, "phần may rủi không lặp lại", thì chẳng có gì để kể.

### Hồi quy trong đời sống và trong nghiên cứu

<span class="tag tag-y">Nhận định chung</span> Một số tình huống quen thuộc nơi hồi quy về trung bình dễ bị nhầm thành tác dụng của một điều gì đó:

- **Đi chữa khi đang nặng nhất.** Người ta thường tìm đến một phương pháp chữa trị (bài thuốc truyền miệng, một liệu pháp mới) đúng lúc triệu chứng tồi tệ nhất. Nhiều tình trạng tự lên xuống theo thời gian, nên sau đó thường đỡ hơn một phần, và phương pháp nào được dùng lúc ấy cũng dễ được ghi công. Đây là một lý do các nghiên cứu điều trị cần nhóm đối chứng (Học phần 4, bài 4). Ý này không nhằm khuyên dùng hay bỏ bất kỳ cách chữa nào; muốn thay đổi việc điều trị, hãy hỏi bác sĩ.
- **Lớp phụ đạo cho học sinh điểm thấp nhất.** Chọn những em điểm thấp nhất kỳ thi trước, kỳ sau các em thường khá lên một phần dù lớp phụ đạo có tác dụng hay không.
- **Thưởng phạt theo thành tích một tháng**, như anh Trí: người đứng đầu tháng này thường tụt, người đứng cuối thường lên.

Cách tự vệ: mỗi khi thấy một nhóm được **chọn vì cực đoan** rồi "thay đổi" ở lần đo sau, hãy hỏi: **có nhóm so sánh được chọn cùng cách mà không được can thiệp không?** Nếu nhóm so sánh cũng thay đổi gần như vậy, phần lớn "tác dụng" có thể chỉ là hồi quy.

## Phần 4. Nghịch lý Simpson: gộp lại thì đảo chiều

### Một bảng số nhỏ

Một trường hư cấu tuyển sinh hai ngành. Ngành A dễ đỗ, ngành B khó đỗ. Số liệu (số giả để minh họa):

| | Nam: nộp | Nam: đỗ | Nam: tỉ lệ đỗ | Nữ: nộp | Nữ: đỗ | Nữ: tỉ lệ đỗ |
|---|---|---|---|---|---|---|
| Ngành A (dễ) | 80 | 48 | 60% | 20 | 14 | 70% |
| Ngành B (khó) | 20 | 4 | 20% | 80 | 24 | 30% |
| Cả trường | 100 | 52 | 52% | 100 | 38 | 38% |

Nhìn từng ngành: ở **cả hai** ngành, nữ có tỉ lệ đỗ **cao hơn** nam (70% so với 60%; 30% so với 20%). Nhìn cả trường: nữ có tỉ lệ đỗ **thấp hơn** nam (38% so với 52%). Không có phép tính nào sai.

Bí mật nằm ở chỗ ai nộp vào đâu: 80 trên 100 nam nộp vào ngành dễ đỗ, còn 80 trên 100 nữ nộp vào ngành khó đỗ. Khi gộp lại, tỉ lệ chung của nữ bị kéo xuống bởi ngành B, nơi ai cũng khó đỗ. Hiện tượng một xu hướng xuất hiện trong từng nhóm nhưng biến mất hoặc đảo chiều khi gộp các nhóm lại gọi là **nghịch lý Simpson** (Simpson's paradox). Ở đây, ngành đăng ký đóng vai **biến thứ ba** (third variable) mà bạn đã gặp ở Học phần 4: nó liên quan đến cả giới (ai nộp vào đâu) lẫn kết quả (đỗ hay trượt).

### Tuyển sinh sau đại học ở Berkeley

<span class="tag tag-y">Nhận định chung</span> Ví dụ thật nổi tiếng nhất là bài báo năm 1975 của Bickel, Hammel và O'Connell trên tạp chí *Science* về tuyển sinh sau đại học ở Đại học California, Berkeley. Số liệu gộp toàn trường cho thấy nam được nhận với tỉ lệ cao hơn nữ, trông như dấu hiệu thiên vị. Nhưng khi tách theo từng khoa, chênh lệch ấy không còn, thậm chí đảo chiều ở một số khoa. Lý do chính: nữ nộp đơn nhiều hơn vào những khoa khó được nhận, nơi nhiều người nộp mà ít chỗ, còn nam nộp nhiều hơn vào những khoa dễ được nhận hơn [[S-TK-08]].

<span class="tag tag-y">Nhận định chung</span> Bài học không phải "số liệu gộp luôn sai" hay "chẳng bao giờ có thiên vị". Bài học là: một chênh lệch trong số liệu gộp có thể đến từ việc các nhóm phân bố khác nhau vào những điều kiện khác nhau. Còn câu hỏi vì sao nữ lại nộp nhiều hơn vào những khoa khó được nhận, đó là một câu hỏi khác, mà số liệu tuyển sinh tự nó không trả lời được.

### Khi đọc số liệu gộp

<span class="tag tag-y">Nhận định chung</span> Nên gộp hay tách không có câu trả lời máy móc; nó phụ thuộc vào việc điều gì gây ra điều gì. Thói quen tốt khi gặp một so sánh gộp ("nhóm X kém hơn nhóm Y") là hỏi: **hai nhóm có rơi vào những hoàn cảnh khác nhau không?** Ví dụ: bệnh viện tuyến trên có tỉ lệ tử vong cao hơn bệnh viện tuyến dưới chưa chắc vì chữa kém, mà có thể vì nhận nhiều ca nặng hơn.

## Phần 5. Tương quan bị giới hạn khoảng

Một cái bẫy ngược với những cái trên: tương quan **có thật** nhưng trông **yếu đi** vì ta chỉ nhìn một phần dữ liệu.

Ví dụ số giả: mười người có điểm x từ 1 đến 10, và điểm y đi kèm lần lượt là 3, 1, 4, 3, 6, 4, 8, 6, 9, 7. Với cả mười người, r khoảng 0,84: tương quan dương khá mạnh. Nhưng nếu chỉ giữ bốn người có x cao nhất (x từ 7 đến 10, y là 8, 6, 9, 7), r trong nhóm này bằng 0. Mối quan hệ không biến mất; chỉ là trong một khoảng hẹp, phần may rủi lấn át xu hướng. Hiện tượng này gọi là **giới hạn khoảng** (restriction of range).

<span class="tag tag-y">Nhận định chung</span> Ví dụ hay được nêu trong giáo trình: một trường chỉ nhận những người có điểm thi đầu vào cao. Trong số sinh viên đã được nhận, điểm đầu vào có thể tương quan rất yếu với kết quả học năm nhất. Từ đó kết luận "kỳ thi đầu vào chẳng dự đoán được gì" là vội vàng: những người điểm thấp, nơi kỳ thi có thể phân biệt rõ nhất, đã không có mặt trong dữ liệu.

Khi đọc một nghiên cứu tương quan, hãy hỏi: **những người được đo có trải đủ rộng không, hay chỉ là một nhóm đã được chọn lọc?**

## Phần 6. Và vẫn là: tương quan chưa phải nhân quả

Học phần 4, bài 3 đã bàn kỹ: khi A và B tương quan, có thể A gây ra B, B gây ra A, một biến thứ ba gây ra cả hai, hoặc chỉ là may rủi; bài sô-cô-la và giải Nobel là lời nhắc vui [[S-PP-22]]. Bài này thêm vào danh sách ba cái bẫy: hồi quy về trung bình tạo "tác dụng" giả cho nhóm được chọn vì cực đoan; nghịch lý Simpson đảo chiều một chênh lệch gộp; giới hạn khoảng làm một quan hệ có thật trông như không có.

## Ngộ nhận thường gặp

**"r = 0 nghĩa là hai biến không liên quan gì."** r chỉ đo quan hệ theo đường thẳng, trên những người đã được đo. Quan hệ đường cong hoặc dữ liệu bị giới hạn khoảng đều có thể cho r gần 0.

**"r² = 0,25 nghĩa là biến này gây ra 25% biến kia."** r² là con số mô tả cả nhóm, không nói về nhân quả và không nói về từng người.

**"Người được khen thì sinh chủ quan, người bị chê thì cố gắng."** Có thể, nhưng hồi quy về trung bình tạo ra đúng mẫu hình đó ngay cả khi lời khen chê không có tác dụng gì [[S-UD-03]].

**"Hồi quy về trung bình nghĩa là mọi người dần giống nhau."** Chỉ nhóm được chọn vì cực đoan mới xích lại gần trung bình; độ phân tán của cả nhóm không nhất thiết giảm.

## Giới hạn của những gì ta biết

<span class="tag tag-y">Nhận định chung</span> Bài này dừng ở mức đọc hiểu; cách tính r và hồi quy nhiều biến không được trình bày. Với Galton [[S-TK-11]], ví dụ người hướng dẫn bay [[S-UD-03]], bài năm 1973 [[S-TK-01]] và Berkeley [[S-TK-08]], bài chỉ nêu ý chính đã đối chiếu, không nêu số liệu hay chi tiết thí nghiệm. Các ví dụ về đi chữa bệnh, lớp phụ đạo, đội bóng rổ, bệnh viện là minh họa của người viết, không dựa trên một nghiên cứu cụ thể.

## Bài tập đọc một con số: "Phương pháp mới giúp học sinh yếu tiến bộ vượt bậc"

Mẩu tin dưới đây là **hư cấu**, viết ra chỉ để luyện tập. Không có trường hay phương pháp nào như vậy.

> **Báo Giáo Dục Ngày Nay (hư cấu):** "Một trường THCS áp dụng phương pháp 'Học qua trò chơi' cho 30 học sinh có điểm Toán thấp nhất khối trong kỳ thi giữa học kỳ I. Đến cuối học kỳ I, điểm trung bình của nhóm này tăng từ 3,4 lên 4,9, tức tăng 1,5 điểm. Trong khi đó, 30 học sinh điểm cao nhất khối, không học phương pháp mới, lại giảm từ 9,1 xuống 8,6. Hiệu trưởng nhận định: 'Phương pháp mới hiệu quả rõ rệt, và các em giỏi cũng nên học để không bị sa sút.' Một giáo viên cho biết thêm: 'Số giờ chơi tương quan với điểm cuối kỳ r = 0,4, nghĩa là trò chơi quyết định 40% kết quả học tập.'"

Hãy tự trả lời:

1. 30 học sinh được chọn thế nào? Hiện tượng nào trong bài có thể giải thích một phần mức tăng 1,5 điểm, ngay cả khi phương pháp không có tác dụng?
2. Sự sụt giảm của nhóm điểm cao nhất có chứng minh nhóm ấy "sa sút" không?
3. Cần thiết kế thế nào để biết phương pháp có tác dụng thật?
4. Câu "r = 0,4 nghĩa là trò chơi quyết định 40% kết quả học tập" sai ở những chỗ nào?

**Gợi ý trả lời** (<span class="tag tag-y">Nhận định chung</span>):

1. Các em được chọn vì có điểm cực thấp ở một lần thi. Một phần điểm thấp ấy có thể do xui (ốm, đề không hợp). Lần thi sau, phần xui không lặp lại, nên điểm trung bình của nhóm thường tăng lên dù không có can thiệp: hồi quy về trung bình.
2. Không. Nhóm điểm cao nhất được chọn vì cực đoan ở phía trên, nên lần sau giảm một phần cũng là hồi quy về trung bình. Đây lại là dấu hiệu cho thấy hồi quy đang có mặt trong số liệu, đúng như những người hướng dẫn bay [[S-UD-03]].
3. Chọn các học sinh điểm thấp theo cùng một cách, rồi bốc thăm chia làm hai nhóm: một nhóm học phương pháp mới, một nhóm học như cũ (Học phần 4, bài 4). Cả hai nhóm đều sẽ có hồi quy; chỉ phần chênh lệch giữa hai nhóm mới có thể quy cho phương pháp.
4. Thứ nhất, r = 0,4 thì r² = 0,16, không phải 0,4 hay 40%. Thứ hai, ngay cả r² cũng là con số về cả nhóm, không phải "quyết định" bao nhiêu phần kết quả của mỗi em. Thứ ba, tương quan không chứng minh nhân quả: em nào học khá hơn có thể hứng thú chơi lâu hơn, hoặc một biến thứ ba (sự quan tâm của gia đình) ảnh hưởng cả hai.

## Ví dụ vận dụng: anh Trí thử lại

Đọc xong về những người hướng dẫn bay, anh Trí (hư cấu) nhận ra doanh số từng tháng phụ thuộc khá nhiều vào may rủi: tháng có khách sỉ ghé, tháng gặp đợt khuyến mãi. Người đứng đầu một tháng thường có phần may, nên tháng sau tụt là dễ đoán, khen hay không cũng vậy. Số liệu cũ không cho anh kết luận "khen tốt hơn mắng", nhưng đủ để anh thôi tin "mắng hiệu quả hơn". Anh chuyển sang nhìn doanh số trung bình ba tháng, để phần may rủi bớt chi phối, và góp ý dựa trên cách mỗi người làm việc. <span class="tag tag-y">Nhận định chung</span> Bảng số của một nhóm 12 người không chứng minh điều gì về quản lý nói chung; nó chỉ nhắc: trước khi gán nguyên nhân cho một thay đổi, hãy hỏi phần may rủi chiếm bao nhiêu.

## Cách học bài này

- Tự vẽ một biểu đồ phân tán từ khoảng mười cặp số trong đời sống (giờ ngủ và mức tỉnh táo buổi sáng của bạn trong mười ngày chẳng hạn), đoán r dương hay âm, mạnh hay yếu.
- Tính lại bảng nghịch lý Simpson trong bài, rồi tự đặt một bảng số khác cũng cho kết quả đảo chiều.
- Mở minh họa hồi quy về trung bình, thử tăng và giảm phần may rủi, ghi lại nhóm điểm cao nhất lần một tụt bao nhiêu ở lần hai.
- Tìm một tin kiểu "chương trình X giúp nhóm yếu nhất tiến bộ" và hỏi: nhóm được chọn vì cực đoan không? Có nhóm so sánh không?
- Đọc thêm: phần phương pháp nghiên cứu trong *Tâm lý học đại cương* (Nguyễn Quang Uẩn chủ biên) [[S-NM-02]]; hoặc chương Psychological Research trong giáo trình mở OpenStax *Psychology 2e* (tiếng Anh, tự đọc) [[S-ND-04]].
- Làm các câu tự kiểm tra của chủ đề 3 trước khi sang bài 4.
