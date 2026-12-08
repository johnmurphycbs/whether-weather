// Preferences page - saves the favourite cities in localStorage

let cities = ["berlin", "dublin", "rome", "oslo"];

// tick the boxes that were saved before
let saved = localStorage.getItem("favourites");
if (saved != null) {
  let favourites = saved.split(",");
  for (let i = 0; i < cities.length; i++) {
    if (favourites.includes(cities[i])) {
      document.getElementById(cities[i]).checked = true;
    }
  }
}

function savePreferences() {
  let favourites = [];
  for (let i = 0; i < cities.length; i++) {
    if (document.getElementById(cities[i]).checked) {
      favourites.push(cities[i]);
    }
  }
  localStorage.setItem("favourites", favourites.join(","));
  document.getElementById("message").innerHTML = "Saved!";
}

document.getElementById("save").addEventListener("click", savePreferences);
