//retrieves the data from db and runs the insertDynamicMachines function to display machines
function loadMachineData(){
    var machineArray = []

    fetch('/get_vending', {
        method: 'GET' // Specify the HTTP method (GET in this case)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error: The response was not ok, please check logs for error message.');
        }
        return response.json(); // Parse the JSON response
    })
    .then(data => {
        //retrieve response and store it in restaurantArray
        machineArray = data
        console.log(machineArray)
        console.log(machineArray.length) 
        insertDynamicMachines(machineArray)
    })
    .catch(error => {
        console.error('Error:', error); // Handle errors
    });
}


function insertDynamicMachines(arrayOfMachines) {
    var dynamicMachineList = document.getElementById('dynamicMachineDataList');

    var newContent = "<div class='flex-container'><div class='items-container'><table><tr>";
    newContent += "<div class='buttons-container'><button type='button' class='menu' onclick='backToMenu()'>Menu</button><div>"
    for (var i = 0; i < arrayOfMachines.length; i++) {
        console.log(arrayOfMachines[i]);

        newContent +=
            "<td>" +
            "<div class='individual-container'><img src='img/vendingmachinesymbol.png' class='vending-machine-symbol'><br>" +
            "<p>Vending Machine " + arrayOfMachines[i].vending_machine_id + "</p>" +
            "<p>School: " + arrayOfMachines[i].school + "</p>" +
            "<p>Block " + arrayOfMachines[i].block + " Floor: " + arrayOfMachines[i].floor + "</p>" +
            "Vendor Name: " + arrayOfMachines[i].vendor_name + "<br>" +
            "Status: " + arrayOfMachines[i].status_name + "<br>" +
            "<p class='payment_type'>Payment type: " + arrayOfMachines[0].payment_methods + "</p>" +
            "<button type='button' class='confirm' onclick='goToSpecific(this)' restId='" + arrayOfMachines[i].vending_machine_id + "'>View Items</button>" +
            "</div></td>";

        if ((i + 1) % 3 === 0 && i < arrayOfMachines.length - 1) {
            newContent += "</tr><tr>";
            }
    }

       

    newContent += "</tr></table></div>";

    

    newContent += "</div>";

    dynamicMachineList.innerHTML = newContent;
}



//retrieves the data from db and runs the insertDynamicItem function to display items
function loadItemData(){
    var itemArray = []

    fetch('/view_items', {
        method: 'GET' // Specify the HTTP method (GET in this case)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error: The response was not ok, please check logs for error message.');
        }
        return response.json(); // Parse the JSON response
    })
    .then(data => {
        itemArray = data
        
        insertDynamicItems(itemArray)
    })
    .catch(error => {
        console.error('load item data failed:', error); // Handle errors
    });
}



function insertDynamicItems(arrayOfItems) {
    var dynamicItemList = document.getElementById('dynamicItemDataList');

    var newContent = "<div class='flex-container'><div class='items-container'><table><tr>";

    for (var i = 0; i < arrayOfItems.length; i++) {
        console.log(arrayOfItems[i]);

        newContent +=
            "<td><div class='individual-container'><h4>" + arrayOfItems[i].item_name + "</h4>" +
            "<div class='image-container'><img src='" + arrayOfItems[i].item_image + "'></div>" +
            "<p>Item Cost: $" + arrayOfItems[i].item_cost + "</p>" +
            "<p>Availability: " + arrayOfItems[i].availability + "</p>" +
            "<p>Item Quantity: " + arrayOfItems[i].item_quantity + "</p>" + "</div>" +
            "<button type='button' class='add' onclick='editItem(this)' restId='" + arrayOfItems[i].item_id + "'>Edit</button>" +
            "<button type='button' class='delete' onclick='deleteItemData(this)' restId='" + arrayOfItems[i].item_id + "'>Delete</button>" +
            "</td>";
    

    if ((i + 1) % 3 === 0 && i < arrayOfItems.length - 1) {
        newContent += "</tr><tr>";
    }
    }   

    newContent += "</tr></table></div>";

    newContent += "<div class='buttons-container'>" +
        "<button class='confirm' onclick='navigateToAddItem()'>Add New Item</button>" +
        "<button class='menu' onclick='backToMenu()'>Menu</button>" 
        "</div>";

    newContent += "</div>";

    dynamicItemList.innerHTML = newContent;
}




//Allows creation of a new item from the form
function addItemData() {
    var formElement = document.getElementById("insertForm");

    var formData = new FormData(formElement);


    var itemData = Object.fromEntries(formData.entries());

    var jsonString = JSON.stringify(itemData);

    fetch("/add_item", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: jsonString
    }).then(response => {
        if (!response.ok){
            throw new Error("Error: The response was not ok, please check error message")
        }
        return response.text();
    }).then(data => {
        location.href = "/view_items.html"
    }).catch(error => {
        console.error("add item failed", error)
    })

};
 //just a redirect function
function navigateToAddItem(){
    location.href = '/add_item.html'
}

