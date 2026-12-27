// Lời các lá thư của "anh" gửi Quỳnh, ở trang #thu. Muốn sửa lời thì chỉ sửa tệp này rồi chạy: node tools/tep.mjs
// **hai dấu sao** quanh câu nào thì câu đó được tô hồng, gạch chân. {so} được thay bằng con số lúc thư tới (mục `so` nói là số gì).
// Khi nào lá nào tới thì nằm trong js/hop-thu.js. Mã `id` đã phát hành thì đừng đổi, sổ của người học nhớ thư theo mã đó.

// Lá đầu tiên: lần đầu mở ứng dụng, thư tự hiện ra sau khi cảnh lên. Tăng `so` thêm 1 thì ứng dụng báo lại "Có thư cho em".
export const THU={so:3,ten:'Lá thư đầu tiên',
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

// Thư trên đường: tới một lần khi đi xong một chặng. ga: số thứ tự ga trong GA (app.js), dùng làm ảnh, con tem và cảnh nền
export const CHANG=[
 {id:'toa',ten:'Những ngọn đèn đầu tiên',hen:'Học xong toa đầu tiên',ga:0,chao:'Gửi bé Quỳnh, người vừa thắp đèn,',doan:[
  'Xong toa đầu tiên rồi nè! Anh đứng trên bờ thấy mấy ngọn hoa đăng sáng lên, vỗ tay muốn rát luôn.',
  'Toa đầu là toa khó nhất đó em. Phải mở tàu lên, ngồi xuống, rồi bắt đầu. Em làm xong phần khó nhất rồi.',
  'Mai em sẽ quên vài từ. Đừng hoảng nha, ai cũng vậy hết. Tàu tính sẵn rồi, từ nào sắp quên là nó chở quay lại cho em gặp.',
  '**Hôm nay vậy là giỏi lắm rồi.**'],
  tb:'Phộng với Mai đang giành nhau coi đứa nào thấy em học xong trước.'},
 {id:'chude',ten:'Trọn một chủ đề',hen:'Xong cả ba toa của một chủ đề',ga:0,chao:'Bé Quỳnh ơi,',doan:[
  'Vậy là trọn một chủ đề rồi đó. Ba toa, toa nào em cũng đi tới cuối.',
  'Giờ thử một trò này nha: nhắm mắt lại, nhớ thử ba từ trong chủ đề vừa rồi. Ra được từ nào thì từ đó là của em. Từ nào trốn mất thì kệ nó, mấy bữa nữa tàu bắt nó về.',
  'Cứ bốn chủ đề là sáng trọn một ga. Nghe thì xa, mà em vừa đi xong một phần tư đường tới ga sáng đèn rồi đó, thấy chưa?',
  '**Mỗi lần một chút, chút nào cũng tính.**'],
  tb:'Nhắm mắt nhớ từ thôi nha, đừng nhắm luôn tới sáng.'},
 {id:'ga0',ga:0,ten:'Cả khúc sông sáng đèn',chao:'Gửi em, người thắp sáng phố cổ,',doan:[
  'Hội An sáng đèn trọn ga rồi. Bốn chủ đề, mười hai toa, một mình em thắp hết.',
  {anh:1,chu:'Anh thích nhất lúc sông Hoài đầy hoa đăng, ngọn này nối ngọn kia. Nhìn vô đâu biết ngọn nào thắp bữa em siêng, ngọn nào thắp bữa em lười. Ngọn nào cũng sáng y như nhau.'},
  'Nên bữa nào em chỉ học được có chút xíu, đừng buồn nha. Nhìn từ xa, chút xíu đó vẫn là một ngọn đèn.',
  '**Em làm cả một khúc sông sáng lên đó, biết không?**'],
  duoiAnh:'khúc sông của em',tb:'Nhớ quay lại ga ngắm nha. Đèn em thắp, em phải ngắm cho đã.'},
 {id:'ga1',ga:1,ten:'Con rồng cũng phục em',chao:'Tin nóng gửi Diễm Quỳnh,',doan:[
  'Con rồng ở sông Hàn đòi phun lửa ăn mừng vì em đi xong ga Cầu Rồng. Anh cản không kịp.',
  {anh:1,chu:'Nó kể nó nằm đó canh em lâu rồi. Bữa em học nhanh, bữa em học chậm, chắc có bữa vừa học vừa ngáp, mà rồi toa nào cũng tới bến. Nó phục em lắm.'},
  'Rồng mà còn phục thì em cũng tin mình thêm một chút đi nha.',
  '**Bé nhà mình oai hơn rồng.**'],
  duoiAnh:'nó đang khoe em đó',tb:'Rồng ngoài đời chỉ phun lửa vào tối cuối tuần. Em thì khỏi cần lịch.'},
 {id:'ga2',ga:2,ten:'Nhìn xuống coi em đi xa cỡ nào',so:'tong',chao:'Gửi em, đang đứng trên cao,',doan:[
  'Đứng trên Sơn Trà nhìn xuống, cả thành phố gọn trong một cái nhìn. Con đường hồi nãy đi thấy dài ơi là dài, giờ nhỏ như sợi chỉ.',
  {anh:1,chu:'Học cũng vậy đó em. Lúc đang leo thì chỉ thấy mỏi chân. Lên tới đây, quay đầu lại, mới thấy mình đi được bao xa.'},
  'Tới lúc anh viết thư này, em thắp được **{so} ngọn đèn** rồi. Hồi mới lên tàu là số không đó.',
  'Ngồi nghỉ chút đi, hít một hơi cho đã, rồi nhìn xuống coi. **Đường đó em đi hết đó.**'],
  duoiAnh:'cao ghê chưa',tb:'Trên này có mấy bạn voọc chân nâu nhút nhát lắm. Em đọc từ mới nhỏ nhỏ tiếng thôi nha.'},
 {id:'ga3',ga:3,ten:'Hai bàn tay đỡ cây cầu',chao:'Gửi em, giữa mấy tầng mây,',doan:[
  'Ở Cầu Vàng có hai bàn tay đá to ơi là to, nâng cả cây cầu lên giữa mây. Anh nhìn mà ganh tị, vì anh cũng muốn làm y vậy cho em.',
  {anh:1,chu:'Anh không học giùm em được. Anh chỉ đứng ở dưới đỡ thôi. Bữa nào em chùng chân, cứ nhớ là ở dưới có người đang đỡ nha.'},
  'Còn mấy bước trên cầu là của em hết. Em tự đi từng bước, và em đi qua được rồi.',
  '**Anh tự hào về em lắm.**'],
  duoiAnh:'đỡ kỹ lắm nè',tb:'Tay anh nhỏ hơn hai bàn tay đó nhiều, mà nắm tay em thì vừa khít.'},
 {id:'ga4',ga:4,ten:'Mây tan rồi',chao:'Gửi em, vừa qua đèo,',doan:[
  'Qua đèo rồi! Đường đèo quanh co, có khúc mây phủ kín, tàu không thấy gì phía trước, chỉ biết chạy tới từng chút một.',
  {anh:1,chu:'Chắc em cũng có mấy khúc như vậy. Học mà không biết mình có khá lên không. Khúc đó mệt nhất, mà em vẫn đi qua.'},
  'Anh nói nhỏ nghe nè: người đi trong mây thì đâu thấy mình đang lên cao. Mây tan mới thấy.',
  '**Giờ mây tan rồi đó, nhìn biển đi em.**'],
  duoiAnh:'biển kìa em',tb:'Ngồi lâu rồi, đứng dậy vươn vai cái nha. Vươn thiệt đó, anh đợi.'},
 {id:'ga5',ga:5,ten:'Mời em đi cửa giữa',chao:'Kính gửi Diễm Quỳnh,',doan:[
  'Cửa Ngọ Môn hôm nay mở ra đón em.',
  {anh:1,chu:'Ngày xưa cửa chính giữa chỉ dành cho vua đi. Hôm nay người lái tàu quyết định mời em đi cửa giữa luôn, vì ai thắp sáng nguyên một ga thì xứng đáng.'},
  'Vô trong rồi thì đi chậm chậm, ngẩng mặt lên cao. Mấy từ tiếng Anh từng làm khó em, giờ đang đứng xếp hàng hai bên chào em đó.',
  '**Bệ hạ học giỏi quá trời.**'],
  duoiAnh:'cửa giữa nha',tb:'Bệ hạ nhớ uống nước.'},
 {id:'ga6',ga:6,ten:'Mười hai nhịp cầu',chao:'Gửi em, bên kia cầu,',doan:[
  'Cầu Trường Tiền sáu vài, mười hai nhịp. Ga này của em cũng đúng mười hai toa, mỗi toa một nhịp, em đi không sót nhịp nào.',
  {anh:1,chu:'Câu ca dao nói “em qua không kịp”. Anh đọc tới đó là lắc đầu, vì em của anh qua tới nơi rồi. Mà có chậm thì cũng có sao đâu, anh đứng ở đầu cầu bên này đợi.'},
  '**Em cứ đi nhịp của em, anh đi theo nhịp đó.**'],
  duoiAnh:'nhịp thứ mười hai',tb:'Đi sát lề nha, coi chừng xe đạp.'},
 {id:'ga7',ga:7,ten:'Tiếng chuông mừng em',chao:'Gửi em, trên đồi Hà Khê,',doan:[
  'Nghe tiếng chuông không em? Chuông này đánh mừng em đó.',
  {anh:1,chu:'Tháp Phước Duyên bảy tầng, người ta xây từng tầng một, chẳng ai đặt được cái nóc lên trước. Vốn từ của em cũng vậy, tầng nào ra tầng đó, nên giờ nó đứng vững lắm.'},
  'Hôm nay khỏi học thêm gì hết. Mở tàu lên nghe sông Hương một chút, rồi ngủ một giấc cho ngon.',
  '**Em bình yên là anh vui rồi.**'],
  duoiAnh:'bảy tầng, từng tầng một',tb:'Nếu em đang tính học thêm toa nữa thì đọc lại đoạn trên giùm anh.'},
 {id:'het',ga:7,ten:'Gửi người đi hết tám ga',hen:'Thắp sáng đủ tám ga',chao:'Gửi Diễm Quỳnh, hành khách duy nhất của anh,',doan:[
  'Tám ga sáng đèn hết rồi. Anh ngồi đếm lại hai lần cho chắc, đúng là tám.',
  'Từ Hội An ra tới Huế, em đi bằng từng nhúm năm từ một. Chắc có bữa vui, có bữa nản, có bữa chỉ muốn đóng máy đi ngủ. Vậy mà giờ em ngồi ở cuối đường rồi nè.',
  'Mai mốt ai hỏi em có kiên nhẫn không, em đưa tấm bản đồ tám ga này ra cho người ta coi.',
  'Tàu vẫn chạy tiếp nha. Còn từ mở rộng, còn đề thi, còn biển Vũng Tàu đang đợi. Nhưng hôm nay thì nghỉ, cười một cái cho anh vui.',
  '**Cảm ơn em đã ở lại trên tàu tới tận đây.**'],
  tb:'Vé khứ hồi miễn phí trọn đời. Người lái tàu ký rồi đó.'},
 {id:'chuoi7',ten:'Bảy ngày rồi đó',hen:'Học đủ chuỗi 7 ngày',ga:6,chao:'Bé Quỳnh siêng ơi,',doan:[
  'Chuỗi của em lên tới bảy ngày rồi! Anh khoanh bảy vòng trên tờ lịch, nhìn đẹp ghê.',
  'Thói quen là vậy đó. Mấy bữa đầu mình phải kéo nó, rồi tự nhiên một bữa nó kéo lại mình. Em đang đi tới đoạn đó rồi.',
  'Mai mốt có bữa lỡ nghỉ, chuỗi đứt thì cũng đừng tiếc nha. Chuỗi chỉ là con số thôi, mấy từ em nhớ được vẫn còn y nguyên trong đầu em.',
  '**Bảy ngày này là quà em tặng cho chính em.**'],
  tb:'Phộng đòi tính công vì ngày nào nó cũng ngồi coi em học.'},
 {id:'chuoi30',ten:'Ba mươi ngày',hen:'Học đủ chuỗi 30 ngày',ga:3,chao:'Gửi em, người giữ lời,',doan:[
  'Ba mươi ngày. Anh phải ngồi thẳng lưng lên viết lá này cho đàng hoàng.',
  'Trong ba mươi ngày có biết bao nhiêu chuyện: mệt, bận, mưa, buồn ngủ, phim hay. Vậy mà em vẫn chừa ra một góc nhỏ cho chuyến tàu này.',
  'Anh không biết điểm thi của em sẽ là bao nhiêu. Anh chỉ biết người giữ lời với mình được lâu như vậy thì đi đâu cũng tới.',
  '**Cho anh xin chữ ký nha, bé.**'],
  tb:'Ký ở đâu cũng được, trên tay anh cũng được.'},
 {id:'thi1',ten:'Lần đầu ngồi vào bàn thi',hen:'Làm xong bài thi thử đầu tiên',ga:5,chao:'Gửi thí sinh Diễm Quỳnh,',doan:[
  'Em dám ngồi xuống làm nguyên một bài thi thử. Riêng chuyện dám ngồi xuống đó là anh vỗ tay rồi.',
  'Con số em vừa thấy giống cái chấm “bạn đang ở đây” trên bản đồ. Có nó thì mình mới biết đi hướng nào. Nó chẳng nói gì về chuyện em giỏi hay dở đâu.',
  'Rửa mặt cho tỉnh, ăn cái gì ngon ngon. Rồi bữa nào rảnh, mình mở câu sai ra coi, mỗi lần vài câu thôi.',
  '**Điểm mấy thì anh cũng thương em.**'],
  tb:'Giám thị Mai báo cáo: thí sinh ngồi rất ngoan.'},
 {id:'len',ten:'Con số vừa nhích lên',so:'diem',ga:4,chao:'Quỳnh ơi Quỳnh ơi,',doan:[
  'Khoan khoan, để anh coi lại con số. **Cao hơn lần trước {so} điểm** kìa!',
  'Mấy bữa em học mà tưởng đâu không vô, hóa ra nó vô hết. Tại nó vô lặng lẽ quá nên em không nghe thấy thôi.',
  'Lần sau điểm có thể lên tiếp, có thể đứng, có khi tuột chút xíu, thi thử hay vậy lắm. Còn công em học thì nằm yên trong đầu em rồi, khỏi lo.',
  '**Hôm nay em được quyền khoe. Khoe anh trước nha.**'],
  tb:'Anh đang cười một mình trong toa lái, Phộng nhìn anh lạ lắm.'},
 {id:'nghin',ten:'Một ngàn ngọn đèn',hen:'Thắp ngọn đèn thứ 1.000',ga:0,chao:'Gửi em, chủ nhân của một ngàn ngọn đèn,',doan:[
  'Một ngàn từ. Một ngàn ngọn hoa đăng mà thả hết xuống sông Hoài, chắc cá cũng phải đeo kính râm.',
  'Ngọn đầu tiên em thắp còn run run, nhớ không? Giờ thì cả ngàn ngọn rồi, mà lần nào cũng là mấy từ một buổi vậy thôi, có phép màu gì đâu.',
  '**Phép màu là em đó.**'],
  tb:'Anh xin đứng ké bên bờ, ngắm đèn một ngọn, ngắm em một ngàn lần.'}];

// Thư hỏi thăm: tới lúc Quỳnh nghỉ lâu, học thưa dần, có từ cứ quên hoài, hay điểm thi thử chưa nhích. Mỗi nhóm lần lượt từng lá
export const NHAC={
 // nghỉ 3 đến 6 ngày
 vang:[
 {id:'vang1',ten:'Tàu vẫn đậu ở đây nè',ga:0,chao:'Em bé của anh ơi,',doan:[
  'Mấy bữa nay tàu vắng khách. Vắng có một người thôi, mà tàu này cũng chỉ có một khách, nên vắng hết trơn.',
  'Anh không hỏi vì sao đâu. Chắc em bận, hay mệt, hay đơn giản là chưa muốn học. Lý do nào cũng được hết.',
  'Đèn em thắp vẫn còn sáng đủ, chưa tắt ngọn nào. Em vô ngồi xuống là đi tiếp được liền, khỏi phải làm lại từ đầu.',
  '**Bữa nay năm từ thôi, xong là anh cho nghỉ.**'],
  tb:'Phộng với Mai lau ghế sẵn cho em rồi đó.'},
 {id:'vang2',ten:'Phộng với Mai méc anh',ga:6,chao:'Gửi chị Quỳnh của hai đứa nhỏ,',doan:[
  'Hai đứa méc anh là mấy hôm rồi chị Quỳnh chưa ghé. Phộng nói chắc chị bận. Mai nói chắc chị mệt. Cãi nhau một hồi rồi hai đứa nằm ngủ luôn trên ghế của em.',
  'Anh thì nghĩ em cần nghỉ, nên anh để yên. Nghỉ xong rồi thì ghé chơi, vuốt hai đứa vài cái, hay ngắm cảnh một chút cũng được.',
  'Còn nếu em muốn học lại mà ngại nhìn đống từ dồn, nghe anh nè: ôn vài từ thôi. Tàu xếp mấy từ dễ quên lên trước rồi, phần còn lại để mai.',
  '**Em quay lại lúc nào cũng đúng lúc hết.**'],
  tb:'Hai đứa chưa chịu xuống ghế. Em ngồi ké đỡ nha.'},
 {id:'vang3',ten:'Bắt đầu lại nhỏ xíu thôi',ga:4,chao:'Bé Quỳnh nè,',doan:[
  'Có một chuyện hay xảy ra lắm: nghỉ một bữa, thấy áy náy, áy náy quá nên khỏi mở tàu lên luôn. Nếu em đang vậy thì để anh gỡ giùm em cục áy náy nha. Gỡ rồi đó.',
  'Giờ còn lại mỗi chuyện dễ: học một từ. Một từ thôi, đọc to lên một lần. Lỡ trớn thì học thêm từ nữa.',
  'Em mở tàu lên là anh mừng rồi, mấy ngày kia anh khỏi đếm.',
  '**Vô đây ngồi cạnh cửa sổ nè bé.**'],
  tb:'Cục áy náy anh quăng xuống đèo rồi, đừng đi kiếm lại.'}],
 // nghỉ 7 đến 13 ngày
 xa:[
 {id:'xa1',ten:'Lâu ghê mới gặp em',ga:7,chao:'Gửi em, lâu ghê mới gặp,',doan:[
  'Thấy em mở tàu, anh mừng muốn kéo còi ba hồi. Mà sợ em giật mình nên thôi, kéo một hồi nho nhỏ.',
  'Chắc em sẽ thấy mình quên bớt. Quên là chuyện của trí nhớ, ai cũng vậy. Được cái từ nào từng thuộc rồi thì học lại nhanh hơn lần đầu nhiều. Em thử coi, nó về lẹ như mèo nghe tiếng mở bịch cá khô.',
  'Mấy bữa đầu đừng bắt mình học bù nha. Học bù mệt lắm, rồi lại muốn trốn. Mỗi bữa một toa, đều đều là ngon rồi.',
  '**Anh nhớ em, tàu cũng nhớ em.**'],
  tb:'Còi tàu nói nó chưa kéo đã, để dành bữa em xong ga.'},
 {id:'xa2',ten:'Cái ghế có tên em',ga:3,chao:'Gửi người ngồi ghế cạnh cửa sổ,',doan:[
  'Tàu có một cái ghế cạnh cửa sổ, anh dán tên em lên đó rồi. Mấy hôm nay ghế trống, anh cũng không cho ai ngồi ké, kể cả Phộng.',
  'Em đang có chuyện gì phải lo thì cứ lo xong đi. Việc học đợi được. Em thì phải ăn uống, ngủ nghỉ cho đàng hoàng trước đã.',
  'Bữa nào thấy nhẹ nhẹ trong người, em bấm vô Chuyến tàu 2 phút nha. Tám câu ngắn thôi, chơi cho vui tay.',
  '**Ghế đó là của em, lúc nào cũng vậy.**'],
  tb:'Phộng ngồi ké đúng một lần, anh thấy hết.'}],
 // nghỉ từ 14 ngày
 lau:[
 {id:'lau1',ten:'Mừng em lên tàu lại',ga:1,chao:'Em quay lại rồi!',doan:[
  'Khoan học đã, cho anh mừng cái.',
  'Nghỉ lâu rồi mà còn quay lại thì khó lắm đó. Nhiều người bỏ luôn ở khúc này. Em thì mở cửa bước vô, nên anh phục em.',
  'Mọi thứ em để lại còn nguyên: đèn còn, vé còn, hai đứa mèo mập lên chút thôi. Mình bắt đầu nhẹ nhàng ha, ôn vài từ cũ trước cho quen tay, rồi hẵng học từ mới.',
  '**Đi chậm, nghỉ lâu, rồi đi tiếp, vẫn tính là đang đi.**'],
  tb:'Mập lên chút là nói giảm nói tránh đó, em nhìn Phộng là biết.'},
 {id:'lau2',ten:'Lá thư không trách câu nào',ga:2,chao:'Bé thương ơi,',doan:[
  'Thư này anh hứa không trách câu nào, em cứ đọc tới cuối cho yên tâm.',
  'Học một thứ lâu dài thì ai cũng có lúc buông ra. Buông ra để thở, rồi cầm lại. Cái gì từng vô đầu em thì đều để lại dấu, giờ mình đi theo dấu đó mà về.',
  'Nếu hồi trước em thấy mỗi ngày học vậy là nhiều quá thì mình giảm xuống nha. Vô Cài đặt chọn 20 phút, hay mỗi bữa năm từ cũng được. Vừa sức thì mới đi xa.',
  '**Em chịu thử lại là anh vui cả ngày rồi.**'],
  tb:'Thấy chưa, không trách câu nào thiệt mà.'}],
 // học thưa hơn hẳn tuần trước
 cham:[
 {id:'cham1',ten:'Tuần này đi bộ cũng được',ga:4,chao:'Quỳnh ơi, em mệt hả?',doan:[
  'Dạo này em học thưa hơn tuần trước xíu. Anh nói ra là để hỏi thăm thôi, đừng nghĩ anh nhắc nợ nha.',
  'Có tuần mình chạy được, có tuần mình chỉ đi bộ. Tuần này đi bộ thì đi bộ. Thỉnh thoảng em ghé tàu một chút, cho mấy từ cũ khỏi quên đường về.',
  'Bữa nào lười, em mở mục Nghe từ rảnh tay, bỏ điện thoại xuống, nằm nghe thôi. Vậy cũng là học rồi.',
  '**Em quan trọng hơn bài học nhiều.**'],
  tb:'Đi bộ thì nhớ mang dép, đường ga nhiều sỏi.'},
 {id:'cham2',ten:'Đổi món cho đỡ ngán',ga:0,chao:'Kính mời quý khách Diễm Quỳnh,',doan:[
  'Ăn hoài một món thì ngon mấy cũng ngán, học cũng vậy. Anh đoán dạo này em ngán rồi, nên anh soạn thực đơn mới nè.',
  'Món nhẹ: truyện Ghế số 41, đọc một tập coi chuyện tới đâu. Món vui: mấy trò chơi với Phộng và Mai. Món ngủ ngon: thả hoa đăng buổi tối, nhớ lại mấy từ trong ngày rồi tắt máy.',
  'Em thèm món nào thì ăn món đó, ăn được nhiêu ăn. Bữa nào ngon miệng lại thì mình quay về cơm nhà, năm từ mới như cũ.',
  '**Bếp mở cửa cả ngày, chỉ phục vụ một mình em.**'],
  tb:'Thực đơn không có món “học bù”. Bếp trưởng gạch tên món đó rồi.'}],
 // học đều mà vẫn có nhiều từ quên tới quên lui
 quen:[
 {id:'quen1',ten:'Về mấy từ lì lợm',so:'li',ga:5,chao:'Gửi bé đang bực mình,',doan:[
  'Có **{so} từ** cứ học rồi quên, quên rồi học. Em mà bực tụi nó thì bực đúng rồi, tụi nó lì thiệt.',
  'Mà em để ý nha, mỗi lần quên rồi nhớ lại là từ đó bám vô đầu chắc hơn một chút. Nên mấy lần quên đó vẫn tính công hết, em không học uổng bữa nào.',
  'Từ nào lì quá thì mình đổi cách: đọc to câu ví dụ ba lần, hay tự đặt một câu thật nhảm có tên Phộng trong đó. Câu càng nhảm càng khó quên.',
  '**Từ lì cỡ nào cũng thua bé của anh.**'],
  tb:'Phộng cho mượn tên miễn phí, trả công bằng cá khô.'},
 {id:'quen2',ten:'Lúc học hoài không thấy khá',so:'tong',ga:2,chao:'Em nè, ngồi xuống đây,',doan:[
  'Anh biết cái cảm giác học đều đều mà nhìn lại thấy y như cũ. Nó chán thiệt, em có buồn cũng phải.',
  'Khúc này ai học ngoại ngữ cũng gặp. Giống hột giống nằm dưới đất vậy, nó đang lớn mà chưa ló lên thôi. Đào lên coi hoài thì nó cũng đâu lớn nhanh hơn, mình cứ tưới mỗi ngày chút xíu.',
  'Để anh làm chứng cho em: em đã thắp **{so} ngọn đèn**. Hồi chưa lên tàu, ở đây chưa có ngọn nào hết.',
  '**Em đang khá lên đó, chỉ là chưa kịp thấy thôi.**'],
  tb:'Hột giống của em có hai con mèo canh, khỏi sợ chim ăn.'}],
 // điểm thi thử đứng yên hay tuột
 diem:[
 {id:'diem1',ten:'Về con số hôm nay',ga:7,chao:'Lại đây anh ôm cái đã,',doan:[
  'Điểm lần này chưa nhích như em mong, đúng không?',
  'Điểm trên tàu chỉ là ước tính, lên xuống vài chục là chuyện thường. Một bài thi thử kể chuyện của một buổi, làm sao kể hết được những ngày em đã học.',
  'Bữa nay đừng làm đề nữa nha. Mai mình mở Sổ câu sai, gỡ đúng ba câu thôi, coi mình hay vấp chỗ nào. Gỡ được một chỗ vấp là lần sau nhẹ hơn một chút.',
  '**Điểm đứng yên, còn em thì vẫn đang đi.**'],
  tb:'Con số đó anh cất vô ngăn kéo rồi. Em ra ngắm sông đi.'},
 {id:'diem2',ten:'Càu nhàu cho đã đi em',ga:1,chao:'Gửi bé đang xụ mặt,',doan:[
  'Thi xong mà điểm cứ ỳ ra đó, ai mà không nản. Em muốn càu nhàu thì càu nhàu đi, anh nghe hết.',
  'Rồi, xong chưa? Giờ nghe anh bày nè. Làm thêm đề liền thì hay gặp lại đúng mấy lỗi cũ. Mình nghỉ làm đề vài bữa, luyện đúng phần đang yếu nhất, rồi hẵng thi lại.',
  'Em đâu cần giỏi hết bảy phần trong một tuần. Mỗi lần gỡ một chỗ thôi.',
  '**Từ từ rồi nó cũng phải nhúc nhích với em.**'],
  tb:'Càu nhàu bằng tiếng Anh thì tính là luyện nói nha.'},
 {id:'diem3',ten:'Thư ngắn cho người đang mệt',ga:6,chao:'Em bé ơi,',doan:[
  'Thư này ngắn thôi, vì chắc em đang mệt.',
  'Em vừa ngồi làm hết một bài thi, trong khi có biết bao nhiêu chuyện vui hơn để làm. Với anh, chuyện đó đáng khen hơn con số ở dòng kết quả.',
  'Đóng máy lại đi em. Ăn cái gì em thích, tắm cho mát, ngủ một giấc. Con số để anh canh, mai mình tính với nó sau.',
  '**Điểm mấy thì cũng là em bé của anh.**'],
  tb:'Hết thư rồi, đi ăn đi.'}]};

// Thư ôm: Quỳnh bấm "Hôm nay em hơi nản" trong hộp thư là có liền, mỗi lần một lá
export const NAN=[
 {id:'nan1',ten:'Ôm một cái trước đã',ga:0,chao:'Em bé của anh,',doan:[
  'Em bấm nút này là đang nản rồi. Vậy khoan nói chuyện học, ôm một cái trước đã.',
  'Thở ra một hơi thật dài. Thêm hơi nữa. Hai vai thả xuống. Rồi, giỏi.',
  'Người ta chỉ nản với chuyện mình có cố gắng thôi. Em cố gắng nhiều nên em mệt, vậy đó, đừng nghĩ là mình dở.',
  'Giờ em chọn đi: nghỉ luôn hôm nay, hoặc học đúng một từ rồi nghỉ. Chọn cái nào anh cũng gật.',
  '**Nghỉ cũng là một phần của chuyến đi.**'],
  tb:'Cái ôm này xài được nhiều lần, em cứ mở ra đọc lại.'},
 {id:'nan2',ten:'Chia cho anh một nửa',ga:0,chao:'Bé Quỳnh ơi, anh đây,',doan:[
  'Có những bữa nhìn chữ nào cũng thấy giống nhau, nghe câu nào cũng trôi tuột. Bữa đó là đầu em đầy rồi, cho nó nghỉ chút là được.',
  'Mình làm một chuyện thật dễ nha: ra ga Hội An, đeo tai nghe, ngồi nhìn thuyền trôi một phút. Khỏi học gì hết.',
  'Xong mà còn mệt thì nhắn anh một tiếng. Đừng ôm nản một mình, chia cho anh một nửa.',
  '**Một nửa thì nhẹ hơn nguyên một cục, anh tính rồi.**'],
  tb:'Nửa của anh thì anh chia tiếp cho Phộng với Mai.'},
 {id:'nan3',ten:'Em đưa nó coi con số này',so:'tong',ga:2,chao:'Gửi em, người hay quên mình giỏi,',doan:[
  'Anh mở sổ ra coi thì thấy em đã thắp **{so} ngọn đèn**. Ngọn nào cũng là một lần em ngồi xuống học, dù bữa đó vui hay không.',
  'Nên nếu trong đầu em đang có tiếng nói nhỏ nhỏ “chắc mình không làm được đâu”, em đưa nó coi con số này giùm anh.',
  'Rồi bảo nó ra ngoài chơi. Trong này để chỗ cho em với hai con mèo.',
  '**Em làm được rồi, và đang làm tiếp đó.**'],
  tb:'Tiếng nói nhỏ nhỏ đó mà còn lì thì kêu anh.'},
 {id:'nan4',ten:'Tàu này có một khách thôi',ga:4,chao:'Quỳnh nè,',doan:[
  'Có phải em mới thấy ai đó khoe điểm không? Người ta hay khoe khúc cuối thôi, mấy bữa ngồi gục mặt xuống bàn thì có ai chụp lại đâu.',
  'Trên tàu này không có bảng xếp hạng, tại có một khách à. Em hơn em tuần trước một chút là đủ. Tuần nào không hơn thì bằng, cũng được luôn.',
  'Tàu khác chạy nhanh thì kệ tàu khác. Tàu mình chạy chậm để em còn ngắm cảnh.',
  '**Đường của em đẹp mà, cứ đi thong thả.**'],
  tb:'Khách duy nhất nên khách hạng nhất. Khỏi thi cũng nhất.'},
 {id:'nan5',ten:'Thư của Phộng và Mai',ga:6,chao:'Gửi chị Quỳnh,',doan:[
  'Tụi em là Phộng với Mai đây. Anh bận lái tàu nên tụi em viết giùm. Chữ hơi xấu vì viết bằng chân.',
  'Nghe nói chị đang buồn. Phộng đòi cho chị một con cá khô. Mai nói chị đâu có ăn cá khô, để tụi em cho chị dựa lưng thì hơn. Cãi nhau xong tụi em quyết định cho cả hai.',
  'Tụi em ngủ gần hết ngày mà chưa bao giờ thấy có lỗi. Chị học tiếng Anh giỏi rồi, giờ chị học tụi em chỗ đó đi.',
  '**Chị Quỳnh dễ thương nhất tàu. Meo.**'],
  ky:['Đóng dấu chân,','Phộng và Mai'],tb:'Con cá khô Phộng lỡ ăn mất rồi. Chị dựa lưng đỡ nha.'},
 {id:'nan6',ten:'Để dành cho bữa trong lòng mưa',ga:5,chao:'Gửi em, bữa trong lòng em mưa,',doan:[
  'Lá này anh viết sẵn, để dành cho bữa nào ngoài trời nắng mà trong lòng em mưa.',
  'Em khỏi cần vui liền đâu. Buồn thì cứ buồn một chút, anh ngồi cạnh, không hối.',
  'Khi nào thấy đỡ đỡ, mình làm một chuyện nhỏ thôi: rót ly nước, mở cửa sổ, nhìn ra xa. Chuyện TOEIC để sau, nó đâu có chân mà chạy mất.',
  '**Mưa nào rồi cũng tạnh, còn anh thì vẫn ở đây.**'],
  tb:'Dù để sẵn trong toa, cây màu hồng là của em.'}];
