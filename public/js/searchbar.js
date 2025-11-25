document.addEventListener("DOMContentLoaded", function () {
    // Load all items on page load
    console.log('before')
    loadItemData();
    console.log('past')
    const searchForm = document.getElementById("searchForm");

    if (!searchForm) {
        console.error("Search form not found!");
        return;
    }

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent default form submission
        console.log("Search form submission handled");

        const searchQuery = document.getElementById("searchQuery").value.trim();

        if (searchQuery.length > 100) { 
            alert("Search query is too long. Please enter a shorter query.");
            return;
        }
        // If searchQuery is empty, reload all items
        if (!searchQuery) {
            loadItemData();
            return;
        }

        // Fetch and display only matching items
        fetch(`/searchItems?searchQuery=${encodeURIComponent(searchQuery)}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Error fetching items");
                }
                return response.json();
            })
            .then(data => {
                console.log("Search results:", data);

                // Clear existing items and insert only matching items
                insertDynamicItems(data);
            })
            .catch(error => {
                console.error("Error:", error);
            });
    });
});