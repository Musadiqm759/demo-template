// FUNCTION NO 1 

function showTab(tabId, button) {

    let contents = document.querySelectorAll(".service-content");

    contents.forEach(function (content) {
        content.classList.remove("active");
    });

    let tabs = document.querySelectorAll(".tab");

    tabs.forEach(function (tab) {
        tab.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");

    button.classList.add("active");
}










// F2 

function initializeSlider() {

    const slider = document.querySelector(".portfolio-slider");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (!slider || !next || !prev) return;

    // Remove old clones
    slider.querySelectorAll(".clone").forEach(card => card.remove());

    // Original cards
    const originalCards = [...slider.querySelectorAll(".portfolio-card")];

    if (originalCards.length === 0) return;

    const gap = 25;
    const cardWidth = originalCards[0].offsetWidth + gap;

    let index = 0;

    slider.style.transition = "none";
    slider.style.transform = "translateX(0)";

    // NEXT
    next.onclick = () => {

        index++;

        slider.style.transition = "transform .5s ease";
        slider.style.transform = `translateX(-${index * cardWidth}px)`;

        if (index >= originalCards.length) {

            setTimeout(() => {

                slider.style.transition = "none";
                index = 0;
                slider.style.transform = "translateX(0)";

            }, 500);

        }

    };

    // PREVIOUS
    prev.onclick = () => {

        if (index === 0) {

            slider.style.transition = "none";

            index = originalCards.length;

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

}



































// FUNCTION NO 3

const btn = document.querySelector(".s4btn");
const portfolioSlider = document.querySelector(".portfolio-slider");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;
const cardsPerView = 5;

btn.addEventListener("click", fetchData);



async function getUserData(id) {

    try {

        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch user");
        }

        return await response.json();

    } catch (err) {

        throw err;

    }

}



async function getPosts(id) {

    try {

        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        return await response.json();

    } catch (err) {

        throw err;

    }

}



async function getComments(id) {

    try {

        const response = await fetch(
            `https://jsonplaceholder.typicode.com/comments/${id}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch comments");
        }

        return await response.json();

    } catch (err) {

        throw err;

    }

}



async function fetchData() {

    try {

        const allData = await Promise.all(

            Array.from({ length: 10 }, async (_, index) => {

                const id = index + 1;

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

    } catch (err) {

        console.error(err);

        portfolioSlider.innerHTML = `
            <h2>Something went wrong!</h2>
            <p>${err.message}</p>
        `;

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



    data.map((item) => {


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



    currentSlide = 0;

    updateSlider();


};





function updateSlider() {


    const cards = document.querySelectorAll(".portfolio-card");



    cards.forEach((card, index) => {



        if (

            index >= currentSlide &&

            index < currentSlide + cardsPerView

        ) {


            card.style.display = "block";


        } else {


            card.style.display = "none";


        }



    });


}




nextBtn.addEventListener("click", () => {



    const cards = document.querySelectorAll(".portfolio-card");



    if (cards.length === 0) return;



    currentSlide++;



    if (currentSlide > cards.length - cardsPerView) {


        currentSlide = 0;


    }



    updateSlider();



});





prevBtn.addEventListener("click", () => {



    const cards = document.querySelectorAll(".portfolio-card");



    if (cards.length === 0) return;



    currentSlide--;



    if (currentSlide < 0) {


        currentSlide = cards.length - cardsPerView;


    }



    updateSlider();



});