
class Animal {
    speak(): void {
        console.log("Sound");
    }
}

class Dog extends Animal {
    override speak(): void {
        console.log("Bark");
    }
}

class Cat extends Animal {
    override speak(): void {
        console.log("Meow");
    }
}

// Tạo mảng đối tượng
const animals: Animal[] = [new Dog(), new Cat()];
// Duyệt mảng
animals.forEach((a: Animal) => a.speak());
