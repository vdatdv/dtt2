import {
    fetchAppData,
    clearCache
} from "./api.js";

import {
    renderUsers,
    clearUsers
} from "./render.js";

const searchInput =
    document.querySelector(
        "#searchInput"
    );

const genderFilter =
    document.querySelector(
        "#genderFilter"
    );

const sortSelect =
    document.querySelector(
        "#sortSelect"
    );

const limitSelect =
    document.querySelector(
        "#limitSelect"
    );

const loadingState =
    document.querySelector(
        "#loadingState"
    );

const errorState =
    document.querySelector(
        "#errorState"
    );

const emptyState =
    document.querySelector(
        "#emptyState"
    );

const errorMessage =
    document.querySelector(
        "#errorMessage"
    );

const resultCount =
    document.querySelector(
        "#resultCount"
    );

const retryBtn =
    document.querySelector(
        "#retryBtn"
    );

const reloadBtn =
    document.querySelector(
        "#reloadBtn"
    );

const pagination =
    document.querySelector(
        "#pagination"
    );

const firstBtn =
    document.querySelector(
        "#firstBtn"
    );

const prevBtn =
    document.querySelector(
        "#prevBtn"
    );

const nextBtn =
    document.querySelector(
        "#nextBtn"
    );

const lastBtn =
    document.querySelector(
        "#lastBtn"
    );

const pageInfo =
    document.querySelector(
        "#pageInfo"
    );

let users = [];

let currentPage = 1;

let usersPerPage =
    Number(
        limitSelect.value
    );

let requestVersion = 0;

function debounce(
    callback,
    delay = 500
) {
    let timerId;

    return function (...args) {
        clearTimeout(timerId);

        timerId =
            setTimeout(() => {
                callback(...args);
            }, delay);
    };
}

function hideAllStates() {
    loadingState
        .classList
        .add("hidden");

    errorState
        .classList
        .add("hidden");

    emptyState
        .classList
        .add("hidden");
}

function showLoading() {
    hideAllStates();

    loadingState
        .classList
        .remove("hidden");

    resultCount.textContent =
        "Đang tải dữ liệu...";

    pagination
        .classList
        .add("hidden");
}

function showError(message) {
    hideAllStates();

    clearUsers();

    errorMessage.textContent =
        message;

    errorState
        .classList
        .remove("hidden");

    resultCount.textContent =
        "Không thể tải dữ liệu";

    pagination
        .classList
        .add("hidden");
}

function showEmpty() {
    hideAllStates();

    clearUsers();

    emptyState
        .classList
        .remove("hidden");

    pagination
        .classList
        .add("hidden");
}

async function loadUsers(
    forceRefresh = false
) {
    const currentRequest =
        ++requestVersion;

    showLoading();

    try {
        const search =
            searchInput
                .value
                .trim();

        const data =
            await fetchAppData(
                search,
                {
                    forceRefresh
                }
            );

        if (
            currentRequest !==
            requestVersion
        ) {
            return;
        }

        users =
            Array.isArray(
                data.users
            )
                ? data.users
                : [];

        currentPage = 1;

        displayUsers();

    } catch (error) {

        if (
            error.name ===
            "AbortError"
        ) {
            return;
        }

        if (
            currentRequest !==
            requestVersion
        ) {
            return;
        }

        showError(
            error.message ||
            "Đã xảy ra lỗi."
        );

    } finally {

        if (
            currentRequest ===
            requestVersion
        ) {
            loadingState
                .classList
                .add("hidden");
        }
    }
}

function filterUsers(userList) {
    const selectedGender =
        genderFilter.value;

    if (!selectedGender) {
        return [...userList];
    }

    return userList.filter(
        user =>
            user.gender ===
            selectedGender
    );
}

function sortUsers(userList) {
    const sortType =
        sortSelect.value;

    const result =
        [...userList];

    if (
        sortType ===
        "name-asc"
    ) {
        result.sort(
            (a, b) => {
                const nameA =
                    `${a.firstName} ${a.lastName}`;

                const nameB =
                    `${b.firstName} ${b.lastName}`;

                return nameA.localeCompare(
                    nameB,
                    "vi"
                );
            }
        );
    }

    else if (
        sortType ===
        "name-desc"
    ) {
        result.sort(
            (a, b) => {
                const nameA =
                    `${a.firstName} ${a.lastName}`;

                const nameB =
                    `${b.firstName} ${b.lastName}`;

                return nameB.localeCompare(
                    nameA,
                    "vi"
                );
            }
        );
    }

    else if (
        sortType ===
        "age-asc"
    ) {
        result.sort(
            (a, b) =>
                a.age - b.age
        );
    }

    else if (
        sortType ===
        "age-desc"
    ) {
        result.sort(
            (a, b) =>
                b.age - a.age
        );
    }

    return result;
}

function getProcessedUsers() {
    const filtered =
        filterUsers(users);

    return sortUsers(
        filtered
    );
}

function getTotalPages(
    totalUsers
) {
    return Math.ceil(
        totalUsers /
        usersPerPage
    );
}

function getPageUsers(
    userList
) {
    const startIndex =
        (currentPage - 1) *
        usersPerPage;

    const endIndex =
        startIndex +
        usersPerPage;

    return userList.slice(
        startIndex,
        endIndex
    );
}

function updatePagination(
    totalPages
) {
    if (
        totalPages <= 0
    ) {
        pagination
            .classList
            .add("hidden");

        return;
    }

    pagination
        .classList
        .remove("hidden");

    pageInfo.textContent =
        `Trang ${currentPage} / ${totalPages}`;

    const isFirstPage =
        currentPage === 1;

    const isLastPage =
        currentPage ===
        totalPages;

    firstBtn.disabled =
        isFirstPage;

    prevBtn.disabled =
        isFirstPage;

    nextBtn.disabled =
        isLastPage;

    lastBtn.disabled =
        isLastPage;
}

function displayUsers() {
    hideAllStates();

    const processedUsers =
        getProcessedUsers();

    if (
        processedUsers.length ===
        0
    ) {
        resultCount.textContent =
            "0 kết quả";

        showEmpty();

        return;
    }

    const totalPages =
        getTotalPages(
            processedUsers.length
        );

    if (
        currentPage >
        totalPages
    ) {
        currentPage =
            totalPages;
    }

    const pageUsers =
        getPageUsers(
            processedUsers
        );

    renderUsers(
        pageUsers
    );

    resultCount.textContent =
        `Tìm thấy ${processedUsers.length} người dùng`;

    updatePagination(
        totalPages
    );
}

const handleSearch =
    debounce(
        () => {
            loadUsers();
        },
        500
    );

searchInput.addEventListener(
    "input",
    handleSearch
);

genderFilter.addEventListener(
    "change",
    () => {
        currentPage = 1;
        displayUsers();
    }
);

sortSelect.addEventListener(
    "change",
    () => {
        currentPage = 1;
        displayUsers();
    }
);

limitSelect.addEventListener(
    "change",
    () => {
        usersPerPage =
            Number(
                limitSelect.value
            );

        currentPage = 1;

        displayUsers();
    }
);

prevBtn.addEventListener(
    "click",
    () => {
        if (
            currentPage <= 1
        ) {
            return;
        }

        currentPage--;

        displayUsers();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);

nextBtn.addEventListener(
    "click",
    () => {
        const processedUsers =
            getProcessedUsers();

        const totalPages =
            getTotalPages(
                processedUsers.length
            );

        if (
            currentPage >=
            totalPages
        ) {
            return;
        }

        currentPage++;

        displayUsers();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);

firstBtn.addEventListener(
    "click",
    () => {
        currentPage = 1;
        displayUsers();
    }
);

lastBtn.addEventListener(
    "click",
    () => {
        const processedUsers =
            getProcessedUsers();

        currentPage =
            getTotalPages(
                processedUsers.length
            );

        displayUsers();
    }
);

retryBtn.addEventListener(
    "click",
    () => {
        clearCache();
        loadUsers(true);
    }
);

reloadBtn.addEventListener(
    "click",
    () => {
        clearCache();
        loadUsers(true);
    }
);

loadUsers();