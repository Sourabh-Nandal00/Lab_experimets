function loadRestaurants() {
  const list = document.getElementById("restaurantList");

  list.innerHTML = "";

  restaurants.forEach(function (restaurant) {
    list.innerHTML += `
      <div class="restaurant">
        <h2>${restaurant.name}</h2>
        <p>Category: ${restaurant.category}</p>
        <p>Location: ${restaurant.location}</p>
      </div>
    `;
  });
}
