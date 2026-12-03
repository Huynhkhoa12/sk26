
// =================================
// 1. Interface Student
// =================================
interface Student {
    id: number;
    name: string;
}

// =================================
// 2. Class NodeNut
// =================================
class NodeNut<T> {
    data: T;
    next: NodeNut<T> | null;

    constructor(data: T) {
        this.data = data;
        this.next = null;
    }
}

// =================================
// 3. Class LinkedListDS
// =================================
class LinkedListDS<T extends Student> {
    head: NodeNut<T> | null;
    tail: NodeNut<T> | null;

    constructor() {
        this.head = null;
        this.tail = null;
    }

    // Kiểm tra danh sách rỗng
    isEmpty(): boolean {
        return this.head === null;
    }

    // Thêm vào đầu danh sách
    prepend(data: T): void {
        const newNode = new NodeNut(data);

        // Nếu danh sách đang rỗng
        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
            return;
        }

        // Nối node mới vào đầu
        newNode.next = this.head;
        this.head = newNode;
    }

    // In danh sách theo dạng mũi tên
    print(): void {
        if (this.isEmpty()) {
            console.log("Danh sách rỗng!");
            return;
        }

        let current = this.head;
        let result = "[Sinh viên mới] -> ";

        while (current !== null) {
            result += `[${current.data.name}] -> `;
            current = current.next;
        }

        result += "null";

        console.log(result);
    }
}

// =================================
// 4. Khởi tạo danh sách sinh viên
// =================================
const studentList = new LinkedListDS<Student>();

// Kiểm tra danh sách ban đầu
console.log("Danh sách rỗng?", studentList.isEmpty());

// =================================
// 5. Thêm 4 sinh viên vào đầu danh sách
// =================================

studentList.prepend({
    id: 1,
    name: "Nguyễn Văn A"
});

studentList.prepend({
    id: 2,
    name: "Trần Thị B"
});

studentList.prepend({
    id: 3,
    name: "Lê Văn C"
});

studentList.prepend({
    id: 4,
    name: "Phạm Thị D"
});

// =================================
// 6. Hiển thị kết quả
// =================================

studentList.print();
