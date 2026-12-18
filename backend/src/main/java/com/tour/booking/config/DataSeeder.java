package com.tour.booking.config;

import com.tour.booking.document.*;
import com.tour.booking.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final TourRepository tourRepository;
    private final DestinationRepository destinationRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final ReviewRepository reviewRepository;
    private final TourScheduleRepository tourScheduleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedTours();
        seedDestinations();
        seedCategories();
        seedUsers();
        seedBookings();
        seedPayments();
        seedReviews();
        seedSchedules();
    }

    private void seedTours() {
        if (tourRepository.count() > 0) return;
        tourRepository.saveAll(List.of(
                Tour.builder()
                        .id("VT-HL05").scene("halong")
                        .title("Du thuyền Hạ Long 5 sao – Khám phá Hang Sửng Sốt & Đảo Ti Tốp")
                        .shortTitle("Du thuyền Hạ Long 5 sao 3N2Đ")
                        .location("Hạ Long, Quảng Ninh").destKey("Hạ Long").category("Biển đảo")
                        .duration("3 ngày 2 đêm").transport("Limousine & Du thuyền")
                        .departure("18/12/2026").endDate("20/12/2026")
                        .rating(4.9).reviews(128).priceAdult(4890000).priceChild(3420000)
                        .policy("deposit30").policyLabel("Đặt cọc 30%").depositPercent(30).dueDays(5)
                        .featured(true).status("Đang hiển thị")
                        .intro("Hành trình nghỉ dưỡng thượng lưu giữa di sản thiên nhiên thế giới Vịnh Hạ Long trên du thuyền 5 sao tiêu chuẩn quốc tế.")
                        .itinerary(List.of(
                                new Tour.ItineraryDay("Ngày 1", "Hà Nội – Vịnh Hạ Long – Hang Sửng Sốt", "Xe Limousine đón tại điểm hẹn, lên du thuyền 5 sao, dùng bữa trưa hải sản và tham quan Hang Sửng Sốt."),
                                new Tour.ItineraryDay("Ngày 2", "Đảo Ti Tốp – Làng ngọc trai – Tiệc hoàng hôn", "Tắm biển, leo đỉnh Ti Tốp ngắm toàn cảnh vịnh, lớp học nấu ăn và tiệc hoàng hôn."),
                                new Tour.ItineraryDay("Ngày 3", "Hang Trinh Nữ – Trở về Hà Nội", "Chèo kayak buổi sáng quanh Hang Trinh Nữ trước khi cập bến Tuần Châu.")
                        ))
                        .included(List.of("Xe Limousine đưa đón khứ hồi Hà Nội – Hạ Long", "2 đêm phòng Suite du thuyền 5 sao", "Các bữa ăn theo lịch trình", "Vé tham quan & kayak"))
                        .excluded(List.of("Đồ uống gọi thêm tại bar & spa", "Thuế VAT và chi phí cá nhân"))
                        .build(),
                Tour.builder()
                        .id("VT-DN04").scene("danang")
                        .title("Hành trình Di sản Miền Trung: Bà Nà Hills & Phố cổ Hội An")
                        .shortTitle("Bà Nà Hills & Phố cổ Hội An 4N3Đ")
                        .location("Đà Nẵng – Hội An – Huế").destKey("Đà Nẵng – Hội An").category("Văn hóa – Di sản")
                        .duration("4 ngày 3 đêm").transport("Máy bay & Xe du lịch đời mới")
                        .departure("20/12/2026").endDate("23/12/2026")
                        .rating(4.8).reviews(96).priceAdult(5650000).priceChild(3950000)
                        .policy("deposit30").policyLabel("Đặt cọc 30%").depositPercent(30).dueDays(5)
                        .featured(true).status("Đang hiển thị")
                        .intro("Kết nối cung đường di sản miền Trung: check-in Cầu Vàng Bà Nà Hills, dạo phố đèn lồng Hội An và khám phá Đại Nội Huế.")
                        .itinerary(List.of(
                                new Tour.ItineraryDay("Ngày 1", "Đà Nẵng – Bán đảo Sơn Trà – Biển Mỹ Khê", "Viếng Chùa Linh Ứng và tự do tắm biển Mỹ Khê."),
                                new Tour.ItineraryDay("Ngày 2", "Bà Nà Hills – Cầu Vàng – Phố cổ Hội An", "Cáp treo Bà Nà Hills và thả hoa đăng sông Hoài."),
                                new Tour.ItineraryDay("Ngày 3", "Đèo Hải Vân – Cố đô Huế – Đại Nội", "Tham quan Hoàng Thành Huế và Chùa Thiên Mụ."),
                                new Tour.ItineraryDay("Ngày 4", "Lăng Khải Định – Tiễn sân bay", "Mua sắm đặc sản trước khi ra sân bay.")
                        ))
                        .included(List.of("Khách sạn 4 sao trung tâm", "Vé cáp treo Bà Nà Hills & tham quan", "Xe đưa đón & HDV"))
                        .excluded(List.of("Vé máy bay khứ hồi", "Chi phí cá nhân & VAT"))
                        .build(),
                Tour.builder()
                        .id("VT-NT03").scene("nhatrang")
                        .title("Khám phá Vịnh Nha Trang – Lặn ngắm san hô Hòn Mun")
                        .shortTitle("Vịnh Nha Trang – Hòn Mun 3N2Đ")
                        .location("Nha Trang, Khánh Hòa").destKey("Nha Trang").category("Biển đảo")
                        .duration("3 ngày 2 đêm").transport("Cano cao tốc & Xe du lịch")
                        .departure("22/12/2026").endDate("24/12/2026")
                        .rating(4.9).reviews(84).priceAdult(3790000).priceChild(2650000)
                        .policy("full100").policyLabel("Thanh toán 100%").depositPercent(100).dueDays(0)
                        .featured(true).status("Đang hiển thị")
                        .intro("Trải nghiệm vịnh biển đẹp bậc nhất Việt Nam với hoạt động lặn ngắm san hô Hòn Mun và tắm bùn khoáng.")
                        .itinerary(List.of(
                                new Tour.ItineraryDay("Ngày 1", "Nha Trang – Tháp Bà Ponagar – Tắm bùn", "Tham quan di tích Chăm Pa và thư giãn suối khoáng."),
                                new Tour.ItineraryDay("Ngày 2", "Tour 3 đảo: Hòn Mun – Làng Chài – Bãi Tranh", "Đi cano cao tốc, lặn ngắm san hô và tiệc nổi trên biển."),
                                new Tour.ItineraryDay("Ngày 3", "Chợ Đầm – Tiễn đoàn", "Mua sắm đặc sản trước khi kết thúc hành trình.")
                        ))
                        .included(List.of("Khách sạn 4 sao gần biển", "Cano cao tốc & dụng cụ lặn", "Ăn uống theo chương trình"))
                        .excluded(List.of("Trò chơi dù bay, mô tô nước", "Chi phí cá nhân"))
                        .build(),
                Tour.builder()
                        .id("VT-PQ08").scene("phuquoc")
                        .title("Phú Quốc Đảo Ngọc – Cáp treo Hòn Thơm & Sunset Town")
                        .shortTitle("Phú Quốc – Hòn Thơm 4N3Đ")
                        .location("Phú Quốc, Kiên Giang").destKey("Phú Quốc").category("Biển đảo")
                        .duration("4 ngày 3 đêm").transport("Cano 4 đảo & Cáp treo 3 dây")
                        .departure("24/12/2026").endDate("27/12/2026")
                        .rating(4.9).reviews(112).priceAdult(6290000).priceChild(4400000)
                        .policy("deposit50").policyLabel("Đặt cọc 50%").depositPercent(50).dueDays(5)
                        .featured(false).status("Đang hiển thị")
                        .intro("Tận hưởng Đảo Ngọc với cáp treo vượt biển tới Hòn Thơm, tour 4 đảo Nam Phú Quốc và hoàng hôn Sunset Town.")
                        .itinerary(List.of(
                                new Tour.ItineraryDay("Ngày 1", "Grand World – Thành phố không ngủ", "Nhận phòng resort và xem show Tinh Hoa Việt Nam."),
                                new Tour.ItineraryDay("Ngày 2", "Cano 4 đảo – Cáp treo Hòn Thơm", "Khám phá Hòn Mây Rút, Hòn Gầm Ghì và Aquatopia."),
                                new Tour.ItineraryDay("Ngày 3", "Sunset Town – Cầu Hôn – Chợ đêm", "Ngắm hoàng hôn trên Cầu Hôn và thưởng thức hải sản."),
                                new Tour.ItineraryDay("Ngày 4", "Làng nghề – Tiễn sân bay", "Tham quan nhà thùng nước mắm, vườn tiêu.")
                        ))
                        .included(List.of("Resort 4 sao có hồ bơi", "Vé cáp treo Hòn Thơm", "Cano 4 đảo & ăn trưa"))
                        .excluded(List.of("Vé máy bay", "Chi phí tự túc"))
                        .build(),
                Tour.builder()
                        .id("VT-DL02").scene("dalat")
                        .title("Đà Lạt – Thung Lũng Hoa, Săn Mây & Cà Phê Rừng Thông")
                        .shortTitle("Đà Lạt – Săn mây 3N2Đ")
                        .location("Đà Lạt, Lâm Đồng").destKey("Đà Lạt").category("Núi & Cao nguyên")
                        .duration("3 ngày 2 đêm").transport("Xe giường nằm cao cấp / Limousine")
                        .departure("26/12/2026").endDate("28/12/2026")
                        .rating(4.8).reviews(73).priceAdult(3200000).priceChild(2240000)
                        .policy("deposit30").policyLabel("Đặt cọc 30%").depositPercent(30).dueDays(3)
                        .featured(false).status("Đang hiển thị")
                        .intro("Săn biển mây Cầu Đất lúc bình minh, check-in đồi thông và thưởng thức ẩm thực cao nguyên.")
                        .itinerary(List.of(
                                new Tour.ItineraryDay("Ngày 1", "Quảng trường Lâm Viên – Hồ Xuân Hương", "Nhận phòng trung tâm và dạo chợ đêm."),
                                new Tour.ItineraryDay("Ngày 2", "Săn mây Cầu Đất – Đồi chè", "Đón bình minh giữa biển mây và thưởng thức cà phê rừng thông."),
                                new Tour.ItineraryDay("Ngày 3", "Thiền viện Trúc Lâm – Thác Datanla", "Trải nghiệm máng trượt xuyên rừng.")
                        ))
                        .included(List.of("Khách sạn trung tâm Đà Lạt", "Xe tham quan & vé vào cổng", "HDV địa phương"))
                        .excluded(List.of("Đồ uống tại quán cà phê", "Chi phí cá nhân"))
                        .build(),
                Tour.builder()
                        .id("VT-SP01").scene("sapa")
                        .title("Sapa – Chinh phục Đỉnh Fansipan & Bản Cát Cát mờ sương")
                        .shortTitle("Sapa – Đỉnh Fansipan 3N2Đ")
                        .location("Sapa, Lào Cai").destKey("Sapa").category("Núi & Cao nguyên")
                        .duration("3 ngày 2 đêm").transport("Cabin VIP Hà Nội – Sapa")
                        .departure("28/12/2026").endDate("30/12/2026")
                        .rating(4.9).reviews(91).priceAdult(3450000).priceChild(2415000)
                        .policy("deposit30").policyLabel("Đặt cọc 30%").depositPercent(30).dueDays(5)
                        .featured(false).status("Đang ẩn")
                        .intro("Chinh phục Nóc nhà Đông Dương Fansipan 3.143m và khám phá Bản Cát Cát mờ sương.")
                        .itinerary(List.of(
                                new Tour.ItineraryDay("Ngày 1", "Hà Nội – Sapa – Bản Cát Cát", "Tham quan bản Cát Cát và thác Tiên Sa."),
                                new Tour.ItineraryDay("Ngày 2", "Đỉnh Fansipan – Moana Sapa", "Tàu hỏa Mường Hoa và cáp treo Fansipan."),
                                new Tour.ItineraryDay("Ngày 3", "Núi Hàm Rồng – Hà Nội", "Ngắm toàn cảnh thị trấn Sapa từ Cổng Trời.")
                        ))
                        .included(List.of("Xe cabin đôi khứ hồi", "Khách sạn 4 sao view thung lũng", "Vé Bản Cát Cát"))
                        .excluded(List.of("Vé cáp treo Fansipan", "Chi phí cá nhân"))
                        .build()
        ));
    }

    private void seedDestinations() {
        if (destinationRepository.count() > 0) return;
        destinationRepository.saveAll(List.of(
                Destination.builder().id("dest-halong").name("Vịnh Hạ Long").province("Quảng Ninh").region("Miền Bắc").tours(24).fromPrice(3290000).scene("halong").status("Hiển thị").desc("Di sản thiên nhiên thế giới với hàng nghìn đảo đá vôi và trải nghiệm du thuyền 5 sao.").build(),
                Destination.builder().id("dest-sapa").name("Sapa").province("Lào Cai").region("Miền Bắc").tours(14).fromPrice(2490000).scene("sapa").status("Hiển thị").desc("Thị trấn mờ sương nổi bật với đỉnh Fansipan, ruộng bậc thang và bản làng vùng cao.").build(),
                Destination.builder().id("dest-danang").name("Đà Nẵng").province("TP. Đà Nẵng").region("Miền Trung").tours(22).fromPrice(3490000).scene("danang").status("Hiển thị").desc("Thành phố biển năng động kết nối Cầu Vàng Bà Nà Hills và bán đảo Sơn Trà.").build(),
                Destination.builder().id("dest-hoian").name("Phố cổ Hội An").province("Quảng Nam").region("Miền Trung").tours(18).fromPrice(2890000).scene("hoian").status("Hiển thị").desc("Khu phố đèn lồng di sản UNESCO với ẩm thực đặc sắc và sông Hoài thơ mộng.").build(),
                Destination.builder().id("dest-hue").name("Cố đô Huế").province("Thừa Thiên Huế").region("Miền Trung").tours(11).fromPrice(2690000).scene("hue").status("Hiển thị").desc("Quần thể di tích cố đô bên dòng sông Hương cùng nhã nhạc cung đình.").build(),
                Destination.builder().id("dest-nhatrang").name("Nha Trang").province("Khánh Hòa").region("Miền Trung").tours(15).fromPrice(3190000).scene("nhatrang").status("Hiển thị").desc("Vịnh biển xanh trong lý tưởng cho tour lặn ngắm san hô Hòn Mun.").build(),
                Destination.builder().id("dest-dalat").name("Đà Lạt").province("Lâm Đồng").region("Miền Nam & Đảo").tours(20).fromPrice(2390000).scene("dalat").status("Hiển thị").desc("Thành phố ngàn hoa khí hậu ôn hòa, rừng thông bạt ngàn và điểm săn mây.").build(),
                Destination.builder().id("dest-phuquoc").name("Phú Quốc").province("Kiên Giang").region("Miền Nam & Đảo").tours(16).fromPrice(4190000).scene("phuquoc").status("Hiển thị").desc("Đảo ngọc phương Nam với cáp treo Hòn Thơm, bãi Sao cát trắng.").build()
        ));
    }

    private void seedCategories() {
        if (categoryRepository.count() > 0) return;
        categoryRepository.saveAll(List.of(
                Category.builder().id("cat-1").name("Nghỉ dưỡng biển đảo").shortLabel("Biển đảo").count(32).scene("phuquoc").status("Hoạt động").desc("Các tour du thuyền, cano khám phá đảo, lặn ngắm san hô và resort ven biển.").build(),
                Category.builder().id("cat-2").name("Khám phá thiên nhiên").shortLabel("Núi & Cao nguyên").count(26).scene("sapa").status("Hoạt động").desc("Hành trình săn mây, trekking nhẹ nhàng và chinh phục cao nguyên mát mẻ.").build(),
                Category.builder().id("cat-3").name("Văn hóa & Di sản").shortLabel("Văn hóa – Di sản").count(19).scene("hue").status("Hoạt động").desc("Khám phá quần thể di tích lịch sử, phố cổ và làng nghề truyền thống.").build(),
                Category.builder().id("cat-4").name("Ẩm thực địa phương").shortLabel("Ẩm thực – Miền Tây").count(14).scene("hoian").status("Hoạt động").desc("Trải nghiệm chợ nổi, miệt vườn và thưởng thức đặc sản vùng miền.").build()
        ));
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;
        String userPass = passwordEncoder.encode("123456");
        String adminPass = passwordEncoder.encode("admin123");
        userRepository.saveAll(List.of(
                User.builder().id("U-01").initials("TD").name("Tấn Dư").email("tandu@gmail.com").phone("0912 345 678").birthday("20/08/1996").address("45 Phố Huế, Hai Bà Trưng, Hà Nội").passwordHash(userPass).role("Khách hàng").orders(4).joined("12/05/2025").status("Hoạt động").favorites(List.of("VT-HL05", "VT-DN04", "VT-PQ08")).build(),
                User.builder().id("U-02").initials("HN").name("Lê Hoàng Nam").email("hoangnam.le@gmail.com").phone("0988 456 112").birthday("14/03/1994").address("Quận 1, TP. Hồ Chí Minh").passwordHash(userPass).role("Khách hàng").orders(3).joined("04/08/2025").status("Hoạt động").favorites(List.of("VT-DN04")).build(),
                User.builder().id("U-03").initials("TD").name("Tấn Dư").email("tandu@viettrip.vn").phone("0909 118 899").birthday("02/11/1992").address("128 Nguyễn Huệ, Quận 1, TP.HCM").passwordHash(adminPass).role("Quản trị viên").orders(0).joined("10/01/2025").status("Hoạt động").favorites(List.of()).build(),
                User.builder().id("U-04").initials("QB").name("Trần Quốc Bảo").email("quocbao.tr@gmail.com").phone("0933 201 445").birthday("09/06/1998").address("Hải Châu, Đà Nẵng").passwordHash(userPass).role("Khách hàng").orders(1).joined("19/09/2026").status("Đã khóa").favorites(List.of()).build()
        ));
    }

    private void seedBookings() {
        if (bookingRepository.count() > 0) return;
        bookingRepository.saveAll(List.of(
                Booking.builder().id("BK-2026-0845").code("BK-2026-0845").tourId("VT-HL05").tourName("Du thuyền Hạ Long 5 sao – Khám phá Hang Sửng Sốt & Đảo Ti Tốp").shortTour("Du thuyền Hạ Long 5 sao 3N2Đ").customer("Tấn Dư").phone("0912 345 678").email("tandu@gmail.com").departure("18/12/2026").endDate("20/12/2026").createdAt("30/11/2026 – 14:22").guestsLabel("2 người lớn").adults(2).children(0).total(9780000).paid(2934000).remaining(6846000).dueDate("13/12/2026").paymentPolicy("Đặt cọc 30%").paymentStatus("Đã cọc 30%").status("Chờ xác nhận").txnId("TXN-99482104").method("Chuyển khoản VietQR").partnerContact("Du thuyền Paradise Hạ Long – Ms. Hương (0904 221 889)").partnerResult("Đã giữ chỗ – Chờ xác nhận cuối").partnerNote("Đã gửi danh sách 2 khách lớn cho điều hành tàu Paradise, chờ xác nhận số cabin 302.").checkedIn(false).build(),
                Booking.builder().id("BK-2026-0840").code("BK-2026-0840").tourId("VT-DN04").tourName("Hành trình Di sản Miền Trung: Bà Nà Hills & Phố cổ Hội An").shortTour("Bà Nà Hills & Phố cổ Hội An 4N3Đ").customer("Lê Hoàng Nam").phone("0988 456 112").email("hoangnam.le@gmail.com").departure("20/12/2026").endDate("23/12/2026").createdAt("28/11/2026 – 09:40").guestsLabel("2 người lớn").adults(2).children(0).total(11300000).paid(11300000).remaining(0).dueDate("—").paymentPolicy("Thanh toán 100%").paymentStatus("Đã thanh toán đủ").status("Đã xác nhận").txnId("TXN-99481950").method("Cổng thanh toán thẻ").partnerContact("Miền Trung Travel – Mr. Tuấn (0905 112 778)").partnerResult("Đối tác đã xác nhận đủ chỗ").partnerNote("Đã cấp phiếu xác nhận QR cho khách.").checkedIn(false).build(),
                Booking.builder().id("BK-2026-0812").code("BK-2026-0812").tourId("VT-DN04").tourName("Hành trình Di sản Miền Trung: Bà Nà Hills & Phố cổ Hội An").shortTour("Bà Nà Hills & Phố cổ Hội An 4N3Đ").customer("Tấn Dư").phone("0912 345 678").email("tandu@gmail.com").departure("15/01/2027").endDate("18/01/2027").createdAt("22/11/2026 – 16:05").guestsLabel("2 người lớn").adults(2).children(0).total(11300000).paid(11300000).remaining(0).dueDate("—").paymentPolicy("Thanh toán 100%").paymentStatus("Đã thanh toán đủ").status("Đã xác nhận").txnId("TXN-99481022").method("QR Banking App").partnerContact("Miền Trung Travel – Mr. Tuấn (0905 112 778)").partnerResult("Đối tác đã xác nhận đủ chỗ").partnerNote("Khách đã thanh toán đủ 100%.").checkedIn(false).build(),
                Booking.builder().id("VT261005").code("VT261005").tourId("VT-PQ08").tourName("Phú Quốc Đảo Ngọc – Cáp treo Hòn Thơm & Sunset Town").shortTour("Phú Quốc Đảo Ngọc 4N3Đ").customer("Tấn Dư").phone("0912 345 678").email("tandu@gmail.com").departure("10/10/2026").endDate("13/10/2026").createdAt("01/10/2026 – 10:15").guestsLabel("2 người lớn").adults(2).children(0).total(12580000).paid(12580000).remaining(0).dueDate("—").paymentPolicy("Đặt cọc 50%").paymentStatus("Đã thanh toán đủ").status("Hoàn thành").txnId("TXN-99470118").method("Ví điện tử (MoMo / ZaloPay)").partnerContact("Đảo Ngọc Tour – Ms. Linh (0939 887 221)").partnerResult("Đã hoàn thành hành trình").partnerNote("Khách hài lòng, mời gửi đánh giá.").checkedIn(true).build()
        ));
    }

    private void seedPayments() {
        if (paymentRepository.count() > 0) return;
        paymentRepository.saveAll(List.of(
                Payment.builder().id("TXN-99482104").txn("TXN-99482104").booking("BK-2026-0845").customer("Nguyễn Thảo Vy").method("VietQR").type("Thanh toán đặt cọc").amount(2934000).time("30/11/2026 14:22").status("Thành công").build(),
                Payment.builder().id("TXN-99481950").txn("TXN-99481950").booking("BK-2026-0840").customer("Lê Hoàng Nam").method("Thẻ Visa/Master").type("Thanh toán toàn bộ").amount(11300000).time("28/11/2026 09:40").status("Thành công").build(),
                Payment.builder().id("TXN-99481611").txn("TXN-99481611").booking("BK-2026-0839").customer("Phạm Minh Anh").method("QR Banking App").type("Thanh toán phần còn lại").amount(4410000).time("27/11/2026 18:10").status("Thành công").build(),
                Payment.builder().id("TXN-99481302").txn("TXN-99481302").booking("BK-2026-0835").customer("Trần Quốc Bảo").method("MoMo").type("Thanh toán đặt cọc").amount(1920000).time("26/11/2026 11:05").status("Đang xử lý").build(),
                Payment.builder().id("TXN-99480891").txn("TXN-99480891").booking("BK-2026-0829").customer("Võ Lan Phương").method("VietQR").type("Hoàn tiền hủy đơn").amount(1500000).time("25/11/2026 15:30").status("Đã hoàn tiền").build()
        ));
    }

    private void seedReviews() {
        if (reviewRepository.count() > 0) return;
        reviewRepository.saveAll(List.of(
                Review.builder().id("R-01").customer("Nguyễn Thảo Vy").tourId("VT-HL05").tour("Du thuyền Hạ Long 5 sao – Hang Sửng Sốt & Đảo Ti Tốp").stars(5).content("Du thuyền rất sạch đẹp, bữa tối hải sản phong phú và hướng dẫn viên VietTrip hỗ trợ cực kỳ chu đáo.").date("12/11/2026").visible(true).build(),
                Review.builder().id("R-02").customer("Lê Hoàng Nam").tourId("VT-DN04").tour("Hành trình Di sản Miền Trung: Bà Nà Hills & Phố cổ Hội An").stars(5).content("Lịch trình hợp lý cho cả gia đình, khách sạn gần biển Mỹ Khê, giá minh bạch không phát sinh.").date("08/11/2026").visible(true).build(),
                Review.builder().id("R-03").customer("Phạm Minh Anh").tourId("VT-PQ08").tour("Phú Quốc Đảo Ngọc – Cáp treo Hòn Thơm & Sunset Town").stars(4).content("Cáp treo rất đẹp, chỉ hơi nắng buổi trưa nhưng cano đón đúng giờ và đồ ăn ngon.").date("02/11/2026").visible(true).build(),
                Review.builder().id("R-04").customer("Trần Quốc Bảo").tourId("VT-DL02").tour("Đà Lạt – Thung Lũng Hoa, Săn Mây & Cà Phê Rừng Thông").stars(3).content("Buổi sáng sương mù hơi dày nên không thấy hết mặt trời mọc, xe đưa đón êm.").date("25/10/2026").visible(false).build()
        ));
    }

    private void seedSchedules() {
        if (tourScheduleRepository.count() > 0) return;
        tourScheduleRepository.saveAll(List.of(
                TourSchedule.builder().id("SCH-1").tourId("VT-HL05").departureDate("18/12/2026").endDate("20/12/2026").maxSlots(24).bookedSlots(14).status("Đang mở").build(),
                TourSchedule.builder().id("SCH-2").tourId("VT-DN04").departureDate("20/12/2026").endDate("23/12/2026").maxSlots(30).bookedSlots(18).status("Đang mở").build(),
                TourSchedule.builder().id("SCH-3").tourId("VT-PQ08").departureDate("24/12/2026").endDate("27/12/2026").maxSlots(20).bookedSlots(10).status("Đang mở").build()
        ));
    }
}
