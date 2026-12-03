class Stack<T> {
    private items: T[] = [];
    push(item: T): void {
        this.items.push(item);
    }
    pop(): T | undefined {
        return this.items.pop();
    }  
    toArray(): T[] {
        return this.items;
    }   
}
const stack= new Stack<number>();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Before pop: ",stack.toArray());
const value=stack.pop();
console.log("Popped item: ", value);
console.log("After pop: ",stack.toArray());
