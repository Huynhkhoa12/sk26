
import * as readline from "node:readline/promises";

type ID = string;

interface DateOfBirth {
  day: number;
  month: number;
  year: number;
}

interface Student {
  id: ID;
  name: string;
  dob: DateOfBirth;
  math: number;
  physic: number;
  english: number;
}

// ================= READLINE =================

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ================= ARRAY =================

const students: Student[] = [];

// ================= HELPERS =================

// Kiểm tra mảng rỗng
const checkEmptyArray = (students: Student[]): void => {
  if (students.length === 0) {
    throw new Error("Students array is empty.");
  }
};

// Tính điểm trung bình
const getAverage = (student: Student): number => {
  return (student.math + student.physic + student.english) / 3;
};

// Tạo ID tự động
const calculateId = (): string => {
  if (students.length === 0) return "S001";

  const numberedIdArr = students.map((s) =>
    Number(s.id.replace("S", "")),
  );

  const maxNumber = Math.max(...numberedIdArr);

  return "S" + String(maxNumber + 1).padStart(3, "0");
};

// Xử lý lỗi
const performAction = async (
  action: () => void | Promise<void>,
): Promise<void> => {
  try {
    await action();
  } catch (error) {
    console.error(
      error instanceof Error ? error.message : error,
    );
  }
};

// Kiểm tra ngày sinh hợp lệ
const isValidDate = (
  day: number,
  month: number,
  year: number,
): boolean => {
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
};

// ================= PRINT =================

// Format dữ liệu sinh viên
const formattedRowStudents = (
  students: Student[],
): Record<string, string>[] => {
  return students.map((student) => ({
    id: student.id,
    name: student.name,
    dob: `${student.dob.day}-${student.dob.month}-${student.dob.year}`,
    math: String(student.math),
    physic: String(student.physic),
    english: String(student.english),
    average: getAverage(student).toFixed(2),
  }));
};

// In danh sách sinh viên
const printStudents = (students: Student[]): void => {
  checkEmptyArray(students);

  console.table(formattedRowStudents(students));
};

// ================= ENTER =================

// Nhập tên
const askName = async (prompt: string): Promise<string> => {
  while (true) {
    const rawName = await rl.question(prompt);
    const trimmedName = rawName.trim();

    if (trimmedName !== "") {
      return trimmedName;
    }

    console.log("Invalid name. Enter again.");
  }
};

// Nhập số
const askNumber = async (
  prompt: string,
  min: number,
  max: number,
  integer = false,
): Promise<number> => {
  while (true) {
    const raw = (await rl.question(prompt)).trim();
    const value = Number(raw);

    const valid =
      raw !== "" &&
      Number.isFinite(value) &&
      value >= min &&
      value <= max &&
      (!integer || Number.isInteger(value));

    if (valid) return value;

    console.log(
      `Invalid number. Enter ${
        integer ? "an integer" : "a number"
      } from ${min} to ${max}.`,
    );
  }
};

// Nhập ngày sinh
const askDateOfBirth = async (): Promise<DateOfBirth> => {
  while (true) {
    console.log("----------Date of birth----------");

    const day = await askNumber("Enter day: ", 1, 31, true);
    const month = await askNumber("Enter month: ", 1, 12, true);
    const year = await askNumber(
      "Enter year: ",
      1980,
      new Date().getFullYear(),
      true,
    );

    if (isValidDate(day, month, year)) {
      return { day, month, year };
    }

    console.log("Invalid date of birth. Please enter again.");
  }
};

// Nhập thông tin một sinh viên
const enterStudent = async (): Promise<Student> => {
  const id = calculateId();

  console.log(`Student ID: ${id}`);

  const name = await askName("Enter name: ");
  const dob = await askDateOfBirth();

  const math = await askNumber("Enter math: ", 0, 10);
  const physic = await askNumber("Enter physic: ", 0, 10);
  const english = await askNumber("Enter english: ", 0, 10);

  return {
    id,
    name,
    dob,
    math,
    physic,
    english,
  };
};

// Nhập nhiều sinh viên
const enterStudents = async (): Promise<void> => {
  const n = await askNumber(
    "Enter the number of students: ",
    1,
    100,
    true,
  );

  for (let i = 0; i < n; i++) {
    console.log(`----------Student (${i + 1})----------`);

    const student = await enterStudent();

    students.push(student);

    console.log(`Added student ${student.id} successfully.`);
  }
};

// ================= SORT =================

// Sắp xếp ngẫu nhiên
const sortRandom = (): void => {
  checkEmptyArray(students);

  const copyStudents = [...students];

  for (let i = copyStudents.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copyStudents[i], copyStudents[j]] = [
      copyStudents[j],
      copyStudents[i],
    ];
  }

  console.log("Students sorted randomly:");
  printStudents(copyStudents);
};

// Sắp xếp điểm trung bình tăng dần
const sortAscByAverage = (): void => {
  checkEmptyArray(students);

  const copyStudents = [...students];

  copyStudents.sort(
    (a, b) => getAverage(a) - getAverage(b),
  );

  console.log("Students sorted by average (ascending):");
  printStudents(copyStudents);
};

// Sắp xếp điểm trung bình giảm dần
const sortDesByAverage = (): void => {
  checkEmptyArray(students);

  const copyStudents = [...students];

  copyStudents.sort(
    (a, b) => getAverage(b) - getAverage(a),
  );

  console.log("Students sorted by average (descending):");
  printStudents(copyStudents);
};

// ================= SEARCH =================

// Tìm kiếm sinh viên theo tên
const searchByName = async (): Promise<void> => {
  checkEmptyArray(students);

  const rawName = await askName(
    "Enter the name you want to search: ",
  );

  const normalizedName = rawName.toLowerCase();

  const foundStudents = students.filter((s) =>
    s.name.toLowerCase().includes(normalizedName),
  );

  if (foundStudents.length === 0) {
    throw new Error(
      `Cannot find any student with name (${rawName}).`,
    );
  }

  console.log(`Found ${foundStudents.length} student(s):`);

  printStudents(foundStudents);
};

// ================= FILTER =================

// Lọc sinh viên theo điểm trung bình và điểm từng môn
const filterStudentsByAverageAndGrades =
  async (): Promise<void> => {
    checkEmptyArray(students);

    const minAverage = await askNumber(
      "Enter minimum average to filter: ",
      0,
      10,
    );

    const minGrades = await askNumber(
      "Enter minimum grades to filter: ",
      0,
      10,
    );

    const foundStudents = students.filter(
      (s) =>
        getAverage(s) >= minAverage &&
        s.math >= minGrades &&
        s.physic >= minGrades &&
        s.english >= minGrades,
    );

    if (foundStudents.length === 0) {
      throw new Error(
        `Cannot find students with average >= ${minAverage} and each subject's grade >= ${minGrades}.`,
      );
    }

    console.log(`Found ${foundStudents.length} student(s):`);

    printStudents(foundStudents);
  };

// ================= MENUS =================

// Menu chính
const askMainMenu = async (): Promise<void> => {
  while (true) {
    const choice = await askNumber(
      `
============ MAIN MENU =============
1. Add students
2. Print students
3. Sort
4. Search
5. Filter
0. Exit
====================================
Enter your choice (0-5): `,
      0,
      5,
      true,
    );

    switch (choice) {
      case 1:
        await performAction(() => enterStudents());
        break;

      case 2:
        await performAction(() => printStudents(students));
        break;

      case 3:
        await performAction(() => askSortMenu());
        break;

      case 4:
        await performAction(() => searchByName());
        break;

      case 5:
        await performAction(
          () => filterStudentsByAverageAndGrades(),
        );
        break;

      case 0:
        console.log("Exiting program. Goodbye!");
        rl.close();
        return;
    }
  }
};

// Menu sắp xếp
const askSortMenu = async (): Promise<void> => {
  while (true) {
    const choice = await askNumber(
      `
============ SORT MENU =============
1. Sort random
2. Sort ascending by average
3. Sort descending by average
0. Main Menu
====================================
Enter your choice (0-3): `,
      0,
      3,
      true,
    );

    switch (choice) {
      case 1:
        await performAction(() => sortRandom());
        break;

      case 2:
        await performAction(() => sortAscByAverage());
        break;

      case 3:
        await performAction(() => sortDesByAverage());
        break;

      case 0:
        return;
    }
  }
};

// ================= MAIN =================

try {
  await askMainMenu();
} catch (error) {
  console.error(
    error instanceof Error ? error.message : error,
  );
} finally {
  rl.close();
}
