abstract class Vehicle {
    abstract move(): void;
}
class Car extends Vehicle {
    move(): void {
        console.log("Car driving");
    }
}
class Plane extends Vehicle {
    move(): void {
        console.log("Plane flying");
    }
}
const vehicles: Vehicle[] = [new Car(), new Plane()];
vehicles.forEach((v: Vehicle) => v.move());
