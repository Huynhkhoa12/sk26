
class ListNode {
    data;
    next;

    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// ==Node<number>========================
// Tạo 
// ==========================
const numberNode = new ListNode(100);

// ==========================
// Tạo Node<string>
// ==========================
const stringNode = new ListNode("Hello");

// ==========================
// Hiển thị dữ liệu
// ==========================
console.log("=== Number Node ===");
console.log(numberNode);
console.log("Data:", numberNode.data);
console.log("Next:", numberNode.next);

