function grabMachineItemID(btnElement) {
    console.log('hello')
    var params = new URLSearchParams(location.search);
    console.log(params)
    var vendingMachineID = params.get("id");
    var itemID = btnElement.getAttribute("restId");

    var payload = {
        vending_machine_id: vendingMachineID,       //creates dictionary to be sent in JSON ltr
        item_id: itemID
    };

    fetch("/add_new_vendingitem", {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify(payload) // Send data in the request body
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error: The response from the server was not ok.");
        }
        return response.json();
    })
    .then(data => {
        location.href = "updateItemInVending.html?id="+vendingMachineID;
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Failed to add item to vending machine.");
    });
}

function removeItemFromMachine(btnElement){
    console.log('hello')
    var params = new URLSearchParams(location.search);
    var vendingMachineID = params.get("id");
    var itemID = btnElement.getAttribute("restId");
    console.log(params)
    console.log(vendingMachineID)
    console.log(itemID)

    var payload = {
        vending_machine_id: vendingMachineID,       //creates dictionary to be sent in JSON ltr
        item_id: itemID
    };

    fetch("/delete_current_item", {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify(payload) // Send data in the request body
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Error: The response from the server was not ok.");
        }
        return response.json();
    })
    .then(data => {
        location.href = "view_specific_items.html?id="+vendingMachineID;
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Failed to add item to vending machine.");
    });
}
