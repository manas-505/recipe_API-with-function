async function register(){

 const username =
   document.getElementById("username").value;

 const email =
   document.getElementById("email").value;

 const password =
   document.getElementById("password").value;

 await API.post("/auth/register",{
     username,
     email,
     password
 });

 alert("Registered");
}

async function login(){

 const res = await API.post("/auth/login",{
     email:loginEmail.value,
     password:loginPassword.value
 });

 localStorage.setItem("token",res.data.token);

 window.location="dashboard.html";
}