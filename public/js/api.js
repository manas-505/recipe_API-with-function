const API = axios.create({
    baseURL: "http://localhost:3000/api"
});

/* AUTO TOKEN ATTACH */
API.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});
async function loadRecipes(){

    const res = await API.get("/recipes");

    const container = document.getElementById("recipes");

    container.innerHTML = "";

    res.data.data.forEach(r => {

        const div = document.createElement("div");

        div.innerHTML = `
        <h3>${r.title}</h3>
        <button onclick="deleteRecipe(${r.id})">Delete</button>
        `;

        container.appendChild(div);

    });

}