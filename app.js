

let quotesDiv = document.getElementById("quotes");

function signup(){

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

if(email === "" || password === ""){
alert("Put your gmail account and password first");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

let exist = users.find(u => u.email === email);

if(exist){
alert("Use a different gmail");
return;
}

users.push({email,password});
localStorage.setItem("users", JSON.stringify(users));

startApp();

}

function login(){

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

if(email === "" || password === ""){
alert("Put your gmail account and password first");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

let user = users.find(u => u.email === email && u.password === password);

if(!user){
alert("Invalid email or password");
return;
}

startApp();

}

function startApp(){

document.getElementById("auth").style.display="none";
document.getElementById("logoutBtn").style.display="block";

while(true){

let quote = prompt("Write your quote (Press Cancel to stop)");

if(quote === null){
break;
}

if(quote.trim() !== ""){
addQuote(quote);
}

}

}

function addQuote(text){

let div = document.createElement("div");
div.className = "quote";

let span = document.createElement("span");
span.innerText = text;

let icons = document.createElement("div");

let edit = document.createElement("button");
edit.innerText = "Edit";

edit.onclick = function(){

let newQuote = prompt("Edit your quote", span.innerText);

if(newQuote){
span.innerText = newQuote;
}

};

let del = document.createElement("button");
del.innerText = "Delete";

del.onclick = function(){
div.remove();
};

icons.appendChild(edit);
icons.appendChild(del);

div.appendChild(span);
div.appendChild(icons);

quotesDiv.appendChild(div);

}

function logout(){

location.reload();

}