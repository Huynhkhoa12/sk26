
import * as readline from "readline";

// =================================
// 1. Khai báo kiểu dữ liệu Product
// =================================

class Product {
    id: number;
    name: string;
    donGia: number;
    hinhAnh: string;

    constructor(id: number, name: string, donGia: number, hinhAnh: string) {
        this.id = id;
        this.name = name;
        this.donGia = donGia;
        this.hinhAnh = hinhAnh;
    }
}

// =================================
// 2. Khởi tạo danh sách 10 sản phẩm
// =================================

let products: Product[] = [
    new Product(1, "iPhone 15", 20000000, "iphone15.jpg"),
    new Product(2, "Samsung S24", 18000000, "samsung.jpg"),
    new Product(3, "MacBook Air", 25000000, "macbook.jpg"),
    new Product(4, "Dell XPS", 30000000, "dell.jpg"),
    new Product(5, "iPad Pro", 22000000, "ipad.jpg"),
    new Product(6, "AirPods Pro", 5000000, "airpods.jpg"),
    new Product(7, "Apple Watch", 8000000, "watch.jpg"),
    new Product(8, "Sony Headphone", 4000000, "sony.jpg"),
    new Product(9, "Asus Vivobook", 16000000, "asus.jpg"),
    new Product(10, "Logitech Mouse", 1000000, "mouse.jpg")
];

// =================================
// 3. READ - Hiển thị danh sách
// =================================

function showProducts(): void {
    console.log("\n===== DANH SÁCH SẢN PHẨM =====");

    if (products.length === 0) {
        console.log("Danh sách sản phẩm trống!");
        return;
    }

    products.forEach((p) => {
        console.log(
            `ID: ${p.id} | Tên: ${p.name} | Giá: ${p.donGia} | Ảnh: ${p.hinhAnh}`
        );
    });
}

// =================================
// 4. CREATE - Thêm sản phẩm
// =================================

function addProduct(product: Product): void {
    const exists = products.some(p => p.id === product.id);

    if (exists) {
        console.log("ID sản phẩm đã tồn tại!");
        return;
    }

    products.push(product);
    console.log("Thêm sản phẩm thành công!");
}

// =================================
// 5. UPDATE - Cập nhật sản phẩm
// =================================

function updateProduct(
    id: number,
    name: string,
    donGia: number,
    hinhAnh: string
): void {
    const product = products.find(p => p.id === id);

    if (!product) {
        console.log("Không tìm thấy sản phẩm!");
        return;
    }

    product.name = name;
    product.donGia = donGia;
    product.hinhAnh = hinhAnh;

    console.log("Cập nhật sản phẩm thành công!");
}

// =================================
// 6. DELETE - Xóa sản phẩm
// =================================

function deleteProduct(id: number): void {
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        console.log("Không tìm thấy sản phẩm!");
        return;
    }

    products.splice(index, 1);
    console.log("Xóa sản phẩm thành công!");
}

// =================================
// 7. SEARCH - Tìm kiếm sản phẩm
// =================================

function searchProduct(keyword: string): void {
    const result = products.filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase()) ||
        p.id.toString() === keyword
    );

    if (result.length === 0) {
        console.log("Không tìm thấy sản phẩm!");
        return;
    }

    console.log("\n===== KẾT QUẢ TÌM KIẾM =====");

    result.forEach(p => {
        console.log(
            `ID: ${p.id} | Tên: ${p.name} | Giá: ${p.donGia} | Ảnh: ${p.hinhAnh}`
        );
    });
}

// =================================
// 8. MENU CLI - Chương trình chính
// =================================

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu(): void {
    console.log("\n========== QUẢN LÝ SẢN PHẨM ==========");
    console.log("1. Hiển thị danh sách sản phẩm");
    console.log("2. Thêm sản phẩm");
    console.log("3. Cập nhật sản phẩm");
    console.log("4. Xóa sản phẩm");
    console.log("5. Tìm kiếm sản phẩm");
    console.log("0. Thoát chương trình");
    console.log("======================================");

    rl.question("Nhập lựa chọn của bạn: ", (choice) => {
        switch (choice) {
            case "1":
                showProducts();
                menu();
                break;

            case "2":
                rl.question("Nhập ID: ", (id) => {
                    rl.question("Nhập tên sản phẩm: ", (name) => {
                        rl.question("Nhập đơn giá: ", (price) => {
                            rl.question("Nhập hình ảnh: ", (image) => {
                                addProduct(
                                    new Product(
                                        Number(id),
                                        name,
                                        Number(price),
                                        image
                                    )
                                );
                                menu();
                            });
                        });
                    });
                });
                break;

            case "3":
                rl.question("Nhập ID cần cập nhật: ", (id) => {
                    rl.question("Nnpm install -D typescript ts-node @types/nodenpm install -D typescript ts-node @types/node
                        rl.question("Nhập đơn giá mới: ", (price) => {
                            rl.question("Nhập hình ảnh mới: ", (image) => {
                                updateProduct(
                                    Number(id),
                                    name,
                                    Number(price),
                                    image
                                );
                                menu();
                            });
                        });
                    });
                });
                break;

            case "4":
                rl.question("Nhập ID cần xóa: ", (id) => {
                    deleteProduct(Number(id));
                    menu();
                });
                break;

            case "5":
                rl.question("Nhập ID hoặc tên sản phẩm: ", (keyword) => {
                    searchProduct(keyword);
                    menu();
                });
                break;

            case "0":
                console.log("Đã thoát chương trình!");
                rl.close();
                break;

            default:
                console.log("Lựa chọn không hợp lệ!");
                menu();
                break;
        }
    });
}

// =================================
// 9. Chạy chương trình
// =================================

menu();
