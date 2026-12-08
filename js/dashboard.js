// Dashboard - shows "Favourite" on the cards of the saved favourite cities

let saved = localStorage.getItem("favourites");
if (saved != null && saved != "") {
  let favourites = saved.split(",");
  for (let i = 0; i < favourites.length; i++) {
    let card = document.getElementById(favourites[i]);
    if (card != null) {
      card.querySelector(".favourite").innerHTML = '<i class="fa-solid fa-star"></i> Favourite';
    }
  }
}
