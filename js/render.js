const productList =
    document.querySelector("#productList");

const totalProducts =
    document.querySelector("#totalProducts");

const totalQuantity =
    document.querySelector("#totalQuantity");

const totalMoney =
    document.querySelector("#totalMoney");

function renderProducts(list) {
    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML =
            "<p>Không có sản phẩm.</p>";
        return;
    }

    list.forEach(product => {
        const div =
            document.createElement("div");

        div.className = "product";

        const {
            id,
            name,
            price,
            quantity
        } = product;

        div.innerHTML = `
            <div class="product-info">
                <h3>${name}</h3>
                <p>Giá: ${formatMoney(price)}</p>
                <p>Số lượng: ${quantity}</p>
            </div>

            <button
                class="delete"
                data-id="${id}"
            >
                Xóa
            </button>
        `;

        productList.appendChild(div);
    });
}

function renderStatistics() {
    const statistics = getStatistics();

    totalProducts.textContent =
        statistics.totalProducts;

    totalQuantity.textContent =
        statistics.totalQuantity;

    totalMoney.textContent =
        formatMoney(statistics.totalMoney);
}