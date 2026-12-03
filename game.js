let inp = document.querySelectorAll(".type");
let word = "";
let currindex = 0;
let game = document.querySelector(".game");
let alp = document.querySelector(".discarded");
let buttons = document.querySelectorAll(".navbar button");
let addercnt = 0;
let fin = false;
let advisor = document.querySelector(".catadv");
// let category="technology"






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
        }

        else if (word.includes(letter)) {
            input.classList.add("yellow")
        }
        else {
            input.classList.add("brown");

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
        
        let hintlen=Math.floor(Math.random()*6)+1;
          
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

async function getWord() {



    // let response=await fetch(
    //   "https://random-word-api.herokuapp.com/word?length=6"

    // )

    // let data=await response.json();


    // word=data[0].toUpperCase();
    // console.log(word);

    let response = await fetch("game.json")
        .then(res => res.json())
        .then(data => {
            buttons.forEach(button => {
                button.addEventListener("click", function () {
                    let category = this.dataset.category;
                    //  console.log(category);
                    advisor.textContent = `The category is ${category}`;
                    advisor.hidden=false;

                    let filtered = data.words.filter(item => item.category === category);
                    let random = filtered[Math.floor(Math.random() * filtered.length)];

                    if (filtered.length === 0) {
                        console.log("No words found");
                        return;
                    }

                   


                    // console.log(data);
                    // console.log(typeof data);
                    // console.log(Array.isArray(data));


                    word = random.word.toUpperCase();
                    console.log(word);


                    //hint logic

                    
                   

                    //  if(addercnt%2&&addercnt!=0){
                    //     console.log(`the ${hintlen} alphabet is word[hintlen]`);
                    //  }



                });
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
}







getWord();


function hint(){
    
}