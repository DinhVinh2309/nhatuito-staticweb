/**
 * DỮ LIỆU WEBSITE NHÀ TỤI TỚ (React Edition)
 * -------------------------------------------
 * Mọi nội dung bài viết tin tức, hình tập thể, hoạt động sắp tới và số liệu nổi bật
 * đều tập trung tại file này để dễ cập nhật nhất.
 */

export const SITE_INFO = {
  name: 'Nhà Tụi Tớ',
  subName: 'Công tác xã hội & Tình nguyện',
  tagline: 'Gom nắng nhỏ, gửi yêu thương to',
  domain: 'https://nhatuito.io.vn',
  email: 'xinchaonhatuito@gmail.com',
  hotline: '0909 123 456',
  location: 'TP. Hồ Chí Minh & các tỉnh thành',
  schedule: 'Sinh hoạt cuối tuần (T7 – CN)',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com'
  }
};

export const PROJECT_BADGES = [
  { name: 'Tủ Sách Ước Mơ', iconKey: 'book' },
  { name: 'Áo Ấm Mùa Đông', iconKey: 'shirt' },
  { name: 'Đêm Hội Trăng Rằm', iconKey: 'sparkles' },
  { name: 'Phiên Chợ Xanh', iconKey: 'leaf' },
  { name: 'Vẽ Tường Sắc Màu', iconKey: 'palette' }
];

export const ABOUT_HIGHLIGHTS = [
  '100% nguồn quỹ và hiện vật được sao kê công khai, minh bạch sau từng chuyến đi.',
  'Hơn 190 tình nguyện viên trẻ trung, sáng tạo cùng lan tỏa năng lượng tích cực.',
  'Đồng hành bền vững cùng các điểm trường vùng cao và mái ấm thiếu nhi.'
];

export const STATS = [
  { iconKey: 'sprout', target: 28, suffix: '+', label: 'Chiến dịch đã thực hiện', theme: 'peach' },
  { iconKey: 'heart', target: 190, suffix: '+', label: 'Tình nguyện viên đồng hành', theme: 'butter' },
  { iconKey: 'gift', target: 3600, suffix: '+', label: 'Phần quà & cuốn sách trao tay', theme: 'mint' },
  { iconKey: 'home', target: 14, suffix: '', label: 'Điểm trường & mái ấm ghé thăm', theme: 'lavender' }
];

export const GROUP_PHOTOS = [
  {
    id: 'photo-1',
    src: '/images/gallery-1.jpg',
    title: 'Cả nhà ở điểm trường Nậm Pồ',
    date: 'Tháng 11/2026',
    location: 'Điện Biên',
    caption:
      'Chuyến đi 3 ngày đầy nắng gió nhưng ai cũng cười tít mắt vì nụ cười của các em nhỏ.',
    tilt: '-2.2deg',
    tapeColor: 'washi-peach',
    tapeTilt: '-3deg'
  },
  {
    id: 'photo-2',
    src: '/images/gallery-2.svg',
    title: 'Ngày hội vẽ tường sắc màu',
    date: 'Tháng 10/2026',
    location: 'Bình Phước',
    caption:
      'Mặt ai cũng dính sơn pastel nhưng bức tường cầu vồng tặng các bé mầm non đẹp mê ly!',
    tilt: '2deg',
    tapeColor: 'washi-mint',
    tapeTilt: '2.5deg'
  },
  {
    id: 'photo-3',
    src: '/images/gallery-3.svg',
    title: 'Đêm đàn hát sau phiên chợ gây quỹ',
    date: 'Tháng 09/2026',
    location: 'TP. Hồ Chí Minh',
    caption:
      'Ngồi quây quần bên tấm thảm kẻ caro, nghe tiếng guitar và tổng kết quỹ cùng tụi tớ.',
    tilt: '-1.5deg',
    tapeColor: 'washi-butter',
    tapeTilt: '-2deg'
  },
  {
    id: 'photo-4',
    src: '/images/gallery-4.svg',
    title: 'Sinh nhật Nhà Tụi Tớ tròn 3 tuổi',
    date: 'Tháng 08/2026',
    location: 'Nhà chung Tụi Tớ',
    caption:
      'Ba năm đồng hành, hàng trăm cái ôm và vô vàn kỷ niệm không bao giờ quên.',
    tilt: '2.4deg',
    tapeColor: 'washi-lavender',
    tapeTilt: '3deg'
  },
  {
    id: 'photo-5',
    src: '/images/activity-midautumn.svg',
    title: 'Cùng bé làm đèn ông sao Trung Thu',
    date: 'Tháng 09/2026',
    location: 'Mái ấm Hoa Hướng Dương',
    caption:
      'Hơn 120 chiếc đèn ông sao tự tay các anh chị và các bé dán giấy kính rực rỡ.',
    tilt: '-1.9deg',
    tapeColor: 'washi-sky',
    tapeTilt: '-2.5deg'
  },
  {
    id: 'photo-6',
    src: '/images/activity-books.svg',
    title: 'Xếp gọn Tủ Sách Ước Mơ số 07',
    date: 'Tháng 07/2026',
    location: 'Lâm Đồng',
    caption:
      '500 cuốn truyện tranh, sách kỹ năng và bách khoa thiếu nhi đã có ngôi nhà mới.',
    tilt: '1.7deg',
    tapeColor: 'washi-peach',
    tapeTilt: '2deg'
  }
];

export const UPCOMING_EVENTS = [
  {
    id: 'evt-1',
    day: '22',
    month: 'Tháng 12',
    title: 'Chiến dịch Áo Ấm Mùa Đông 2026',
    category: 'Thiện nguyện',
    categoryTheme: 'peach',
    theme: 'peach',
    status: 'open',
    statusLabel: 'Đang mở đăng ký',
    time: '06:30 – 17:30',
    location: 'Điểm trường tiểu học Đam Rông, Lâm Đồng',
    slots: 'Còn 12/30 suất TNV',
    progress: 60,
    description:
      'Trao tặng 150 áo khoác ấm, khăn len, vở mới và tổ chức ngày hội trò chơi dân gian cho các em nhỏ vùng cao.'
  },
  {
    id: 'evt-2',
    day: '04',
    month: 'Tháng 01',
    title: 'Phiên Chợ Xanh Gây Quỹ Tết Ấm',
    category: 'Gây quỹ',
    categoryTheme: 'mint',
    theme: 'mint',
    status: 'open',
    statusLabel: 'Đang mở đăng ký',
    time: '08:00 – 19:00',
    location: 'Công viên Gia Định, TP. Hồ Chí Minh',
    slots: 'Còn 15 suất gian hàng',
    progress: 50,
    description:
      'Bán túi tote vẽ tay, sen đá mini, bánh quy nhà làm và workshop tô tượng để gây quỹ quà Tết cho bà con.'
  },
  {
    id: 'evt-3',
    day: '18',
    month: 'Tháng 01',
    title: 'Gói Bánh Tét — Trao Xuân Yêu Thương',
    category: 'Sự kiện',
    categoryTheme: 'butter',
    theme: 'butter',
    status: 'soon',
    statusLabel: 'Sắp mở đăng ký',
    time: '07:30 – 16:00',
    location: 'Mái ấm Tình Thương Quận 8',
    slots: 'Dự kiến 40 tình nguyện viên',
    progress: 25,
    description:
      'Cùng các cô chú và tụi nhỏ gói bánh tét, trang trí cành mai giấy và gửi tặng 100 phần quà Tết nghĩa tình.'
  },
  {
    id: 'evt-4',
    day: '08',
    month: 'Tháng 02',
    title: 'Workshop Giao Lưu Thành Viên Mới — Nhà Có Khách',
    category: 'Góc sẻ chia',
    categoryTheme: 'lavender',
    theme: 'lavender',
    status: 'soon',
    statusLabel: 'Sắp mở đăng ký',
    time: '14:00 – 17:30',
    location: 'Tiệm Trà Nắng Nhỏ, Quận 3',
    slots: 'Mở cửa tự do cho bạn mới',
    progress: 35,
    description:
      'Buổi gặp mặt siêu dễ thương để làm quen, chơi boardgame, nghe kể chuyện đi tình nguyện và tìm ban phù hợp.'
  }
];

export const NEWS_POSTS = [
  {
    slug: 'dem-hoi-trang-ram-cho-em-2026',
    title: 'Đêm Hội Trăng Rằm Cho Em: 120 chiếc đèn ông sao và tiếng cười giòn tan',
    shortTitle: 'Đêm Hội Trăng Rằm Cho Em',
    category: 'Thiện nguyện',
    categoryTheme: 'peach',
    blockTheme: 'sky',
    date: '2026-11-28',
    dateDisplay: '28/11/2026',
    readTime: '4 phút đọc',
    author: 'Ban Truyền Thông Nhà Tụi Tớ',
    cover: '/images/activity-midautumn.svg',
    featured: true,
    excerpt:
      'Một buổi tối dịu dàng đầy ánh nến, bánh trung thu nhà làm và hàng trăm nụ cười rạng rỡ của các em nhỏ tại Mái ấm Hoa Hướng Dương.',
    tags: ['Trung Thu', 'Thiện nguyện', 'Mái ấm', 'Thiếu nhi'],
    content: `
      <p class="lead">Tối cuối tuần vừa qua, hơn 35 tình nguyện viên của <strong>Nhà Tụi Tớ</strong> đã cùng nhau biến khoảng sân nhỏ của Mái ấm Hoa Hướng Dương thành một bầu trời đầy sao lấp lánh sắc màu pastel.</p>

      <h2>Chuẩn bị từ những điều nhỏ xíu nhất</h2>
      <p>Từ trước chương trình hai tuần, các bạn trong ban Hậu cần đã rủ nhau cắt tre, dán giấy kính và tập làm hơn 150 chiếc bánh trung thu nhân đậu xanh – trà xanh ít ngọt để các bé ăn thật ngon mà vẫn tốt cho sức khỏe.</p>
      <p>Điều đáng yêu nhất là khi tụi tớ mang bộ nguyên liệu làm đèn ông sao tới, các bé không chỉ muốn nhận đèn có sẵn mà còn hào hứng xin tự tay vẽ thêm mặt cười, dán sticker ngôi sao lên chiếc đèn của riêng mình.</p>

      <blockquote>"Chị ơi, năm nay con tự dán được cái đèn màu hồng có hai trái tim luôn nè, tối nay con treo ngay đầu giường!" — Bé Bông (7 tuổi) khoe với tụi tớ.</blockquote>

      <h2>Khoảnh khắc rước đèn đáng nhớ</h2>
      <p>Khi trăng lên cao, cả sân ngập tràn tiếng trống lân rộn ràng và những câu đố vui của chị Hằng, chú Cuội "cây nhà lá vườn" do các thành viên Nhà Tụi Tớ hóa thân. Dưới đây là những con số nhỏ xinh mà cả nhà đã cùng làm nên:</p>
      <ul>
        <li><strong>120 chiếc đèn ông sao</strong> thủ công được hoàn thiện cùng các bé.</li>
        <li><strong>150 phần quà Trung Thu</strong> gồm bánh, sữa và bộ bút sáp màu.</li>
        <li><strong>01 tủ đồ chơi gỗ</strong> mới tinh tặng phòng sinh hoạt chung của mái ấm.</li>
      </ul>

      <figure>
        <img src="/images/gallery-1.jpg" alt="Các thành viên Nhà Tụi Tớ chụp hình kỷ niệm" />
        <figcaption>Nụ cười rạng rỡ của đại gia đình Nhà Tụi Tớ sau một ngày hoạt động hết mình.</figcaption>
      </figure>

      <h2>Lời cảm ơn từ Nhà Tụi Tớ</h2>
      <p>Cảm ơn tất cả các mạnh thường quân, các bạn đã mua bánh gây quỹ và từng thành viên đã không ngại nắng mưa để mang đến một mùa trăng thật trọn vẹn. Hẹn gặp lại cả nhà ở chiến dịch <strong>Áo Ấm Mùa Đông</strong> sắp tới nhé!</p>
    `
  },
  {
    slug: 'tu-sach-uoc-mo-vung-cao-so-07',
    title: 'Tủ Sách Ước Mơ số 07: Mang 500 trang sách mới đến với học trò cao nguyên',
    shortTitle: 'Tủ Sách Ước Mơ số 07',
    category: 'Thiện nguyện',
    categoryTheme: 'mint',
    blockTheme: 'coral',
    date: '2026-11-12',
    dateDisplay: '12/11/2026',
    readTime: '5 phút đọc',
    author: 'Minh Thư & Nhóm Sách Xanh',
    cover: '/images/activity-books.svg',
    featured: true,
    excerpt:
      'Hành trình góp nhặt từng cuốn truyện tranh, sách khoa học vui và tự tay đóng kệ gỗ để mở ra góc đọc sách lung linh cho trường tiểu học vùng xa.',
    tags: ['Tủ sách', 'Giáo dục', 'Vùng cao', 'Thiện nguyện'],
    content: `
      <p class="lead">Với niềm tin rằng mỗi cuốn sách hay là một cánh cửa mở ra thế giới rộng lớn, dự án <strong>Tủ Sách Ước Mơ</strong> của Nhà Tụi Tớ vừa hoàn thành điểm dừng chân thứ 7 tại một điểm trường nhỏ giữa đồi chè Lâm Đồng.</p>

      <h2>Góc đọc sách tràn ngập nắng sớm</h2>
      <p>Thay vì chỉ gửi thùng sách đến trường, tụi tớ dành trọn hai ngày cuối tuần để cùng thầy cô sơn lại chiếc kệ gỗ màu kem – xanh mint, treo thêm dây cờ vải tam giác và trải thảm xốp êm ái để giờ ra chơi nào các em cũng có thể ngồi đọc thoải mái.</p>
      <p>Tất cả 500 đầu sách đều được đội ngũ tình nguyện viên kiểm tra kỹ từng trang, bọc bìa kiếng cẩn thận và dán kèm những tấm bookmark viết tay lời chúc dễ thương từ các bạn trẻ thành phố gửi tặng.</p>

      <blockquote>"Em thích nhất cuốn sách kể về các hành tinh, mai mốt lớn lên em muốn làm nhà thiết kế tàu vũ trụ!" — Chia sẻ hồn nhiên của một bạn nhỏ lớp 4.</blockquote>

      <h2>Những đầu sách được các em yêu thích nhất</h2>
      <ul>
        <li>Bộ truyện tranh khoa học khám phá thiên nhiên và vũ trụ.</li>
        <li>Sách kỹ năng sống, truyện cổ tích Việt Nam có tranh minh họa màu.</li>
        <li>Bộ sách tập vẽ, gấp giấy origami giúp các em thỏa sức sáng tạo.</li>
      </ul>

      <p>Dự án <strong>Tủ Sách Ước Mơ số 08</strong> hiện đang bắt đầu nhận quyên góp sách thiếu nhi còn mới (từ 85% trở lên). Nếu kệ sách nhà bạn có những cuốn truyện muốn tiếp tục hành trình mới, hãy nhắn tin cho Nhà Tụi Tớ nhé!</p>
    `
  },
  {
    slug: 'phien-cho-xanh-gay-quy-cuoi-tuan',
    title: 'Phiên Chợ Xanh Cuối Tuần: Gây quỹ thành công hơn 28 triệu đồng cho Áo Ấm Mùa Đông',
    shortTitle: 'Phiên Chợ Xanh Gây Quỹ',
    category: 'Gây quỹ',
    categoryTheme: 'butter',
    blockTheme: 'butter',
    date: '2026-10-25',
    dateDisplay: '25/10/2026',
    readTime: '3 phút đọc',
    author: 'Ban Tài Chính & Sự Kiện',
    cover: '/images/activity-fundraiser.svg',
    featured: true,
    excerpt:
      'Từ những chiếc túi tote vẽ tay, chậu sen đá bé xíu đến mẻ bánh quy thơm bơ — tất cả đã hóa thành những chiếc áo ấm sẵn sàng lên đường.',
    tags: ['Gây quỹ', 'Phiên chợ xanh', 'Handmade', 'Minh bạch'],
    content: `
      <p class="lead">Hai ngày cuối tuần ngập nắng tại Phiên Chợ Xanh đã khép lại với con số vượt ngoài mong đợi: <strong>28.450.000 VNĐ</strong> lợi nhuận 100% được chuyển thẳng vào quỹ <em>Áo Ấm Mùa Đông 2026</em>.</p>

      <h2>Gian hàng nhỏ, tấm lòng siêu to</h2>
      <p>Không khí tại gian hàng Nhà Tụi Tớ lúc nào cũng rộn ràng tiếng cười. Góc vẽ túi tote theo yêu cầu luôn kín chỗ, còn quầy sen đá mini và bánh quy bơ yến mạch "cháy hàng" ngay từ đầu giờ chiều Chủ nhật.</p>
      <p>Nhiều bạn khách ghé qua không chỉ ủng hộ sản phẩm mà còn nán lại trò chuyện, viết những tấm thiệp nhỏ gửi tặng các em học sinh vùng cao và đăng ký trở thành tình nguyện viên cho chuyến đi tháng 12.</p>

      <blockquote>100% doanh thu sau khi trừ chi phí nguyên vật liệu đều được Nhà Tụi Tớ sao kê minh bạch và cập nhật công khai trên bảng tin tổ chức.</blockquote>

      <h2>Tổng kết nhanh Phiên Chợ Xanh</h2>
      <ul>
        <li><strong>140 chiếc túi tote</strong> vẽ tay & in họa tiết pastel đã tìm được chủ nhân.</li>
        <li><strong>210 chậu sen đá</strong> tái chế từ ly giấy và chậu gốm nhỏ.</li>
        <li><strong>85 hộp bánh quy</strong> thủ công do chính các thành viên nướng lúc sáng sớm.</li>
      </ul>

      <p>Một lần nữa, Nhà Tụi Tớ xin gửi ngàn trái tim cảm ơn đến mọi người đã ghé thăm và lan tỏa năng lượng tích cực cùng tụi tớ!</p>
    `
  },
  {
    slug: 'hanh-trinh-goi-ghem-yeu-thuong-ao-am',
    title: 'Hậu trường gấp 150 bộ áo ấm: Khi căn phòng nhỏ hóa thành xưởng quà Giáng Sinh',
    shortTitle: 'Hậu trường gói 150 áo ấm',
    category: 'Góc sẻ chia',
    categoryTheme: 'lavender',
    blockTheme: 'lavender',
    date: '2026-10-10',
    dateDisplay: '10/10/2026',
    readTime: '4 phút đọc',
    author: 'Nhật ký của Tụi Tớ',
    cover: '/images/activity-warmclothes.jpg',
    featured: false,
    excerpt:
      'Chuyện dễ thương đằng sau những thùng quà thắt nơ gọn gàng: tiếng nhạc acoustic, mùi trà đào và những tấm thiệp viết tay đầy ắp yêu thương.',
    tags: ['Hậu trường', 'Áo ấm', 'Góc sẻ chia', 'Tình nguyện viên'],
    content: `
      <p class="lead">Nếu bạn ghé ngang căn phòng sinh hoạt nhỏ của Nhà Tụi Tớ vào tối thứ Sáu vừa rồi, chắc hẳn sẽ tưởng tụi tớ đang mở một xưởng gói quà mùa đông siêu dễ thương.</p>

      <h2>Từng chiếc áo đều được chọn kỹ theo đúng cỡ</h2>
      <p>Để mỗi bé khi nhận áo đều mặc thật vừa vặn và thoải mái chạy nhảy, cả nhóm đã chia thành 4 góc làm việc: góc phân loại size, góc kiểm tra khóa kéo và đường chỉ, góc thắt nơ ruy-băng và góc viết thiệp chúc.</p>
      <p>Trong mỗi gói quà không chỉ có áo khoác phao nhẹ và khăn len mềm, mà còn có thêm một bé gấu bông nhỏ xinh cùng tấm thiệp viết tay: <em>"Chúc em mùa đông thật ấm áp và luôn mỉm cười thật tươi nha!"</em></p>

      <blockquote>"Mệt thì có mệt một chút, nhưng nghĩ tới lúc tụi nhỏ mở hộp quà ra rồi reo lên là tự nhiên tay tụi mình lại gói nhanh hơn hẳn!" — Khánh Linh, thành viên ban Hậu cần.</blockquote>

      <p>Cảm ơn những buổi tối giản dị nhưng ấm áp như thế — nơi mà tụi mình không chỉ đi trao đi yêu thương, mà còn nhận lại những người bạn đồng hành tuyệt vời nhất tuổi trẻ.</p>
    `
  },
  {
    slug: 'ngay-hoi-ve-tuong-sac-mau-binh-phuoc',
    title: 'Ngày hội vẽ tường sắc màu: Biến sân trường cũ thành khu vườn cổ tích',
    shortTitle: 'Ngày hội vẽ tường sắc màu',
    category: 'Sự kiện',
    categoryTheme: 'sky',
    blockTheme: 'sky',
    date: '2026-09-29',
    dateDisplay: '29/09/2026',
    readTime: '4 phút đọc',
    author: 'Nhóm Mỹ Thuật Tụi Tớ',
    cover: '/images/gallery-2.svg',
    featured: false,
    excerpt:
      'Cầm cọ lên nào! 20 tình nguyện viên cùng nhau phủ lên dãy tường lớp học mầm non những đám mây bồng bềnh, cầu vồng và muôn loài hoa pastel.',
    tags: ['Vẽ tường', 'Mỹ thuật', 'Sự kiện', 'Mầm non'],
    content: `
      <p class="lead">Bức tường dài hơn 25 mét của điểm trường mầm non xã Phước Minh nay đã khoác lên mình chiếc áo mới rực rỡ, tươi sáng sau một ngày cuối tuần đầy tiếng cười và... sơn dính đầy má.</p>

      <h2>Từ bản phác thảo chì đến bức tranh sống động</h2>
      <p>Tụi tớ chọn gam màu pastel nhẹ nhàng: xanh trời, vàng bơ, hồng đào và xanh lá non để không gian lớp học trở nên thật dễ chịu, kích thích trí tưởng tượng của các bé mỗi sáng tới trường.</p>
      <p>Các cô giáo và phụ huynh trong xóm cũng mang ra nào nước mía, nào trái cây vườn nhà để tiếp sức cho đội họa sĩ không chuyên. Ai cũng bảo lâu lắm rồi sân trường mới vui nhộn đến thế!</p>

      <figure>
        <img src="/images/gallery-4.svg" alt="Cả nhóm ăn mừng hoàn thành công trình" />
        <figcaption>Khoảnh khắc ăn mừng khi nét cọ cuối cùng vừa hoàn thiện trước giờ hoàng hôn.</figcaption>
      </figure>

      <p>Sắp tới, Nhà Tụi Tớ dự kiến sẽ mở rộng thêm hoạt động cải tạo góc sân chơi tái chế từ lốp xe sơn màu. Nếu bạn yêu vẽ vời và thích làm đẹp cho không gian trẻ thơ, đừng ngần ngại tham gia cùng tụi tớ nhé!</p>
    `
  },
  {
    slug: 'sinh-nhat-nha-tui-to-tron-3-tuoi',
    title: 'Nhà Tụi Tớ tròn 3 tuổi: Cảm ơn vì đã là một phần thanh xuân dịu dàng của nhau',
    shortTitle: 'Nhà Tụi Tớ tròn 3 tuổi',
    category: 'Góc sẻ chia',
    categoryTheme: 'peach',
    blockTheme: 'coral',
    date: '2026-08-19',
    dateDisplay: '19/08/2026',
    readTime: '5 phút đọc',
    author: 'Ban Điều Hành Nhà Tụi Tớ',
    cover: '/images/gallery-4.svg',
    featured: false,
    excerpt:
      'Nhìn lại chặng đường 3 năm từ một nhóm nhỏ 6 người bạn cùng lớp đến cộng đồng gần 200 tình nguyện viên trẻ trung, nhiệt huyết.',
    tags: ['Sinh nhật', 'Kỷ niệm', 'Cộng đồng', 'Nhà Tụi Tớ'],
    content: `
      <p class="lead">Ba năm trước, <strong>Nhà Tụi Tớ</strong> bắt đầu chỉ từ một cuộc trò chuyện bên ly trà sữa của 6 người bạn sinh viên với câu hỏi giản dị: <em>"Cuối tuần này tụi mình làm gì đó thật ý nghĩa không?"</em></p>

      <h2>Ba năm — những bước chân chưa từng dừng lại</h2>
      <p>Từ buổi phát sữa ấm đầu tiên với vỏn vẹn vài thùng quà, đến hôm nay Nhà Tụi Tớ đã đi qua 14 điểm trường và mái ấm, tổ chức 28 chiến dịch lớn nhỏ và kết nối gần 200 bạn trẻ cùng chung nhịp đập yêu thương.</p>
      <p>Ở buổi tiệc sinh nhật 3 tuổi, tụi tớ không tổ chức gì quá cầu kỳ — chỉ có tấm bảng ảnh Polaroid nhìn lại từng chuyến đi, chiếc bánh kem vẽ hình ngôi nhà nhỏ, những bức thư gửi cho bản thân năm sau và tiếng đàn acoustic vang lên suốt buổi chiều.</p>

      <blockquote>"Điều tụi tớ tự hào nhất không phải là những con số thật lớn, mà là mỗi khi nhắc tới Nhà Tụi Tớ, ai cũng thấy lòng mình mềm lại và muốn làm thêm một việc tử tế."</blockquote>

      <p>Bước sang tuổi mới, mong rằng ngôi nhà nhỏ này sẽ luôn giữ nguyên sự hồn nhiên, chân thành và đón thêm thật nhiều người bạn mới cùng nhau <strong>gom nắng nhỏ, gửi yêu thương to</strong>!</p>
    `
  }
];
