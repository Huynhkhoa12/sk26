
// =================================
// Student Class
// =================================

class Student {
    id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
}

// =================================
// Generic ListNode
// =================================

class ListNode<T> {
    data: T;
    next: ListNode<T> | null;

    constructor(data: T) {
        this.data = data;
        this.next = null;
    }
}

// =================================
// Tạo Student
// =================================

const student = new Student(
    1,
    "Huynh Dang Khoa"
);

// =================================
// Tạo Node<Student>
// =================================

const studentNode =
    new ListNode<Student>(student);

// =================================
// Hiển thị kết quả
// =================================

console.log("Thong tin ");

console.log(
    "ID:",
    studentNode.data.id
);

console.log(
    "Name:",
    studentNode.data.name
);

console.log(
    "Next:",
    studentNode.next
);
