async function loadRestaurants() {
  try {
    // Fetch JSON data
    let response = await fetch("restaurants.json");

    let restaurants = await response.json();

    // Get HTML element
    let list = document.getElementById("restaurantList");

    list.innerHTML = "";

    // Display restaurant details
    restaurants.forEach(function (restaurant) {
      list.innerHTML += `
                <div class="restaurant">
                    <h2>${restaurant.name}</h2>
                    <p>Category: ${restaurant.category}</p>
                    <p>Location: ${restaurant.location}</p>
                </div>
            `;
    });
  } catch (error) {
    document.getElementById("restaurantList").innerHTML =
      "Error loading restaurant details!";
  }
}
