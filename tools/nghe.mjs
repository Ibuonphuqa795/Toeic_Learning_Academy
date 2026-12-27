// Nội dung phần Nghe. Tất cả câu hỏi do dự án tự soạn theo định dạng TOEIC.
// p1, p2: thứ tự đáp án cố định theo audio, a = vị trí đáp án đúng.
// p3, p4: đáp án đúng luôn viết đầu tiên, ứng dụng tự xáo khi hiển thị.
export const p1=[
{id:'p1-1',anh:'haivan',a:1,o:[
["Some passengers are boarding the train.","Vài hành khách đang lên tàu.","Tàu đang chạy, không thấy hành khách nào đứng cạnh tàu. Bẫy: có tàu trong ảnh nhưng hành động sai."],
["The train is traveling along the coast.","Đoàn tàu đang chạy dọc bờ biển.","Đúng: tàu đi trên đường ray sát biển."],
["The train is stopped at a station.","Đoàn tàu đang dừng ở ga.","Trong ảnh không có nhà ga hay sân ga."],
["Workers are repairing the tracks.","Công nhân đang sửa đường ray.","Không có người nào trong ảnh. Không thấy người thì loại mọi câu có người làm việc."]]},
{id:'p1-2',anh:'truongtien',a:0,o:[
["A bridge spans the river.","Một cây cầu bắc qua sông.","Đúng: span nghĩa là bắc qua, vắt qua. Từ rất hay gặp ở Part 1."],
["A bridge is being painted.","Cây cầu đang được sơn.","is being + V3 cần thấy người đang làm. Trong ảnh không có ai sơn cầu."],
["Cars are lined up at a traffic light.","Ô tô xếp hàng ở đèn giao thông.","Không có ô tô hay đèn giao thông."],
["People are swimming in the river.","Mọi người đang bơi trên sông.","Không có ai bơi. Bẫy: đúng là có sông."]]},
{id:'p1-3',anh:'thuyen',a:2,o:[
["The boats are being loaded with cargo.","Các con thuyền đang được chất hàng.","Không thấy ai chất hàng lên thuyền."],
["A boat is being pulled onto the shore.","Một chiếc thuyền đang được kéo lên bờ.","Thuyền đang ở giữa sông, không ở trên bờ."],
["Some boats are floating on the water.","Vài chiếc thuyền đang nổi trên mặt nước.","Đúng: chỉ tả đúng những gì nhìn thấy."],
["Passengers are getting off a boat.","Hành khách đang rời thuyền.","Không thấy ai bước xuống thuyền."]]},
{id:'p1-4',anh:'ngomon',a:3,o:[
["A roof is being replaced.","Một mái nhà đang được thay.","Không có thợ. is being replaced đòi hỏi hành động đang diễn ra."],
["The entrance is blocked by a vehicle.","Lối vào bị một chiếc xe chắn.","Không có xe nào."],
["Chairs have been set up outside.","Ghế đã được xếp ngoài trời.","Không thấy ghế."],
["Plants are growing in the water.","Cây đang mọc dưới nước.","Đúng: sen mọc trong hào nước trước cổng. Part 1 thích dùng từ chung như plants thay cho lotus."]]},
{id:'p1-5',anh:'bana',a:0,o:[
["The walkway curves through the air.","Lối đi uốn cong giữa không trung.","Đúng: curve là uốn cong, walkway là lối đi bộ."],
["The walkway is covered with snow.","Lối đi phủ đầy tuyết.","Màu trắng phía dưới là mây, không phải tuyết trên cầu."],
["A man is climbing a ladder.","Một người đàn ông đang leo thang.","Không có thang."],
["Cars are crossing a bridge.","Ô tô đang chạy qua cầu.","Đây là cầu đi bộ, không có ô tô."]]},
{id:'p1-6',anh:'thienmu',a:1,o:[
["A tower is under construction.","Một ngọn tháp đang được xây.","Tháp đã hoàn chỉnh, không có giàn giáo."],
["Some steps lead up to a tower.","Vài bậc thang dẫn lên một ngọn tháp.","Đúng: lead to / lead up to là dẫn tới. Cụm này xuất hiện thường xuyên."],
["People are sitting on the steps.","Mọi người đang ngồi trên bậc thang.","Có bậc thang nhưng không có ai ngồi."],
["The trees have lost all their leaves.","Cây cối đã rụng hết lá.","Cây trong ảnh vẫn xanh lá."]]},
{id:'p1-7',anh:'caurong',a:2,o:[
["A ship is passing under the bridge.","Một con tàu đang đi qua gầm cầu.","Không có tàu dưới gầm cầu."],
["The bridge is closed for repairs.","Cây cầu đóng để sửa chữa.","Không nhìn ảnh mà biết được. Loại câu phải suy đoán."],
["Buildings can be seen across the river.","Có thể thấy các tòa nhà bên kia sông.","Đúng: can be seen là cách tả an toàn, hay là đáp án đúng."],
["Fishermen are casting their nets.","Ngư dân đang thả lưới.","Không có ngư dân."]]},
{id:'p1-8',anh:'aodai',a:3,o:[
["They are taking off their hats.","Họ đang bỏ nón ra.","Họ đang đội nón. take off là hành động cởi ra."],
["They are shaking hands.","Họ đang bắt tay.","Hai người đi cạnh nhau, không bắt tay."],
["They are putting on long dresses.","Họ đang mặc áo dài vào.","put on là hành động đang mặc vào; wear mới là trạng thái đang mặc. Bẫy kinh điển của Part 1."],
["They are wearing hats.","Họ đang đội nón.","Đúng: wear tả trạng thái đang đội, đang mặc."]]}
];
export const p2=[
{id:'p2-1',q:["Where is the nearest train station?","Ga tàu gần nhất ở đâu?"],a:1,o:[["At nine thirty.","Lúc chín rưỡi.","Trả lời cho When, không phải Where."],["Just past the post office.","Ngay qua bưu điện.","Đúng: Where cần nơi chốn."],["No, I took the bus.","Không, tôi đi xe buýt.","Câu hỏi Wh- không bao giờ trả lời Yes/No."]]},
{id:'p2-2',q:["When will the shipment arrive?","Khi nào lô hàng đến?"],a:0,o:[["Sometime tomorrow afternoon.","Khoảng chiều mai.","Đúng: When cần thời gian."],["In the warehouse.","Trong nhà kho.","Trả lời cho Where."],["It was a long trip.","Đó là chuyến đi dài.","Bẫy nghĩa gần: ship, trip."]]},
{id:'p2-3',q:["Who is leading the training session?","Ai phụ trách buổi đào tạo?"],a:2,o:[["In conference room B.","Ở phòng họp B.","Trả lời cho Where."],["The train leaves at noon.","Tàu rời ga lúc trưa.","Bẫy âm: training và train."],["Ms. Park from human resources.","Cô Park ở phòng nhân sự.","Đúng: Who cần tên người."]]},
{id:'p2-4',q:["Why was the meeting postponed?","Sao cuộc họp bị hoãn?"],a:0,o:[["Because the director is out sick.","Vì giám đốc nghỉ ốm.","Đúng: nêu lý do."],["Until next Thursday.","Đến thứ Năm tuần sau.","Trả lời cho Until when."],["Yes, at the post office.","Vâng, ở bưu điện.","Bẫy âm postponed và post; Wh- không trả lời Yes."]]},
{id:'p2-5',q:["How long does the tour take?","Chuyến tham quan mất bao lâu?"],a:1,o:[["About ten kilometers.","Khoảng mười kilômét.","Trả lời cho How far."],["Just under two hours.","Chưa tới hai tiếng.","Đúng: How long hỏi thời lượng."],["Twenty dollars each.","Hai mươi đô mỗi người.","Trả lời cho How much."]]},
{id:'p2-6',q:["Would you like a window seat or an aisle seat?","Bạn muốn ghế cửa sổ hay ghế lối đi?"],a:2,o:[["Yes, I would.","Vâng, tôi muốn.","Câu hỏi chọn lựa A or B không trả lời Yes."],["Please close the window.","Làm ơn đóng cửa sổ.","Bẫy lặp từ window."],["Either one is fine.","Ghế nào cũng được.","Đúng: either là câu trả lời quen của câu hỏi chọn lựa."]]},
{id:'p2-7',q:["Can you help me move this cabinet?","Bạn giúp tôi dời cái tủ này được không?"],a:1,o:[["They moved to Hue.","Họ chuyển đến Huế rồi.","Bẫy lặp từ move."],["Sure, just give me a minute.","Được chứ, chờ tôi một phút.","Đúng: nhận lời giúp."],["In the top drawer.","Ở ngăn trên cùng.","Trả lời cho Where, bẫy liên tưởng cabinet và drawer."]]},
{id:'p2-8',q:["Hasn't the invoice been paid yet?","Hóa đơn vẫn chưa được thanh toán à?"],a:0,o:[["No, I'm still waiting for approval.","Chưa, tôi vẫn đang chờ duyệt.","Đúng: No nghĩa là chưa trả. Với câu hỏi phủ định, chỉ xét sự việc có hay không."],["He has a nice voice.","Anh ấy có giọng hay.","Bẫy âm: invoice và voice."],["Yes, on the second floor.","Vâng, ở tầng hai.","Vế sau không liên quan."]]},
{id:'p2-9',q:["The copier is out of paper again.","Máy photocopy lại hết giấy."],a:2,o:[["I read it in the paper.","Tôi đọc nó trên báo.","Bẫy lặp từ paper (giấy, báo)."],["Two cups of coffee, please.","Cho hai ly cà phê.","Bẫy âm: copier và coffee."],["I'll get some from the storage room.","Để tôi lấy thêm ở phòng kho.","Đúng: câu trần thuật nêu vấn đề, đáp án đưa ra cách giải quyết."]]},
{id:'p2-10',q:["Didn't you use to work at the airport?","Chẳng phải trước đây bạn làm ở sân bay sao?"],a:0,o:[["Yes, for almost five years.","Đúng rồi, gần năm năm.","Đúng: xác nhận và thêm chi tiết."],["My flight was delayed.","Chuyến bay của tôi bị trễ.","Bẫy liên tưởng airport và flight."],["You can use mine.","Bạn dùng của tôi cũng được.","Bẫy lặp từ use."]]},
{id:'p2-11',q:["What did you think of the presentation?","Bạn thấy bài thuyết trình thế nào?"],a:1,o:[["At the present time.","Vào lúc này.","Bẫy âm: presentation và present."],["It was very informative.","Nó cung cấp nhiều thông tin.","Đúng: What... think of hỏi ý kiến."],["I think I left it at home.","Tôi nghĩ tôi để quên ở nhà.","Bẫy lặp từ think."]]},
{id:'p2-12',q:["Which hotel are you staying at?","Bạn ở khách sạn nào?"],a:2,o:[["For three nights.","Ba đêm.","Trả lời cho How long."],["Yes, I'm staying late.","Vâng, tôi ở lại muộn.","Wh- không trả lời Yes; bẫy lặp staying."],["The one across from the station.","Cái đối diện nhà ga.","Đúng: The one là câu trả lời kinh điển của Which."]]},
{id:'p2-13',q:["Could I get a copy of the receipt?","Cho tôi xin bản sao hóa đơn được không?"],a:0,o:[["I'll e-mail it to you right now.","Tôi gửi email cho bạn ngay.","Đúng: đồng ý gián tiếp, không cần nói Yes."],["It's a family recipe.","Đó là công thức gia đình.","Bẫy âm: receipt và recipe."],["The coffee is over there.","Cà phê ở đằng kia.","Bẫy âm: copy và coffee."]]},
{id:'p2-14',q:["When does the pharmacy close?","Nhà thuốc đóng cửa lúc mấy giờ?"],a:1,o:[["It's quite close to here.","Nó khá gần đây.","Bẫy: close (đóng cửa) và close (gần)."],["There's a schedule on the door.","Có bảng giờ trên cửa.","Đúng: trả lời gián tiếp, chỉ chỗ tìm thông tin."],["Take it after meals.","Uống sau bữa ăn.","Bẫy liên tưởng pharmacy và thuốc."]]},
{id:'p2-15',q:["You've finished the budget report, haven't you?","Bạn làm xong báo cáo ngân sách rồi, đúng không?"],a:2,o:[["The finish line is over there.","Vạch đích ở đằng kia.","Bẫy lặp từ finish."],["It's within our budget.","Nó nằm trong ngân sách của ta.","Bẫy lặp từ budget."],["I just need to check the figures.","Tôi chỉ còn phải kiểm tra số liệu.","Đúng: nghĩa là gần xong. Câu hỏi đuôi trả lời theo sự thật."]]},
{id:'p2-16',q:["How do I register for the workshop?","Đăng ký hội thảo bằng cách nào?"],a:0,o:[["Just fill out this form.","Chỉ cần điền mẫu đơn này.","Đúng: How do I hỏi cách làm."],["The cash register is broken.","Máy tính tiền bị hỏng.","Bẫy lặp từ register."],["The shop opens at ten.","Cửa hàng mở lúc mười giờ.","Bẫy âm: workshop và shop."]]},
{id:'p2-17',q:["Why don't we take the train to Hue?","Hay là mình đi tàu ra Huế nhé?"],a:1,o:[["Because it was full.","Vì nó hết chỗ.","Why don't we là lời rủ, không phải hỏi lý do."],["That sounds like fun.","Nghe vui đấy.","Đúng: nhận lời rủ."],["It rained all day.","Trời mưa cả ngày.","Bẫy âm: train và rain."]]},
{id:'p2-18',q:["Is the new manager starting this week or next week?","Quản lý mới bắt đầu tuần này hay tuần sau?"],a:2,o:[["Yes, she's the manager.","Vâng, cô ấy là quản lý.","Câu hỏi chọn lựa không trả lời Yes."],["He was weak after the surgery.","Anh ấy yếu sau ca mổ.","Bẫy âm: week và weak."],["I haven't heard yet.","Tôi chưa nghe thông tin gì.","Đúng: các câu kiểu I don't know, I haven't heard thường là đáp án đúng."]]},
{id:'p2-19',q:["Where should I put these boxes?","Tôi nên đặt mấy thùng này ở đâu?"],a:0,o:[["Next to the elevator, please.","Cạnh thang máy nhé.","Đúng: nơi chốn."],["About fifteen of them.","Khoảng mười lăm thùng.","Trả lời cho How many."],["I'll put on a jacket.","Tôi sẽ mặc áo khoác.","Bẫy lặp từ put."]]},
{id:'p2-20',q:["Do you mind if I open the window?","Tôi mở cửa sổ bạn có phiền không?"],a:1,o:[["Yes, I made up my mind.","Vâng, tôi đã quyết định.","Bẫy lặp từ mind."],["Not at all. It's warm in here.","Không sao. Trong này nóng mà.","Đúng: với Do you mind, đồng ý là Not at all."],["It opens at eight.","Nó mở lúc tám giờ.","Bẫy lặp từ open."]]},
{id:'p2-21',q:["Who should I contact about the broken elevator?","Tôi nên liên hệ ai về thang máy hỏng?"],a:2,o:[["On the fifth floor.","Ở tầng năm.","Trả lời cho Where."],["I wear contact lenses.","Tôi đeo kính áp tròng.","Bẫy lặp từ contact."],["The maintenance office handles that.","Phòng bảo trì lo việc đó.","Đúng: Who có thể trả lời bằng tên phòng ban."]]},
{id:'p2-22',q:["Our flight has been delayed by two hours.","Chuyến bay của mình bị trễ hai tiếng."],a:0,o:[["Then let's get something to eat.","Vậy mình đi ăn gì đi.","Đúng: phản ứng hợp lý với tin vừa nghe."],["The light is too bright.","Đèn sáng quá.","Bẫy âm: flight và light."],["At gate twelve.","Ở cổng mười hai.","Không ai hỏi ở đâu."]]},
{id:'p2-23',q:["How often do you update the website?","Bạn cập nhật trang web bao lâu một lần?"],a:1,o:[["It's a great site.","Đó là trang web hay.","Không trả lời tần suất."],["At least twice a week.","Ít nhất hai lần một tuần.","Đúng: How often hỏi tần suất."],["By the end of the date.","Trước khi hết ngày.","Bẫy âm: update và date."]]},
{id:'p2-24',q:["Has anyone seen the signed contract?","Có ai thấy bản hợp đồng đã ký không?"],a:2,o:[["The sign is on the wall.","Biển báo ở trên tường.","Bẫy âm: signed và sign."],["We contacted them yesterday.","Hôm qua chúng tôi đã liên hệ họ.","Bẫy âm: contract và contact."],["I think Julia has it.","Tôi nghĩ Julia đang giữ.","Đúng: cho biết nơi tìm hợp đồng."]]}
];
const W='af_heart',M='am_michael',WU='bf_emma',MU='bm_george',W2='af_bella',M2='am_fenrir';
export const p3=[
{id:'p3-1',ten:'Đổi vé tàu',g:[W,M],l:[
["W","Hi, I have a ticket for the ten o'clock train to Hue, but my meeting is running late. Could I change it to a later train?","Chào anh, tôi có vé tàu mười giờ đi Huế nhưng cuộc họp của tôi kéo dài. Tôi đổi sang chuyến muộn hơn được không?"],
["M","Certainly. The next one leaves at two thirty this afternoon. There's a small fee of five dollars for the change.","Được chứ. Chuyến kế tiếp khởi hành lúc hai giờ rưỡi chiều nay. Phí đổi vé là năm đô."],
["W","That's fine. Can I still get a window seat? I've heard the view of the coast is beautiful.","Không sao. Tôi vẫn lấy ghế cửa sổ được chứ? Tôi nghe nói cảnh bờ biển rất đẹp."],
["M","Let me check. Yes, there's one left in car four. I just need to see your identification.","Để tôi xem. Còn một ghế ở toa bốn. Tôi chỉ cần xem giấy tờ tùy thân của chị."]],
q:[["What does the woman want to do?",["Take a later train","Cancel her trip","Buy a second ticket","Store her luggage"],"Nghe: Could I change it to a later train? Cô muốn đổi giờ, không hủy (cancel) và không mua thêm vé."],
["What does the man say about the change?",["It requires a fee","It must be done online","It is not possible","It will take two hours"],"Nghe: There's a small fee of five dollars. Fee xuất hiện nguyên vẹn trong đáp án. Two thirty là giờ tàu chạy, không phải hai tiếng chờ."],
["What will the woman most likely do next?",["Show some identification","Go to a meeting","Pay for a meal","Call a colleague"],"Câu cuối của người đàn ông: I just need to see your identification. Câu hỏi do next luôn nằm ở lượt thoại cuối."]]},
{id:'p3-2',ten:'Máy chiếu bị hỏng',g:[WU,MU],l:[
["M","Excuse me, Grace. The projector in the main conference room isn't working, and I have a presentation in thirty minutes.","Grace ơi, máy chiếu ở phòng họp chính không chạy, mà ba mươi phút nữa tôi phải thuyết trình."],
["W","Oh no. That one has been having problems all week. The technician is coming tomorrow.","Ôi không. Máy đó trục trặc cả tuần nay. Mai kỹ thuật viên mới tới."],
["M","Tomorrow is too late. The clients from Singapore are already on their way here.","Mai thì trễ quá. Khách từ Singapore đang trên đường tới rồi."],
["W","Why don't you use room 204 instead? It's a little smaller, but the equipment is brand-new. I'll put up a sign so that the clients can find it.","Hay anh dùng phòng 204 nhé? Phòng hơi nhỏ nhưng thiết bị mới tinh. Tôi sẽ dán bảng chỉ dẫn để khách tìm được."]],
q:[["What problem does the man mention?",["Some equipment is not working","A client canceled a visit","A room is too small","A report is missing"],"Nghe: The projector... isn't working. Đáp án thay projector bằng từ chung equipment. Phòng nhỏ là chi tiết của phòng 204, không phải vấn đề anh nêu."],
["What does the woman suggest?",["Using a different room","Waiting for the technician","Changing the meeting date","Borrowing a computer"],"Why don't you use room 204 instead? Why don't you là dấu hiệu của lời đề nghị."],
["What does the woman say she will do?",["Post a sign","Meet clients at the airport","Order new equipment","Print some handouts"],"I'll put up a sign = post a sign. Diễn đạt lại (paraphrase) là kiểu đáp án phổ biến nhất ở Part 3."]]},
{id:'p3-3',ten:'Căn hộ cho thuê',g:[W2,M],l:[
["M","Good morning. I'm calling about the two-bedroom apartment you advertised online. Is it still available?","Chào chị. Tôi gọi về căn hộ hai phòng ngủ chị đăng trên mạng. Căn đó còn không?"],
["W","Yes, it is. It's fully furnished, and it's only a five-minute walk from the beach.","Còn anh nhé. Căn hộ đầy đủ nội thất và chỉ cách biển năm phút đi bộ."],
["M","That sounds perfect. I'm starting a new job in Da Nang next month, so I'd like to move in by the first. Are utilities included in the rent?","Tuyệt quá. Tháng sau tôi bắt đầu việc mới ở Đà Nẵng nên muốn dọn vào chậm nhất là ngày mùng một. Tiền thuê gồm điện nước chưa chị?"],
["W","Water is, but you'd have to pay for electricity yourself. Would you like to see the place this weekend?","Có nước, còn điện anh tự trả. Cuối tuần này anh muốn đến xem không?"]],
q:[["Why is the man calling?",["To ask about an apartment","To report a repair","To apply for a job","To book a hotel room"],"I'm calling about the two-bedroom apartment. Mục đích cuộc gọi luôn ở câu đầu. New job chỉ là lý do anh chuyển nhà."],
["What does the woman say about the apartment?",["It is near the beach","It is newly built","It has a parking space","It is on the top floor"],"Only a five-minute walk from the beach = near the beach. Ba ý còn lại không được nhắc."],
["What would the man have to pay for separately?",["Electricity","Water","Furniture","Parking"],"You'd have to pay for electricity yourself. Water đã gồm trong tiền thuê, đây là bẫy đảo chi tiết."]]},
{id:'p3-4',ten:'Đặt tiệc cho công ty',g:[WU,M2],l:[
["W","Riverside Catering, this is Emma. How can I help you?","Riverside Catering xin nghe, tôi là Emma. Tôi giúp gì được cho anh?"],
["M","Hello. My company is holding a retirement party on the eighteenth, and we need lunch for about sixty people.","Chào chị. Công ty tôi tổ chức tiệc chia tay nghỉ hưu vào ngày mười tám, cần bữa trưa cho khoảng sáu mươi người."],
["W","We'd be happy to do that. Our most popular choice is the local buffet. Do any of your guests have special dietary needs?","Chúng tôi rất sẵn lòng. Lựa chọn được ưa chuộng nhất là buffet món địa phương. Có khách nào ăn kiêng đặc biệt không ạ?"],
["M","Yes, around ten of them are vegetarian. Also, our budget is limited, so could you send me an estimate first?","Có, khoảng mười người ăn chay. Ngân sách của chúng tôi cũng có hạn, chị gửi tôi báo giá trước được không?"],
["W","Of course. I'll e-mail it to you by the end of the day.","Dạ được. Cuối ngày hôm nay tôi sẽ gửi email cho anh."]],
q:[["What event is the man planning?",["A retirement party","A wedding","A product launch","A training session"],"My company is holding a retirement party. Từ khóa nói thẳng ở lượt thoại đầu của người đàn ông."],
["What does the man say about some guests?",["They do not eat meat","They will arrive late","They live far away","They are clients"],"Around ten of them are vegetarian = they do not eat meat. Paraphrase bằng định nghĩa."],
["What will the woman send?",["A price estimate","A sample menu","A map","A receipt"],"Could you send me an estimate first? I'll e-mail it. Receipt là hóa đơn sau khi trả tiền, chưa tới bước đó."]]},
{id:'p3-5',ten:'Giờ tàu khởi hành',g:[W,M,MU],bang:{ten:'Heritage Train Timetable',cot:['Train','Departs'],dong:[['HD1','7:45'],['HD3','14:25'],['HD5','16:10'],['HD7','18:30']]},l:[
["W","We've finally finished packing the samples. What time should we leave for Da Nang?","Cuối cùng cũng đóng gói xong hàng mẫu. Mấy giờ mình đi Đà Nẵng nhỉ?"],
["M","The trade fair opens tomorrow morning, but we have to set up our booth by six this evening.","Hội chợ mở sáng mai nhưng sáu giờ chiều nay mình phải dựng xong gian hàng."],
["W","Then the evening train is too late, and we've already missed the morning one.","Vậy chuyến tối thì trễ quá, còn chuyến sáng thì lỡ rồi."],
["M","Right. The trip takes almost three hours, so we need the one that leaves just before two thirty.","Đúng vậy. Đi mất gần ba tiếng, nên mình cần chuyến khởi hành ngay trước hai giờ rưỡi."],
["W","OK. I'll call a taxi to take us to the station.","Được. Tôi sẽ gọi taxi đưa mình ra ga."]],
q:[["What are the speakers preparing for?",["A trade fair","A job interview","A vacation","A store opening"],"The trade fair opens tomorrow morning. Samples và booth cũng gợi tới hội chợ."],
["Look at the timetable. Which train will the speakers take?",["HD3","HD1","HD5","HD7"],"Just before two thirty là 14:25, tức HD3. Câu hỏi có bảng: nghe thời gian, dò ra tên tàu, không chờ nghe tên tàu."],
["What does the woman offer to do?",["Arrange transportation","Carry the samples","Buy some food","Contact a client"],"I'll call a taxi = arrange transportation."]]},
{id:'p3-6',ten:'Đánh giá nhân viên mới',g:[WU,M],l:[
["M","Do you have a minute, Helen? I'd like your opinion on the two candidates we interviewed yesterday.","Helen rảnh một phút không? Tôi muốn hỏi ý chị về hai ứng viên mình phỏng vấn hôm qua."],
["W","Sure. I thought both were qualified, but Mr. Tran has more experience with accounting software.","Được chứ. Tôi thấy cả hai đều đủ trình độ, nhưng anh Trần có nhiều kinh nghiệm với phần mềm kế toán hơn."],
["M","I agree. The only problem is that he can't start until March.","Tôi đồng ý. Vấn đề duy nhất là đến tháng Ba anh ấy mới bắt đầu được."],
["W","I think he's worth waiting for. We could ask Lisa to cover his duties until then.","Tôi nghĩ chờ anh ấy cũng đáng. Mình có thể nhờ Lisa làm thay tới lúc đó."],
["M","Good idea. I'll contact his references this afternoon.","Ý hay đấy. Chiều nay tôi sẽ liên hệ người giới thiệu của anh ấy."]],
q:[["What are the speakers mainly discussing?",["Hiring a new employee","Buying some software","Planning a vacation schedule","Training accountants"],"Candidates we interviewed nghĩa là đang tuyển người. Software chỉ là một chi tiết, bẫy cho người nghe rời rạc từng từ."],
["What is the problem with Mr. Tran?",["He is not available immediately","He has little experience","He asked for a high salary","He lives in another country"],"He can't start until March = not available immediately. Ông có nhiều kinh nghiệm hơn, nên đáp án thứ hai trái với bài."],
["What will the man do this afternoon?",["Check some references","Interview another candidate","Talk to Lisa","Prepare a contract"],"I'll contact his references this afternoon. Lisa do người phụ nữ gợi ý, không phải việc anh nói sẽ làm chiều nay."]]}
];
export const p4=[
{id:'p4-1',ten:'Thông báo trên tàu',g:[W],l:[
["W","Good morning, passengers, and welcome aboard the heritage train from Da Nang to Hue.","Chào buổi sáng quý khách, chào mừng quý khách lên chuyến tàu di sản từ Đà Nẵng đi Huế."],
["W","Our journey today will take about three hours. In approximately forty minutes, we will begin climbing the Hai Van Pass, so please have your cameras ready.","Hành trình hôm nay kéo dài khoảng ba tiếng. Khoảng bốn mươi phút nữa tàu sẽ bắt đầu leo đèo Hải Vân, quý khách hãy chuẩn bị máy ảnh."],
["W","For the best view, we recommend sitting on the right side of the train.","Để ngắm cảnh đẹp nhất, quý khách nên ngồi bên phải tàu."],
["W","Local snacks and drinks are being served in car three. For your safety, please do not lean out of the windows. Thank you, and enjoy the ride.","Đồ ăn nhẹ và thức uống địa phương được phục vụ ở toa ba. Để an toàn, xin đừng nhoài người ra cửa sổ. Xin cảm ơn, chúc quý khách đi tàu vui vẻ."]],
q:[["Where is the announcement being made?",["On a train","At an airport","On a boat","At a museum"],"Welcome aboard the heritage train. Aboard dùng được cho cả tàu, thuyền và máy bay nên phải nghe tiếp train."],
["What does the speaker recommend?",["Sitting on a certain side","Buying a map","Arriving early","Turning off phones"],"We recommend sitting on the right side = sitting on a certain side."],
["What can listeners do in car three?",["Get something to eat","Take a photo with staff","Store their bags","Watch a film"],"Snacks and drinks are being served in car three = get something to eat."]]},
{id:'p4-2',ten:'Tin nhắn thoại phòng khám',g:[WU],l:[
["W","Hello, this is a message for Mr. David Lam. I'm calling from Han River Dental Clinic.","Xin chào, đây là tin nhắn gửi ông David Lam. Tôi gọi từ phòng khám nha khoa Han River."],
["W","You have an appointment with Dr. Vo this Thursday at three p.m. Unfortunately, Dr. Vo will be attending a conference that day, so we need to reschedule.","Ông có hẹn với bác sĩ Võ vào ba giờ chiều thứ Năm này. Rất tiếc hôm đó bác sĩ Võ dự hội nghị nên chúng tôi cần đổi lịch."],
["W","We have openings on Friday morning and all day Monday. Please call us back at 555-0142 to let us know what works for you.","Chúng tôi còn chỗ vào sáng thứ Sáu và cả ngày thứ Hai. Xin ông gọi lại số 555-0142 để cho biết giờ phù hợp."],
["W","We apologize for the inconvenience, and as a thank-you, your next cleaning will be free of charge.","Chúng tôi xin lỗi vì sự bất tiện, và để cảm ơn, lần lấy cao răng tới của ông sẽ được miễn phí."]],
q:[["Why is the speaker calling?",["To change an appointment","To confirm a payment","To offer a job","To announce a new location"],"We need to reschedule = change an appointment. Tin nhắn thoại: mục đích thường nằm sau từ unfortunately."],
["Why is Dr. Vo unavailable on Thursday?",["He will be at a conference","He is on vacation","He is sick","He is moving offices"],"Dr. Vo will be attending a conference that day."],
["What is Mr. Lam offered?",["A free service","A discount on medicine","A parking pass","An evening visit"],"Your next cleaning will be free of charge = a free service. Discount là giảm giá, không phải miễn phí."]]},
{id:'p4-3',ten:'Tin giao thông',g:[M],l:[
["M","Good evening. This is your six o'clock traffic report on Radio Central.","Chào buổi tối. Đây là bản tin giao thông sáu giờ của Radio Central."],
["M","The Dragon Bridge will be closed to vehicles from eight forty-five tonight because of the weekend fire show. Drivers heading to the beach should use the Han River Bridge instead.","Cầu Rồng sẽ cấm xe từ tám giờ bốn mươi lăm tối nay do chương trình phun lửa cuối tuần. Tài xế đi ra biển nên đi cầu Sông Hàn."],
["M","Expect heavy traffic along Bach Dang Street until about ten.","Đường Bạch Đằng sẽ đông xe cho tới khoảng mười giờ."],
["M","If you are planning to watch the show, we suggest leaving your car at home and taking a bus. Stay tuned for the weather, coming up after this short break.","Nếu quý vị định xem biểu diễn, chúng tôi khuyên nên để xe ở nhà và đi xe buýt. Mời quý vị đón nghe thời tiết sau ít phút quảng cáo."]],
q:[["Why will the bridge be closed?",["A show will take place","It needs repairs","There was an accident","The weather is bad"],"Because of the weekend fire show. Weather chỉ là tiết mục phát sau đó."],
["What are drivers going to the beach advised to do?",["Take a different bridge","Leave after ten o'clock","Drive slowly","Park on Bach Dang Street"],"Should use the Han River Bridge instead = take a different bridge. Ten là giờ hết kẹt xe, không phải lời khuyên."],
["What will listeners hear next?",["An advertisement","A traffic update","A song","An interview"],"Weather, coming up after this short break: nghỉ quảng cáo (break) trước, rồi mới tới thời tiết. Tin giao thông thì vừa đọc xong."]]},
{id:'p4-4',ten:'Hướng dẫn viên ở Đại Nội',g:[MU],l:[
["M","Welcome, everyone, to the Imperial City of Hue. My name is Minh, and I'll be your guide this morning.","Chào mừng mọi người đến Đại Nội Huế. Tôi là Minh, hướng dẫn viên sáng nay của quý vị."],
["M","We're standing in front of the Noon Gate, which was built in 1833. Look up at the pavilion: it is supported by one hundred wooden columns.","Chúng ta đang đứng trước cổng Ngọ Môn, xây năm 1833. Hãy nhìn lên lầu: nó được đỡ bởi một trăm cây cột gỗ."],
["M","Long ago, only the king could walk through the center entrance.","Ngày xưa, chỉ nhà vua mới được đi qua cửa giữa."],
["M","We'll spend about ninety minutes inside. Photographs are allowed in the gardens, but not in the throne hall. Before we go in, please make sure you have your ticket and some water, because it's going to be hot today.","Chúng ta sẽ tham quan bên trong khoảng chín mươi phút. Được chụp ảnh trong vườn, nhưng không được chụp trong điện đặt ngai vàng. Trước khi vào, xin kiểm tra vé và mang theo nước vì hôm nay trời sẽ nóng."]],
q:[["Who most likely is the speaker?",["A tour guide","A history teacher","A security guard","A photographer"],"I'll be your guide this morning."],
["What does the speaker say about the center entrance?",["It was used only by the king","It is under repair","It was built last","It is the largest in the country"],"Only the king could walk through the center entrance. Các ý khác không được nhắc tới."],
["What are listeners reminded to bring?",["Water","A camera","An umbrella","A map"],"Please make sure you have your ticket and some water. Camera có liên quan tới photographs nhưng không phải lời nhắc mang theo."]]},
{id:'p4-5',ten:'Thông báo nội bộ',g:[W2],bang:{ten:'Workshop Rooms',cot:['Room','Topic'],dong:[['101','Customer service'],['102','Sales skills'],['201','Online marketing'],['202','Time management']]},l:[
["W","Thank you all for coming to our annual training day. Before we begin, I have two quick announcements.","Cảm ơn mọi người đã tới ngày đào tạo thường niên. Trước khi bắt đầu, tôi có hai thông báo ngắn."],
["W","First, there is a change to the schedule on your handout. The air conditioner in room 201 is not working, so that workshop will be held in the main hall instead.","Thứ nhất, lịch trong tờ phát tay có thay đổi. Máy lạnh phòng 201 bị hỏng nên buổi học ở đó sẽ chuyển sang sảnh chính."],
["W","Second, lunch will be served on the rooftop at noon. Please wear your name badge, because you will need it to get your meal.","Thứ hai, bữa trưa phục vụ trên sân thượng lúc mười hai giờ. Xin đeo bảng tên vì cần nó để nhận suất ăn."],
["W","At the end of the day, don't forget to fill out the feedback form. Everyone who does will be entered in a drawing for a free weekend at a beach resort.","Cuối ngày, đừng quên điền phiếu góp ý. Ai điền sẽ được tham gia bốc thăm trúng kỳ nghỉ cuối tuần miễn phí ở khu nghỉ dưỡng biển."]],
q:[["Look at the table. Which workshop has been moved?",["Online marketing","Customer service","Sales skills","Time management"],"Nghe số phòng 201, dò bảng ra Online marketing."],
["What do listeners need in order to get lunch?",["A name badge","A coupon","A handout","A signature"],"Please wear your name badge, because you will need it to get your meal."],
["What can listeners win?",["A short vacation","A new phone","Some cash","A free course"],"A free weekend at a beach resort = a short vacation."]]},
{id:'p4-6',ten:'Quảng cáo cửa hàng',g:[MU],l:[
["M","Are you tired of carrying heavy luggage on every trip? Then visit Marble Mountain Travel Goods.","Bạn mệt vì phải kéo hành lý nặng trong mỗi chuyến đi? Hãy đến Marble Mountain Travel Goods."],
["M","Our new Cloud suitcase weighs less than two kilograms, but it is strong enough to last for years. In fact, every Cloud suitcase comes with a ten-year warranty.","Vali Cloud mới của chúng tôi nặng chưa tới hai ký nhưng đủ bền để dùng nhiều năm. Mỗi chiếc vali Cloud đều được bảo hành mười năm."],
["M","This week only, buy one suitcase and get a second one at half price.","Chỉ trong tuần này, mua một vali, chiếc thứ hai giảm một nửa giá."],
["M","Can't come to the store? Order through our website, and we'll deliver it to your door for free. Marble Mountain Travel Goods: travel light, travel far.","Không tới cửa hàng được? Hãy đặt qua trang web, chúng tôi giao tận nhà miễn phí. Marble Mountain Travel Goods: đi nhẹ, đi xa."]],
q:[["What is being advertised?",["Luggage","A travel agency","A hiking tour","Sports clothing"],"Suitcase là một loại luggage. Travel goods dễ làm nghĩ tới travel agency, nhưng cửa hàng bán vali."],
["What is emphasized about the product?",["It is light and durable","It is made locally","It comes in many colors","It has a digital lock"],"Weighs less than two kilograms (light) và strong enough to last for years (durable)."],
["What is offered this week?",["A discount on a second item","Free gift wrapping","A longer warranty","A trip to the beach"],"Buy one and get a second one at half price. Bảo hành mười năm là ưu đãi thường xuyên, không riêng tuần này."]]}
];
export const huongdan={p1:'Look at the picture and listen to the four statements.'};
