document.addEventListener("DOMContentLoaded", () => {
    const wishlistContainer = document.getElementById("wishlist-items");

    if (!wishlistContainer) {
        console.error("wishlist-items container not found.");
        return;
    }

    // Get wishlist from localStorage
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    // Handle empty state
    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="col-12 text-center my-5">
                <h4>Your wishlist is empty.</h4>
                <a href="details.html" class="btn btn-primary mt-3">Browse Products</a>
            </div>
        `;
        return;
    }

    // Render items
    wishlist.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "col-md-4 mb-4 wishlist-item";
        itemDiv.dataset.id = item.id;  // Store ID on the container

        itemDiv.innerHTML = `
            <div class="card h-100">
                <img src="${item.image}" class="card-img-top" alt="${item.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text">${item.description}</p>
                    <div class="mt-auto">
                        <p class="card-text fw-bold">$${item.price}</p>
                        <button class="btn btn-danger remove-from-wishlist-btn" data-id="${item.id}">
                            <i class="fa fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
        wishlistContainer.appendChild(itemDiv);
    });
});

document.addEventListener("click", e => {
    const removeBtn = e.target.closest(".remove-from-wishlist-btn");
    if (!removeBtn) return;

    const idToRemove = removeBtn.dataset.id;
    if (!idToRemove) return console.error("Missing ID on button");

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    // Remove from localStorage
    wishlist = wishlist.filter(item => item.id.toString() !== idToRemove.toString());
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    console.log("Removed item with ID:", idToRemove);

    // Remove from DOM
    const itemDiv = document.querySelector(`.wishlist-item[data-id="${idToRemove}"]`);
    if (itemDiv) {
        itemDiv.remove();
        console.log("DOM item removed.");
    }

    // Show empty message if list is now empty
    if (wishlist.length === 0) {
        document.getElementById("wishlist-items").innerHTML = `
            <div class="col-12 text-center my-5">
                <h4>Your wishlist is empty.</h4>
                <a href="details.html" class="btn btn-primary mt-3">Browse Products</a>
            </div>
        `;
    }

    // Optional: update badge
    const count = document.getElementById("wishlist-count");
    if (count) count.textContent = wishlist.length;
});
