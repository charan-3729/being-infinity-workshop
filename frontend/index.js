var user=[
    {
        "name": "John",
        "gender": "Male",
        "image": "John.png"
    },
    {
        "name": "Jane",
        "gender": "Female",
        "image": "Jane.png"
    }
];
var curId=0;
function toggleuser(){
    curId = 1-curId;
    var username = document.getElementById("username");
    var usergender = document.getElementById("usergender");
    var userImage = document.getElementById("userImage");
    username.innerHTML = user[curId].name;
    usergender.innerHTML = user[curId].gender;
    userImage.src = user[curId].image;
}
function randomuser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var username = document.getElementById("username");
            var usergender = document.getElementById("usergender");
            var userImage = document.getElementById("userImage");
            username.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            usergender.innerHTML = data.results[0].gender;
            userImage.src = data.results[0].picture.large;
        })
        .catch(function(err){
            console.log("Error fetching random user:"+err);
        });
}
    