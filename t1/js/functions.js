function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " VNĐ";
}

function validateProduct(name, price, quantity) {
    if (!name.trim()) {
        throw new Error("Tên sản phẩm không được để trống.");
    }

    if (price <= 0) {
        throw new Error("Giá phải lớn hơn 0.");
    }

    if (quantity <= 0) {
        throw new Error("Số lượng phải lớn hơn 0.");
    }
}

function addProduct(name, price, quantity) {
    validateProduct(name, price, quantity);

    const product = {
        id: Date.now(),
        name: name.trim(),
        price: Number(price),
        quantity: Number(quantity)
    };

    products.push(product);
}

function deleteProduct(id) {
    const index = products.findIndex(
        product => product.id === id
    );

    if (index === -1) {
        throw new Error("Không tìm thấy sản phẩm.");
    }

    products.splice(index, 1);
}

function findProduct(id) {
    return products.find(
        product => product.id === id
    );
}

function getProducts(keyword, filter) {
    keyword = keyword.trim().toLowerCase();

    return products.filter(product => {
        const matchName = product.name
            .toLowerCase()
            .includes(keyword);

        let matchPrice = true;

        if (filter === "cheap") {
            matchPrice = product.price < 100000;
        }

        if (filter === "expensive") {
            matchPrice = product.price > 100000;
        }

        return matchName && matchPrice;
    });
}

function getStatistics() {
    const totalQuantity = products.reduce(
        (total, product) => {
            return total + product.quantity;
        },
        0
    );

    const totalMoney = products.reduce(
        (total, product) => {
            return total + product.price * product.quantity;
        },
        0
    );

    return {
        totalProducts: products.length,
        totalQuantity,
        totalMoney
    };
}

function getProductNames() {
    return products.map(
        product => product.name
    );
}

function hasExpensiveProduct() {
    return products.some(
        product => product.price > 10000000
    );
}

function areProductsValid() {
    return products.every(
        product =>
            product.price > 0 &&
            product.quantity > 0
    );
}

function copyProducts() {
    return [...products];
}

function sum(...numbers) {
    return numbers.reduce(
        (total, number) => total + number,
        0
    );
}

function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

class Student {
    constructor(name) {
        this.name = name;
    }

    sayHello() {
        return "Xin chào " + this.name;
    }
}

function introduce(age, job) {
    return this.name + " - " + age + " tuổi - " + job;
}