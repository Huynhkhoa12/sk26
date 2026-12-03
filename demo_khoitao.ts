class ListNode<T> {
    date: T;
    next: ListNode<T> | null;

    constructor(date: T) {
        this.date = date;
        this.next = null;
    }
    print() {
        console.log(this.date)
    }
}
const node= new ListNode(10);
node.print()