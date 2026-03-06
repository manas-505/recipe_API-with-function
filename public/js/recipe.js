const form = document.getElementById("recipeForm");

form.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append(
        "title",
        document.getElementById("title").value
    );

    formData.append(
        "ingredients",
        document.getElementById("ingredients").value
    );

    formData.append(
        "instructions",
        document.getElementById("instructions").value
    );

    formData.append(
        "cookingTime",
        document.getElementById("time").value
    );

    formData.append(
        "servings",
        document.getElementById("servings").value
    );

    const imageFile =
    document.getElementById("image").files[0];

    if(imageFile){
        formData.append("image",imageFile);
    }

    const res = await fetch("/api/recipes",{
        method:"POST",
        headers:{
            "Authorization":"Bearer "+token
        },
        body:formData
    });

    const data = await res.json();

    alert("Recipe Created");

    window.location.href="/dashboard.html";

});