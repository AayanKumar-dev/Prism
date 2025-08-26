document.addEventListener('DOMContentLoaded', function () {
    const wishlistItemsContainer = document.getElementById('wishlist-items');
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    function displayWishlistItems() {
        wishlistItemsContainer.innerHTML = ''; // Clear existing content

        if (wishlist.length === 0) {
            wishlistItemsContainer.innerHTML = '<p>Your wishlist is empty.</p>';
            return;
        }

        wishlist.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('wishlist-item');
            itemDiv.innerHTML = `
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded-start">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h5 class="card-title">\${item.name}</h5>
                            <p class="card-text">\${item.description}</p>
                            <p class="card-text">Price: $${item.price}</p>
                            <button class="btn btn-danger remove-from-wishlist" data-id="\${item.id}">Remove</button>
                        </div>
                    </div>
                </div>
            </div>
            `;
            wishlistItemsContainer.appendChild(itemDiv);
        });
    }

    function removeFromWishlist(itemId) {
        const updatedWishlist = wishlist.filter(item => item.id !== itemId);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
        displayWishlistItems(); // Refresh the display
        updateWishlistCount(); // Update the wishlist count on all pages
    }

    // Event delegation for remove button
    wishlistItemsContainer.addEventListener('click', function (event) {
        if (event.target.classList.contains('remove-from-wishlist')) {
            const itemId = event.target.dataset.id;
            removeFromWishlist(itemId);
        }
    });

    function updateWishlistCount() {
        const count = JSON.parse(localStorage.getItem('wishlist'))?.length || 0;
        const countElements = document.querySelectorAll('#wishlist-count'); // Target all elements with the ID
        countElements.forEach(el => el.textContent = count);
    }

    displayWishlistItems(); // Initial display
    updateWishlistCount(); // Ensure count is updated on load

    // Make the function globally accessible so it can be called from other scripts
    window.updateWishlistCount = updateWishlistCount;
});
