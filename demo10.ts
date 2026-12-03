
// Khai báo kiểu dữ liệu Employee
interface Employee {
    id: number;
    name: string;
    age: number;
    salary: number;
}

// Hàm tìm kiếm tuyến tính
function linearSearch(A: string[], x: string): number {
    for (let i = 0; i < A.length; i++) {
        if (A[i] === x) {
            return i;
        }
    }
    return -1;
}

// Khởi tạo danh sách nhân viên
const employee: Employee[] = [
    { id: 1, name: "Nguyen Van A", age: 30, salary: 5000 },
    { id: 2, name: "Tran Thi B", age: 25, salary: 4000 },
    { id: 3, name: "Le Van C", age: 28, salary: 4500 }
];

// Tên nhân viên cần tìm
const targetname: string = "Tran Thi B";

// Thực hiện tìm kiếm
const index: number = linearSearch(
    employee.map(emp => emp.name),
    targetname
);

// Hiển thị kết quả
if (index === -1) {
    console.log(`Không tìm thấy nhân viên có tên ${targetname}`);
} else {
    const emp = employee[index];

    console.log(`Tìm thấy nhân viên có tên ${targetname}`);
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Age: ${emp.age}, Salary: ${emp.salary}`);
}
