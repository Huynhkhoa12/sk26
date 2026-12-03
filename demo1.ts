
class Person {
    name: string;
    id: number;
    email: string;

    constructor(name: string, id: number, email: string) {
        this.name = name;
        this.id = id;
        this.email = email;
    }

    introduce(): void {
        console.log(`Xin chào tôi tên là ${this.name}, và đây là mail của tôi ${this.email}.`);
    }
}

// Lớp Student kế thừa Person
class Student extends Person {
    major: string;

    constructor(name: string, id: number, email: string, major: string) {
        super(name, id, email);
        this.major = major;
    }

    study(): void {
        console.log(`Xin chào tôi tên là ${this.name}. Tôi đang học ngành ${this.major}.`);
    }
}

// Lớp Teacher kế thừa Person
class Teacher extends Person {
    subject: string;

    constructor(name: string, id: number, email: string, subject: string) {
        super(name, id, email);
        this.subject = subject;
    }

    teach(): void {
        console.log(`Xin chào tôi tên là ${this.name}. Tôi đang dạy môn ${this.subject}.`);
    }
}

// Lớp Staff kế thừa Person
class Staff extends Person {
    department: string;

    constructor(name: string, id: number, email: string, department: string) {
        super(name, id, email);
        this.department = department;
    }

    work(): void {
        console.log(`Xin chào tôi tên là ${this.name}. Tôi đang làm việc tại phòng ${this.department}.`);
    }
}

// Khởi tạo đối tượng
const student1 = new Student(
    "Nguyen Van A",
    1,
    "NguyenvanA@gmail.com",
    "Khoa học máy tính"
);

const teacher1 = new Teacher(
    "Tran Van B",
    2,
    "TranVanB@gmail.com",
    "Toán"
);

const staff1 = new Staff(
    "Le Thi C",
    3,
    "LeThiC@gmail.com",
    "Phòng tài chính"
);

// Gọi phương thức
student1.introduce();
student1.study();

teacher1.introduce();
teacher1.teach();

staff1.introduce();
staff1.work();
