
// 1. KHAI BÁO CẤU TRÚC MÓN ĂN

interface MonAn {                 // Tạo Interface MonAn để quy định cấu trúc mỗi món ăn
    ma: string;                    // Thuộc tính ma có kiểu dữ liệu chuỗi
    ten: string;                   // Thuộc tính ten có kiểu dữ liệu chuỗi
    gia: number;                   // Thuộc tính gia có kiểu dữ liệu số
}                                  // Kết thúc Interface MonAn


// 2. KHAI BÁO OBJECT LƯU DANH SÁCH MÓN ĂN

let danhSachMon: { [key: string]: MonAn } = { // Tạo Object, Key là chuỗi, Value có cấu trúc MonAn

    MA01: {                        // MA01 là Key của món ăn thứ nhất
        ma: "MA01",                 // Mã món ăn
        ten: "Hamburger",           // Tên món ăn
        gia: 35000                  // Giá bán
    },                              // Kết thúc Object món ăn MA01

    MA02: {                        // MA02 là Key của món ăn thứ hai
        ma: "MA02",                 // Mã món ăn
        ten: "Pizza",               // Tên món ăn
        gia: 80000                  // Giá bán
    },                              // Kết thúc Object món ăn MA02

    MA03: {                        // MA03 là Key của món ăn thứ ba
        ma: "MA03",                 // Mã món ăn
        ten: "Gà rán",              // Tên món ăn
        gia: 40000                  // Giá bán
    }                               // Kết thúc Object món ăn MA03

};                                  // Kết thúc Object danhSachMon


// 3. LẤY CÁC PHẦN TỬ HTML

const form = document.getElementById("formMonAn") as HTMLFormElement;
// Lấy form nhập món ăn từ HTML

const danhSach = document.getElementById("danhSach") as HTMLTableSectionElement;
// Lấy phần tbody để hiển thị danh sách món ăn

const thongBao = document.getElementById("thongBao") as HTMLParagraphElement;
// Lấy thẻ p để hiển thị thông báo thêm hoặc xóa món ăn


// 4. HÀM HIỂN THỊ DANH SÁCH MÓN ĂN

function hienThi(): void {         // Khai báo hàm hienThi, không trả về giá trị

    danhSach.innerHTML = "";       // Xóa nội dung cũ trong bảng trước khi hiển thị lại

    for (let ma in danhSachMon) {  // Duyệt qua từng Key trong Object danhSachMon

        let mon = danhSachMon[ma]; // Lấy thông tin món ăn tương ứng với Key hiện tại

        let row = document.createElement("tr"); // Tạo một hàng mới trong bảng

        let tdMa = document.createElement("td"); // Tạo ô chứa mã món ăn
        tdMa.textContent = mon.ma;                // Gán mã món ăn vào ô

        let tdTen = document.createElement("td"); // Tạo ô chứa tên món ăn
        tdTen.textContent = mon.ten;              // Gán tên món ăn vào ô

        let tdGia = document.createElement("td"); // Tạo ô chứa giá bán
        tdGia.textContent = mon.gia.toLocaleString("vi-VN") + " VNĐ";
        // Hiển thị giá bán theo định dạng tiền Việt Nam

        let tdThaoTac = document.createElement("td"); // Tạo ô chứa nút thao tác

        let btnXoa = document.createElement("button"); // Tạo nút Xóa
        btnXoa.textContent = "Xóa";                    // Đặt chữ Xóa trên nút

        btnXoa.addEventListener("click", function () { // Lắng nghe sự kiện nhấn nút

            xoaMon(mon.ma);          // Gọi hàm xóa theo mã món ăn được chọn

        });                          // Kết thúc sự kiện click

        tdThaoTac.appendChild(btnXoa); // Đưa nút Xóa vào ô thao tác

        row.appendChild(tdMa);       // Đưa ô mã món vào hàng
        row.appendChild(tdTen);      // Đưa ô tên món vào hàng
        row.appendChild(tdGia);      // Đưa ô giá bán vào hàng
        row.appendChild(tdThaoTac);  // Đưa ô thao tác vào hàng

        danhSach.appendChild(row);   // Đưa hàng vừa tạo vào bảng HTML

    }                                // Kết thúc vòng lặp for...in

}                                    // Kết thúc hàm hienThi


// 5. HÀM THÊM MÓN ĂN

form.addEventListener("submit", function (event) { // Xử lý khi người dùng gửi form

    event.preventDefault();        // Ngăn trang web tự tải lại khi gửi form

    let ma = (document.getElementById("maMon") as HTMLInputElement)
        .value.trim().toUpperCase();
    // Lấy mã món, xóa khoảng trắng đầu cuối và chuyển thành chữ in hoa

    let ten = (document.getElementById("tenMon") as HTMLInputElement)
        .value.trim();
    // Lấy tên món ăn và xóa khoảng trắng đầu cuối

    let gia = Number(
        (document.getElementById("gia") as HTMLInputElement).value
    );
    // Lấy giá bán và chuyển dữ liệu từ chuỗi sang kiểu số


    // KIỂM TRA MÃ MÓN CÓ BỊ TRÙNG KHÔNG

    if (Object.prototype.hasOwnProperty.call(danhSachMon, ma)) {
        // Kiểm tra Object đã tồn tại Key có tên bằng mã món vừa nhập hay chưa

        thongBao.textContent = "Mã món đã tồn tại!";
        // Hiển thị thông báo nếu mã món bị trùng

        return;                    // Dừng hàm, không thêm món ăn
    }                                // Kết thúc điều kiện kiểm tra mã trùng


    // KIỂM TRA DỮ LIỆU ĐẦU VÀO

    if (ma === "" || ten === "" || !Number.isFinite(gia) || gia < 0) {
        // Kiểm tra mã trống, tên trống, giá không hợp lệ hoặc giá âm

        thongBao.textContent = "Thông tin không hợp lệ!";
        // Hiển thị thông báo dữ liệu không hợp lệ

        return;                    // Dừng hàm nếu dữ liệu nhập sai
    }                                // Kết thúc điều kiện kiểm tra


    // THÊM MÓN ĂN VÀO OBJECT

    danhSachMon[ma] = {            // Tạo một Key mới trong Object bằng mã món vừa nhập

        ma: ma,                    // Lưu mã món ăn
        ten: ten,                  // Lưu tên món ăn
        gia: gia                   // Lưu giá bán

    };                             // Kết thúc Object món ăn mới


    thongBao.textContent = "Thêm món ăn thành công!";
    // Hiển thị thông báo thêm món thành công

    form.reset();                  // Xóa nội dung các ô nhập sau khi thêm

    hienThi();                     // Gọi lại hàm hiển thị để cập nhật danh sách

});                                // Kết thúc sự kiện submit


// 6. HÀM XÓA MÓN ĂN

function xoaMon(ma: string): void { // Khai báo hàm xóa, nhận mã món kiểu chuỗi

    if (confirm("Bạn có chắc muốn xóa món ăn này không?")) {
        // Hiển thị hộp thoại xác nhận trước khi xóa

        delete danhSachMon[ma];    // Xóa Key và Value tương ứng khỏi Object

        thongBao.textContent = "Xóa món ăn thành công!";
        // Hiển thị thông báo xóa thành công

        hienThi();                 // Cập nhật lại bảng sau khi xóa

    }                              // Kết thúc điều kiện xác nhận xóa

}                                  // Kết thúc hàm xoaMon


// 7. HIỂN THỊ DỮ LIỆU KHI MỞ WEBSITE

hienThi();                         // Gọi hàm hiển thị để đưa các món ăn có sẵn lên bảng
