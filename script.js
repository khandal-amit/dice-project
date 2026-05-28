//Player1
var randomN = Math.floor(Math.random()*6)+1;
var randomImg = randomN+".png";
var img1 = document.querySelectorAll("img")[0]
img1.setAttribute("src",randomImg);

//player 2
var randomN2 = Math.floor(Math.random()*6)+1;
var randomImg1 = randomN2+".png";
var img2 = document.querySelectorAll("img")[1]
img2.setAttribute("src",randomImg1);

//Winner

if(randomN==randomN2){document.querySelectorAll("h1")[0].textContent="Tie"}
else if(randomN>randomN2){document.querySelectorAll("h1")[0].textContent="Player 1 Wins🚩🚩"}
else{
    document.querySelectorAll("h1")[0].textContent="Player 2 Wins🚩🚩"
}

function refreshGame(){
    location.reload();
}