const token = localStorage.getItem("token");

if(!token){
    window.location.href = "/login.html";
}

async function loadDashboard(){

    const res = await fetch("/api/users/profile",{
        headers:{
            "Authorization":"Bearer " + token
        }
    });

    const data = await res.json();

    document.getElementById("welcome").innerText =
        "Welcome " + data.name;

}

loadDashboard();

let currentPage = 1;

async function loadRecipes(page = 1){

    const search = document.getElementById("search")?.value || "";
    const difficulty = document.getElementById("difficulty")?.value || "";
    const maxTime = document.getElementById("maxTime")?.value || "";

    const query =
    `?search=${search}&difficulty=${difficulty}&maxTime=${maxTime}&page=${page}`;

    const res = await fetch("/api/recipes"+query);

    const result = await res.json();

    const container = document.getElementById("recipes");

    container.innerHTML = "";

    result.data.forEach(r => {

        const div = document.createElement("div");

        div.innerHTML = `
<h3>${r.title}</h3>
<img src="${r.image}" width="200">
<p>Ingredients: ${r.ingredients}</p>
<p>Cooking Time: ${r.cookingTime} min</p>
<p>Difficulty: ${r.difficulty}</p>

<p id="avg-${r.id}">Average Rating: ...</p>

<select id="rating-${r.id}">
<option value="1">1 ⭐</option>
<option value="2">2 ⭐</option>
<option value="3">3 ⭐</option>
<option value="4">4 ⭐</option>
<option value="5">5 ⭐</option>
</select>

<input type="text"
id="comment-${r.id}"
placeholder="Write review">

<button onclick="addReview(${r.id})">
Submit Review
</button>

<button onclick="addFavorite(${r.id})">
❤️ Favorite
</button>

<button onclick="deleteRecipe(${r.id})">
Delete
</button>

<div id="reviews-${r.id}"></div>
`;

        container.appendChild(div);
        loadReviews(r.id);
        loadAverageRating(r.id);

    });

    createPagination(result.totalPages, page);
}

loadRecipes();

function searchRecipes(){
    loadRecipes(1);
}

/* ===============================
   FAVORITES FEATURE
================================ */

async function addFavorite(recipeId){

    await fetch("/api/favorites/"+recipeId,{
        method:"POST",
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    loadFavorites();
}

async function loadFavorites(){

    const res = await fetch("/api/favorites",{
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    const favorites = await res.json();

    const container = document.getElementById("favorites");

    container.innerHTML = "";

    favorites.forEach(r => {

        const div = document.createElement("div");

        div.innerHTML = `
        <h3>${r.title}</h3>
        <button onclick="removeFavorite(${r.id})">Remove</button>
        `;

        container.appendChild(div);

    });

}

async function removeFavorite(recipeId){

    await fetch("/api/favorites/"+recipeId,{
        method:"DELETE",
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    loadFavorites();
}

function createPagination(totalPages,current){

    const container = document.getElementById("pagination");

    container.innerHTML="";

    for(let i=1;i<=totalPages;i++){

        const btn = document.createElement("button");

        btn.innerText=i;

        btn.onclick=()=>{
            loadRecipes(i);
        };

        if(i===current){
            btn.style.fontWeight="bold";
        }

        container.appendChild(btn);
    }
}


async function deleteRecipe(id){

    const token = localStorage.getItem("token");

    await fetch("/api/recipes/"+id,{
        method:"DELETE",
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    loadRecipes();
}

loadRecipes();
loadFavorites();
loadFeed();