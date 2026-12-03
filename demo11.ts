
function binarySearch(A: number[], x: number): number {
    let left = 0;
    let right = A.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (A[mid] === x) {
            return mid; // Trả về vị trí tìm thấy
        }

        if (A[mid] < x) {
            left = mid + 1; // Tìm nửa bên phải
        } else {
            right = mid - 1; // Tìm nửa bên trái
        }
    }

    return -1; // Không tìm thấy
}

// Khởi tạo mảng (phải được sắp xếp)
const A: number[] = [10, 20, 30, 40, 50, 60, 70, 80, 90];

// Giá trị cần tìm
const x: number = 30;

// Thực hiện tìm kiếm
const result: number = binarySearch(A, x);

// Hiển thị kết quả
if (result === -1) {
    console.log(`Không tìm thấy phần tử x = ${x}`);
} else {
    console.log(`Tìm thấy x = ${x} tại vị trí ${result}`);
}
