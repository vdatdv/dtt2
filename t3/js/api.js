const USERS_API =
    "https://6a9234c97751d35ce47ee23a.mockapi.io/api/v1/users";

const POSTS_API =
    "https://6a9234c97751d35ce47ee23a.mockapi.io/api/v1/posts";

const cache = new Map();

let activeController = null;

const REQUEST_TIMEOUT = 7000;

function checkResponse(response) {
    if (!response.ok) {
        throw new Error(
            `Lỗi HTTP ${response.status}`
        );
    }

    return response;
}

export async function fetchAppData(
    search = "",
    options = {}
) {
    const {
        forceRefresh = false
    } = options;

    const cacheKey =
        search.trim().toLowerCase();

    if (activeController) {
        activeController.abort();
        activeController = null;
    }

    if (
        !forceRefresh &&
        cache.has(cacheKey)
    ) {
        return cache.get(cacheKey);
    }

    const controller =
        new AbortController();

    activeController =
        controller;

    let timeoutTriggered = false;

    const timeoutId =
        setTimeout(() => {
            timeoutTriggered = true;
            controller.abort();
        }, REQUEST_TIMEOUT);

    try {
        const [
            usersResponse,
            postsResponse
        ] = await Promise.all([
            fetch(
                USERS_API,
                {
                    signal:
                        controller.signal
                }
            ),

            fetch(
                POSTS_API,
                {
                    signal:
                        controller.signal
                }
            )
        ]);

        checkResponse(
            usersResponse
        );

        checkResponse(
            postsResponse
        );

        const [
            usersData,
            postsData
        ] = await Promise.all([
            usersResponse.json(),
            postsResponse.json()
        ]);

        let users =
            Array.isArray(usersData)
                ? usersData
                : [];

        const posts =
            Array.isArray(postsData)
                ? postsData
                : [];

        const keyword =
            search
                .trim()
                .toLowerCase();

        if (keyword) {
            users =
                users.filter(user => {
                    const fullName =
                        `${user.firstName || ""} ${user.lastName || ""}`
                            .toLowerCase();

                    return (
                        fullName.includes(
                            keyword
                        ) ||
                        String(
                            user.email || ""
                        )
                            .toLowerCase()
                            .includes(keyword)
                    );
                });
        }

        const postCountMap =
            new Map();

        posts.forEach(post => {
            const userId =
                String(
                    post.userId
                );

            const currentCount =
                postCountMap.get(
                    userId
                ) || 0;

            postCountMap.set(
                userId,
                currentCount + 1
            );
        });

        const processedUsers =
            users.map(user => ({
                ...user,

                postCount:
                    postCountMap.get(
                        String(user.id)
                    ) || 0
            }));

        const result = {
            users:
                processedUsers,

            total:
                processedUsers.length
        };

        cache.set(
            cacheKey,
            result
        );

        return result;

    } catch (error) {

        if (
            error.name ===
            "AbortError"
        ) {
            if (timeoutTriggered) {
                throw new Error(
                    "Yêu cầu quá thời gian. Vui lòng thử lại."
                );
            }

            throw error;
        }

        throw new Error(
            error.message ||
            "Không thể tải dữ liệu. Vui lòng thử lại."
        );

    } finally {

        clearTimeout(
            timeoutId
        );

        if (
            activeController ===
            controller
        ) {
            activeController = null;
        }
    }
}

export function clearCache() {
    cache.clear();
}