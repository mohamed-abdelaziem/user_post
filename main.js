let baseUrl = "https://jsonplaceholde.typicode.com/";
let containerOfUser = document.querySelector(".user-container");
let postContainer = document.querySelector(".posts-container");
let dataOfUsers;
getUsers()
async function getUsers(){
try{
let responseOfUsers = await fetch(`${baseUrl}/users` , {method : "GET"});
if(responseOfUsers.ok){
if(responseOfUsers.status == 200 ){
dataOfUsers = await responseOfUsers.json();
console.log(dataOfUsers);
showUser(dataOfUsers);
}else{
console.log("please don't do it again");
}
}
}catch{
console.log("error");
window.location.href = "handleError.html"
}

}





function showUser(users){
users.forEach(user => {
    let h2 = document.createElement("h2");
    h2.innerHTML = user.username;
    containerOfUser.append(h2);
    h2.addEventListener("click" , function() {
        getPostsOfUser(user.id);
    })
});



}


async function getPostsOfUser(userId){
let user = dataOfUsers.find(function(user){
return user.id == userId;
})

try{
let posts = await fetch(`${baseUrl}/posts`);
let dataOfPosts = await posts.json();
let postOfUser = dataOfPosts.filter(function(userPost){
return userId == userPost.userId ;
})

var cartona = "";
for(var post of postOfUser){
cartona += `<div class="parent-card">
<div class="post-card">
<h3>${post.title.split(" ").splice(0,3).join(" ")}</h3>
<p>${post.body.split(" ").splice(0,10).join(" ")}</p>
<p class="post-id">${post.id}</p>
</div>
</div>`
}

postContainer.innerHTML = `<div class="spinner">
<i class="fa fa-spinner fa-spin"></i>
</div>`;
setTimeout(()=>{
postContainer.innerHTML = cartona;
spinner.remove()
} , 5000)



}catch (error){
console.log("error");
}








}










