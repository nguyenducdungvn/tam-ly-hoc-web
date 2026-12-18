---
title: "Độ lớn hiệu ứng và cách đọc con số trong tin"
description: "d của Cohen, có ý nghĩa thống kê khác đáng kể trong đời sống, nguy cơ tương đối và tuyệt đối, tần số tự nhiên, đọc biểu đồ rừng, câu hỏi khi gặp một con số."
order: 6
sources: [S-TK-05, S-TK-02, S-TK-03, S-TK-06, S-TK-07, S-PP-19, S-PP-21, S-NM-02, S-ND-04]
dieuCanNho:
  - "Giá trị p trả lời \"có khó do may rủi không\"; độ lớn hiệu ứng trả lời \"lớn cỡ nào\". Một bài báo tốt báo cáo cả hai, kèm khoảng tin cậy [[S-TK-02]]."
  - "d của Cohen là khoảng cách giữa hai trung bình tính bằng số độ lệch chuẩn. Mốc 0,2, 0,5, 0,8 cho \"nhỏ, vừa, lớn\" là quy ước Cohen đề xuất [[S-TK-05]], không phải chuẩn tuyệt đối; cần đặt vào bối cảnh."
  - "\"Có ý nghĩa thống kê\" không có nghĩa là \"đáng kể trong đời sống\": với mẫu rất lớn, một khác biệt rất nhỏ vẫn có thể có p rất nhỏ [[S-TK-03]]."
  - "\"Giảm 50% nguy cơ\" có thể chỉ là từ 2 xuống 1 trên 1.000 người. Nguy cơ tương đối dễ gây hiểu lầm hơn nguy cơ tuyệt đối; hãy luôn hỏi \"từ bao nhiêu xuống bao nhiêu, trên bao nhiêu người\" [[S-TK-06]]."
  - "Trình bày bằng tần số tự nhiên (\"9 trên 98 người\") giúp suy luận đúng hơn trình bày bằng phần trăm có điều kiện [[S-TK-07]] [[S-TK-06]]."
  - "Biểu đồ rừng đặt kết quả của từng nghiên cứu (điểm và khoảng tin cậy) cạnh nhau và cạnh kết quả gộp. Nhiều nghiên cứu nhỏ \"không có ý nghĩa\" vẫn có thể gộp lại thành một ước lượng rõ ràng."
---

## Mở đầu: tờ quảng cáo trên bàn của mẹ

Chị Diệp là em gái chị Lam (nhân vật hư cấu, gặp ở bài 4 và 5), dạy tiểu học ở Cần Thơ. Cuối tuần về thăm mẹ, chị thấy trên bàn một tờ quảng cáo: "Viên uống bổ não X, giảm 50% nguy cơ suy giảm trí nhớ! Đã được nghiên cứu khoa học chứng minh, kết quả có ý nghĩa thống kê." Mẹ chị hỏi: "Giảm một nửa cơ à, thế thì mua cho bố con một hộp chứ?"

Chị Diệp không biết trả lời ngay. "Giảm 50%" nghe rất lớn. "Có ý nghĩa thống kê" nghe rất khoa học. Nhưng sau bài 5, chị đã biết "có ý nghĩa thống kê" không có nghĩa là "lớn". Vậy cái gì cho biết "lớn cỡ nào"? Và "50%" là 50% của cái gì?

Bài cuối của học phần trả lời hai câu hỏi ấy, rồi gom mọi thứ đã học thành một danh sách câu hỏi để mang theo khi gặp một con số. (Tờ quảng cáo, sản phẩm X và mọi con số về nó là hư cấu. Bài này không khuyên dùng hay ngừng bất kỳ thuốc, thực phẩm chức năng hay sản phẩm nào; quyết định về thuốc và sức khỏe cần bàn với bác sĩ.)

Ba nhãn vẫn như cũ: <span class="tag tag-vung">Kết quả vững</span>, <span class="tag tag-tranh">Còn tranh cãi</span> và <span class="tag tag-y">Nhận định chung</span> (cách giáo trình thường trình bày, ý của người viết, hoặc kết quả một nghiên cứu đơn lẻ chưa được nhiều nghiên cứu khác xác nhận). Định nghĩa và phép tính không gắn nhãn.

## Độ lớn hiệu ứng: câu hỏi "lớn cỡ nào"

Ở Học phần 4, bài 6, ta đã gặp **độ lớn hiệu ứng** (effect size): mức khác biệt hay mức liên hệ lớn cỡ nào, không chỉ là có hay không. Cumming đề nghị coi độ lớn hiệu ứng và khoảng tin cậy là trung tâm của việc báo cáo kết quả, thay vì chỉ dựa vào giá trị p [[S-TK-02]]. Lý do đơn giản: p chỉ nói về may rủi, còn người đọc thường muốn biết "có đáng không".

Độ lớn hiệu ứng có nhiều dạng. Dạng đơn giản nhất là chênh lệch thô theo đơn vị đời thường: "nhóm học theo cách mới được điểm trung bình cao hơn 4 điểm", "ngủ thêm trung bình 20 phút mỗi đêm". Chênh lệch thô dễ hiểu nhất, và nên là thứ đầu tiên bạn tìm trong một bản tin. Hệ số tương quan r ở bài 3 cũng là một độ lớn hiệu ứng, cho mối liên hệ giữa hai biến.

### d của Cohen

Chênh lệch thô có một nhược điểm: khó so giữa các nghiên cứu dùng thang đo khác nhau. Tăng 4 điểm trên thang 100 khác tăng 4 điểm trên thang 10. Cách giải quyết phổ biến là **d của Cohen** (Cohen's d): lấy chênh lệch giữa hai trung bình chia cho độ lệch chuẩn (bài 2).

Ví dụ, số giả để minh họa: một chương trình đọc sách buổi tối được thử ở trường chị Diệp. Cuối kỳ, nhóm tham gia có điểm đọc hiểu trung bình 54, nhóm không tham gia 50; độ lệch chuẩn trong mỗi nhóm khoảng 10 điểm.

d = (54 − 50) / 10 = 0,4.

Nói bằng lời: hai trung bình cách nhau 0,4 độ lệch chuẩn. Nhờ chia cho độ lệch chuẩn, con số này không còn phụ thuộc thang điểm, nên so được với nghiên cứu khác dùng thang điểm khác.

Một cách hình dung d: nếu điểm của hai nhóm có dạng gần phân bố chuẩn với cùng độ lệch chuẩn, thì d cho biết bao nhiêu phần trăm người ở nhóm tham gia có điểm cao hơn trung bình của nhóm kia (phép tính dựa trên phân bố chuẩn, bài 2):

| d | Phần trăm người ở nhóm tham gia cao hơn trung bình nhóm kia (khoảng) |
|---|---|
| 0 | 50% (không khác gì) |
| 0,2 | 58% |
| 0,4 | 66% |
| 0,5 | 69% |
| 0,8 | 79% |

Bảng này nhắc một điều quan trọng: ngay cả với d = 0,8, hai nhóm vẫn chồng lên nhau rất nhiều. Khoảng một phần năm người ở nhóm "tốt hơn" vẫn thấp hơn trung bình của nhóm kia. Độ lớn hiệu ứng nói về **nhóm**, không hứa hẹn gì cho từng người.

### Mốc "nhỏ, vừa, lớn" là quy ước

Jacob Cohen đề xuất mốc: d = 0,2 là nhỏ, 0,5 là vừa, 0,8 là lớn; với hệ số tương quan, r = 0,1, 0,3, 0,5 [[S-TK-05]]. Các mốc này được dùng rất rộng rãi, nhưng chúng là **quy ước** của tác giả để có điểm tựa khi chưa biết gì hơn, không phải chuẩn tuyệt đối.

<span class="tag tag-y">Nhận định chung</span> Trong thực tế, "lớn" hay "nhỏ" tùy bối cảnh:

- Một hiệu ứng "nhỏ" có thể đáng giá nếu biện pháp rẻ, an toàn và áp dụng cho rất nhiều người (ví dụ một thay đổi nhỏ trong cách trình bày sách giáo khoa cho cả nước).
- Một hiệu ứng "lớn" có thể không đáng nếu biện pháp tốn kém, có rủi ro, hoặc chỉ đo trong phòng thí nghiệm vài phút sau can thiệp.
- Độ lớn hiệu ứng từ nghiên cứu mẫu nhỏ thường bị phóng đại [[S-PP-21]] (bài 5), nên một "d = 0,9" từ 20 người cần được đọc dè dặt hơn một "d = 0,3" từ 2.000 người.

## "Có ý nghĩa thống kê" khác "đáng kể trong đời sống"

Bài 5 đã nói p không đo độ lớn hay tầm quan trọng của hiệu ứng [[S-TK-03]]. Một phép tính cho thấy rõ điều này. Giả sử, số giả để minh họa, một khảo sát rất lớn so hai nhóm, mỗi nhóm 10.000 người, điểm trung bình 50,5 và 50, độ lệch chuẩn 10. Chênh lệch chỉ là nửa điểm, d = 0,05, nhỏ hơn nhiều so với mốc "nhỏ" của Cohen. Vậy mà với cỡ mẫu này, p xấp xỉ 0,0004: "có ý nghĩa thống kê" rất rõ.

Ngược lại, một nghiên cứu 10 người mỗi nhóm có thể thấy chênh lệch khá lớn mà p vẫn trên 0,05, vì mẫu quá nhỏ (lực thấp, bài 5).

Vì vậy người ta phân biệt "có ý nghĩa thống kê" với **ý nghĩa thực tiễn** (practical significance): khác biệt có đủ lớn để đáng quan tâm trong đời sống, trong lớp học, trong quyết định của mình không. Ý nghĩa thực tiễn không có công thức; nó cần hiểu biết về lĩnh vực và câu hỏi "đổi lại mình mất gì". Cứ mỗi lần đọc "có ý nghĩa thống kê", hãy tự hỏi tiếp: "Khác bao nhiêu, theo đơn vị nào?"

## Nguy cơ tương đối và nguy cơ tuyệt đối

Quay lại tờ quảng cáo "giảm 50% nguy cơ". Để hiểu con số này, cần phân biệt vài khái niệm.

Thứ nhất, **nguy cơ tuyệt đối** (absolute risk) là tỉ lệ người gặp một sự việc trong một nhóm, trong một khoảng thời gian. Ví dụ, số giả để minh họa: trong 5 năm, cứ 1.000 người không dùng sản phẩm X thì có 2 người bị một vấn đề nào đó; ở 1.000 người dùng X thì có 1 người. Nguy cơ tuyệt đối là 2 trên 1.000 và 1 trên 1.000.

Thứ hai, **nguy cơ tương đối** (relative risk) là tỉ số nguy cơ giữa hai nhóm: 1 trên 1.000 chia cho 2 trên 1.000, bằng 0,5. Từ hai con số ấy có thể tính hai mức giảm:

- Mức **giảm nguy cơ tương đối** (relative risk reduction): (2 − 1) / 2 = 50%. Đây là con số "giảm 50%" trên tờ quảng cáo.
- Mức **giảm nguy cơ tuyệt đối** (absolute risk reduction): 2 trên 1.000 trừ 1 trên 1.000, bằng 1 trên 1.000, tức 0,1 điểm phần trăm.

Cùng một dữ liệu, có thể nói "giảm 50% nguy cơ" hoặc "giảm 1 trường hợp trên 1.000 người trong 5 năm". Cả hai đều đúng. Nhưng cảm giác thì khác hẳn. Hình dưới đây vẽ 1.000 người để bạn tự thấy.

[[MH:nguy-co]]

<span class="tag tag-vung">Kết quả vững</span> Gigerenzer và cộng sự tổng quan nhiều nghiên cứu và cho thấy nguy cơ tương đối dễ làm người đọc, kể cả bác sĩ, đánh giá quá cao lợi ích hay tác hại so với nguy cơ tuyệt đối; việc hiểu sai số liệu sức khỏe là phổ biến ở cả bệnh nhân lẫn bác sĩ [[S-TK-06]].

Mẹo nhỏ: nguy cơ tương đối cũng hay được dùng để làm người ta **sợ**. "Tăng gấp đôi nguy cơ" nghe đáng sợ, nhưng nếu là từ 1 lên 2 trên 10.000 người thì mức tăng tuyệt đối chỉ là 1 trên 10.000. Con số tương đối không sai; nó chỉ chưa đủ.

### Số người cần điều trị

<span class="tag tag-y">Nhận định chung</span> Một cách khác để nói về nguy cơ tuyệt đối, hay gặp trong y học, là **số người cần điều trị** (number needed to treat): cần bao nhiêu người dùng một biện pháp trong khoảng thời gian ấy để có thêm một người tránh được sự việc. Nó bằng 1 chia cho mức giảm nguy cơ tuyệt đối. Với ví dụ trên: 1 chia 1/1.000 bằng 1.000. Tức là, theo số giả này, 1.000 người dùng X trong 5 năm thì có 1 người tránh được vấn đề; 998 người sẽ không gặp vấn đề dù có dùng hay không, và 1 người vẫn gặp dù đã dùng.

Con số này không nói biện pháp tốt hay xấu. Một biện pháp rất rẻ, rất an toàn với số người cần điều trị là 1.000 vẫn có thể đáng làm ở quy mô cả nước; một biện pháp đắt và có tác dụng phụ thì cần cân nhắc khác. Quyết định đó thuộc về người bệnh cùng bác sĩ, không thuộc về tờ quảng cáo.

## Tần số tự nhiên: nói bằng "bao nhiêu người trên bao nhiêu người"

Thử trả lời câu hỏi sau, số giả để minh họa, trước khi đọc tiếp:

> Một bài kiểm tra sàng lọc giả định được dùng cho người lớn. Tỉ lệ người có vấn đề là 1%. Nếu một người có vấn đề, bài kiểm tra báo dương tính với xác suất 90%. Nếu một người không có vấn đề, bài kiểm tra vẫn báo dương tính nhầm với xác suất 9%. Một người vừa nhận kết quả dương tính. Khả năng người ấy thật sự có vấn đề là bao nhiêu?

Nhiều người đoán khoảng 80% hay 90%. Bây giờ đọc cùng thông tin ấy, viết bằng **tần số tự nhiên** (natural frequencies), tức là đếm người:

- Trong 1.000 người, có 10 người có vấn đề.
- Trong 10 người ấy, 9 người nhận kết quả dương tính.
- Trong 990 người không có vấn đề, khoảng 89 người vẫn nhận kết quả dương tính nhầm.
- Tổng cộng có 9 + 89 = 98 người nhận kết quả dương tính. Trong số đó chỉ 9 người thật sự có vấn đề.

Khả năng là 9 trên 98, khoảng 9%. Không phải 90%.

<span class="tag tag-vung">Kết quả vững</span> Gigerenzer và Hoffrage cho thấy khi thông tin được trình bày bằng tần số tự nhiên như trên, người ta suy luận đúng nhiều hơn hẳn so với khi trình bày bằng phần trăm và xác suất có điều kiện, dù không được dạy gì thêm [[S-TK-07]]; tổng quan về cách truyền đạt số liệu sức khỏe cũng khuyến khích cách trình bày này [[S-TK-06]].

<span class="tag tag-y">Nhận định chung</span> Bài học cho người đọc: khi gặp một xác suất khó hiểu, hãy tự đổi ra "bao nhiêu người trên 1.000 người". Bài học cho người viết: nếu muốn người khác hiểu đúng, hãy viết bằng số người. Và lưu ý: ví dụ trên chỉ để luyện suy luận; ý nghĩa của một kết quả xét nghiệm thật phải hỏi bác sĩ.

## Phân tích gộp và biểu đồ rừng

Một nghiên cứu đơn lẻ, như ta đã thấy, dao động theo may rủi và có thể bị phóng đại. Một cách nhìn rộng hơn là **phân tích gộp** (meta-analysis), đã giới thiệu ở Học phần 4: dùng phép tính để gộp kết quả của nhiều nghiên cứu cùng câu hỏi thành một ước lượng chung. Cumming coi tư duy phân tích gộp, tức nhìn mỗi nghiên cứu như một mảnh trong bức tranh lớn, là một phần cốt lõi của cách làm thống kê mà ông đề nghị [[S-TK-02]]. Kết quả phân tích gộp thường được vẽ bằng **biểu đồ rừng** (forest plot).

Dưới đây là một biểu đồ rừng đơn giản, số giả để minh họa: năm nghiên cứu về chương trình đọc sách buổi tối, mỗi nghiên cứu báo cáo một d của Cohen kèm khoảng tin cậy 95%. Số trong ngoặc là tổng số học sinh.

```
Nghiên cứu A (40)            -+-----------#-------------
Nghiên cứu B (60)     --------+-#----------
Nghiên cứu C (200)           -+----#------
Nghiên cứu D (30)            -+-------------#---------------
Nghiên cứu E (400)           -+--#----
Gộp                           |<=====>
                    +---------+---------+---------+---------+
                  -0,5        0        0,5        1        1,5
```

| Nghiên cứu | Số học sinh | d | Khoảng tin cậy 95% |
|---|---|---|---|
| A | 40 | 0,60 | −0,03 đến 1,23 |
| B | 60 | 0,10 | −0,41 đến 0,61 |
| C | 200 | 0,25 | −0,03 đến 0,53 |
| D | 30 | 0,70 | −0,04 đến 1,44 |
| E | 400 | 0,15 | −0,05 đến 0,35 |
| Gộp | 730 | khoảng 0,22 | khoảng 0,07 đến 0,36 |

Cách đọc một biểu đồ rừng:

1. **Mỗi dòng là một nghiên cứu.** Dấu `#` là ước lượng của nghiên cứu đó; đoạn gạch ngang hai bên là khoảng tin cậy. Trên biểu đồ thật, ô vuông thường to hơn với nghiên cứu nặng ký hơn (thường là mẫu lớn hơn).
2. **Đường dọc ở số 0** là "không có hiệu ứng". Khoảng tin cậy nào cắt qua đường này thì nghiên cứu đó, đứng một mình, không loại được khả năng không có hiệu ứng.
3. **Độ dài đoạn gạch** cho biết nghiên cứu chính xác đến đâu. Nghiên cứu D (30 học sinh) có đoạn dài nhất; nghiên cứu E (400 học sinh) có đoạn ngắn nhất.
4. **Hình thoi ở dưới cùng**, vẽ bằng `<=====>`, là kết quả gộp: tâm là ước lượng chung, hai đầu là khoảng tin cậy chung.

Điều thú vị ở ví dụ này: **cả năm** khoảng tin cậy đều cắt qua số 0, tức từng nghiên cứu riêng đều "không có ý nghĩa thống kê". Nhưng chúng gần như cùng chỉ về một phía, và khi gộp lại (ở đây bằng cách đơn giản nhất: nghiên cứu nào chính xác hơn thì nặng ký hơn), khoảng tin cậy chung không còn chạm số 0. Đây là minh họa rõ cho bài 5: "không có ý nghĩa" không có nghĩa là "không có hiệu ứng". Đồng thời, kết quả gộp khoảng 0,22 thấp hơn nhiều so với 0,60 và 0,70 của hai nghiên cứu nhỏ nhất, đúng như điều ta biết về mẫu nhỏ [[S-PP-21]].

<span class="tag tag-y">Nhận định chung</span> Phân tích gộp không phải phép màu. Nếu các nghiên cứu đầu vào đều có cùng một lỗi thiết kế, gộp lại chỉ cho ra một lỗi chính xác hơn. Nếu những nghiên cứu "không có kết quả" không được đăng (thiên lệch xuất bản, Học phần 4, bài 6), phân tích gộp từ những gì đã đăng sẽ lạc quan hơn thực tế. Khi đọc một phân tích gộp, hãy hỏi: gộp bao nhiêu nghiên cứu, chất lượng ra sao, có tìm cả nghiên cứu chưa đăng không.

## Danh sách câu hỏi khi gặp một con số

Học phần 4 đã cho bạn mười câu hỏi khi đọc tin "nghiên cứu cho thấy". Danh sách dưới đây bổ sung, dành riêng cho **con số**. Không cần hỏi hết; vài câu đã đủ để bớt hiểu sai.

1. **So với cái gì?** "Tăng 30%" so với năm ngoái, so với nhóm nào, so với mức nào?
2. **Tương đối hay tuyệt đối?** "Giảm 50%" là từ bao nhiêu xuống bao nhiêu, trên bao nhiêu người, trong bao lâu?
3. **Trung bình hay trung vị?** Có vài giá trị rất lớn kéo trung bình lên không (bài 2)?
4. **Bao nhiêu người, chọn thế nào?** Mẫu nhỏ dao động mạnh (bài 4); mẫu lệch thì mẫu lớn cũng không cứu được.
5. **Biên độ đâu?** Có khoảng tin cậy hay biên sai số không? Khoảng rộng hay hẹp?
6. **Lớn cỡ nào?** Chênh lệch bao nhiêu theo đơn vị đời thường; độ lớn hiệu ứng là bao nhiêu? Hay chỉ có chữ "có ý nghĩa thống kê"?
7. **p được hiểu đúng không?** Có ai nói "chắc chắn 95%" hay "chứng minh" chỉ từ một giá trị p không (bài 5)?
8. **Liên quan hay gây ra?** Con số đến từ nghiên cứu tương quan hay thực nghiệm (Học phần 4)?
9. **Một nghiên cứu hay nhiều?** Có phân tích gộp nào về câu hỏi này chưa?
10. **Ai đưa ra con số, và được lợi gì?** Con số đến từ bài báo khoa học, từ thông cáo báo chí, hay từ người bán hàng?
11. **Hình vẽ có trung thực không?** Trục dọc có bắt đầu từ 0 không, khoảng thời gian có bị chọn lọc không (bài 1)?

Về câu 10: <span class="tag tag-y">Nhận định chung</span> nghiên cứu của Sumner và cộng sự trên 462 thông cáo báo chí của các trường đại học Anh năm 2011 thấy nhiều thông cáo đã phóng đại so với nghiên cứu gốc, và tin báo phóng đại nhiều hơn hẳn khi thông cáo đã phóng đại [[S-PP-19]]. Phóng đại có thể bắt đầu từ trước khi con số đến tay nhà báo.

Áp vào tờ quảng cáo trên bàn của mẹ chị Diệp: "giảm 50%" không nói từ bao nhiêu (câu 2); không biết bao nhiêu người, ai được nghiên cứu (câu 4); "có ý nghĩa thống kê" không nói lớn cỡ nào (câu 6, 7); "chứng minh" cho một nghiên cứu (câu 7, 9); người đưa con số là người bán sản phẩm (câu 10). Chị Diệp không cần kết luận sản phẩm tốt hay xấu; chị chỉ cần nói với mẹ: "Tờ này chưa cho mình đủ thông tin. Nếu bố muốn dùng gì, nhà mình hỏi bác sĩ của bố trước, mẹ nhé."

## Bài tập đọc con số: "Giảm 40% nguy cơ mất ngủ"

*Bản tin dưới đây là **hư cấu**, do người viết đặt ra để luyện tập; mọi con số là số giả.*

> **Uống trà thảo mộc Y mỗi tối giảm 40% nguy cơ mất ngủ**
> Một nghiên cứu theo dõi 4.000 người trong một năm cho thấy những người uống trà thảo mộc Y mỗi tối có nguy cơ mất ngủ thấp hơn 40% so với người không uống, kết quả có ý nghĩa thống kê (p < 0,01). Nghiên cứu do công ty sản xuất trà Y tài trợ. (Chú thích nhỏ cuối bài: trong năm theo dõi, 5% người không uống và 3% người uống trà bị mất ngủ.)

Hãy trả lời:

1. Giảm nguy cơ tương đối và giảm nguy cơ tuyệt đối là bao nhiêu? Kiểm tra con số 40%.
2. Viết lại kết quả bằng tần số tự nhiên, trên 100 người.
3. Theo số giả này, số người cần uống trà trong một năm để có thêm một người tránh được mất ngủ là bao nhiêu?
4. "p < 0,01" cho biết gì và không cho biết gì?
5. Nghiên cứu "theo dõi" những người tự chọn uống hay không uống. Điều đó giới hạn kết luận thế nào?
6. Viết lại tiêu đề cho trung thực trong một dòng.

<details>
<summary>Gợi ý trả lời</summary>

1. Tương đối: (5% − 3%) / 5% = 40%, khớp với bản tin. Tuyệt đối: 5% − 3% = 2 điểm phần trăm.
2. Cứ 100 người không uống thì khoảng 5 người bị mất ngủ trong năm; cứ 100 người uống thì khoảng 3 người.
3. 1 chia 0,02 bằng 50 người.
4. p < 0,01 cho biết khác biệt này khó giải thích chỉ bằng may rủi nếu thật ra trà không liên quan gì. Nó không cho biết khác biệt lớn hay quan trọng, không cho biết trà gây ra khác biệt, và không phải xác suất giả thuyết nào đó đúng (bài 5). Với 4.000 người, một khác biệt khá nhỏ cũng dễ có p nhỏ.
5. Đây là nghiên cứu tương quan: người uống trà mỗi tối có thể có nếp sinh hoạt đều đặn hơn, ít cà phê hơn, ít căng thẳng hơn. "Giảm nguy cơ" là cách nói nhân quả vượt quá thiết kế. Thêm vào đó, nhà tài trợ có lợi ích từ kết quả.
6. Ví dụ: "Trong một nghiên cứu do nhà sản xuất tài trợ, người tự chọn uống trà Y mỗi tối bị mất ngủ ít hơn một chút (3 so với 5 trên 100 người trong một năm); chưa rõ do trà hay do thói quen khác."
</details>

## Giới hạn của những gì ta vừa học

- d của Cohen chỉ là một trong nhiều cách đo độ lớn hiệu ứng; bảng phần trăm đi kèm chỉ đúng khi dữ liệu gần phân bố chuẩn và hai nhóm có độ lệch chuẩn tương đương.
- Biểu đồ rừng trong bài được gộp bằng cách đơn giản nhất; phân tích gộp thật thường dùng cách tính phức tạp hơn, có tính đến việc các nghiên cứu khác nhau thật sự.
- Mọi ví dụ về nguy cơ trong bài là số giả, không nói về bất kỳ thuốc, sản phẩm hay bệnh thật nào. Bài không đưa ra lời khuyên y tế.
- Danh sách câu hỏi giúp bớt hiểu sai, nhưng không thay được ý kiến chuyên gia khi phải quyết định về sức khỏe, tiền bạc hay học hành của con.

## Cách học bài này

- Thử minh họa 1.000 người: đếm số người khác nhau giữa hai nhóm. Rồi tự nói hai câu: một câu dùng nguy cơ tương đối, một câu dùng nguy cơ tuyệt đối.
- Làm lại ví dụ sàng lọc với tỉ lệ người có vấn đề là 10% thay vì 1%, bằng tần số tự nhiên trên 1.000 người. Kết quả thay đổi ra sao?
- Chép danh sách 11 câu hỏi về con số vào sổ. Đây cũng là công cụ cho bài phản tư của học phần: chọn một con số trong tin tức Việt Nam và viết lại cho đúng, đủ ngữ cảnh.
- Đọc thêm: phần phương pháp nghiên cứu trong giáo trình *Tâm lý học đại cương* [[S-NM-02]]; chương Psychological Research trong giáo trình mở OpenStax *Psychology 2e* (tiếng Anh, tự đọc) [[S-ND-04]].
- Làm các câu tự kiểm tra của chủ đề 6 trên trang học phần.
