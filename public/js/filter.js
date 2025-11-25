//filter
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("filterForm");
    if (!form) {
        console.error("Filter form not found!");
        return;
    }
 
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent default form submission
        console.log("Form submission handled");
 
        // Fetch filter values
        const blockElement = document.getElementById("block");
        const floorElement = document.getElementById("floor");
        const schoolElement = document.getElementById("school");
 
        if (!blockElement || !floorElement || !schoolElement) {
            console.error("One or more filter elements are missing!");
            return;
        }
 
        const block = blockElement.value;
        const floor = floorElement.value;
        const school = schoolElement.value;
 
        // Construct query parameters
        const queryParams = `?block=${block}&floor=${floor}&school=${school}`;
 
        // Fetch filtered vending machines
        fetch("/filterVendingMachines" + queryParams)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Error fetching vending machines");
                }
                return response.json();
            })
            .then(data => {
                console.log("Filtered vending machines:", data);
                insertDynamicMachines(data); // Update the UI
            })
            .catch(error => {
                console.error("Error:", error);
            });
    });
});
 