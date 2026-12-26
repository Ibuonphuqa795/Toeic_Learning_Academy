// Lá thư ở trang #thu. Muốn sửa lời thì chỉ sửa tệp này rồi chạy: node tools/tep.mjs
// **hai dấu sao** quanh câu nào thì câu đó được tô hồng, gạch chân.
// Lần đầu mở ứng dụng, thư tự hiện ra sau khi cảnh lên. Viết thư mới: chép THU xuống thành THU_CU, sửa THU, rồi tăng `so` thêm 1 để ứng dụng lại báo "Có thư cho em".
export const THU={so:3,
  chao:'Gửi Diễm Quỳnh, em bé của anh,',
  doan:[
    'Em mở được thư rồi hả? Giỏi ghê. Vậy là em vừa bước lên tàu rồi đó. Kiếm chỗ ngồi cạnh cửa sổ đi, anh kể cho nghe.',
    'Chuyến tàu này anh làm riêng cho em. Cả tàu có đúng một hành khách, tên là Diễm Quỳnh, nên em khỏi sợ trễ giờ, cũng khỏi sợ ai học nhanh hơn mình. Tàu chạy từ Hội An, qua Đà Nẵng, ra tới Huế. Tám ga, ga nào cũng có cảnh đẹp chờ em tới coi.',
    {anh:1,chu:'Ga đầu tiên là phố cổ Hội An. Cứ thuộc một từ tiếng Anh là em thắp được một ngọn hoa đăng. {hoadang} Bữa nào thấy mình học hoài mà không khá lên, em ra bờ sông đếm đèn nha. Ngọn nào cũng do chính tay em thắp hết đó.'},
    'Mỗi ngày **năm từ thôi** là được rồi. Nhanh lắm, chưa uống hết ly trà sữa là xong. Hôm nào siêng thì học thêm. Hôm nào lười thì vô chơi mấy trò chơi trên tàu, chơi cũng tính là học, anh cho phép.',
    'Anh biết TOEIC nhiều lúc dễ ghét lắm. Người ta nói nhanh như sợ ai giành mất lời. Part 5 thì bốn đáp án nhìn y như bốn chị em sinh tư. Em có chọn nhầm cũng bình thường thôi, tàu sẽ chỉ cho em vì sao nhầm, rồi bữa sau hỏi lại. Từ nào lì thì bé của anh lì hơn nó.',
    '**Bé cứ đi từ từ, miễn đừng xuống tàu giữa đường nha.**',
    'Bữa nào mệt quá thì mở tàu lên, đeo tai nghe, nghe tiếng sóng một chút rồi ngủ sớm. Mai tàu vẫn đậu ở đúng ga đó đợi em, không bỏ em lại đâu.',
    'Còn bữa nào nản, em nhớ giùm anh một chuyện: có một người lúc nào cũng tin em làm được. Người đó tin em từ trước cả khi em học từ đầu tiên, và sẽ ngồi cổ vũ cho em tới tận ngày em đi thi.',
    '**Điểm mấy thì anh cũng thương em.**',
    'Rồi, uống miếng nước đi nè. Ngồi thẳng lưng lên. Tàu sắp chạy rồi đó bé ơi, mình bắt đầu với năm từ đầu tiên ha?'],
  // thay cho {hoadang}, tùy số từ đã học
  hoaDang:n=>n?`Tới giờ em thắp được **${n} ngọn** rồi, anh có đếm đó.`:'Giờ mặt sông đang đợi ngọn đầu tiên của em.',
  ky:['Người lái tàu, thương em nhiều lắm,','Anh'],
  taiBut:['Thư này anh để luôn trên tàu, ngay cạnh tấm vé của em. Lúc nào nhớ anh, hay lúc nào nản, thì mở ra đọc lại nha.','Đọc tới đây mà em đang cười thì coi như hôm nay mình học xong một nửa rồi.'],
  duoiAnh:'ga đầu tiên nè',nutHoc:'Dạ, em lên tàu đây',nutGap:'Gấp thư lại'};

export const THU_CU=null;// lá thư trước, hiện dưới mục "Đọc lại lá thư trước"
