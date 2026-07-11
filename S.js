// FUNCTION NO 1 

function showTab(tabId, button) {

    const contents = document.querySelectorAll(".service-content");

    contents.forEach(content => {
        content.classList.remove("active");
    });

    const tabs = document.querySelectorAll(".tab");

    tabs.forEach(tab => {
        tab.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");

    button.classList.add("active");

}



// FUNCTION NO 2 

function initializeSlider() {

    const slider = document.querySelector(".portfolio-slider");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slider || !next || !prev) return;


    slider.querySelectorAll(".clone").forEach(card => card.remove());

    const cards = [...slider.querySelectorAll(".portfolio-card")];

    if (cards.length === 0) return;

    const visibleCards = 5;
    const gap = 25;
    const cardWidth = cards[0].offsetWidth + gap;


    for (let i = 0; i < visibleCards; i++) {

        const clone = cards[i].cloneNode(true);

        clone.classList.add("clone");

        slider.appendChild(clone);

    }

    let index = 0;

    let moving = false;

    slider.style.transition = "none";
    slider.style.transform = "translateX(0px)";

    next.onclick = () => {

        if (moving) return;

        moving = true;

        index++;

        slider.style.transition = "transform .5s ease";

        slider.style.transform =
            `translateX(-${index * cardWidth}px)`;

    };

    prev.onclick = () => {

        if (moving) return;

        moving = true;

        if (index === 0) {

            slider.style.transition = "none";

            index = cards.length;

            slider.style.transform =
                `translateX(-${index * cardWidth}px)`;

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    index--;

                    slider.style.transition =
                        "transform .5s ease";

                    slider.style.transform =
                        `translateX(-${index * cardWidth}px)`;

                });

            });

        }

        else {

            index--;

            slider.style.transition =
                "transform .5s ease";

            slider.style.transform =
                `translateX(-${index * cardWidth}px)`;

        }

    };

    slider.addEventListener("transitionend", () => {

        moving = false;

        if (index >= cards.length) {

            slider.style.transition = "none";

            index = 0;

            slider.style.transform = "translateX(0px)";

        }

    });

}

window.addEventListener("DOMContentLoaded", () => {

    initializeSlider();

});

// FUNCTION NO 3

const btn = document.querySelector(".s4btn");
const portfolioSlider = document.querySelector(".portfolio-slider");

btn.addEventListener("click", fetchData);



async function getUserData(id) {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch user");
    }

    return await response.json();

}



async function getPosts(id) {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    return await response.json();

}


async function getComments(id) {

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/comments/${id}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch comments");
    }

    return await response.json();

}



async function fetchData() {

    btn.disabled = true;


    try {

        const allData = await Promise.all(

            Array.from({ length: 10 }, async (_, i) => {

                const id = i + 1;

                const [user, post, comment] = await Promise.all([

                    getUserData(id),

                    getPosts(id),

                    getComments(id)

                ]);

                return {

                    user,

                    post,

                    comment

                };

            })

        );

        mappedFun(allData);

    }

    catch (error) {

        console.error(error);

        portfolioSlider.innerHTML = `

            <h2>Something went wrong!</h2>

            <p>${error.message}</p>

        `;

    }

    finally {

        btn.disabled = false;

        btn.innerHTML = "💬";

    }

}


const mappedFun = (data) => {

    portfolioSlider.innerHTML = "";

    const images = [
        "1.jpg",
        "2.jpg",
        "3.jpg",
        "4.jpg",
        "5.jpg"
    ];

    data.forEach((item) => {

        const card = document.createElement("div");

        card.classList.add("portfolio-card");

        card.innerHTML = `

            <div class="portfolio-image">

                <img src="${images[(item.user.id - 1) % images.length]}" alt="">

            </div>

            <div class="portfolio-info">

                <h3>${item.user.name}</h3>

                <p><strong>Username:</strong> ${item.user.username}</p>

                <p><strong>Email:</strong> ${item.user.email}</p>

                <p><strong>Company:</strong> ${item.user.company.name}</p>

                <p><strong>Post:</strong> ${item.post.title}</p>

                <p><strong>Comment:</strong> ${item.comment.body}</p>

            </div>

        `;

        portfolioSlider.appendChild(card);

    });

    setTimeout(() => {

        initializeSlider();

    }, 50);

};

function initializeSlider() {

    const slider = document.querySelector(".portfolio-slider");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slider || !next || !prev) return;

    slider.querySelectorAll(".clone").forEach(card => card.remove());

    const cards = [...slider.querySelectorAll(".portfolio-card")];

    if (cards.length === 0) return;

    const visibleCards = 5;
    const gap = 25;
    const cardWidth = cards[0].offsetWidth + gap;

    // Clone first cards
    for (let i = 0; i < visibleCards; i++) {

        const clone = cards[i].cloneNode(true);
        clone.classList.add("clone");
        slider.appendChild(clone);

    }

    let index = 0;
    let moving = false;

    slider.style.transition = "none";
    slider.style.transform = "translateX(0px)";

    next.onclick = () => {

        if (moving) return;

        moving = true;

        index++;

        slider.style.transition = "transform .5s ease";
        slider.style.transform = `translateX(-${index * cardWidth}px)`;

    };

    prev.onclick = () => {

        if (moving) return;

        moving = true;

        if (index === 0) {

            slider.style.transition = "none";

            index = cards.length;

            slider.style.transform = `translateX(-${index * cardWidth}px)`;

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    index--;

                    slider.style.transition = "transform .5s ease";

                    slider.style.transform = `translateX(-${index * cardWidth}px)`;

                });

            });

        } else {

            index--;

            slider.style.transition = "transform .5s ease";

            slider.style.transform = `translateX(-${index * cardWidth}px)`;

        }

    };

    slider.addEventListener("transitionend", () => {

        moving = false;

        if (index >= cards.length) {

            slider.style.transition = "none";

            index = 0;

            slider.style.transform = "translateX(0px)";

            requestAnimationFrame(() => {

                slider.style.transition = "transform .5s ease";

            });

        }

    });

}