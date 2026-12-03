"use strict";
class ListNode {
    date;
    next;
    constructor(date) {
        this.date = date;
        this.next = null;
    }
    print() {
        console.log(this.date);
    }
}
const node = new ListNode(10);
node.print();
