let stats=JSON.parse(localStorage.getItem("stats"))||{
    played:0,
    wins:0,
    loss:0
}

document.querySelector(".played").textContent=stats.played;
document.querySelector(".wins").textContent=stats.wins;
document.querySelector(".loss").textContent=stats.loss;

let percentage=((stats.wins/stats.played)*100).toFixed(2);
document.querySelector(".winpercent").textContent=percentage+"%";