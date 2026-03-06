/* ===============================
   FOLLOW / UNFOLLOW USERS
================================ */

async function followUser(userId){

    await fetch("/api/follows/" + userId,{
        method:"POST",
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    alert("User followed");
}

async function unfollowUser(userId){

    await fetch("/api/follows/" + userId,{
        method:"DELETE",
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    alert("User unfollowed");
}


/* ===============================
   ACTIVITY FEED
================================ */

async function loadFeed(){

    const res = await fetch("/api/feed",{
        headers:{
            "Authorization":"Bearer "+token
        }
    });

    const activities = await res.json();

    const container = document.getElementById("feed");

    container.innerHTML = "";

    activities.forEach(a => {

        const div = document.createElement("div");

        div.innerHTML = `
        <p>
        <b>${a.User?.username || "User"}</b>
        added recipe
        <b>${a.Recipe?.title || ""}</b>
        </p>
        `;

        container.appendChild(div);

    });

}