const userList =
    document.querySelector(
        "#userList"
    );

export function clearUsers() {
    userList.replaceChildren();
}

function createInfoText(
    label,
    value
) {
    const paragraph =
        document.createElement("p");

    const strong =
        document.createElement("strong");

    strong.textContent =
        `${label}: `;

    const text =
        document.createTextNode(value);

    paragraph.append(
        strong,
        text
    );

    return paragraph;
}

function createUserCard(user) {
    const card =
        document.createElement(
            "article"
        );

    card.className =
        "user-card";

    const imageWrapper =
        document.createElement(
            "div"
        );

    imageWrapper.className =
        "user-image-wrapper";

    const image =
        document.createElement(
            "img"
        );

    image.src =
        user.image || "";

    image.alt =
        `Ảnh ${user.firstName || ""} ${user.lastName || ""}`;

    image.loading =
        "lazy";

    imageWrapper.appendChild(
        image
    );

    const name =
        document.createElement(
            "h3"
        );

    const fullName =
        `${user.firstName || ""} ${user.lastName || ""}`
            .trim();

    name.textContent =
        fullName ||
        "Không có tên";

    const info =
        document.createElement(
            "div"
        );

    info.className =
        "user-info";

    const age =
        createInfoText(
            "Tuổi",
            String(
                user.age ??
                "Không rõ"
            )
        );

    let genderText =
        "Không rõ";

    if (
        user.gender ===
        "male"
    ) {
        genderText = "Nam";
    }

    if (
        user.gender ===
        "female"
    ) {
        genderText = "Nữ";
    }

    const gender =
        createInfoText(
            "Giới tính",
            genderText
        );

    const email =
        createInfoText(
            "Email",
            user.email ||
            "Không có"
        );

    const phone =
        createInfoText(
            "Điện thoại",
            user.phone ||
            "Không có"
        );

    const company =
        createInfoText(
            "Công ty",
            user.company ||
            "Không có"
        );

    const postCount =
        document.createElement(
            "p"
        );

    postCount.className =
        "post-count";

    postCount.textContent =
        `Số bài viết: ${user.postCount ?? 0}`;

    const postButton =
    document.createElement("button");

    postButton.type =
        "button";

    postButton.className =
        "post-button";

    postButton.textContent =
        "Xem bài viết";


    const postList =
        document.createElement("div");

    postList.className =
        "post-list hidden";


    const posts =
        Array.isArray(user.posts)
            ? user.posts
            : [];


    if (posts.length === 0) {

        const emptyPost =
            document.createElement("p");

        emptyPost.textContent =
            "Người dùng chưa có bài viết.";

        postList.appendChild(
            emptyPost
        );

    } else {

        posts.forEach(post => {

            const postItem =
                document.createElement(
                    "div"
                );

            postItem.className =
                "post-item";


            const title =
                document.createElement(
                    "h4"
                );

            title.textContent =
                post.title ||
                "Không có tiêu đề";


            const body =
                document.createElement(
                    "p"
                );

            body.textContent =
                post.body ||
                "Không có nội dung";


            postItem.append(
                title,
                body
            );


            postList.appendChild(
                postItem
            );

        });

    }


    postButton.addEventListener(
        "click",
        () => {

            postList.classList.toggle(
                "hidden"
            );

            const isHidden =
                postList.classList.contains(
                    "hidden"
                );

            postButton.textContent =
                isHidden
                    ? "Xem bài viết"
                    : "Ẩn bài viết";

        }
    );
    info.append(
        age,
        gender,
        email,
        phone,
        company,
        postCount,
        postButton,
        postList
    );

    card.append(
        imageWrapper,
        name,
        info
    );

    return card;
}

export function renderUsers(users) {
    clearUsers();

    const fragment =
        document.createDocumentFragment();

    users.forEach(user => {
        const card =
            createUserCard(user);

        fragment.appendChild(
            card
        );
    });

    userList.appendChild(
        fragment
    );
}