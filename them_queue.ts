
class Queue<T> {
    private items: T[] = [];

    enqueue(item: T): void {
        this.items.push(item);
    }

    dequeue(): T | undefined {
        return this.items.shift();
    }

    toArray(): T[] {
        return this.items;
    }
}

const q = new Queue<number>();

q.enqueue(10);
q.enqueue(20);
q.enqueue(30);

console.log(q.toArray());

console.log("Lấy ra:", q.dequeue());
console.log("Còn lại:", q.toArray());
