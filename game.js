let inp = document.querySelectorAll(".type");
let word = "";
let currindex = 0;
let game = document.querySelector(".game");
let alp = document.querySelector(".discarded");
let buttons = document.querySelectorAll(".navbar button");
let addercnt = 0;
let fin = false;
let advisor = document.querySelector(".catadv");
let nword=document.querySelector(".next");
let pagain=document.querySelector(".reset");
// let category="technology"





nword.addEventListener("click",function(){
    localStorage.removeItem("word");
    location.reload();
})







function finish() {
    if (fin === true) {
        return;
    }

}


function adder(inp) {

    inp.forEach((input, index) => {
        input.addEventListener("input", function () {
            if (this.value.length == 1 && index < inp.length - 1) {
                inp[index + 1].focus();
            }


        });

        input.addEventListener("keydown", function (dets) {

            if (this.value === "" && index > 0 && dets.key == "Backspace") {
                inp[index - 1].focus();
            }

        });


        input.addEventListener("keydown", function (dets) {
            if (dets.key === "Enter") {
                mainalgo();
            }
        })


    });
}
adder(inp);

function mainalgo() {
    if (!word) return;

    let result = ""


    inp.forEach((input, index) => {
        result += input.value.toUpperCase();
    });

    if (result.length !== 6) {
        return;
    }


    inp.forEach((input, index) => {
        let letter = input.value.toUpperCase();

        if (letter == word[index]) {
            input.classList.add("green");
             input.disabled=true;
        }

        else if (word.includes(letter)) {
            input.classList.add("yellow")
            input.disabled=true;
        }
        else {
            input.classList.add("brown");
             input.disabled=true;

            if (!alp.textContent.includes(letter)) {
                alp.textContent += letter;
                alp.textContent += " ";
            }

        }
    });

    if (result === word.toUpperCase()) {
        alert("You Won!");

    } else {


        if (addercnt == 5) {
            finish();
            return;
        }



        let row = document.createElement("div");
        row.classList.add("row");
        for (let i = 0; i < 6; i++) {
            let input = document.createElement("input");
            input.classList.add("type");
            input.maxLength = 1;

            row.appendChild(input);



        }
        game.appendChild(row);
        inp = row.querySelectorAll(".type");
        inp[0].classList.add("definp")
        inp[0].focus();
        adder(inp);
        addercnt++;

        let hintlen=Math.floor(Math.random()*6) ;
          
        if(addercnt%2==0&&addercnt>0){
            
          console.log(hintlen);
        }
    }
}

// function backspace(dets.key){

// }

// window.addEventListener("keydown",function(dets){
//     console.log(dets.key);
// })

// async function getWord() {



//     // let response=await fetch(
//     //   "https://random-word-api.herokuapp.com/word?length=6"

//     // )

//     // let data=await response.json();


//     // word=data[0].toUpperCase();
//     // console.log(word);

//     let response = await fetch("game.json")
//         .then(res => res.json())
//         .then(data => {
//             buttons.forEach(button => {
//                 button.addEventListener("click", function () {
//                     let category = this.dataset.category;
//                     //  console.log(category);
//                     advisor.textContent = `The category is ${category}`;
//                     advisor.hidden=false;

//                     let filtered = data.words.filter(item => item.category === category);
//                     let random = filtered[Math.floor(Math.random() * filtered.length)];

//                     if (filtered.length === 0) {
//                         console.log("No words found");
//                         return;
//                     }

//                     let savedword = localStorage.getItem("word");
//                     if(savedword){
//                         word=savedword;
//                         console.log(`The saved word is ${word}`);
//                         localStorage.removeItem("word");
//                     }

                   


//                     // console.log(data);
//                     // console.log(typeof data);
//                     // console.log(Array.isArray(data));


//                     word = random.word.toUpperCase();
//                     console.log(word);
//                     localStorage.setItem("word",word);


//                     //hint logic

                    
                   

//                     //  if(addercnt%2&&addercnt!=0){
//                     //     console.log(`the ${hintlen} alphabet is word[hintlen]`);
//                     //  }



//                 });
//             });

//         });

let wordd = "";

async function getWord(){
    try{
        let res=await fetch("game.json");
        let data=await res.json();
         wordd=data.words;
         let savedword = localStorage.getItem("word");
                    if(savedword){
                        word=savedword;
                        console.log(`The saved word is ${word}`);
                        localStorage.removeItem("word");
                    }
         
    }catch(error){
        console.log("Error fetching data:", error);
        advisor.textContent="data not fetched";
        advisor.hidden=false;
    }
}




function startGame(category){
    if(wordd.length===0){
        advisor.textContent="words not fetched";
        advisor.hidden=false;
        return;
    }
      let filtered = wordd.filter(item => item.category === category);
                    let random = filtered[Math.floor(Math.random() * filtered.length)];
                        word = random.word.toUpperCase();
                        console.log(word);
                        localStorage.setItem("word",word);
                        currentCategory=category;
}




        buttons.forEach(button=>{
            button.addEventListener("click",function(){
                let category=this.dataset.category;
                //  console.log(category);
                advisor.textContent=`${category}`
                advisor.hidden=false;
                startGame(category);

            });
            
        });


    // let answer=word;
    //     let cindex=word.length;
    //  inp.forEach((input,index)=>{
    //     if(input.value.toUpperCase()===answer[index]){
    //         console.log("correct word")
    //         currindex++;
    //     }

    //      if(currindex===cindex){
    //     console.log("allwords are correct")
    //  }

    //  })








getWord();

pagain.addEventListener("click",function(){
 localStorage.setItem("word",word);
//  localStorage.setItem("category",category);  
    
     location.reload();

    
})


function hint(){
    
}