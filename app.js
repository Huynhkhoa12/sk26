"use strict";
// 1. Khai báo cấu trúc món ăn
// 2. Khai báo Object lưu danh sách món ăn
let danhSachMon = {
    MA01: {
        ma: "MA01",
        ten: "Hamburger",
        gia: 35000
    },
    MA02: {
        ma: "MA02",
        ten: "Pizza",
        gia: 80000
    },
    MA03: {
        ma: "MA03",
        ten: "Gà rán",
        gia: 40000
    }
};
// 3. Lấy các phần tử HTML
const form = document.getElementById("formMonAn");
const danhSach = document.getElementById("danhSach");
const thongBao = document.getElementById("thongBao");
// 4. Hiển thị danh sách món ăn
function hienThi() {
    danhSach.innerHTML = "";
    for (let ma in danhSachMon) {
        let mon = danhSachMon[ma];
        let row = document.createElement("tr");
        let tdMa = document.createElement("td");
        tdMa.textContent = mon.ma;
        let tdTen = document.createElement("td");
        tdTen.textContent = mon.ten;
        let tdGia = document.createElement("td");
        tdGia.textContent = mon.gia.toLocaleString("vi-VN") + " VNĐ";
        let tdThaoTac = document.createElement("td");
        let btnXoa = document.createElement("button");
        btnXoa.textContent = "Xóa";
        btnXoa.addEventListener("click", function () {
            xoaMon(mon.ma);
        });
        tdThaoTac.appendChild(btnXoa);
        row.appendChild(tdMa);
        row.appendChild(tdTen);
        row.appendChild(tdGia);
        row.appendChild(tdThaoTac);
        danhSach.appendChild(row);
    }
}
// 5. Thêm món ăn
form.addEventListener("submit", function (event) {
    event.preventDefault();
    let ma = document.getElementById("maMon")
        .value.trim().toUpperCase();
    let ten = document.getElementById("tenMon")
        .value.trim();
    let gia = Number(document.getElementById("gia").value);
    // Kiểm tra mã món có bị trùng không
    if (Object.prototype.hasOwnProperty.call(danhSachMon, ma)) {
        thongBao.textContent = "Mã món đã tồn tại!";
        return;
    }
    if (ma === "" || ten === "" || !Number.isFinite(gia) || gia < 0) {
        thongBao.textContent = "Thông tin không hợp lệ!";
        return;
    }
    // Thêm món ăn vào Object
    danhSachMon[ma] = {
        ma: ma,
        ten: ten,
        gia: gia
    };
    thongBao.textContent = "Thêm món ăn thành công!";
    form.reset();
    hienThi();
});
// 6. Xóa món ăn
function xoaMon(ma) {
    if (confirm("Bạn có chắc muốn xóa món ăn này không?")) {
        delete danhSachMon[ma];
        thongBao.textContent = "Xóa món ăn thành công!";
        hienThi();
    }
}
// 7. Hiển thị dữ liệu khi mở trang
hienThi();
