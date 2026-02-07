const btn= document.getElementById("genPass")
const newPass = document.getElementById("newPass")
const slider = document.getElementById("range")
const rangeVal = document.getElementById("rangeValue")

const upprcase= document.getElementById("samLet")
const lowrcase= document.getElementById("capLet")
const nums= document.getElementById("number")
const symbls= document.getElementById("symbol")


rangeVal.innerText= slider.value

slider.addEventListener('input',(e)=>{  
    rangeVal.innerText= e.target.value
})



btn.addEventListener('click',()=>{
    let capitalLetters= "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let smallLetters= "abcdefghijklmnopqrstuvwxyz"
    let numbers= "0123456789"
    let symbols= "!@#$%^&*()_+{}|:<>?-=[];',./`~"
    let finalstr = ''

    if(upprcase.checked){
        finalstr += capitalLetters
    }

    if(lowrcase.checked){
        finalstr += smallLetters
    }

    if(nums.checked){
        finalstr += numbers
    }

    if(symbls.checked){
        finalstr += symbols
    }

    if(finalstr.length === 0){
        alert("Please select at least one option")
        return
    }


    let latestPass= ""

    for(let i=0; i<slider.value; i++) {
        let randNum = Math.floor(Math.random() * finalstr.length) 
        latestPass += finalstr[randNum]
    }


    newPass.innerText= `${latestPass}`
})