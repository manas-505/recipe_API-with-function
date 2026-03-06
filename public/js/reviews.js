/* ===============================
   REVIEWS & RATINGS
================================ */

async function loadReviews(recipeId){

    const res = await fetch("/api/reviews/recipe/" + recipeId);

    const reviews = await res.json();

    const container = document.getElementById("reviews-"+recipeId);

    container.innerHTML = "";

    reviews.forEach(r => {

        const div = document.createElement("div");

        div.innerHTML = `
        <b>${r.User.username}</b>
        ⭐ ${r.rating}
        <p>${r.comment}</p>
        `;

        container.appendChild(div);

    });

}


async function loadAverageRating(recipeId){

    const res = await fetch("/api/reviews/average/" + recipeId);

    const data = await res.json();

    const avg = data?.dataValues?.averageRating || "No rating";

    document.getElementById("avg-"+recipeId).innerText =
        "Average Rating: " + avg;

}


async function addReview(recipeId){

    const rating =
    document.getElementById("rating-"+recipeId).value;

    const comment =
    document.getElementById("comment-"+recipeId).value;

    await fetch("/api/reviews/"+recipeId,{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Authorization":"Bearer "+token
        },
        body:JSON.stringify({
            rating,
            comment
        })
    });

    loadReviews(recipeId);
    loadAverageRating(recipeId);
}