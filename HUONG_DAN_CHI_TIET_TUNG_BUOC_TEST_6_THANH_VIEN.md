# 🧭 CẨM NANG HƯỚNG DẪN TEST TỪNG BƯỚC CHO 6 THÀNH VIÊN
### (Cầm tay chỉ việc — Từng cú click chuột, từng ô nhập liệu trên Web InfinityFree)

---

## 🚀 GIAI ĐOẠN 0: CHUẨN BỊ MỞ WEB VÀ ĐĂNG KÝ TÀI KHOẢN (CẢ 6 THÀNH VIÊN)

Mỗi thành viên mở trình duyệt (Chrome, Cốc Cốc, Safari hoặc Edge) trên máy tính hoặc điện thoại:
1. **Bước 1**: Nhấp vào thanh địa chỉ trình duyệt, gõ URL website của nhóm:
   `http://<ten-mien-cua-ban>.infinityfreeapp.com/pages/register.html`
2. **Bước 2**: Tại form **Đăng ký tài khoản mới**, mỗi thành viên nhập thông tin riêng của mình:
   - **Châu**:
     - Họ và tên: `Thái Châu`
     - Tên đăng nhập: `chau_mobile`
     - Email: `chau.tester@gmail.com`
     - Mật khẩu: `Chau@123456` $\rightarrow$ Nhập lại mật khẩu: `Chau@123456`
   - **Thành viên 2 (Huy - Phụ trách Admin)**:
     - Dùng luôn tài khoản Admin mặc định có sẵn (không cần đăng ký):
       - Tên đăng nhập: `admin`
       - Mật khẩu: `Admin@123456`
     *(Hoặc nếu Huy đăng ký tài khoản mới `huy_admin`, vào phpMyAdmin đổi cột `role` thành `admin`).*
   - **Thành viên 3 (Nam)**:
     - Họ và tên: `Nguyễn Văn Nam`
     - Tên đăng nhập: `nam_canhan`
     - Email: `nam.tester@gmail.com`
     - Mật khẩu: `Nam@123456`
   - **Thành viên 4 (Quốc Anh)**:
     - Họ và tên: `Trần Quốc Anh`
     - Tên đăng nhập: `qanh_canhan`
     - Email: Nhập email Gmail thật của bạn (để nhận thư cảnh báo ngân sách).
     - Mật khẩu: `Qanh@123456`
   - **Thành viên 5 (Ngọc Bảo)**:
     - Họ và tên: `Lê Ngọc Bảo`
     - Tên đăng nhập: `ngbao_quy`
     - Email: `ngbao.tester@gmail.com`
     - Mật khẩu: `Ngbao@123456`
   - **Thành viên 6 (Bảo)**:
     - Họ và tên: `Trần Gia Bảo`
     - Tên đăng nhập: `bao_quy`
     - Email: `bao.tester@gmail.com`
     - Mật khẩu: `Bao@123456`
3. **Bước 3**: Bấm nút màu xanh **"Đăng ký tài khoản"**.
4. **Bước 4**: Màn hình hiện thông báo xanh *"Đăng ký thành công"*, tự động chuyển sang trang Đăng nhập (`pages/login.html`). Nhập tài khoản vừa tạo và bấm **"Đăng nhập"**.
5. **Bước 5**: Trình duyệt đưa bạn vào **Cổng Không Gian Làm Việc** (`pages/portal.html`). Bạn sẽ thấy lời chào: *Xin chào, [Tên của bạn] 👋* cùng 3 thẻ không gian lớn.

---

## 📱 PHẦN 1: HƯỚNG DẪN TỪNG BƯỚC CHO CHÂU
**Nhiệm vụ**: Chuyên trách toàn bộ phần **"Đổi qua ứng dụng di động" (Bảng tin Feed & Quét hóa đơn)**

---

### Bước 1: Mở Không gian Di động
1. Tại Cổng Không Gian (`pages/portal.html`), nhìn sang thẻ thứ 3 bên phải có tiêu đề màu tím: **"Đổi Qua Ứng Dụng Điện Thoại"**.
2. Rê chuột xuống đáy thẻ đó, bấm vào nút màu tím: **"Đổi Qua Ứng Dụng Điện Thoại &rarr;"**.
3. **Mắt kiểm tra**: Màn hình chuyển sang trang `pages/feed.html`. Ở giữa màn hình xuất hiện một khung mô phỏng chiếc điện thoại di động màu đen bóng, bo góc viền tinh tế.

### Bước 2: Tải ảnh hóa đơn lên
1. Nhìn xuống đáy của khung điện thoại, có một **nút tròn to nhất màu tím viền trắng** (biểu tượng Camera).
2. Dùng chuột click vào nút Camera đó.
3. Cửa sổ chọn tệp của máy tính/điện thoại bật lên $\rightarrow$ Chọn một tệp ảnh chụp hóa đơn (hóa đơn siêu thị, ăn uống, cà phê...) có sẵn trên máy của bạn.
4. **Mắt kiểm tra**: Ảnh hóa đơn lập tức hiện rõ bên trong khung xem trước của điện thoại.

### Bước 3: Thao tác quét AI (OCR) đọc tiền tự động
1. Ngay bên dưới ảnh xem trước, tìm nút bấm có chữ: **"Quét hóa đơn / Biên lai (AI tự động điền)"**.
2. Click chuột vào nút đó.
3. Quan sát nút đổi thành vòng xoay chờ xử lý.
4. Chờ khoảng 3 giây.
5. **Mắt kiểm tra**:
   - Ô **Số tiền (VNĐ)** tự động nhảy số tiền đọc được từ ảnh (ví dụ: `65000`).
   - Ô **Danh mục** tự động chọn đúng loại (ví dụ: `Ăn uống` hoặc `Mua sắm`).

### Bước 4: Nhập ghi chú và Đăng bài lên Bảng tin
1. Click chuột vào ô **Ghi chú**, gõ đúng dòng chữ:
   `Cà phê chiều bàn công việc cùng nhóm`
2. Kiểm tra ô **Chế độ xem**: Để mặc định là `Mọi người`.
3. Nhìn xuống góc dưới bên phải hộp thoại, bấm vào nút màu xanh biển: **"Lưu giao dịch"** (hoặc **"Đăng bài"**).
4. **Mắt kiểm tra**:
   - Hộp thoại đóng lại.
   - Một thông báo nhỏ góc dưới hiện lên: *Đăng bài thành công!*
   - Ngay trên màn hình điện thoại, bài viết của bạn xuất hiện đầu tiên: Hiển thị ảnh hóa đơn, badge màu đỏ nổi bật `-65.000 đ · Ăn uống`, tên người đăng `Châu` và ghi chú vừa gõ.

### Bước 5: Thao tác lướt Bảng tin (Feed) và Thả cảm xúc
1. Dùng con lăn chuột cuộn xuống hoặc bấm phím **Mũi tên xuống ($\downarrow$)** trên bàn phím (hoặc bấm nút mũi tên tròn cạnh điện thoại).
2. Quan sát bài viết trượt lên mượt mà chuyển sang bài viết khác.
3. Nhìn vào thanh cảm xúc phía dưới chân bài viết (có các icon: ngón tay like 👍, túi tiền 💰, mặt cười 😃, ngọn lửa 🔥).
4. Click chuột vào biểu tượng **Túi tiền 💰**.
5. **Mắt kiểm tra**: Icon túi tiền sáng lên và số lượt thả cảm xúc nhảy thêm +1.

### Bước 6: Thao tác Kết bạn trên ứng dụng
1. Nhìn lên góc trên bên phải của màn hình điện thoại, click vào **biểu tượng 2 hình người (Bạn bè)**.
2. Một bảng trượt màu tối hiện lên mang tên "Bạn bè".
3. Click vào ô tìm kiếm có chữ *"Tìm theo username..."*, gõ chữ: `nam_canhan`.
4. Danh sách bên dưới xuất hiện dòng tài khoản `Nguyễn Văn Nam (@nam_canhan)`.
5. Bấm vào nút màu xanh **"Kết bạn"** bên cạnh tên của Nam.
6. **Mắt kiểm tra**: Nút chuyển thành *Đã gửi lời mời*, và mục "Lời mời đã gửi" xuất hiện tên Nam.
7. Bấm nút dấu **X** góc trên để đóng bảng bạn bè lại.

---

## 🛡️ PHẦN 2: HƯỚNG DẪN TỪNG BƯỚC CHO THÀNH VIÊN 2 (HUY)
**Nhiệm vụ**: Chuyên trách toàn bộ vai trò **Quản trị viên Hệ thống (Admin Portal)**

---

### Bước 1: Đăng nhập quyền Admin
1. Mở trang đăng nhập: `pages/login.html`.
2. Ô "Tên đăng nhập" gõ: `admin`.
3. Ô "Mật khẩu" gõ: `Admin@123456`.
4. Bấm nút **"Đăng nhập"**.
5. **Mắt kiểm tra**: Hệ thống đưa bạn thẳng vào **Bảng Điều Khiển Quản Trị Hệ Thống** (`pages/admin/dashboard.html`). Góc trái là thanh menu siêu mỏng màu xanh 84px với logo chiếc khiên trắng bo tròn.

### Bước 2: Thao tác sang trang Người dùng và Kiểm tra 3 nút quay lại Admin
1. Tại thanh menu bên trái, rê chuột vào biểu tượng chiếc ví (nằm ở vị trí thứ 5 từ trên xuống), tooltip hiện chữ *"Xem trang Người dùng"*. Bấm vào biểu tượng đó.
2. Màn hình chuyển sang giao diện người dùng: `pages/dashboard.html`.
3. **Bây giờ kiểm tra 3 điểm quay lại Admin**:
   - **Điểm 1 (Thanh Menu bên trái)**: Nhìn xuống menu bên trái, kiểm tra xem có một nút **biểu tượng chiếc khiên màu tím ánh sáng** (`fa-shield-halved`) không. Rê chuột vào thấy tooltip chữ *"Trang Quản trị"*.
   - **Điểm 2 (Menu Avatar góc phải)**: Nhìn lên góc trên bên phải màn hình, click chuột vào tên `Quản trị viên Hệ thống` (kèm chữ caret mũi tên xuống). Menu mở ra $\rightarrow$ Dòng đầu tiên có nền tím nhạt: **"Trang Quản trị (Admin)"**.
   - **Điểm 3 (Tại Cổng Không Gian)**: Click vào biểu tượng tia chớp trên cùng menu bên trái để về `pages/portal.html`. Nhìn lên góc trên bên phải (cạnh ngày tháng) $\rightarrow$ Thấy một nút hình con nhộng màu tím: **"Quản trị Admin"**.
4. Click chuột vào nút tím **"Quản trị Admin"** đó.
5. **Mắt kiểm tra**: Trình duyệt lập tức quay trở lại trang `pages/admin/dashboard.html` an toàn.

### Bước 3: Thao tác kiểm tra Quản lý Tài khoản
1. Tại thanh menu bên trái trang Admin, bấm vào biểu tượng hình người (vị trí thứ 2): **Quản lý Tài khoản** (`pages/admin/users.html`).
2. Nhìn vào bảng danh sách người dùng: Kiểm tra xem có thấy đầy đủ các tài khoản mà các bạn vừa đăng ký (`chau_mobile`, `nam_canhan`, `qanh_canhan`, `ngbao_quy`, `bao_quy`) hay không.
3. Tại ô tìm kiếm trên đầu bảng, gõ: `chau_mobile` $\rightarrow$ Bảng tự động lọc còn lại đúng 1 dòng của Châu.
4. Xóa ô tìm kiếm để bảng hiện lại đầy đủ.

### Bước 4: Thao tác Thêm Danh mục Mặc định cho toàn hệ thống
1. Tại thanh menu bên trái, bấm vào biểu tượng thư mục (vị trí thứ 3): **Danh mục mặc định** (`pages/admin/categories.html`).
2. Nhìn sang góc trên bên phải, bấm vào nút xanh: **"+ Thêm danh mục"**.
3. Một hộp thoại hiện ra, bạn nhập đúng thông tin sau:
   - Ô "Tên danh mục": gõ `Sửa xe & Bảo dưỡng`
   - Ô "Phân loại": chọn `Chi tiêu`
   - Ô "Biểu tượng": chọn biểu tượng cờ lê hoặc xe
   - Ô "Màu sắc": chọn màu cam `#f97316`
4. Bấm nút **"Lưu danh mục"**.
5. **Mắt kiểm tra**: Danh mục `Sửa xe & Bảo dưỡng` xuất hiện ngay trong bảng danh mục chi tiêu với nhãn màu xanh lá *"Đang áp dụng"*.

### Bước 5: Thao tác Kiểm tra Gửi Thư Thử nghiệm (SMTP Test)
1. Tại menu bên trái, bấm vào biểu tượng bánh răng cài đặt (vị trí thứ 4): **Cài đặt hệ thống** (`pages/admin/settings.html`).
2. Cuộn chuột xuống phần **"Cấu hình Email & Thông báo (SMTP)"**.
3. Nhìn vào ô "Email nhận thử nghiệm", gõ địa chỉ email của bạn (hoặc để mặc định `cashmanager.contact@gmail.com`).
4. Bấm vào nút màu xanh: **"Gửi thư thử nghiệm (SMTP Test)"**.
5. Quan sát nút xoay chờ trong 2 - 4 giây.
6. **Mắt kiểm tra**:
   - Một thông báo màu xanh hiện lên: *Gửi thư thử nghiệm thành công đến cashmanager.contact@gmail.com!*
   - Mở hòm thư Gmail đó ra kiểm tra: Thư có tiêu đề *[CashManager] Thư kiểm tra cấu hình SMTP* nằm ngay trong Inbox.

---

## 💵 PHẦN 3: HƯỚNG DẪN TỪNG BƯỚC CHO THÀNH VIÊN 3 (NAM)
**Nhiệm vụ**: Chuyên trách **Tài chính Cá nhân — Quản lý Thu - Chi & Định vị Bản đồ GPS**

---

### Bước 1: Mở Không gian Tài chính Cá nhân
1. Tại Cổng `pages/portal.html`, nhìn vào thẻ thứ nhất bên trái: **"Tài Chính Cá Nhân"**.
2. Bấm vào nút màu xanh biển: **"Vào Không Gian Cá Nhân &rarr;"**.
3. Màn hình chuyển vào **Bảng điều khiển (Dashboard)** của Nam.

### Bước 2: Nhập Khoản Thu Nhập Lương
1. Nhìn menu bên trái, click vào biểu tượng mũi tên hướng lên: **Thu nhập** (`pages/income.html`).
2. Bấm vào nút màu xanh lá góc trên bên phải: **"+ Thêm thu nhập"**.
3. Điền các ô trong form:
   - Ô "Số tiền (VNĐ)": gõ `10000000` (10 triệu đồng).
   - Ô "Danh mục": click chọn `Lương`.
   - Ô "Ngày giao dịch": chọn ngày hôm nay.
   - Ô "Phương thức thanh toán": chọn `Chuyển khoản`.
   - Ô "Ghi chú": gõ `Nhận lương công ty chuyển khoản tháng 11`.
4. Bấm nút **"Lưu thu nhập"**.
5. **Mắt kiểm tra**:
   - Dòng giao dịch xuất hiện với con số màu xanh lá `+10.000.000 đ`.
   - Tổng thu nhập trên đầu trang nhảy lên `10.000.000 đ`.

### Bước 3: Nhập Khoản Chi Tiêu Ăn Uống kèm Định Vị GPS
1. Nhìn menu bên trái, click vào biểu tượng mũi tên hướng xuống: **Chi tiêu** (`pages/expense.html`).
2. Bấm vào nút màu đỏ góc trên: **"+ Thêm chi tiêu"**.
3. Điền các ô:
   - Ô "Số tiền": gõ `85000` (85 nghìn đồng).
   - Ô "Danh mục": chọn `Ăn uống`.
   - Ô "Ghi chú": gõ `Ăn phở bò sáng tại quán quen`.
4. **Bây giờ thao tác định vị bản đồ**:
   - Nhìn xuống mục "Vị trí chi tiêu": Bấm vào nút có biểu tượng la bàn **"Lấy vị trí hiện tại"**.
   - Nếu trình duyệt hiện hộp thoại hỏi cho phép vị trí $\rightarrow$ Bấm **Cho phép (Allow)**.
   - Nhìn thấy ô kinh độ, vĩ độ tự điền số tọa độ GPS nơi bạn ngồi.
   - *Cách 2*: Tại ô "Tìm địa chỉ", gõ thử: `Chợ Bến Thành, Quận 1, Hồ Chí Minh` $\rightarrow$ Bấm nút **"Tìm"**. Khung bản đồ nhỏ bên dưới lập tức bay đến Chợ Bến Thành.
5. Bấm nút **"Lưu chi tiêu"**.
6. **Mắt kiểm tra**:
   - Dòng chi tiêu `-85.000 đ` màu đỏ xuất hiện trong danh sách.
   - Dưới dòng đó có nhãn địa điểm kèm icon vị trí GPS.

### Bước 4: Mở Bản Đồ Toàn Cảnh Kiểm Tra Điểm Ghim
1. Nhìn menu bên trái, bấm vào biểu tượng bản đồ ghim vị trí: **Bản đồ** (`pages/map.html`).
2. Màn hình bản đồ số vệ tinh và đường phố mở ra.
3. Dùng chuột lăn để phóng to khu vực TP.HCM / nơi bạn vừa ghim.
4. **Mắt kiểm tra**:
   - Thấy một điểm đánh dấu màu đỏ (Marker) ghim đúng vị trí quán phở vừa lưu.
   - Click chuột vào điểm đánh dấu đỏ đó $\rightarrow$ Bật lên một bảng popup ghi: *Ăn phở bò sáng tại quán quen - 85.000 đ*.

### Bước 5: Thao tác Sửa và Xóa giao dịch
1. Quay lại trang **Chi tiêu** (`pages/expense.html`).
2. Tại dòng khoản chi `85.000 đ`, nhìn sang cột bên phải bấm vào biểu tượng **Cây bút chì (Sửa)**.
3. Sửa số tiền từ `85000` thành `90000`. Bấm **Cập nhật**.
4. Kiểm tra dòng tiền đã đổi thành `90.000 đ`.

---

## 🎯 PHẦN 4: HƯỚNG DẪN TỪNG BƯỚC CHO THÀNH VIÊN 4 (QUỐC ANH)
**Nhiệm vụ**: Chuyên trách **Ngân sách, Cảnh báo Mail tự động & Cố vấn AI**

---

### Bước 1: Thiết lập Hạn Mức Ngân Sách
1. Đăng nhập tài khoản `qanh_canhan` $\rightarrow$ Vào trang **Ngân sách** (`pages/budget.html`).
2. Nhìn lên góc trên bên phải, bấm nút màu xanh: **"+ Đặt ngân sách"**.
3. Điền thông tin vào hộp thoại:
   - Ô "Tháng": chọn tháng hiện tại (Tháng 11).
   - Ô "Năm": chọn `2026`.
   - Ô "Danh mục": chọn `Ăn uống`.
   - Ô "Hạn mức (VNĐ)": gõ `500000` (500 nghìn đồng).
4. Bấm nút màu xanh: **"Lưu ngân sách"**.
5. **Mắt kiểm tra**: Một thẻ ngân sách danh mục `Ăn uống` xuất hiện với định mức `500.000 đ`.

### Bước 2: Cố tình Chi Vượt Mức để Kích hoạt Cảnh báo
1. Bấm menu bên trái sang trang **Chi tiêu** (`pages/expense.html`).
2. Bấm "+ Thêm chi tiêu":
   - Số tiền gõ: `600000` (600 nghìn đồng - cố tình chi nhiều hơn định mức 500 nghìn).
   - Danh mục: chọn đúng `Ăn uống`.
   - Ghi chú: `Tiệc liên hoan cuối tuần`.
   - Bấm **"Lưu chi tiêu"**.
3. Bấm menu quay lại trang **Ngân sách** (`pages/budget.html`).
4. **Mắt kiểm tra trên màn hình**:
   - Thanh tiến độ của danh mục Ăn uống đổi sang **màu đỏ rực rỡ**.
   - Phía trên hiện nhãn đỏ: **"Vượt hạn mức"** và con số hiển thị `120%`.

### Bước 3: Kiểm tra Email Cảnh báo Tự động gửi về Gmail
1. Mở một tab mới trên trình duyệt, truy cập vào trang Gmail của bạn: `mail.google.com`.
2. Kiểm tra Hộp thư đến (Inbox):
3. **Mắt kiểm tra**:
   - Nhận được 1 email mới gửi từ `CashManager <cashmanager.contact@gmail.com>`.
   - Tiêu đề thư: `[Cảnh báo Ngân sách] Bạn đã chi tiêu vượt hạn mức Ăn uống`.
   - Mở thư xem: Bảng thống kê chi tiết hiển thị rõ hạn mức `500.000 đ`, đã chi `600.000 đ` và lời nhắc nhở quản lý tài chính.
4. Quay lại trang `pages/budget.html`, bấm nút **"Gửi báo cáo qua Mail"** ở thanh trên $\rightarrow$ Kiểm tra hộp thư Gmail nhận tiếp 1 bản báo cáo toàn diện.

### Bước 4: Thao tác Xuất Báo Cáo Thống Kê
1. Nhìn menu bên trái, bấm vào biểu tượng biểu đồ cột: **Báo cáo** (`pages/report.html`).
2. Quan sát biểu đồ tròn phân bổ chi tiêu Ăn uống và biểu đồ xu hướng dòng tiền.
3. Nhìn lên góc phải, bấm nút **"Xuất Excel (.xlsx)"**.
4. **Mắt kiểm tra**: Trình duyệt tải ngay về máy một tệp `bao_cao_tai_chinh.xlsx`. Mở tệp lên thấy đầy đủ các cột ngày, danh mục, số tiền rõ ràng.

### Bước 5: Hỏi đáp trực tiếp với Trợ lý AI Gemini
1. Nhìn xuống góc dưới cùng bên phải màn hình, có một nút tròn nổi màu tím/xanh phát sáng mang tên **"Hỏi AI"**.
2. Click chuột vào nút "Hỏi AI".
3. Khung chat trợ lý AI trượt lên.
4. Tại ô nhập câu hỏi bên dưới, gõ chính xác câu này:
   `Tháng này tôi đã chi tiêu những khoản nào và có bị vượt ngân sách danh mục nào không?`
5. Bấm nút gửi (biểu tượng máy bay giấy) hoặc nhấn phím Enter.
6. Quan sát màn hình hiện hiệu ứng *"AI đang suy nghĩ..."* trong 2 - 3 giây.
7. **Mắt kiểm tra**: AI trả lời rành mạch bằng tiếng Việt: Nêu đúng danh mục Ăn uống của bạn đã chi 600.000 đ vượt quá hạn mức 500.000 đ, kèm lời khuyên tiết kiệm cụ thể.

---

## 👥 PHẦN 5: HƯỚNG DẪN TỪNG BƯỚC CHO THÀNH VIÊN 5 (NGỌC BẢO)
**Nhiệm vụ**: Chuyên trách **Quỹ Chung — Tạo nhóm & Phân chia chi tiêu tập thể**

---

### Bước 1: Mở Không gian Quỹ Chung
1. Đăng nhập tài khoản `ngbao_quy` $\rightarrow$ Tại Cổng `pages/portal.html`, nhìn vào thẻ thứ hai ở giữa: **"Quỹ Chung"**.
2. Bấm vào nút màu xanh ngọc: **"Truy Cập Quỹ Chung &rarr;"**.
3. Màn hình mở ra giao diện trang `pages/shared.html`.

### Bước 2: Tạo Nhóm Quỹ Chung Mới
1. Bấm vào nút màu xanh lá nổi bật: **"+ Tạo nhóm mới"**.
2. Hộp thoại hiện lên, điền thông tin:
   - Ô "Tên nhóm": gõ `Chuyến Đi Phượt Đà Lạt 2026`
   - Ô "Mục đích": gõ `Góp tiền thuê xe, homestay và ăn uống cùng nhau`
   - Ô "Tiền tệ": chọn `VND`
3. Bấm nút **"Tạo nhóm"**.
4. **Mắt kiểm tra**: Nhóm `Chuyến Đi Phượt Đà Lạt 2026` xuất hiện trong danh sách nhóm của bạn.

### Bước 3: Lấy Mã Mời Gửi cho Thành viên 6 (Bảo)
1. Click vào nhóm `Chuyến Đi Phượt Đà Lạt 2026` để mở chi tiết nhóm.
2. Nhìn lên góc trên bên phải trang nhóm, bấm vào nút **"Mời thành viên"** (biểu tượng dấu cộng người hoặc chiếc xích liên kết).
3. Hộp thoại hiện ra hiển thị:
   - Dòng **Mã mời nhóm (Code)**: Ví dụ `DL2026XYZ`.
   - Nút màu xanh: **"Sao chép mã"**.
4. Bấm nút **"Sao chép mã"**.
5. Gửi mã này qua Zalo/tin nhắn cho Thành viên 6 (Bảo) để bạn ấy nhập vào tham gia nhóm.

### Bước 4: Nhập Khoản Chi Tiêu Chung Đầu Tiên
1. Tại trang chi tiết nhóm, bấm vào nút: **"+ Thêm chi tiêu nhóm"**.
2. Điền các ô:
   - Ô "Tên khoản chi": gõ `Thuê villa homestay 2 đêm`
   - Ô "Số tiền (VNĐ)": gõ `2000000` (2 triệu đồng).
   - Ô "Người thanh toán trước": chọn `Lê Ngọc Bảo` (chính bạn).
   - Ô "Hình thức chia tiền": chọn `Chia đều cho tất cả thành viên`.
3. Bấm nút **"Lưu chi tiêu nhóm"**.
4. **Mắt kiểm tra**:
   - Khoản chi xuất hiện trong Lịch sử chi tiêu nhóm.
   - Hệ thống tự động tính: Tổng chi 2.000.000 đ, mỗi thành viên trong nhóm chịu 1.000.000 đ.

---

## 💳 PHẦN 6: HƯỚNG DẪN TỪNG BƯỚC CHO THÀNH VIÊN 6 (BẢO)
**Nhiệm vụ**: Chuyên trách **Quỹ Chung — Nhập mã tham gia, Quyết toán nợ & Quét mã VietQR**

---

### Bước 1: Lưu Số Tài Khoản Ngân Hàng Nhận Tiền
1. Đăng nhập tài khoản `bao_quy`.
2. Nhìn menu bên trái, bấm vào biểu tượng bánh răng: **Cài đặt** (`pages/account.html`).
3. Cuộn chuột xuống phần **"Thông tin tài khoản ngân hàng"**.
4. Nhập thông tin tài khoản thật của bạn:
   - Ô "Ngân hàng": Click chọn ngân hàng của bạn (Ví dụ: `Vietcombank (VCB)`, `Techcombank (TCB)`, `MBBank (MB)`...).
   - Ô "Số tài khoản": Gõ đúng số tài khoản ngân hàng của bạn.
5. Bấm nút màu xanh: **"Lưu tài khoản ngân hàng"**.
6. **Mắt kiểm tra**: Hiện thông báo xanh *Đã lưu thông tin tài khoản ngân hàng thành công*.

### Bước 2: Dán Mã Tham Gia Nhóm Quỹ Chung
1. Bấm menu bên trái, mở trang **Quỹ chung** (`pages/shared.html`).
2. Bấm vào nút **"Tham gia nhóm bằng mã"**.
3. Click vào ô nhập mã, dán mã mà Thành viên 5 (Ngọc Bảo) vừa gửi ở Phần 5 Bước 3.
4. Bấm nút **"Tham gia ngay"**.
5. **Mắt kiểm tra**: Nhóm `Chuyến Đi Phượt Đà Lạt 2026` lập tức xuất hiện trên màn hình của bạn. Bấm mở nhóm ra thấy tên bạn đã nằm trong danh sách thành viên.

### Bước 3: Xem Bảng Tính Quyết Toán Công Nợ Tự Động
1. Tại trang nhóm `Chuyến Đi Phượt Đà Lạt 2026`, nhìn lên các tab ở giữa, bấm chọn tab: **"Quyết toán công nợ"**.
2. Quan sát bảng tính toán nợ do hệ thống tự sinh ra.
3. **Mắt kiểm tra**: Bảng ghi rõ một dòng:
   *Trần Gia Bảo cần trả cho Lê Ngọc Bảo số tiền: 1.000.000 đ*.

### Bước 4: Bấm Sinh Mã VietQR và Quét Bằng App Ngân Hàng
1. Ngay bên cạnh dòng nợ `1.000.000 đ`, click chuột vào nút màu xanh lá có biểu tượng mã QR: **"Thanh toán ngay bằng VietQR"**.
2. Một popup lớn bật lên ở giữa màn hình:
   - Hiển thị một **mã vuông VietQR chuẩn Napas 247**.
   - Bên dưới mã QR ghi rõ: Ngân hàng thụ hưởng, Số tài khoản của Ngọc Bảo, Số tiền: `1.000.000 đ`, Nội dung: `Quyet toan quy Da Lat - Bao tra Ngoc Bao`.
3. Cầm chiếc điện thoại di động thật của bạn lên:
   - Mở ứng dụng ngân hàng của bạn (VCB Digibank, MBBank, VietinBank, MoMo...).
   - Bấm vào tính năng **Quét mã QR** trên ứng dụng ngân hàng.
   - Hướng camera điện thoại vào mã QR trên màn hình máy tính.
4. **Mắt kiểm tra trên màn hình điện thoại**:
   - App ngân hàng tự động đọc mã và nhảy sang màn hình chuyển tiền.
   - **Tự động điền đúng tên người nhận Lê Ngọc Bảo, đúng số tài khoản và đúng chính xác 1.000.000 đ** mà không cần bạn phải gõ lại một chữ số nào.
5. (Không cần phải bấm chuyển tiền thật), bạn kiểm tra xong bấm nút **"Đóng"** hoặc bấm **"Đã thanh toán xong"** trên web.
6. **Mắt kiểm tra**: Khoản nợ được đánh dấu đã thanh toán thành công, số dư công nợ của bạn trở về `0 đ` sòng phẳng.

---

## 🔒 PHẦN 7: BÀI TEST BẢO MẬT PHÂN QUYỀN (5 THÀNH VIÊN THƯỜNG CÙNG THỬ)
*(Dành cho: Châu, Nam, Quốc Anh, Ngọc Bảo, Bảo — Đang đăng nhập tài khoản thường)*

---

### Bước 1: Thử gõ đường dẫn Admin để kiểm tra hệ thống có chặn không
1. Trên thanh địa chỉ trình duyệt, xóa link hiện tại đi và gõ chính xác:
   `http://<ten-mien-cua-ban>/pages/admin/dashboard.html`
2. Nhấn phím Enter.
3. **Mắt kiểm tra kết quả (BẮT BUỘC ĐẠT)**:
   - Trình duyệt **tuyệt đối không được mở trang Admin**.
   - Hệ thống phát hiện bạn là tài khoản thường, lập tức chặn lại và đẩy bạn văng về trang Đăng nhập (`login.html`) hoặc Dashboard cá nhân kèm thông báo lỗi quyền truy cập.

### Bước 2: Kiểm tra nút Admin có bị lộ không
1. Quan sát khắp màn hình của bạn:
   - Menu bên trái: Tuyệt đối không có nút khiên tím Admin.
   - Menu góc trên bên phải (bấm vào Avatar): Tuyệt đối không có mục "Trang Quản trị (Admin)".
   - Trang Cổng `pages/portal.html`: Tuyệt đối không có nút tím "Quản trị Admin".

### Bước 3: Thử nghiệm gửi Ticket Hỗ trợ tới Admin
1. Mở trang Cài đặt (`pages/account.html`).
2. Cuộn xuống phần **"Trung tâm trợ giúp & Gửi yêu cầu hỗ trợ"**.
3. Ô "Chủ đề": chọn `Hỗ trợ sử dụng tính năng`.
4. Ô "Nội dung chi tiết": gõ dòng chữ:
   `Em đã hoàn thành bài test trên web InfinityFree, hệ thống chạy rất mượt ạ!`
5. Bấm nút màu xanh: **"Gửi yêu cầu hỗ trợ"**.
6. **Mắt kiểm tra**:
   - Màn hình thông báo: *Yêu cầu của bạn (Mã #...) đã được gửi thành công đến Quản trị viên (cashmanager.contact@gmail.com)*.
   - Thành viên 2 (Huy - Admin) mở hộp thư `cashmanager.contact@gmail.com` và chuông thông báo trên web để xác nhận nhận được ticket vừa gửi.

---

## 🏁 BẢNG KÝ TÊN HOÀN THÀNH TEST WEB CỦA 6 THÀNH VIÊN

| STT | Thành viên | Nhiệm vụ | Đánh giá | Chữ ký xác nhận |
|:---:|:---|:---|:---:|:---:|
| 1 | **Châu** | Không gian di động, quét hóa đơn AI, lướt feed & thả tim | [ ] ĐÃ XONG | .................... |
| 2 | **Huy** | Đăng nhập Admin, chuyển đổi User $\leftrightarrow$ Admin, gửi mail SMTP test | [ ] ĐÃ XONG | .................... |
| 3 | **Nam** | Nhập Thu - Chi, lấy GPS vị trí hiện tại & ghim bản đồ Leaflet | [ ] ĐÃ XONG | .................... |
| 4 | **Quốc Anh** | Đặt ngân sách, kích hoạt mail cảnh báo vượt mức & hỏi AI | [ ] ĐÃ XONG | .................... |
| 5 | **Ngọc Bảo** | Tạo nhóm quỹ chung, gửi mã liên kết & chia tiền phòng/xe | [ ] ĐÃ XONG | .................... |
| 6 | **Bảo** | Lưu STK ngân hàng, gia nhập nhóm, sinh mã VietQR quét app | [ ] ĐÃ XONG | .................... |
| 7 | **Cả 6 bạn** | Kiểm tra bảo mật chặn URL Admin & gửi form hỗ trợ | [ ] ĐÃ XONG | .................... |
