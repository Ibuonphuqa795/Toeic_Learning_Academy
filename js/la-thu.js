// Lá thư ở trang #thu. Muốn sửa lời thì chỉ sửa tệp này rồi chạy: node tools/tep.mjs
// **hai dấu sao** quanh câu nào thì câu đó được tô hồng, gạch chân.
// Viết thư mới: chép THU xuống thành THU_CU, sửa THU, rồi tăng `so` thêm 1 để ứng dụng lại báo "Có thư cho em".
export const THU={so:2,anh:'sontra',taAnh:'Thành phố Đà Nẵng lên đèn, nhìn từ bán đảo Sơn Trà',
  chao:'Gửi Quỳnh, bé của anh,',
  doan:[
    'Lá thư trước em đọc chắc thuộc luôn rồi, nên hôm nay anh viết lá khác. Tàu của mình cũng vừa có thêm một ga mới, và anh muốn dắt em lên đó trước tiên.',
    {anh:1,chu:'Ga này nằm trên bán đảo Sơn Trà. Tới khúc cua có rào chắn thì mình dừng lại, đứng nhìn qua bên kia vịnh. Nguyên thành phố Đà Nẵng nằm gọn trước mặt em, đèn nhiều tới mức đếm không xuể.'},
    'Anh thích chỗ này vì một chuyện. Lúc còn ở dưới phố, mình chỉ thấy con đường trước mặt, thấy kẹt xe, thấy đèn đỏ, thấy đi hoài chưa tới. Leo lên cao rồi ngó lại mới biết mình đã đi qua nhiều đường tới vậy.',
    'Học tiếng Anh cũng y chang. Ngày nào em cũng ở dưới phố hết: năm từ mới, vài câu Part 5, một đoạn nghe chưa kịp hiểu đã hết. Nhìn gần thì thấy chẳng được bao nhiêu. Nhưng mỗi thứ em học là một ngọn đèn, mà đèn thì cứ sáng ở đó, đâu có tắt đi khi em quay sang học cái khác. {hoadang}',
    '**Hôm nào thấy mình dở, em lên đây ngó xuống một cái nha.**',
    'Có hôm em sẽ làm đề thấp điểm hơn hôm trước, rồi buồn. Anh nói nhỏ cho nghe: một buổi tối có mây thì thành phố vẫn còn nguyên dưới đó. Điểm xuống một bữa không lấy đi được chữ nào em đã thuộc.',
    'Em không cần học giỏi để anh tự hào. Anh tự hào từ cái lúc em mệt mà vẫn ngồi vào bàn, từ lúc em sai một câu mà chịu đọc lại coi vì sao sai. Mấy chuyện đó không có trong bảng điểm, nhưng anh thấy hết.',
    'Nếu bữa nay nặng đầu quá thì khỏi học cũng được. Mở ga này lên, tắt đèn phòng, đeo tai nghe, coi xe chạy qua cầu một chút rồi ngủ. Mai mình học tiếp, tàu có chạy đi đâu mất đâu.',
    'Còn nếu bữa nay em khỏe thì năm từ thôi, thắp thêm một góc phố nữa cho anh coi.',
    '**Điểm mấy thì cũng là em, mà là em thì anh thương.**',
    'Uống nước đi nè. Đừng ngồi khòm lưng. Rồi mình đi tiếp ha bé.'],
  hoaDang:n=>n?`Tới giờ em thắp được **${n} ngọn** rồi, anh có đếm đó.`:'Ngọn đầu tiên đang chờ em bật lên đó.',
  ky:['Thương em, sáng hơn cả đống đèn dưới kia,','Anh'],
  taiBut:['Hai người đứng dưới cây dù ở khúc cua là anh với em đó. Anh chừa chỗ sẵn rồi.','Thư cũ anh không bỏ đâu, nằm ngay dưới lá này. Khi nào nhớ thì kéo xuống đọc lại.'],
  duoiAnh:'Đà Nẵng nè',nutHoc:'Dạ, em đi thắp đèn đây',nutGap:'Gấp thư lại'};

export const THU_CU={
  chao:'Gửi Quỳnh, em bé của anh,',
  doan:[
    'Nếu em đang đọc thư này thì chắc em vừa học xong một toa, hoặc vừa làm sai mấy câu liền rồi ngồi xị mặt ra đó. Sao cũng được hết. Lại đây, anh thương cái đã.',
    'Anh muốn nói trước một câu thật to: **bé đã cố gắng nhiều rồi.**',
    'Anh biết học tiếng Anh không dễ đâu. Có từ hôm qua vừa thuộc làu, sáng nay gặp lại đã như người lạ. Có đoạn nghe người ta nói nhanh như sợ trễ tàu, em mới bắt được chữ “hello” thì họ đã “goodbye” mất tiêu. Có câu Part 5 nhìn đáp án nào cũng thấy đúng, chọn xong mới biết mình vừa chọn trúng cái bẫy.',
    'Không phải tại em dở đâu nha. Ai học cũng phải đi qua khúc này, và em đang đi qua nó rất giỏi. Ngày nào em chịu ngồi vào bàn, dù chỉ năm phút, là ngày đó em đã giỏi hơn em của hôm qua rồi.',
    {anh:1,chu:'Lúc em học, không phải khi nào anh cũng ở cạnh được. Nên anh gửi em một chuyến tàu. Tàu chạy từ Hội An, qua Đà Nẵng, ra tới Huế, và mỗi từ em học xong sẽ thắp lên một ngọn hoa đăng. {hoadang} Hôm nào thấy mình học hoài mà chẳng tiến bộ, em cứ nhìn ra sông mà đếm. Ngọn nào cũng do chính tay em thắp, không ai thắp giùm em hết.'},
    'Cho nên bé cứ tiếp tục ôn TOEIC nhé. Không cần giỏi liền, cũng không cần nhanh bằng ai. Hôm nào khỏe thì mình học hai toa. Hôm nào mệt thì năm từ thôi cũng được. Hôm nào mệt quá nữa thì mở tàu lên ngắm cảnh, nghe sóng, nghe chuông chùa, rồi đi ngủ sớm. Mai tàu vẫn đợi em ở đúng ga đó, không bỏ em lại đâu.',
    'Sai thì mình xem lại. Quên thì mình học lại. Từ nào em quên, hôm sau nó sẽ tự quay lại tìm em. Một cái từ mà còn lì như vậy, thì bé của anh chắc chắn còn lì hơn nó.',
    'Còn chuyện điểm số, anh nói trước để em khỏi lo nè. Điểm cao thì anh vui cùng em. Điểm chưa như ý thì mình nghỉ một chút, ăn gì đó ngon ngon, rồi đi tiếp.',
    '**Cho dù kết quả có ra sao, anh vẫn luôn thương em.**',
    'Tờ giấy báo điểm chỉ biết hôm đó em chọn đúng mấy câu. Nó đâu có biết em đã cố gắng tới cỡ nào. Nhưng anh biết. Anh thương em từ trước khi có điểm, nên có điểm rồi cũng đâu có lý do gì để thương ít đi.',
    'Hôm đi thi, em hít một hơi thật sâu, cười một cái, rồi làm từng câu một thôi. Câu nào khó quá thì chọn một đáp án rồi đi tiếp, đừng ngồi giận nó lâu. Lỡ có run thì nhớ là ở ngoài này có một người tin em lắm, tin từ đầu tới cuối.',
    'Giờ thì uống miếng nước đi nè. Ngồi thẳng lưng lên. Đừng thức khuya quá, cũng đừng bỏ bữa. Rồi mình học thêm năm từ nữa thôi, được không bé?'],
  // thay cho {hoadang}, tùy số từ đã học
  hoaDang:n=>n?`Tới giờ em đã thắp được **${n} ngọn** rồi đó.`:'Ngọn đầu tiên đang đợi em đó.',
  ky:['Thương em nhiều, nhiều hơn cả 420 từ trong này cộng lại,','Anh'],
  taiBut:['Thư này anh để luôn trên tàu. Khi nào nản, em cứ mở ra đọc lại. Đọc bao nhiêu lần thì câu cuối cũng vậy: anh thương em.','Nếu đọc tới đây mà em có cười, thì coi như hôm nay em đã học xong bài khó nhất rồi đó.'],
  duoiAnh:'đếm hoa đăng nè',nutHoc:'Dạ, em học tiếp đây',nutGap:'Gấp thư lại'};
