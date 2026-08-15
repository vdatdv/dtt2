const form =
    document.querySelector("#productForm");

const nameInput =
    document.querySelector("#name");

const priceInput =
    document.querySelector("#price");

const quantityInput =
    document.querySelector("#quantity");

const searchInput =
    document.querySelector("#search");

const filterInput =
    document.querySelector("#priceFilter");

const error =
    document.querySelector("#error");

function render() {
    const list = getProducts(
        searchInput.value,
        filterInput.value
    );

    renderProducts(list);
    renderStatistics();
}

form.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        error.textContent = "";

        try {
            addProduct(
                nameInput.value,
                Number(priceInput.value),
                Number(quantityInput.value)
            );

            form.reset();
            render();
        } catch (e) {
            error.textContent = e.message;
        }
    }
);

productList.addEventListener(
    "click",
    function (event) {
        if (
            !event.target.classList
                .contains("delete")
        ) {
            return;
        }

        const id =
            Number(event.target.dataset.id);

        try {
            deleteProduct(id);
            render();
        } catch (e) {
            error.textContent = e.message;
        }
    }
);

searchInput.addEventListener(
    "input",
    render
);

filterInput.addEventListener(
    "change",
    render
);

console.log(
    "MAP:",
    getProductNames()
);

console.log(
    "FIND:",
    findProduct(1)
);

console.log(
    "SOME:",
    hasExpensiveProduct()
);

console.log(
    "EVERY:",
    areProductsValid()
);

console.log(
    "COPY:",
    copyProducts()
);

console.log(
    "REST:",
    sum(10, 20, 30)
);

const counter = createCounter();

console.log(
    "CLOSURE:",
    counter()
);

console.log(
    "CLOSURE:",
    counter()
);

const student = new Student("Đạt");

console.log(
    "CLASS:",
    student.sayHello()
);

const person1 = {
    name: "Đạt"
};

const person2 = {
    name: "Nam"
};

console.log(
    "CALL:",
    introduce.call(
        person2,
        20,
        "Developer"
    )
);

console.log(
    "APPLY:",
    introduce.apply(
        person1,
        [20, "Developer"]
    )
);

const helloNam =
    introduce.bind(
        person2,
        20
    );

console.log(
    "BIND:",
    helloNam("Developer")
);

render();