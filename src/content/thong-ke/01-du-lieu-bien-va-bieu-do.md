---
title: "Dữ liệu, biến và biểu đồ"
description: "Vì sao người học tâm lý cần thống kê; biến và thang đo; bảng tần số, biểu đồ cột, biểu đồ tần suất; hình dạng phân bố; biểu đồ gây hiểu lầm."
order: 1
sources: [S-PP-02, S-TK-09, S-TK-16, S-NM-02, S-ND-04]
dieuCanNho:
  - "Thống kê mô tả tóm tắt những gì đã đo được; thống kê suy luận đi từ một mẫu đến kết luận về tổng thể. Người học tâm lý cần cả hai, trước hết để đọc hiểu nghiên cứu và tin tức, không phải để tính tay."
  - "Biến định tính chia người thành nhóm (quê quán, nghề); biến định lượng là con số có nghĩa (giờ ngủ, thời gian phản ứng). Thang đo của biến quyết định phép tính và loại biểu đồ nào hợp lý [[S-PP-02]]."
  - "Bảng tần số đếm mỗi giá trị xuất hiện bao nhiêu lần; tần suất là phần trăm. Biểu đồ cột dành cho nhóm; biểu đồ tần suất dành cho con số chia khoảng, các cột liền nhau."
  - "Hình dạng phân bố (đối xứng, lệch, hai đỉnh) cho biết nhiều điều mà một con số trung bình không nói được. Hai đỉnh thường gợi ý có hai nhóm khác nhau bị trộn chung."
  - "Biểu đồ có thể gây hiểu lầm khi trục không bắt đầu từ 0, khi chọn khoảng thời gian có lợi, hay khi dùng hình 3D. Bộ tứ Anscombe [[S-TK-09]] và Datasaurus [[S-TK-16]] nhắc rằng cùng số liệu tóm tắt vẫn có thể là những bộ dữ liệu rất khác nhau: hãy luôn nhìn dữ liệu."
---

## Mở đầu: "Học tâm lý mà sao lại phải học thống kê?"

Đạt (nhân vật hư cấu, chỉ để làm ví dụ) đang tự học tâm lý học sau giờ làm. Đến học phần này, Đạt nhắn cho bạn: "Mình học tâm lý để hiểu người, hiểu mình, sao lại phải học thống kê? Mình sợ toán từ hồi cấp ba."

Bài này trả lời bằng một ý đơn giản: hầu hết những gì tâm lý học biết về con người đến từ việc đo nhiều người rồi tóm tắt lại. Không hiểu cách tóm tắt ấy, ta không đọc được một bài nghiên cứu, cũng khó đọc đúng một bản tin "khảo sát cho thấy". Học phần này không bắt bạn tính tay hay dùng phần mềm; mục tiêu là **đọc hiểu**: nhìn một con số, một biểu đồ, và biết nên hỏi gì.

Bài dùng ba nhãn như các học phần trước:

- <span class="tag tag-vung">Kết quả vững</span>: điều có nguồn đã đối chiếu, được nhiều nghiên cứu hoặc tổng quan ghi nhận.
- <span class="tag tag-tranh">Còn tranh cãi</span>: giới nghiên cứu chưa thống nhất, hoặc bằng chứng còn yếu.
- <span class="tag tag-y">Nhận định chung</span>: cách giáo trình thường trình bày, ý của người viết, hoặc kết quả của một nghiên cứu đơn lẻ chưa được nhiều nghiên cứu khác xác nhận.

Những định nghĩa và phép tính toán học (trung bình là gì, phần trăm tính thế nào) không gắn nhãn, vì chúng đúng theo định nghĩa. Mọi con số trong các ví dụ của bài là **số giả để minh họa**, trừ khi có ghi nguồn.

## Phần 1. Vì sao người học tâm lý cần thống kê?

<span class="tag tag-y">Nhận định chung</span> Con người rất khác nhau. Cùng một đêm, người ngủ năm tiếng, người ngủ chín tiếng; cùng một bài kiểm tra trí nhớ, người nhớ được mười từ, người nhớ được ba. Sự khác nhau ấy là chất liệu chính của tâm lý học, và thống kê là bộ công cụ để làm việc với nó. Có thể chia thành hai việc lớn:

- **Thống kê mô tả** (descriptive statistics): tóm tắt những gì đã đo được bằng bảng, biểu đồ và vài con số như trung bình, độ lệch chuẩn. Ví dụ: "40 học sinh lớp này ngủ trung bình khoảng 7 tiếng một đêm". Bài 1 và bài 2 của học phần thuộc phần này.
- **Thống kê suy luận** (inferential statistics): đi từ một mẫu đã đo đến kết luận về một tổng thể lớn hơn, và cho biết kết luận ấy có thể sai đến đâu vì may rủi. Ví dụ: "từ 40 học sinh này, ta nói được gì về học sinh cả thành phố?". Bài 4 và bài 5 sẽ bàn phần này.

Ở Học phần 4, bạn đã gặp **tổng thể** (population) và **mẫu** (sample), đã biết mẫu nhỏ thì kết quả dễ do may rủi, và tương quan chưa phải nhân quả. Học phần này đi sâu hơn những ý đó, không lặp lại.

<span class="tag tag-y">Nhận định chung</span> Có ba lý do thiết thực để người tự học cần thống kê:

1. **Đọc nghiên cứu.** Phần kết quả của gần như mọi bài báo tâm lý học là con số: trung bình, độ lệch chuẩn, hệ số tương quan, giá trị p, khoảng tin cậy. Bỏ qua phần này là chỉ còn tin vào câu kết luận của tác giả.
2. **Đọc tin tức và quảng cáo.** "Tăng gấp đôi", "giảm 50% nguy cơ", "trung bình mỗi người": những cụm từ này xuất hiện hằng ngày và rất dễ bị dùng sai, đôi khi cố ý.
3. **Hiểu chính mình.** Một đêm thức khuya không nói lên "mình mất ngủ"; ghi lại giờ ngủ cả tháng mới cho thấy bức tranh.

## Phần 2. Dữ liệu và biến

**Dữ liệu** (data) là những gì ta ghi lại khi quan sát hay đo. Cách sắp xếp thường gặp nhất là một bảng: mỗi hàng là một người (hoặc một lần đo), mỗi cột là một **biến** (variable), tức một đặc điểm có thể nhận giá trị khác nhau ở những người khác nhau.

Bảng dưới đây là dữ liệu của năm học sinh hư cấu trong một khảo sát nhỏ về giấc ngủ (số giả để minh họa):

| Học sinh | Khối lớp | Đi học bằng | Giờ ngủ đêm qua | Mức buồn ngủ sáng nay (1–5) |
|---|---|---|---|---|
| 1 | 10 | Xe đạp | 6,5 | 4 |
| 2 | 11 | Xe buýt | 8 | 2 |
| 3 | 10 | Bố mẹ đưa | 7 | 3 |
| 4 | 12 | Xe đạp | 5,5 | 5 |
| 5 | 11 | Đi bộ | 7,5 | 2 |

Bảng có năm biến, và chúng không cùng một loại.

- **Biến định tính** (categorical variable) chia người vào các nhóm, giá trị là nhãn: "đi học bằng" (xe đạp, xe buýt, đi bộ...), quê quán, nghề nghiệp. Có thể ghi xe đạp = 1, xe buýt = 2 cho máy tính dễ xử lý, nhưng con số ấy chỉ là nhãn, không thể lấy "trung bình phương tiện" = 1,6.
- **Biến định lượng** (quantitative variable) là con số đo một lượng có nghĩa: giờ ngủ, thời gian phản ứng, số lần đi khám trong năm. Với biến này, cộng trừ và tính trung bình có nghĩa.

Cách chia này nối với bốn thang đo của Stevens ở Học phần 4, bài 2 [[S-PP-02]]: thang định danh ứng với biến định tính; thang khoảng và thang tỉ lệ ứng với biến định lượng; thang thứ bậc nằm ở giữa. Cột "mức buồn ngủ từ 1 đến 5" là thang thứ bậc: 4 buồn ngủ hơn 2, nhưng không chắc "gấp đôi". <span class="tag tag-y">Nhận định chung</span> Trong thực tế, nhiều nghiên cứu vẫn tính trung bình cho loại thang này; khi đọc, hãy nhớ đó là một giả định của người phân tích.

Câu hỏi đầu tiên khi gặp một con số luôn là: **nó đo cái gì, bằng cách nào, trên ai?** Một "điểm hạnh phúc trung bình 3,8" chẳng nói gì nếu ta không biết thang có mấy mức, câu hỏi ra sao và ai đã trả lời.

## Phần 3. Bảng tần số: đếm trước đã

Giả sử cô giáo hỏi 20 học sinh một lớp 11 đêm qua ngủ mấy tiếng (làm tròn đến tiếng; số giả để minh họa). Hai mươi con số viết liền nhau rất khó nhìn. Việc đầu tiên là đếm: mỗi giá trị xuất hiện mấy lần. Kết quả là một **bảng tần số** (frequency table).

| Giờ ngủ | Tần số (số học sinh) | Tần suất |
|---|---|---|
| 5 tiếng | 2 | 10% |
| 6 tiếng | 4 | 20% |
| 7 tiếng | 8 | 40% |
| 8 tiếng | 5 | 25% |
| 9 tiếng | 1 | 5% |
| Tổng | 20 | 100% |

- **Tần số** (frequency) là số lần một giá trị xuất hiện: 8 học sinh ngủ 7 tiếng.
- **Tần suất** (relative frequency) là tần số chia cho tổng, thường viết dạng phần trăm: 8 / 20 = 40%.

Tần suất giúp so sánh các nhóm có cỡ khác nhau. Lớp 20 người có 4 em ngủ 6 tiếng và lớp 40 người có 6 em ngủ 6 tiếng: lớp thứ hai nhiều em hơn, nhưng tỉ lệ lại thấp hơn (20% so với 15%).

<span class="tag tag-y">Nhận định chung</span> Một thói quen tốt khi đọc tin: mỗi khi thấy phần trăm, hãy hỏi "phần trăm của bao nhiêu người?". "50% người dùng hài lòng" có thể là 1 trên 2 người, hoặc 5.000 trên 10.000 người. Hai câu ấy đáng tin rất khác nhau, dù phần trăm giống hệt.

## Phần 4. Biểu đồ cột và biểu đồ tần suất

### Biểu đồ cột cho biến định tính

**Biểu đồ cột** (bar chart) vẽ mỗi nhóm thành một cột, chiều cao là tần số hoặc tần suất. Nó hợp với biến định tính: phương tiện đi học, tỉnh thành, loại câu trả lời. Các cột thường tách rời nhau, và thứ tự các cột có thể đổi tùy ý (xếp từ cao xuống thấp thường dễ đọc nhất), vì các nhóm không có thứ tự tự nhiên.

### Biểu đồ tần suất cho biến định lượng

**Biểu đồ tần suất** (histogram) dành cho biến định lượng. Trục ngang chia thành các khoảng liền nhau (ví dụ 5 đến dưới 6 tiếng, 6 đến dưới 7 tiếng...), mỗi khoảng là một cột, chiều cao là số người rơi vào khoảng đó. Khác với biểu đồ cột:

- **Các cột đứng sát nhau**, vì trục ngang là một thang số liên tục, không có "khoảng trống" giữa 6 và 7 tiếng.
- **Thứ tự cột không được đổi**, vì 5 tiếng luôn đứng trước 6 tiếng.
- **Độ rộng khoảng do người vẽ chọn.** Chia quá thô (hai khoảng "dưới 7 tiếng" và "từ 7 tiếng") thì mất hết hình dạng; chia quá mịn (từng 5 phút) với ít người thì hình răng cưa lổn nhổn. <span class="tag tag-y">Nhận định chung</span> Cùng một bộ dữ liệu, vẽ với hai cách chia khoảng khác nhau có thể trông khá khác, nên khi tự vẽ nên thử vài cách.

Với bảng giờ ngủ ở trên, nếu vẽ bằng ký hiệu, mỗi ô vuông là một học sinh:

```
5 tiếng | ■■
6 tiếng | ■■■■
7 tiếng | ■■■■■■■■
8 tiếng | ■■■■■
9 tiếng | ■
```

Nhìn là thấy ngay: đa số ngủ quanh 7 tiếng, hai phía thưa dần, phía ít ngủ dài hơn một chút. Chính "hình dạng" ấy là chủ đề của phần tiếp theo.

## Phần 5. Hình dạng của phân bố

Cách các giá trị trải ra, giá trị nào nhiều, giá trị nào ít, gọi là **phân bố** (distribution) của biến. Biểu đồ tần suất là cách nhìn phân bố trực tiếp nhất. Có ba dạng hay gặp cần nhận ra.

### Đối xứng

**Phân bố đối xứng** (symmetric distribution) có hai nửa trái phải gần như soi gương: đỉnh ở giữa, hai phía thưa dần như nhau. <span class="tag tag-y">Nhận định chung</span> Chiều cao người trưởng thành cùng giới trong một nhóm dân cư hay được dùng làm ví dụ cho dạng này. Bài 2 sẽ gặp lại một kiểu phân bố đối xứng đặc biệt: phân bố chuẩn, hình cái chuông.

### Lệch

**Phân bố lệch** (skewed distribution) có một "đuôi" kéo dài về một phía.

- **Lệch phải**, tức đuôi dài bên phải, phía số lớn: đa số giá trị nằm ở mức thấp, một số ít rất cao. <span class="tag tag-y">Nhận định chung</span> Thu nhập là ví dụ kinh điển: phần đông có thu nhập vừa phải, một số ít có thu nhập cao gấp nhiều lần. Số lần đi khám bệnh trong năm, số tin nhắn gửi đi mỗi ngày cũng thường lệch phải.
- **Lệch trái**, tức đuôi dài bên trái, phía số nhỏ: đa số ở mức cao, một số ít rất thấp. Ví dụ: điểm một bài kiểm tra quá dễ, phần lớn được 9 và 10, vài em được 4 hay 5.

Cách nhớ: tên của độ lệch đặt theo **phía cái đuôi**, không phải phía cái đỉnh. Bài 2 sẽ cho thấy độ lệch kéo con số trung bình về phía đuôi, và vì sao khi đó trung vị thường mô tả "người điển hình" tốt hơn.

### Hai đỉnh

**Phân bố hai đỉnh** (bimodal distribution) có hai chỗ tập trung tách nhau. Ví dụ hư cấu: ghi giờ ra khỏi nhà buổi sáng của mọi người trong một con hẻm ở Biên Hòa. Có thể thấy một đỉnh lúc 5 giờ (người đi chợ đầu mối, công nhân ca sớm) và một đỉnh lúc 6 giờ 45 (học sinh, nhân viên văn phòng). Nếu hai nhóm đông như nhau, giờ trung bình rơi vào khoảng 5 giờ 50, đúng lúc gần như chẳng ai ra khỏi nhà.

<span class="tag tag-y">Nhận định chung</span> Hai đỉnh thường là dấu hiệu có **hai nhóm khác nhau bị trộn chung** trong cùng một bộ dữ liệu. Khi thấy hình như vậy, việc nên làm là tìm xem hai nhóm ấy là ai và tách riêng ra, thay vì tóm cả hai bằng một con số.

### Phân bố trong nghiên cứu tâm lý

<span class="tag tag-y">Nhận định chung</span> Nhiều biến trong tâm lý học không đối xứng. Thời gian phản ứng (bấm nút nhanh đến đâu khi thấy tín hiệu) thường lệch phải: không ai bấm nhanh hơn một giới hạn nào đó, nhưng thỉnh thoảng có lần bấm rất chậm vì lơ đãng. Biết hình dạng giúp chọn đúng con số tóm tắt, nên hãy vẽ biểu đồ trước khi tính.

## Phần 6. Biểu đồ gây hiểu lầm

Biểu đồ giúp nhìn nhanh, nên cũng dễ khiến ta hiểu sai nhanh. Các mẹo dưới đây đều là <span class="tag tag-y">Nhận định chung</span>: cách các giáo trình thống kê và sách về đọc số liệu hay cảnh báo, ví dụ minh họa do người viết đặt ra.

### Trục dọc không bắt đầu từ 0

Hai công ty hư cấu có tỉ lệ nhân viên hài lòng là 50% và 52%. Vẽ biểu đồ cột với trục dọc bắt đầu từ 0, hai cột gần như bằng nhau, đúng với thực tế chênh nhau 2 điểm phần trăm. Nhưng nếu trục dọc bắt đầu từ 48%, cột thứ nhất chỉ còn cao 2 đơn vị (50 − 48), cột thứ hai cao 4 đơn vị (52 − 48): trông như **gấp đôi**.

Với biểu đồ cột, mắt ta so chiều cao, nên trục dọc gần như luôn nên bắt đầu từ 0. Với biểu đồ đường theo dõi một con số dao động hẹp (nhiệt độ cơ thể chẳng hạn), cắt trục là hợp lý, miễn là ghi rõ. Câu hỏi khi đọc: **trục dọc bắt đầu từ đâu?**

### Chọn khoảng thời gian có lợi

Một trang bán khóa học hư cấu khoe biểu đồ "điểm thi của học viên tăng liên tục", nhưng chỉ vẽ ba tháng gần nhất; kéo ra một năm thì thấy ba tháng ấy chỉ là lấy lại mức cũ. Hãy hỏi: **vì sao bắt đầu và kết thúc ở đây?**

### Hình 3D và hình biểu tượng

Biểu đồ tròn hay biểu đồ cột vẽ dạng 3D, nghiêng về phía người xem, làm phần ở gần trông to hơn phần ở xa dù số liệu bằng nhau. Một kiểu bẫy khác là vẽ con số bằng hình biểu tượng (một túi tiền, một ngôi nhà): khi con số tăng gấp đôi, người vẽ phóng to hình gấp đôi cả chiều cao lẫn chiều rộng, thế là diện tích hình tăng gấp 2 × 2 = 4 lần, và mắt ta cảm nhận "tăng gấp bốn".

Ngoài ra, hãy để ý những thứ bị bỏ đi: không ghi đơn vị, không ghi số người được hỏi, chỉ vẽ trung bình mà giấu chuyện mỗi nhóm trải rộng đến đâu (bài 2). Không phải biểu đồ gây hiểu lầm nào cũng do cố ý; nhiều khi chỉ do phần mềm tự chọn trục.

## Phần 7. Cùng số liệu tóm tắt, khác hẳn hình dạng

### Bộ tứ Anscombe

<span class="tag tag-vung">Kết quả vững</span> Năm 1973, nhà thống kê F. J. Anscombe công bố một bài ngắn với ý chính: hãy vẽ dữ liệu ra. Để chứng minh, ông tạo **bộ tứ Anscombe** (Anscombe's quartet): bốn bộ dữ liệu, mỗi bộ gồm các cặp số x và y, có cùng trung bình, cùng độ phân tán, cùng hệ số tương quan và cùng đường thẳng phù hợp nhất; nhưng khi vẽ lên biểu đồ phân tán thì bốn hình rất khác nhau [[S-TK-09]].

<span class="tag tag-y">Nhận định chung</span> Theo cách các giáo trình thường mô tả bốn hình: một bộ là đám chấm rải quanh một đường thẳng, đúng như ta hình dung khi đọc các con số; một bộ nằm trên một đường cong rõ ràng, nên một đường thẳng tóm tắt sai bản chất; một bộ gần như thẳng tắp ngoại trừ một điểm lệch hẳn ra; bộ cuối cùng có hầu hết các điểm chồng thành một cột thẳng đứng, và chỉ một điểm nằm xa tạo ra toàn bộ "tương quan". Chỉ đọc con số, ta không thể phân biệt bốn tình huống này.

### Datasaurus: con khủng long trong bảng số

<span class="tag tag-vung">Kết quả vững</span> Năm 2017, Justin Matejka và George Fitzmaurice đẩy ý của Anscombe đi xa hơn. Họ dùng máy tính để "nắn" dần các điểm dữ liệu sao cho các số liệu tóm tắt gần như giữ nguyên, trong khi hình dạng chuyển sang những hình hoàn toàn khác. Kết quả là một loạt bộ dữ liệu cùng số liệu tóm tắt nhưng hình khác hẳn, trong đó có một bộ vẽ ra hình con khủng long, được gọi vui là "Datasaurus" [[S-TK-16]].

<span class="tag tag-y">Nhận định chung</span> Bài học từ cả hai: **một vài con số tóm tắt không bao giờ thay được việc nhìn dữ liệu**. Một hệ số tương quan, một con số trung bình có thể đến từ những bộ dữ liệu rất khác nhau. Khi đọc nghiên cứu, hãy tìm biểu đồ của dữ liệu thô (nhiều tạp chí nay khuyến khích tác giả vẽ từng điểm). Khi tự làm, hãy vẽ trước rồi mới tính.

## Ngộ nhận thường gặp

**"Học tâm lý không cần thống kê, chỉ cần hiểu người."** <span class="tag tag-y">Nhận định chung</span> Hiểu người qua kinh nghiệm riêng rất quý, nhưng phần lớn hiểu biết khoa học về con người đến từ số liệu của nhiều người. Không đọc được số liệu thì phải tin vào lời tóm tắt của người khác.

**"Cứ có con số là khách quan."** Con số phụ thuộc vào câu hỏi, cách đo và người được hỏi; đo sai mà ghi đến hàng thập phân lại càng dễ đánh lừa.

**"Mã hóa thành số rồi thì tính trung bình được."** Với biến định tính, con số chỉ là nhãn; trung bình của nhãn không có nghĩa [[S-PP-02]].

**"Biểu đồ trông chênh nhiều thì chênh nhiều."** Xem trục dọc bắt đầu từ đâu và đơn vị là gì trước khi tin vào mắt.

**"Hai bộ dữ liệu cùng trung bình, cùng tương quan thì giống nhau."** Bộ tứ Anscombe [[S-TK-09]] và Datasaurus [[S-TK-16]] cho thấy điều ngược lại.

## Giới hạn của những gì ta biết

<span class="tag tag-y">Nhận định chung</span> Bài này dừng ở mức đọc hiểu; các cách vẽ khác (như biểu đồ hộp) không được trình bày. Các ví dụ về giấc ngủ, công ty, con hẻm đều là số giả hoặc tình huống hư cấu, không nói gì về giấc ngủ hay sự hài lòng thật của người Việt. Phần mô tả bốn hình của bộ tứ Anscombe theo cách giáo trình thường trình bày; điều đã đối chiếu ở nguồn là bốn bộ có cùng các số liệu tóm tắt nhưng hình rất khác [[S-TK-09]]. Các mẹo về biểu đồ gây hiểu lầm là kinh nghiệm chung, không phải kết quả của một nghiên cứu cụ thể.

## Bài tập đọc một con số: "Số người trẻ lo âu tăng vọt"

Mẩu tin dưới đây là **hư cấu**, viết ra chỉ để luyện tập. Không có trang tin hay khảo sát nào như vậy.

> **Trang tin Sống Khỏe 24h (hư cấu):** "BÁO ĐỘNG: Tỉ lệ người trẻ thấy lo âu tăng vọt! Khảo sát của trang trên người đọc từ 18 đến 25 tuổi cho thấy tỉ lệ trả lời 'thường xuyên thấy lo âu' tăng từ 31% năm 2024 lên 34% năm 2025. Biểu đồ kèm theo cho thấy cột năm 2025 cao gấp bốn lần cột năm 2024. Năm 2024 có 120 người trả lời, năm 2025 có 85 người."

Hãy tự trả lời:

1. Chênh lệch thật giữa hai năm là bao nhiêu điểm phần trăm? Vì sao biểu đồ lại trông như "gấp bốn"? Thử đoán trục dọc bắt đầu từ đâu.
2. "Thường xuyên thấy lo âu" là biến loại gì? Nó được đo thế nào, và còn thiếu thông tin gì?
3. Ai đã trả lời? Kết quả nói được về "người trẻ" nói chung không?
4. Chỉ có hai năm. Bạn muốn xem thêm số liệu gì trước khi kết luận "tăng vọt"?

**Gợi ý trả lời** (<span class="tag tag-y">Nhận định chung</span>):

1. Chênh 34 − 31 = 3 điểm phần trăm. Để cột 34% cao gấp bốn cột 31%, trục dọc phải bắt đầu ở 30%: khi đó cột năm 2024 cao 31 − 30 = 1 đơn vị, cột năm 2025 cao 34 − 30 = 4 đơn vị. Với trục bắt đầu từ 0, hai cột gần bằng nhau.
2. Câu trả lời có hoặc không (hay chọn một mức như "thường xuyên") là biến định tính hoặc thứ bậc, do người đọc tự báo cáo. Không biết câu hỏi chính xác, các lựa chọn trả lời, và hai năm có hỏi giống hệt nhau không.
3. Người đọc trang tin, tự chọn trả lời: mẫu thuận tiện (Học phần 4, bài 3). Cỡ mẫu nhỏ và khác nhau giữa hai năm (120 và 85 người). Với số người ít như vậy, chênh 3 điểm phần trăm hoàn toàn có thể chỉ do may rủi; bài 4 sẽ cho cách nghĩ về điều này.
4. Số liệu nhiều năm hơn để thấy xu hướng; số liệu từ một khảo sát có mẫu được chọn cẩn thận; cách hỏi có đổi không. "Tăng vọt" là từ của người viết tin, không phải của số liệu.

## Ví dụ vận dụng: Đạt tự vẽ biểu đồ giấc ngủ

Sau bài này, Đạt quyết định ghi lại giờ ngủ của chính mình trong bốn tuần (hư cấu). Thay vì nhớ đại khái "dạo này mình ngủ ít lắm", Đạt lập bảng tần số theo từng nửa tiếng và vẽ một biểu đồ tần suất trên giấy. Hình hiện ra có hai đỉnh: một đỉnh quanh 6 tiếng, một đỉnh quanh 8 tiếng. Tách ra mới thấy: các đêm Chủ nhật đến thứ Năm ngủ khoảng 6 tiếng, đêm thứ Sáu và thứ Bảy ngủ bù khoảng 8 tiếng. Con số trung bình "khoảng 6,5 tiếng" che mất điều quan trọng nhất: Đạt có hai kiểu đêm rất khác nhau.

Đây là bảng ghi của một người, không phải nghiên cứu, nhưng nó cho thấy hình dạng gợi ra câu hỏi đúng ("vì sao ngày thường mình ngủ ít?") mà một con số tóm tắt không gợi ra.

## Cách học bài này

- Lấy một bảng số bất kỳ quanh bạn (giá rau trong tuần, số bước chân mỗi ngày), xác định từng cột là biến định tính hay định lượng, thuộc thang đo nào.
- Tự lập một bảng tần số và vẽ biểu đồ tần suất bằng tay cho khoảng 20 con số. Thử hai cách chia khoảng và so sánh hình.
- Tìm ba biểu đồ trên báo hay mạng xã hội. Với mỗi biểu đồ, kiểm tra trục dọc bắt đầu từ đâu, khoảng thời gian được chọn, có ghi số người không.
- Đọc thêm: phần phương pháp nghiên cứu trong *Tâm lý học đại cương* (Nguyễn Quang Uẩn chủ biên) [[S-NM-02]]; hoặc chương Psychological Research trong giáo trình mở OpenStax *Psychology 2e* (tiếng Anh, tự đọc) [[S-ND-04]].
- Làm các câu tự kiểm tra của chủ đề 1 trước khi sang bài 2.
