let inp = document.querySelectorAll(".type");
let word="";
let currindex=0;
let game = document.querySelector(".game");
let alp=document.querySelector(".discarded")


function adder(inp){

inp.forEach((input, index) => {
    input.addEventListener("input", function () {
        if (this.value.length == 1 && index < inp.length - 1) {
            inp[index + 1].focus();
        }

        
    });

    input.addEventListener("keydown",function(dets){

        if(this.value===""&&index>0&& dets.key=="Backspace"){
            inp[index-1].focus();
        }

    });


    input.addEventListener("keydown",function(dets){
       if(dets.key==="Enter"){
        mainalgo();
       }
    })

    
});
}
adder(inp);

function mainalgo(){

    let result=""

    inp.forEach((input,index)=>{
        result+=input.value.toUpperCase();
    });

    if(result.length!==6){
        return;
    }


    inp.forEach((input,index)=>{
        let letter=input.value.toUpperCase();

        if(letter==word[index]){
            input.classList.add("green");
        }

        else if(word.includes(letter)){
            input.classList.add("yellow")
        }
        else{
            input.classList.add("brown");
            alp.textContent+=letter;
            alp.textContent+=" ";
            
        }
    });

    if(result===word.toUpperCase()){
        console.log("You Won!");
    }else{

        let row=document.createElement("div");
        row.classList.add("row");
        for(let i=0;i<6;i++){
            let input=document.createElement("input");
            input.classList.add("type");
            input.maxLength=1;

            row.appendChild(input);

            
        }
        game.appendChild(row);
            inp = row.querySelectorAll(".type");
            inp[0].focus();
            adder(inp);
    }
}

// function backspace(dets.key){

// }

// window.addEventListener("keydown",function(dets){
//     console.log(dets.key);
// })

async function getWord(){
    let response=await fetch(
        "https://random-word-api.herokuapp.com/word?length=6"
    )

    let data=await response.json();
   
    
    word=data[0].toUpperCase();
    console.log(word);
    let cindex=word.length;

let answer=word.toUpperCase();
 inp.forEach((input,index)=>{
    if(input.value.toUpperCase()===answer[index]){
        console.log("correct word")
        currindex++;
    }

     if(currindex===cindex){
    console.log("allwords are correct")
 }

 })
}







getWord();