const homeOneBtn = document.getElementById("home-one")
const homeTwoBtn = document.getElementById("home-two")
const homeThreeBtn = document.getElementById("home-three")
const guestOneBtn = document.getElementById("guest-one")
const guestTwoBtn = document.getElementById("guest-two")
const guestThreeBtn = document.getElementById("guest-three")
const resetBtn = document.getElementById("reset-btn")
let scoreHome = document.getElementById("score-home")
let scoreGuest = document.getElementById("score-guest")
let scoreHomeValue=0
let scoreGuestValue=0


function addScore (team, amount){
    if(team==="home"){
        scoreHomeValue+=amount
        scoreHome.textContent=scoreHomeValue
    }else{
        scoreGuestValue+=amount
         scoreGuest.textContent=scoreGuestValue
    }
}

homeOneBtn.addEventListener("click",function(){
    addScore("home",1)
})
homeTwoBtn.addEventListener("click",function(){
     addScore("home",2)
})
homeThreeBtn.addEventListener("click",function(){
     addScore("home",3)
})
guestOneBtn.addEventListener("click",function(){
     addScore("guest",1)
})
guestTwoBtn.addEventListener("click",function(){
    addScore("guest",2)
})
guestThreeBtn.addEventListener("click",function(){
    addScore("guest",3)
})

resetBtn.addEventListener("dblclick",function(){
    scoreHomeValue=0
    scoreGuestValue=0
    scoreHome.textContent="0"
    scoreGuest.textContent="0"
})