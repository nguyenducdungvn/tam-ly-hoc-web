---
title: "Kiểm định giả thuyết và giá trị p"
description: "Giả thuyết không, giá trị p là gì và không là gì, sai lầm loại I và loại II, lực thống kê và cỡ mẫu, tên các kiểm định thường gặp."
order: 5
sources: [S-TK-03, S-TK-04, S-TK-12, S-TK-05, S-PP-21, S-TK-15, S-PP-15, S-PP-16, S-TK-02, S-NM-02, S-ND-04]
dieuCanNho:
  - "Kiểm định giả thuyết bắt đầu bằng việc tạm cho rằng \"không có gì\" (giả thuyết không), rồi hỏi: nếu đúng là không có gì, kết quả như mình thấy hoặc xa hơn nữa có hiếm không?"
  - "Giá trị p là xác suất, tính khi giả định giả thuyết không là đúng, thu được kết quả ít nhất cũng xa như kết quả đã thấy. p không phải xác suất giả thuyết không là đúng, không đo độ lớn hay tầm quan trọng của hiệu ứng [[S-TK-03]] [[S-TK-12]]."
  - "p lớn hơn 0,05 không có nghĩa là \"không có khác biệt\"; nó chỉ cho biết dữ liệu chưa đủ để loại bỏ khả năng may rủi. Ngưỡng 0,05 là quy ước, không phải ranh giới tự nhiên [[S-TK-03]] [[S-TK-04]]."
  - "Sai lầm loại I là báo có hiệu ứng khi thực ra không có (dương tính giả); sai lầm loại II là bỏ sót một hiệu ứng có thật. Lực thống kê là khả năng không mắc sai lầm loại II, và phụ thuộc nhiều vào cỡ mẫu và độ lớn hiệu ứng [[S-TK-05]]."
  - "Nghiên cứu mẫu nhỏ có lực thấp; khi chúng tìm ra kết quả, độ lớn hiệu ứng thường bị phóng đại [[S-PP-21]]."
  - "Một kết quả \"có ý nghĩa\" và một kết quả \"không có ý nghĩa\" chưa chắc khác nhau có ý nghĩa: muốn so hai nhóm thì phải kiểm tra trực tiếp khác biệt giữa chúng [[S-TK-15]]."
---

## Mở đầu: đồng xu may mắn của Huy

Huy học lớp 11, con trai chị Lam và anh Toàn (nhân vật hư cấu, đã gặp ở bài 4). Tối thứ bảy, Huy khoe với cả nhà một đồng xu năm nghìn đồng cũ nhặt được: "Đồng xu này may lắm, con tung mười lần ra chín lần mặt sấp!"

Anh Toàn cười: "Tung mười lần thì chuyện gì chẳng có." Chị Lam thì hỏi một câu hay hơn: "Nếu đồng xu bình thường, không lệch gì cả, thì ra chín sấp trên mười lần có hiếm không?"

Câu hỏi của chị Lam chính là cách suy nghĩ của **kiểm định giả thuyết** (hypothesis testing), công cụ xuất hiện trong hầu hết các bài báo tâm lý học bạn sẽ đọc. Bài này giải thích nó bằng lời, không bằng bảng tra; giải thích con số p mà ai cũng nhắc nhưng rất nhiều người hiểu sai; và nói vì sao cỡ mẫu quan trọng đến vậy.

Bài dùng ba nhãn như các bài trước: <span class="tag tag-vung">Kết quả vững</span>, <span class="tag tag-tranh">Còn tranh cãi</span> và <span class="tag tag-y">Nhận định chung</span> (cách giáo trình thường trình bày, ý của người viết, hoặc kết quả một nghiên cứu đơn lẻ chưa được nhiều nghiên cứu khác xác nhận). Định nghĩa và phép tính toán học không gắn nhãn.

## Logic của kiểm định: tạm tin "không có gì" rồi xem dữ liệu có hợp không

Kiểm định giả thuyết đi theo một con đường hơi vòng, giống cách một người cẩn thận nghĩ:

1. Đặt ra **giả thuyết không** (null hypothesis): giả thuyết rằng "không có gì đặc biệt". Ở đây: đồng xu cân đối, mỗi lần tung có một nửa khả năng ra sấp.
2. Đặt ra **giả thuyết đối** (alternative hypothesis): điều ta đang nghi. Ở đây: đồng xu lệch.
3. Tạm giả sử giả thuyết không là đúng, rồi tính xem kết quả như đã thấy, hoặc còn xa hơn nữa, hiếm đến mức nào.
4. Nếu rất hiếm, ta có lý do để nghi ngờ giả thuyết không. Nếu không hiếm, dữ liệu chưa cho ta lý do để bỏ nó.

Chữ "không" trong "giả thuyết không" là một phần của tên gọi (giả thuyết "không có gì"), dễ đọc nhầm thành "giả thuyết sai". Để tránh nhầm, bài này viết "giả thuyết không là đúng" khi muốn nói giả thuyết ấy đúng.

Trong một nghiên cứu tâm lý học, giả thuyết không thường là "hai nhóm có trung bình như nhau" (ví dụ nhóm học theo cách mới và nhóm học theo cách cũ), hoặc "hai biến không tương quan".

### Tính thử với đồng xu của Huy

Với đồng xu cân đối, tung 10 lần có tất cả 2 mũ 10, tức 1.024 dãy kết quả có khả năng như nhau. Đếm các dãy:

- Đúng 10 sấp: 1 dãy.
- Đúng 9 sấp: 10 dãy (lần ngửa duy nhất có thể rơi vào bất kỳ lần nào trong 10 lần).

Vậy khả năng được từ 9 sấp trở lên là 11 trên 1.024, khoảng 1,1%. Nhưng Huy sẽ khoe y như thế nếu được 9 **ngửa**; nên công bằng hơn là tính cả hai phía: từ 9 sấp trở lên hoặc từ 9 ngửa trở lên, được 22 trên 1.024, khoảng 2,1%.

Con số 2,1% ấy chính là một **giá trị p** (p-value). Nếu Huy được 8 sấp thì sao? Số dãy có đúng 8 sấp là 45, nên từ 8 sấp trở lên là 56 trên 1.024, khoảng 5,5%; tính cả hai phía là 112 trên 1.024, khoảng 10,9%. Kết quả 8 trên 10 không hiếm lắm với một đồng xu bình thường.

### Định nghĩa giá trị p

Giá trị p là **xác suất, tính với giả định giả thuyết không là đúng (và mọi giả định khác của cách tính cũng đúng), để thu được một kết quả ít nhất cũng xa như kết quả đã thấy** [[S-TK-03]] [[S-TK-04]].

Hãy để ý cụm "với giả định giả thuyết không là đúng". Giá trị p được tính **bên trong** thế giới tưởng tượng nơi "không có gì đặc biệt". Nó trả lời câu: "Trong thế giới ấy, dữ liệu như của mình có lạ không?" Nó không trả lời câu: "Thế giới ấy có phải thế giới thật không?"

### Ngưỡng 0,05 và chữ "có ý nghĩa"

Trong nhiều ngành, kể cả tâm lý học, người ta quen đặt trước một ngưỡng gọi là **mức ý nghĩa** (significance level), thường là 0,05, tức 5%. Nếu p nhỏ hơn ngưỡng, kết quả được gọi là **có ý nghĩa thống kê** (statistically significant); với đồng xu của Huy, p ≈ 0,021 nhỏ hơn 0,05.

Hai điều cần nhớ ngay:

- Ngưỡng 0,05 là một **quy ước**, không phải ranh giới tự nhiên. Tuyên bố năm 2016 của Hiệp hội Thống kê Hoa Kỳ (ASA) nói rõ không nên đưa ra kết luận khoa học hay quyết định chỉ dựa vào việc p vượt qua một ngưỡng nào đó [[S-TK-03]]. <span class="tag tag-y">Nhận định chung</span> Một kết quả p = 0,049 và một kết quả p = 0,051 gần như mang cùng một lượng bằng chứng.
- Chữ "ý nghĩa" trong "có ý nghĩa thống kê" chỉ có nghĩa là "khó giải thích chỉ bằng may rủi, nếu giả thuyết không là đúng". Nó **không** có nghĩa là "quan trọng", "lớn" hay "đáng quan tâm trong đời sống". Bài 6 sẽ bàn kỹ chỗ này.

## Giá trị p không phải là gì

Phần này quan trọng nhất của bài. Các cách hiểu sai dưới đây xuất hiện trong sách, báo, và cả bài báo khoa học. Tuyên bố của ASA [[S-TK-03]], bài phê bình nổi tiếng của Jacob Cohen năm 1994 [[S-TK-12]] và danh sách của Greenland và cộng sự [[S-TK-04]] đều nhấn mạnh những điểm này.

**1. p không phải là xác suất giả thuyết không là đúng.** Đây là lỗi phổ biến nhất. p = 0,021 **không** có nghĩa là "chỉ có 2,1% khả năng đồng xu cân đối". Cohen chỉ ra rằng điều nhà nghiên cứu muốn biết là "với dữ liệu này, giả thuyết có đúng không", còn điều kiểm định cho biết là "nếu giả thuyết không là đúng thì dữ liệu này có hiếm không"; hai câu hỏi ấy khác nhau [[S-TK-12]].

Một ví dụ đời thường để thấy hai câu hỏi khác nhau: "Nếu trời mưa thì khả năng đường ướt là bao nhiêu?" (rất cao) khác hẳn "Nếu đường ướt thì khả năng trời vừa mưa là bao nhiêu?" (tùy: có thể xe tưới cây vừa đi qua, có thể ai đó vừa rửa xe). Đảo chiều câu hỏi thì con số thay đổi. Với đồng xu của Huy: hầu hết đồng xu trong túi người ta là đồng xu bình thường, nên dù 9 sấp trên 10 lần là hiếm, rất có thể đây vẫn là một đồng xu bình thường gặp may.

**2. p không phải là "xác suất kết quả chỉ do may rủi".** Đây là lỗi số 1 nói theo cách khác. p được tính khi đã **giả sử** may rủi là tất cả; nó không thể đồng thời là xác suất của chính giả định ấy [[S-TK-04]].

**3. p không đo độ lớn hay tầm quan trọng của hiệu ứng.** Một hiệu ứng rất nhỏ có thể cho p rất nhỏ nếu mẫu rất lớn; một hiệu ứng lớn có thể cho p lớn nếu mẫu nhỏ [[S-TK-03]]. Muốn biết "lớn cỡ nào" thì phải nhìn độ lớn hiệu ứng và khoảng tin cậy (bài 4, bài 6) [[S-TK-02]].

**4. p lớn hơn 0,05 không có nghĩa là "không có khác biệt" hay "giả thuyết không là đúng".** Nó chỉ có nghĩa là dữ liệu **chưa đủ** để loại bỏ khả năng may rủi. Nếu Huy chỉ tung 4 lần và được 4 sấp, p hai phía là 2 trên 16, tức 0,125, "không có ý nghĩa", dù đồng xu có thể lệch thật; 4 lần tung chỉ là quá ít để biết. "Không thấy bằng chứng" khác với "có bằng chứng là không có" [[S-TK-04]].

**5. 1 trừ p không phải là xác suất làm lại sẽ thấy kết quả tương tự.** p = 0,03 không có nghĩa là "97% khả năng nghiên cứu lặp lại sẽ thành công" [[S-TK-04]]. Khả năng lặp lại phụ thuộc nhiều vào lực thống kê, phần sẽ học dưới đây.

**6. p không nói gì về chất lượng thiết kế.** Một nghiên cứu tương quan với mẫu lệch vẫn có thể ra p rất nhỏ. p chỉ trả lời câu hỏi về may rủi, không trả lời câu hỏi về biến nhiễu, đo lường hay cách chọn mẫu (Học phần 4).

<span class="tag tag-y">Nhận định chung</span> Một câu tóm tắt để mang theo: giá trị p là một thước đo mức dữ liệu "lạ" so với giả thuyết không, không hơn. Tuyên bố của ASA kết luận rằng một mình giá trị p không phải là thước đo tốt cho bằng chứng về một mô hình hay một giả thuyết [[S-TK-03]].

## Hai loại sai lầm

Khi quyết định dựa vào một ngưỡng, ta có thể sai theo hai cách. Hình ảnh chiếc chuông báo cháy giúp dễ nhớ:

| | Thật ra không có cháy (không có hiệu ứng) | Thật ra có cháy (có hiệu ứng) |
|---|---|---|
| Chuông kêu (kết luận "có hiệu ứng") | Báo động giả: **sai lầm loại I** (Type I error) | Đúng |
| Chuông im (kết luận "chưa thấy hiệu ứng") | Đúng | Bỏ sót: **sai lầm loại II** (Type II error) |

- Sai lầm loại I là dương tính giả (Học phần 4, bài 6). Khi giả thuyết không là đúng, mức ý nghĩa 0,05 có nghĩa là khoảng 5% số lần kiểm định sẽ "kêu nhầm".
- Sai lầm loại II là bỏ sót một hiệu ứng có thật, thường do mẫu quá nhỏ hoặc hiệu ứng quá nhỏ.

Hai loại sai lầm kéo nhau: hạ ngưỡng xuống (ví dụ 0,01) thì ít báo động giả hơn, nhưng dễ bỏ sót hơn, trừ khi tăng cỡ mẫu.

**Khi kiểm định nhiều lần.** Mỗi kiểm định có khoảng 5% khả năng kêu nhầm khi không có gì. Làm 20 kiểm định độc lập trên dữ liệu không có hiệu ứng nào, khả năng có ít nhất một kết quả "có ý nghĩa" là 1 trừ 0,95 mũ 20, khoảng 64%. Đây chính là điều minh họa "nhiều lối rẽ" ở Học phần 4 cho thấy. Thử nhiều cách phân tích rồi chỉ báo cáo cách "có ý nghĩa", tức săn kết quả có ý nghĩa (p-hacking), làm tỉ lệ dương tính giả tăng mạnh [[S-PP-15]]; tiền đăng ký (preregistration) là một cách chặn lại, bằng cách viết trước sẽ kiểm định gì [[S-PP-16]]. Hai ý này đã được trình bày ở Học phần 4, bài 6.

## Lực thống kê và cỡ mẫu

Ở Học phần 4 ta đã gặp **lực thống kê** (statistical power): khả năng một nghiên cứu phát hiện được hiệu ứng **khi hiệu ứng đó có thật**, tức là khả năng không mắc sai lầm loại II. Lực phụ thuộc chủ yếu vào ba thứ [[S-TK-05]]:

- Độ lớn hiệu ứng: hiệu ứng càng lớn, càng dễ thấy.
- Cỡ mẫu: càng nhiều người, càng ít bị may rủi che khuất.
- Mức ý nghĩa: ngưỡng càng khắt khe, càng khó vượt.

Ví dụ bằng con số (phép tính của người viết, dựa trên mô phỏng máy tính và công thức gần đúng): giả sử một cách học mới thật sự giúp điểm tăng ở mức "vừa" theo quy ước của Cohen (d = 0,5, sẽ giải thích ở bài 6) [[S-TK-05]], và nghiên cứu so hai nhóm bằng kiểm định t với mức ý nghĩa 0,05:

| Số người mỗi nhóm | Lực thống kê khoảng |
|---|---|
| 20 | khoảng 33%, tức chỉ khoảng 1 trong 3 nghiên cứu như vậy "thấy" được hiệu ứng có thật |
| 64 | khoảng 80% |

Nếu hiệu ứng chỉ "nhỏ" (d = 0,2), thì với 64 người mỗi nhóm, lực chỉ còn khoảng 20%.

<span class="tag tag-y">Nhận định chung</span> Nhiều nhà nghiên cứu lấy mức lực 80% làm mục tiêu khi tính cỡ mẫu trước khi làm nghiên cứu; đây cũng là một quy ước.

<span class="tag tag-vung">Kết quả vững</span> Lực thấp không chỉ làm nghiên cứu hay bỏ sót. Button và cộng sự chỉ ra rằng ở nhiều nghiên cứu mẫu nhỏ, khi kết quả "có ý nghĩa" xuất hiện, độ lớn hiệu ứng báo cáo thường bị phóng đại, và kết quả khó lặp lại [[S-PP-21]]. Lý do có thể hình dung: với mẫu nhỏ, chỉ những lần may rủi đẩy kết quả lên thật cao mới vượt được ngưỡng; vì vậy những kết quả "lọt" qua thường là những lần cao bất thường.

Trở lại đồng xu: nếu đồng xu của Huy chỉ lệch nhẹ (ví dụ ra sấp 55% số lần), tung 10 lần gần như không bao giờ phát hiện được; phải tung hàng trăm, hàng nghìn lần. Một nghiên cứu tâm lý học với 15 người mỗi nhóm đang tìm một hiệu ứng nhỏ cũng giống Huy tung đồng xu mười lần.

## "Có ý nghĩa" và "không có ý nghĩa" chưa chắc khác nhau có ý nghĩa

Một lỗi suy luận rất hay gặp, được Gelman và Stern đặt tên bằng chính câu trên [[S-TK-15]]. Ví dụ, số giả để minh họa:

Một chương trình rèn kỹ năng đọc được thử ở hai trường. Kết quả (điểm tăng so với nhóm đối chứng, kèm khoảng tin cậy 95%):

- Trường A: tăng 5 điểm, khoảng tin cậy từ 1,1 đến 8,9 điểm, p ≈ 0,01: "có ý nghĩa".
- Trường B: tăng 2 điểm, khoảng tin cậy từ −1,9 đến 5,9 điểm, p ≈ 0,32: "không có ý nghĩa".

Bản tin viết: "Chương trình hiệu quả ở trường A nhưng không hiệu quả ở trường B." Nghe hợp lý, nhưng sai. Muốn nói hai trường **khác nhau**, phải kiểm tra trực tiếp khác biệt giữa chúng: 5 trừ 2 là 3 điểm, và khoảng tin cậy của khác biệt này đi từ khoảng −2,5 đến 8,5 điểm (p ≈ 0,29). Dữ liệu không cho thấy hai trường khác nhau rõ ràng. Hai khoảng tin cậy chồng lên nhau rất nhiều; cả hai trường đều có thể có cùng một mức tăng khoảng 3 đến 4 điểm.

Lỗi này hay gặp ở những câu như "bài tập có tác dụng với nam nhưng không với nữ", "can thiệp hiệu quả ở trẻ lớn nhưng không ở trẻ nhỏ". Khi gặp, hãy hỏi: tác giả có kiểm tra trực tiếp sự khác biệt giữa hai nhóm không?

## Các kiểm định thường gặp: mỗi cái trả lời câu hỏi gì

Khi đọc bài báo, bạn sẽ gặp tên các kiểm định. Không cần biết cách tính; chỉ cần biết mỗi cái trả lời câu hỏi nào. Cả ba đều cho ra một giá trị p theo cùng logic ở trên.

| Kiểm định | Câu hỏi nó trả lời | Ví dụ |
|---|---|---|
| **kiểm định t** (t-test) | Trung bình của **hai** nhóm (hoặc hai lần đo trên cùng một nhóm) có khác nhau nhiều hơn mức may rủi thường tạo ra không? | Điểm đọc hiểu của lớp học theo cách mới so với lớp học theo cách cũ |
| **kiểm định khi bình phương** (chi-square test) | Với dữ liệu đếm theo loại, tỉ lệ giữa các loại có khác với mức mong đợi không; hai biến phân loại có liên quan với nhau không? | Tỉ lệ chọn "có" và "không" ở học sinh thành phố và nông thôn có khác nhau không |
| **phân tích phương sai** (analysis of variance) | Trung bình của **ba nhóm trở lên** có khác nhau không? Trong bài báo thường viết tắt là ANOVA | Thời gian ngủ của học sinh ba khối 10, 11, 12 |

<span class="tag tag-y">Nhận định chung</span> Ngoài ba kiểm định này còn rất nhiều kiểm định khác; điều quan trọng với người đọc là: kiểm định nào cũng có giả định riêng về dữ liệu, và kết quả của nó cũng chỉ là một giá trị p, với mọi giới hạn đã nói ở trên. Hãy luôn tìm thêm độ lớn hiệu ứng và khoảng tin cậy bên cạnh p [[S-TK-02]].

## Bài tập đọc con số: "p = 0,04, chứng minh 96% chắc chắn"

*Bản tin dưới đây là **hư cấu**, do người viết đặt ra để luyện tập; mọi con số là số giả.*

> **Nghe nhạc không lời khi học giúp tăng điểm, đã được chứng minh**
> Một nhóm sinh viên khảo sát 24 học sinh: 12 em nghe nhạc không lời khi ôn bài, 12 em ôn trong yên lặng. Nhóm nghe nhạc có điểm kiểm tra trung bình cao hơn, với p = 0,04. "Điều này có nghĩa là có 96% khả năng nhạc không lời giúp học tốt hơn", trưởng nhóm cho biết. Bản tin cũng viết: "Hiệu quả rõ ở học sinh nữ (p = 0,03) nhưng không có ở học sinh nam (p = 0,40), nên phụ huynh có con trai không cần cho con nghe nhạc."

Hãy trả lời:

1. Câu "96% khả năng nhạc giúp học tốt hơn" sai ở đâu?
2. p = 0,04 cho biết điều gì, nói đúng cách?
3. Câu về học sinh nam và nữ mắc lỗi nào trong bài?
4. Với 12 em mỗi nhóm, nghiên cứu này có lực thống kê cao hay thấp? Điều đó ảnh hưởng thế nào đến con số "cao hơn"?
5. Chữ "chứng minh" có phù hợp không? Bạn cần biết thêm gì?

<details>
<summary>Gợi ý trả lời</summary>

1. Lấy 1 trừ p rồi gọi là xác suất giả thuyết đúng là cách hiểu sai số 1: p được tính khi giả sử nhạc không có tác dụng gì; nó không phải xác suất của giả thuyết nào [[S-TK-03]] [[S-TK-12]].
2. Nếu thật ra nhạc không có tác dụng gì (và các giả định của kiểm định đúng), thì khả năng thấy một khác biệt lớn ít nhất như vậy giữa hai nhóm là khoảng 4%.
3. Lỗi "có ý nghĩa ở nhóm này, không có ý nghĩa ở nhóm kia nên hai nhóm khác nhau" [[S-TK-15]]. Muốn nói nam khác nữ phải kiểm tra trực tiếp khác biệt giữa hai nhóm; mà chia 24 em thành nam và nữ thì mỗi nhóm con còn rất ít em. Lời khuyên cho phụ huynh vượt quá dữ liệu.
4. Thấp. Với mẫu nhỏ, kết quả "có ý nghĩa" thường đi kèm độ lớn hiệu ứng bị phóng đại [[S-PP-21]], và dễ không lặp lại.
5. Không. Một nghiên cứu nhỏ không "chứng minh" được gì. Cần biết: học sinh có được phân nhóm ngẫu nhiên không; điểm cao hơn bao nhiêu (độ lớn hiệu ứng, khoảng tin cậy); nhóm có thử nhiều cách phân tích rồi chọn cách đẹp nhất không; đã có ai làm lại chưa.
</details>

## Giới hạn của những gì ta vừa học

- Bài trình bày kiểm định theo cách phổ biến trong các bài báo tâm lý học (gọi là kiểm định ý nghĩa với giả thuyết không). Có những cách tiếp cận khác, như thống kê Bayes, không được trình bày ở đây.
- Con số lực thống kê trong bảng là phép tính gần đúng của người viết cho một tình huống đơn giản (hai nhóm bằng nhau, dữ liệu gần phân bố chuẩn); nghiên cứu thật cần tính riêng.
- Tranh luận về việc nên dùng p, ngưỡng 0,05 hay bỏ hẳn ngưỡng vẫn đang tiếp diễn trong giới thống kê; bài chỉ trình bày những điểm mà các nguồn đã dẫn cùng đồng ý.

## Cách học bài này

- Tự tính lại đồng xu của Huy với 7 sấp trên 10 lần: có bao nhiêu dãy có đúng 7 sấp (gợi ý: 120)? p một phía, p hai phía là bao nhiêu?
- Viết ra giấy, bằng lời của mình, ba câu "giá trị p **không** phải là...". Đọc cho một người trong nhà nghe.
- Tìm một bài báo khoa học có tóm tắt miễn phí với chữ "p <" trong đó. Xem tác giả có báo cáo kèm độ lớn hiệu ứng và khoảng tin cậy không.
- Đọc thêm: phần phương pháp nghiên cứu trong giáo trình *Tâm lý học đại cương* [[S-NM-02]]; chương Psychological Research trong giáo trình mở OpenStax *Psychology 2e* (tiếng Anh, tự đọc) [[S-ND-04]].
- Làm các câu tự kiểm tra của chủ đề 5 trên trang học phần.
