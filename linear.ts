// Hàm tìm kiếm tuyến tính
function linearSearch(A: number[], x: number): number {
    for (let i = 0; i < A.length; i++) {
        // Nếu tìm thấy phần tử có giá trị bằng x
        if (A[i] === x) {
            return i; // Trả về vị trí tìm thấy
        }
    }

    return -1; // Không tìm thấy
}

// Khởi tạo mảng
const A: number[] = [10, 50, 30, 70, 80, 60, 20, 90, 40];

// Giá trị cần tìm
const x: number = 20;

// Thực hiện tìm kiếm
const index: number = linearSearch(A, x);

// Hiển thị kết quả
if (index === -1) {
    console.log(`Không tìm thấy phần tử x = ${x}`);
} else {
    console.log(`Tìm thấy x = ${x} tại vị trí ${index}`);
}