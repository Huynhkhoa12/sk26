class stack<T> {
    private items: T[] = [];
    push(item: T): void {
        this.items.push(item);
    }
    toArray(): T[] {
        return this.items;
    }
}
const s= new stack<number>();
s.push(10);
console.log("Sau khi push 10: ",s.toArray());
s.push(20);
console.log("Sau khi push 20: ",s.toArray());
s.push(30);
console.log("Sau khi push 30: ",s.toArray());
s.push(40);
console.log("Sau khi push 40: ",s.toArray());
const s2= new stack<string>();
s2.push("javascript");
console.log("Sau khi push javascript: ",s2.toArray());
s2.push("typescript");
console.log("Sau khi push typescript: ",s2.toArray());
s2.push("Python");
console.log("Sau khi push Python: ",s2.toArray());
interface Student {
    id: number;
    name: string;
}
const s3=new stack<Student>();
s3.push({id:1,name:"Nguyen Van A"});
s3.push({id:2,name:"Nguyen Van B"});
s3.push({id:3,name:"Nguyen Van C"});
console.log(s3.toArray()[1].name);