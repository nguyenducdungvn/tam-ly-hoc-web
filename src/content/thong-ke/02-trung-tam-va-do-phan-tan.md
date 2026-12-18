---
title: "Trung tâm và độ phân tán"
description: "Trung bình, trung vị, yếu vị và giá trị ngoại lai; khoảng biến thiên, độ lệch chuẩn qua một ví dụ năm số; phân bố chuẩn, điểm z và bách phân vị."
order: 2
sources: [S-PP-02, S-PP-15, S-NM-11, S-NM-02, S-ND-04]
dieuCanNho:
  - "Trung bình là tổng chia số người; trung vị là giá trị đứng giữa khi xếp theo thứ tự; yếu vị là giá trị gặp nhiều nhất. Với biến định tính chỉ dùng được yếu vị."
  - "Trung bình bị kéo mạnh bởi giá trị ngoại lai và về phía đuôi của phân bố lệch; trung vị gần như đứng yên. Với thu nhập hay giá nhà, trung vị thường mô tả người điển hình tốt hơn."
  - "Cùng trung bình chưa phải cùng dữ liệu: cần biết độ phân tán. Độ lệch chuẩn, nói gần đúng, là mỗi giá trị thường cách trung bình bao xa; nó là căn bậc hai của phương sai."
  - "Với phân bố chuẩn, khoảng 68% giá trị nằm trong một độ lệch chuẩn quanh trung bình, khoảng 95% trong hai, khoảng 99,7% trong ba. Đây là tính chất của phân bố chuẩn lý tưởng; dữ liệu thật chỉ gần đúng như vậy."
  - "Điểm z cho biết một giá trị cách trung bình bao nhiêu độ lệch chuẩn, giúp so sánh các thang khác nhau. Bách phân vị là phần trăm người trong nhóm so sánh có điểm thấp hơn hoặc bằng, không phải phần trăm câu làm đúng."
---

## Mở đầu: "Lương trung bình gần 29 triệu"

Ngân (nhân vật hư cấu) vừa tốt nghiệp, thấy một tin tuyển dụng của một công ty nhỏ ở Cần Thơ: "Môi trường trẻ, lương trung bình của nhân viên gần 29 triệu đồng một tháng!" Ngân hỏi một người quen làm ở đó và được biết: công ty có mười người, chín nhân viên nhận từ 6 đến 15 triệu, còn giám đốc kiêm chủ công ty nhận 200 triệu. Con số "gần 29 triệu" không sai về phép tính. Nhưng chín trên mười người ở đó nhận chưa tới một nửa con số ấy.

Bài này nói về hai câu hỏi ta luôn nên đặt cho một nhóm số: **"ở giữa" là bao nhiêu** và **các số trải ra rộng đến đâu**. Mọi con số trong bài là **số giả để minh họa**.

Nhãn mức chắc chắn dùng như bài 1:

- <span class="tag tag-vung">Kết quả vững</span>: điều có nguồn đã đối chiếu, được nhiều nghiên cứu hoặc tổng quan ghi nhận.
- <span class="tag tag-tranh">Còn tranh cãi</span>: giới nghiên cứu chưa thống nhất, hoặc bằng chứng còn yếu.
- <span class="tag tag-y">Nhận định chung</span>: cách giáo trình thường trình bày, ý của người viết, hoặc kết quả của một nghiên cứu đơn lẻ chưa được nhiều nghiên cứu khác xác nhận.

Định nghĩa và phép tính toán học không gắn nhãn.

## Phần 1. Ba cách nói "ở giữa"

Lấy lương tháng của chín nhân viên (triệu đồng, đã xếp từ thấp đến cao): 6, 7, 8, 8, 9, 10, 11, 12, 15.

**Trung bình** (mean) là tổng chia cho số người. Tổng là 86, chia 9 được khoảng 9,56. Đây là con số mà báo chí hay gọi là "bình quân".

**Trung vị** (median) là giá trị đứng giữa khi xếp các số theo thứ tự: một nửa số người thấp hơn hoặc bằng, một nửa cao hơn hoặc bằng. Với 9 người, người đứng thứ 5 ở giữa, nên trung vị là 9. Khi số người chẵn, không có một người đứng giữa; trung vị là trung bình cộng của hai người đứng giữa.

**Yếu vị** (mode) là giá trị gặp nhiều nhất. Ở đây số 8 xuất hiện hai lần, các số khác một lần, nên yếu vị là 8. Một bộ số có thể có hai yếu vị (nhớ phân bố hai đỉnh ở bài 1) hoặc không có yếu vị nào nổi bật.

Ba con số này trả lời ba câu hỏi hơi khác nhau:

| Con số | Trả lời câu hỏi | Dùng được với |
|---|---|---|
| Trung bình | Nếu chia đều tổng cho mọi người thì mỗi người được bao nhiêu? | Biến định lượng |
| Trung vị | Người đứng giữa hàng ở mức nào? | Biến định lượng và thang thứ bậc |
| Yếu vị | Giá trị nào phổ biến nhất? | Mọi loại biến, kể cả định tính |

Bảng này nối với bốn thang đo ở Học phần 4 [[S-PP-02]]: với biến định tính như quê quán, chỉ có yếu vị là có nghĩa ("nhiều người quê Nghệ An nhất"); với thang thứ bậc, trung vị có nghĩa vì xếp được thứ tự; trung bình cần khoảng cách giữa các giá trị đều nhau.

## Phần 2. Giá trị ngoại lai: khi một người kéo cả nhóm

Giờ thêm giám đốc vào: 6, 7, 8, 8, 9, 10, 11, 12, 15, 200.

- Tổng thành 286, chia 10 người: **trung bình 28,6**. Đây là "gần 29 triệu" trong tin tuyển dụng.
- Mười người, hai người đứng giữa là 9 và 10: **trung vị 9,5**.

Một người thêm vào làm trung bình tăng gấp ba (từ khoảng 9,56 lên 28,6), còn trung vị chỉ nhích từ 9 lên 9,5. Chín trên mười người có lương dưới mức "trung bình".

Một giá trị nằm tách hẳn khỏi phần còn lại như vậy gọi là **giá trị ngoại lai** (outlier). Trung bình dùng mọi con số trong phép cộng, nên một con số khổng lồ kéo nó đi xa. Trung vị chỉ quan tâm đến thứ tự: dù giám đốc nhận 200 hay 2.000 triệu, người đứng giữa hàng vẫn thế.

Minh họa dưới đây cho bạn tự thử: chín chấm là thu nhập giả của chín người trên một trục số; bấm để thêm một người rất giàu và xem hai vạch "trung bình" và "trung vị" di chuyển thế nào. Dữ liệu trong minh họa là dữ liệu giả.

[[MH:trung-binh-trung-vi]]

### Phân bố lệch kéo trung bình về phía đuôi

Hiện tượng trên không chỉ xảy ra khi có một người cực đoan. Ở bài 1, bạn đã gặp phân bố lệch phải: đa số giá trị thấp, một cái đuôi dài các giá trị cao. Trong phân bố như vậy, trung bình bị kéo về phía đuôi và thường lớn hơn trung vị. Ngược lại, với phân bố lệch trái (bài kiểm tra quá dễ), trung bình thường nhỏ hơn trung vị.

<span class="tag tag-y">Nhận định chung</span> Vì vậy, với những biến thường lệch phải như thu nhập, giá nhà, tài sản, trung vị thường mô tả "người điển hình" sát hơn trung bình. Khi đọc "thu nhập bình quân" hay "giá nhà trung bình" trong tin, hãy hỏi: đó là trung bình hay trung vị? Nếu chỉ có trung bình, mức của người điển hình có thể thấp hơn khá nhiều.

### Vậy trung bình có kém không?

Không. Trung bình có những ưu điểm riêng:

- Nó dùng mọi thông tin trong dữ liệu.
- Nó gắn với tổng: lương trung bình nhân số người ra đúng quỹ lương. Khi câu hỏi là về tổng (một hộ gia đình chi bao nhiêu cho điện mỗi tháng, cả xã cần bao nhiêu gạo), trung bình là con số đúng.
- Với phân bố gần đối xứng, trung bình và trung vị gần như trùng nhau, và trung bình thường dao động ít hơn trung vị khi lấy mẫu nhiều lần.

Câu hỏi không phải "con số nào tốt hơn", mà là "con số nào trả lời đúng câu hỏi của mình". <span class="tag tag-y">Nhận định chung</span> Báo cáo trung thực thường nêu cả hai khi chúng khác nhau nhiều.

### Làm gì với giá trị ngoại lai?

<span class="tag tag-y">Nhận định chung</span> Một giá trị ngoại lai có thể là lỗi (gõ 200 thay vì 20) hoặc là thật (giám đốc thật sự nhận 200 triệu). Lỗi thì sửa. Còn giá trị thật thì không nên xóa đi cho số liệu "đẹp"; cách trung thực là báo cáo cả kết quả có và không có giá trị ấy, hoặc dùng con số ít bị ảnh hưởng như trung vị. Ở Học phần 4, bài 6, bạn đã gặp "khu vườn nhiều lối rẽ" [[S-PP-15]]: tự do quyết định bỏ ai sau khi đã nhìn kết quả là một trong những lối rẽ dễ dẫn đến kết luận sai.

## Phần 3. Độ phân tán: cùng trung bình, khác hẳn nhau

Hai nhóm học viên, mỗi nhóm năm người, làm một bài kiểm tra nhỏ thang 10 điểm:

- Nhóm A: 4, 6, 7, 8, 10
- Nhóm B: 6, 7, 7, 7, 8

Cả hai nhóm có trung bình là 7 (tổng 35, chia 5) và trung vị là 7. Nếu chỉ báo cáo "điểm trung bình 7", hai nhóm như nhau. Nhưng nhóm A có người yếu và người rất giỏi, còn nhóm B ai cũng sàn sàn. Một giáo viên sẽ dạy hai nhóm này rất khác nhau. Cần một con số cho biết **các giá trị trải ra rộng đến đâu**.

### Khoảng biến thiên

Cách đơn giản nhất là **khoảng biến thiên** (range): giá trị lớn nhất trừ giá trị nhỏ nhất. Nhóm A: 10 − 4 = 6. Nhóm B: 8 − 6 = 2. Dễ tính, dễ hiểu, nhưng chỉ dựa vào hai người ở hai đầu, nên một giá trị ngoại lai làm nó thay đổi hẳn (thêm giám đốc 200 triệu, khoảng biến thiên lương từ 9 vọt lên 194).

### Độ lệch chuẩn: tính tay một lần cho hiểu

**Độ lệch chuẩn** (standard deviation) là con số dùng nhiều nhất để đo độ phân tán. Nói gần đúng, nó cho biết **mỗi giá trị thường cách trung bình bao xa**. Tính cho nhóm A theo bốn bước:

1. **Lấy từng giá trị trừ đi trung bình** là 7: 4 − 7 = −3; 6 − 7 = −1; 7 − 7 = 0; 8 − 7 = 1; 10 − 7 = 3. Đó là độ lệch của từng người.
2. Nếu cộng các độ lệch, ta luôn được 0 (−3 − 1 + 0 + 1 + 3 = 0), vì phần trên và phần dưới trung bình triệt tiêu nhau. Để bỏ dấu âm, **bình phương từng độ lệch**: 9, 1, 0, 1, 9. Tổng là 20.
3. **Chia cho số người**: 20 / 5 = 4. Con số này là **phương sai** (variance): trung bình của các bình phương độ lệch. Đơn vị của nó là "điểm bình phương", khó hình dung.
4. **Lấy căn bậc hai** để trở về đơn vị gốc: căn của 4 là 2. Độ lệch chuẩn của nhóm A là **2 điểm**.

Làm tương tự cho nhóm B: độ lệch là −1, 0, 0, 0, 1; bình phương là 1, 0, 0, 0, 1, tổng 2; chia 5 được 0,4; căn bậc hai được khoảng **0,63 điểm**.

Vậy: nhóm A có trung bình 7, độ lệch chuẩn 2; nhóm B có trung bình 7, độ lệch chuẩn khoảng 0,63. Hai cặp số này mô tả hai nhóm tốt hơn hẳn một con số trung bình.

Một chi tiết bạn sẽ gặp khi dùng phần mềm hay đọc giáo trình: khi dữ liệu là một mẫu và ta muốn ước lượng độ phân tán của tổng thể, ở bước 3 người ta thường chia cho số người trừ 1 (ở đây là 4) thay vì chia cho 5. Khi đó nhóm A có độ lệch chuẩn khoảng 2,24 và nhóm B khoảng 0,71. Con số lớn hơn một chút, nhưng ý nghĩa không đổi; với mẫu lớn, hai cách cho kết quả gần như nhau.

<span class="tag tag-y">Nhận định chung</span> Trong bài báo tâm lý học, bạn sẽ thường gặp cách viết như "M = 7,0; SD = 2,0", trong đó M là trung bình (mean) và SD là độ lệch chuẩn (standard deviation). Khi chỉ thấy trung bình mà không thấy độ lệch chuẩn hay một con số phân tán nào, hãy coi như mới biết được một nửa câu chuyện.

## Phần 4. Phân bố chuẩn và quy tắc 68–95–99,7

**Phân bố chuẩn** (normal distribution) là một dạng phân bố đối xứng đặc biệt, có hình cái chuông: đỉnh ở giữa, hai bên thoải dần đều nhau. Ở phân bố chuẩn, trung bình, trung vị và yếu vị trùng nhau ở đỉnh, và chỉ cần biết trung bình cùng độ lệch chuẩn là vẽ được cả hình.

Phân bố chuẩn có một tính chất rất tiện, thường được giáo trình gọi là **quy tắc 68–95–99,7** (68–95–99.7 rule). <span class="tag tag-y">Nhận định chung</span> Với một phân bố chuẩn:

- Khoảng 68% giá trị nằm trong một độ lệch chuẩn quanh trung bình.
- Khoảng 95% nằm trong hai độ lệch chuẩn.
- Khoảng 99,7% nằm trong ba độ lệch chuẩn.

Ví dụ số giả: giả sử chiều cao nam trưởng thành trong một nhóm dân cư có phân bố gần chuẩn, trung bình 165 cm, độ lệch chuẩn 6 cm. Khi đó khoảng 68% người cao từ 159 đến 171 cm (165 ± 6), khoảng 95% từ 153 đến 177 cm (165 ± 12), và gần như tất cả (khoảng 99,7%) từ 147 đến 183 cm (165 ± 18). Người cao 180 cm cách trung bình 15 cm, tức hai độ lệch chuẩn rưỡi: cao, nhưng chưa đến mức hiếm như một người cao 190 cm.

Ba lưu ý quan trọng:

- Quy tắc chỉ đúng chính xác với phân bố chuẩn lý tưởng. Dữ liệu thật chỉ gần chuẩn, nên các con số trên chỉ là xấp xỉ.
- **Nhiều biến không có phân bố chuẩn.** Thu nhập lệch phải, thời gian phản ứng lệch phải (bài 1). Áp quy tắc 68–95–99,7 vào một biến lệch nặng sẽ cho kết luận sai.
- "Chuẩn" ở đây là tên của một hình dạng toán học, không có nghĩa là "bình thường" hay "đạt chuẩn". Người ở xa trung bình không phải "không chuẩn".

## Phần 5. Điểm z: so sánh những thứ khác thang

Bích (nhân vật hư cấu) là học sinh lớp 9. Bài kiểm tra Văn được 8 điểm, bài Toán được 7 điểm. Bích giỏi môn nào hơn? Nhìn điểm thô thì Văn. Nhưng nếu biết thêm cả lớp:

- Văn: trung bình lớp 6,5, độ lệch chuẩn 1,5.
- Toán: trung bình lớp 5, độ lệch chuẩn 1 (đề khó).

**Điểm z** (z-score) cho biết một giá trị cách trung bình bao nhiêu độ lệch chuẩn:

> z = (giá trị − trung bình) / độ lệch chuẩn

- Văn: (8 − 6,5) / 1,5 = 1. Bích cao hơn trung bình lớp **một** độ lệch chuẩn.
- Toán: (7 − 5) / 1 = 2. Bích cao hơn trung bình lớp **hai** độ lệch chuẩn.

So với các bạn trong lớp, điểm Toán của Bích nổi bật hơn điểm Văn, dù con số thô thấp hơn. Điểm z âm nghĩa là dưới trung bình: một bạn được 5 điểm Văn có z = (5 − 6,5) / 1,5 = −1. Điểm z bằng 0 là đúng bằng trung bình.

<span class="tag tag-y">Nhận định chung</span> Điểm z chỉ nói về vị trí **so với nhóm được dùng để so sánh**. Nếu đổi sang so với cả khối hay cả tỉnh, trung bình và độ lệch chuẩn khác đi, điểm z cũng khác. Nó không nói gì về việc Bích "giỏi thật" đến đâu, hay vì sao.

## Phần 6. Bách phân vị

**Bách phân vị** (percentile) của một giá trị là phần trăm số người trong nhóm so sánh có giá trị thấp hơn hoặc bằng nó. Đứng ở bách phân vị 80 nghĩa là khoảng 80% nhóm ở mức bằng hoặc thấp hơn bạn. Trung vị chính là bách phân vị 50.

Nếu phân bố gần chuẩn, điểm z đổi được sang bách phân vị:

| Điểm z | Bách phân vị (xấp xỉ, với phân bố chuẩn) |
|---|---|
| −2 | khoảng 2 |
| −1 | khoảng 16 |
| 0 | 50 |
| +1 | khoảng 84 |
| +2 | khoảng 98 |

Các con số này khớp với quy tắc 68–95–99,7: 68% nằm trong khoảng z từ −1 đến +1, nên mỗi phía ngoài khoảng ấy còn khoảng 16%; 50 + 34 = 84. Điểm Văn của Bích (z = 1) ở khoảng bách phân vị 84, điểm Toán (z = 2) ở khoảng bách phân vị 98, nếu điểm cả lớp có phân bố gần chuẩn. Với một lớp chỉ vài chục học sinh, các con số này chỉ là ước chừng.

Bách phân vị không cần phân bố chuẩn: chỉ cần xếp mọi người theo thứ tự rồi đếm. <span class="tag tag-y">Nhận định chung</span> Đó là lý do nó hay được dùng trong biểu đồ tăng trưởng của trẻ em hay khi báo kết quả các kỳ thi lớn: "con ở bách phân vị 30 về chiều cao" nghĩa là khoảng 30% trẻ cùng tuổi, cùng giới trong nhóm tham chiếu thấp hơn hoặc bằng con. Bản thân con số ấy không phải là "điểm kém", cũng không phải chẩn đoán; điều bác sĩ nhi thường quan tâm là con có đi theo một đường ổn định theo thời gian hay không.

Một nhầm lẫn rất hay gặp: **bách phân vị không phải phần trăm câu làm đúng**. Làm đúng 60% số câu của một đề khó có thể đứng ở bách phân vị 90; làm đúng 90% số câu của một đề dễ có thể chỉ ở bách phân vị 40.

## Phần 7. Điểm chuẩn hóa trong trắc nghiệm tâm lý

Điểm thô của một trắc nghiệm tâm lý (số câu đúng, tổng điểm các câu tự đánh giá) tự nó khó hiểu: 32 điểm là cao hay thấp? Vì vậy nhiều trắc nghiệm đổi điểm thô thành **điểm chuẩn hóa** (standardized score): so với một nhóm tham chiếu, thường gọi là nhóm chuẩn, rồi đổi sang một thang có trung bình và độ lệch chuẩn định sẵn. Về bản chất đó là điểm z được đổi sang thang khác cho dễ đọc.

<span class="tag tag-y">Nhận định chung</span> Ví dụ quen thuộc là nhiều trắc nghiệm trí tuệ báo điểm trên thang có trung bình 100 và độ lệch chuẩn 15. Khi đó điểm 115 nghĩa là z = 1, tức cao hơn trung bình của nhóm chuẩn một độ lệch chuẩn; điểm 85 là z = −1.

<span class="tag tag-y">Nhận định chung</span> Từ đây suy ra hai câu hỏi nên hỏi khi ai đó báo một điểm chuẩn hóa:

- **Nhóm chuẩn là ai?** Một trắc nghiệm được chuẩn hóa trên người ở nước khác, thời điểm khác, có thể không phù hợp để so với người Việt hôm nay. Ở Học phần 4, bạn đã gặp vấn đề mẫu nghiên cứu chủ yếu từ các xã hội phương Tây (WEIRD) [[S-NM-11]] và chuyện dịch bảng hỏi không chỉ là dịch chữ.
- **Ai cho điểm, và trong bối cảnh nào?** Điểm từ một trắc nghiệm trên mạng không rõ nguồn, không rõ nhóm chuẩn, thì con số "chỉ số của bạn là 132" gần như không mang thông tin. Kết quả trắc nghiệm trong đánh giá chuyên môn được người được đào tạo diễn giải cùng nhiều thông tin khác, không phải một con số đứng một mình.

## Ngộ nhận thường gặp

**"Trung bình là mức của người bình thường."** Với phân bố lệch hoặc có giá trị ngoại lai, phần lớn mọi người có thể ở dưới mức trung bình, như chín trên mười người ở công ty của Ngân.

**"Trung bình bằng nhau thì hai nhóm giống nhau."** Nhóm A và nhóm B cùng trung bình 7 nhưng độ lệch chuẩn 2 và khoảng 0,63.

**"Độ lệch chuẩn lớn là xấu."** Nó chỉ mô tả mức đa dạng. Một lớp có độ lệch chuẩn lớn cần cách dạy khác, không phải "lớp tệ".

**"Mọi thứ trong tâm lý học đều có phân bố chuẩn."** <span class="tag tag-y">Nhận định chung</span> Nhiều biến lệch rõ; nên nhìn biểu đồ trước khi dùng quy tắc 68–95–99,7.

**"Bách phân vị 60 nghĩa là làm đúng 60%."** Bách phân vị là vị trí so với người khác, không phải tỉ lệ câu đúng.

## Giới hạn của những gì ta biết

<span class="tag tag-y">Nhận định chung</span> Bài này giới thiệu các con số mô tả ở mức đọc hiểu. Công thức chính xác của độ lệch chuẩn được trình bày một lần qua ví dụ năm số; chuyện chia cho n hay n − 1 chỉ được nêu ý. Quy tắc 68–95–99,7 và bảng đổi điểm z sang bách phân vị là tính chất của phân bố chuẩn lý tưởng, ghi theo cách giáo trình thường trình bày. Thang trí tuệ trung bình 100, độ lệch chuẩn 15 được nêu như ví dụ phổ biến; bài không bàn về một trắc nghiệm cụ thể nào. Lương, điểm số, chiều cao trong bài đều là số giả, không phản ánh số liệu thật của Việt Nam.

## Bài tập đọc một con số: "Thu nhập bình quân 32 triệu"

Mẩu tin dưới đây là **hư cấu**, viết ra chỉ để luyện tập.

> **Trang Việc Làm Mới (hư cấu):** "Khảo sát 200 người làm thiết kế đồ họa tự do: thu nhập bình quân lên tới 32 triệu đồng/tháng! Nghề tự do chưa bao giờ hấp dẫn như bây giờ. Trong số người trả lời có cả những nhà thiết kế nổi tiếng nhận dự án quốc tế. Đặc biệt, một nửa số người được hỏi có thu nhập từ 14 triệu trở xuống."

Hãy tự trả lời:

1. "Thu nhập bình quân 32 triệu" và "một nửa số người được hỏi có thu nhập từ 14 triệu trở xuống": con số nào là trung bình, con số nào cho biết trung vị? Hai con số này nói gì về hình dạng phân bố?
2. Nếu bạn sắp bỏ việc để làm thiết kế tự do, con số nào gần với điều bạn có thể mong đợi hơn?
3. Còn thiếu con số nào để hiểu bức tranh: độ phân tán, cỡ mẫu, cách chọn người trả lời?
4. Viết lại tiêu đề cho trung thực hơn.

**Gợi ý trả lời** (<span class="tag tag-y">Nhận định chung</span>):

1. 32 triệu là trung bình; "một nửa từ 14 triệu trở xuống" nghĩa là trung vị khoảng 14 triệu. Trung bình lớn hơn trung vị nhiều, dấu hiệu phân bố lệch phải: một số ít người thu nhập rất cao (những "nhà thiết kế nổi tiếng") kéo trung bình lên.
2. Trung vị gần với mức của người điển hình hơn. Ngay cả trung vị cũng chỉ là "người đứng giữa", không phải lời hứa cho từng người.
3. Muốn biết thêm: khoảng biến thiên hoặc bách phân vị (ví dụ một phần tư số người thấp nhất kiếm dưới bao nhiêu), số năm kinh nghiệm, và 200 người này được chọn thế nào. Nếu chỉ là người theo dõi một trang về nghề tự do và tự nguyện trả lời, mẫu dễ lệch về những người thành công, thích khoe thu nhập (Học phần 4, bài 3).
4. Ví dụ: "Khảo sát 200 người làm thiết kế tự do: một nửa có thu nhập từ 14 triệu trở xuống, một số ít thu nhập rất cao."

## Cách học bài này

- Tính lại bằng tay ví dụ năm số của nhóm A và nhóm B, rồi tự đặt một nhóm năm số khác có trung bình 7 nhưng độ lệch chuẩn lớn hơn 2.
- Mở minh họa trung bình và trung vị, dự đoán trước vạch nào sẽ chạy xa khi thêm một người rất giàu, rồi kiểm tra.
- Tìm hai tin có "bình quân" hoặc "trung bình" trên báo Việt Nam. Hỏi: đó là trung bình hay trung vị? Phân bố có thể lệch không? Có con số phân tán nào không?
- Lấy điểm hai môn của chính bạn (hoặc điểm giả) và tính điểm z nếu biết trung bình và độ lệch chuẩn của lớp.
- Đọc thêm: phần phương pháp nghiên cứu trong *Tâm lý học đại cương* (Nguyễn Quang Uẩn chủ biên) [[S-NM-02]]; hoặc chương Psychological Research trong giáo trình mở OpenStax *Psychology 2e* (tiếng Anh, tự đọc) [[S-ND-04]].
- Làm các câu tự kiểm tra của chủ đề 2 trước khi sang bài 3.
