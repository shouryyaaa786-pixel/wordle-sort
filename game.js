let stats=JSON.parse(localStorage.getItem("stats"))||{
    played:0,
    wins:0,
    loss:0
}

function savestat(){
    localStorage.setItem("stats",JSON.stringify(stats));

}

function winpercent(){
    if(stats.played==0)return 0;

    return Math.round((stats.wins/stats.played)*100);
}


let inp = document.querySelectorAll(".type");
let word = "";
let currindex = 0;
let game = document.querySelector(".game");
let alp = document.querySelector(".discarded");
let buttons = document.querySelectorAll(".navbar button");
let addercnt = 0;
let fin = false;
let advisor = document.querySelector(".catadv");
let nword = document.querySelector(".next");
let pagain = document.querySelector(".reset");


nword.addEventListener("click", function () {
    localStorage.setItem("category", currentCategory);
    let filtered=wordd.filter(item=>item.category===currentCategory);

    let random = filtered[Math.floor(Math.random() * filtered.length)];
    word = random.word.toUpperCase();
    localStorage.setItem("word",word);
    getWord();
    location.reload();
})



function finish() {
    if (fin === true) {
        return;
    }

}


let activeInput = inp[0]; // start on the first box

const handler = (button) => {
    if (!activeInput) return;

    if (button === "{enter}") {
        mainalgo();
        return;
    }

    if (activeInput.disabled) return;

    if (button === "{bksp}") {
        if (activeInput.value === "") {
            const prev = activeInput.previousElementSibling;
            if (prev && !prev.disabled) {
                prev.focus();
                prev.value = "";
            }
        } else {
            activeInput.value = "";
        }
        return;
    }

    activeInput.value = button;
    activeInput.dispatchEvent(new Event("input", { bubbles: true }));
};
// let activeInput = null;
const Keyboard = window.SimpleKeyboard.default;
const myKeyboard = new Keyboard({
    layout: {
        default: [
            "Q W E R T Y U I O P",
            "A S D F G H J K L",
            "{enter} Z X C V B N M {bksp}"
        ]
    },

    onKeyPress: button => handler(button)


});



function adder(inp) {

    const inputs = inp;

    inp.forEach((input, index) => {

        input.addEventListener("focus", function () {
            activeInput = this;
        })
        input.addEventListener("input", function () {
            if (this.value.length == 1 && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }


        });


        //erasing word

        input.addEventListener("keydown", function (dets) {

            if (this.value === "" && index > 0 && dets.key == "Backspace") {
                inputs[index - 1].focus();
            }

        });

        //enter key 
        input.addEventListener("keydown", function (dets) {
            if (dets.key === "Enter") {
                mainalgo();
            }
        })


    });
}
adder(inp);

function mainalgo() {
    if (!word) {
        alert("Please select a category first!");
        return;
    }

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
            input.disabled = true;
            myKeyboard.addButtonTheme(letter, "green");
        }

        else if (word.includes(letter)) {
            input.classList.add("yellow")
            input.disabled = true;
            myKeyboard.addButtonTheme(letter, "yellow");
        }
        else {
            input.classList.add("brown");
            input.disabled = true;
            myKeyboard.addButtonTheme(letter, "brown");

            if (!alp.textContent.includes(letter)) {
                alp.textContent += letter;
                alp.textContent += " ";
            }

        }
    });



    if (result === word.toUpperCase()) {

        stats.played++;
        stats.wins++;
        savestat();
        alert("You Won!");

        let streak = parseInt(document.querySelector("p").textContent.split(":")[1]) || 0;
        streak++;

        localStorage.setItem("streak", streak);
        return;

        
        

    } else {


        if (addercnt == 5) {
            stats.played++;
            stats.loss++;
            savestat();
            finish();
            alert(`You Lost! The word was ${word}`);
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
        inp[0].classList.add("definp");
        adder(inp);
        inp[0].focus();
        adder(inp);
        addercnt++;

        let hintlen = Math.floor(Math.random() * 6);

        if (addercnt % 2 == 0 && addercnt > 0) {

            console.log(hintlen);
        }
    }
}



let wordd = "";

async function getWord() {
    try {
        let res = await fetch("game.json");
        let data = await res.json();
        wordd = data.words;
        let savedCategory=localStorage.getItem("category");

        let defaultButton=[...buttons].find(button=>button.dataset.category===savedCategory);

        (defaultButton||buttons[0]).click();
        category=savedCategory||buttons[0].dataset.category;
        let savedword = localStorage.getItem("word");
        // category = savedCategory||buttons[0].dataset.category;
        advisor.textContent = `The category is ${category}`;
        advisor.hidden = false;
        if (savedword) {
            word = savedword;
            console.log(`The saved word is ${word}`);
            localStorage.removeItem("word");
        }

    } catch (error) {
        console.log("Error fetching data:", error);
        advisor.textContent = "data not fetched";
        advisor.hidden = false;
    }
}



let currentCategory = "";

function startGame(category) {
    if (wordd.length === 0) {
        advisor.textContent = "words not fetched";
        advisor.hidden = false;
        return;
    }
    let filtered = wordd.filter(item => item.category === category);
    if (filtered.length === 0) {
        advisor.textContent = "No words in this category";
        return;
    }
    let random = filtered[Math.floor(Math.random() * filtered.length)];
    word = random.word.toUpperCase();
    console.log(word);
    // localStorage.setItem("word",word);
    currentCategory = category;
}




buttons.forEach(button => {
    button.addEventListener("click", function () {
        let category = this.dataset.category;
        //  console.log(category);
        advisor.textContent = `${category}`
        advisor.hidden = false;
        startGame(category);

    });

});



getWord();

pagain.addEventListener("click", function () {
    localStorage.setItem("word", word);
    localStorage.setItem("category", category);

    location.reload();


})




