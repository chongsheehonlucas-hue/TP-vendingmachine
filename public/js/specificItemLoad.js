function loadSpecificItemData(){
    var specificArray = []
    // var id = buttonElement.getAttribute("restId")
    // var api_url = "/view_specific_items/"+id;
    params = new URLSearchParams(location.search)
    const vendingMachineId = params.get("id")
    console.log(vendingMachineId)
    fetch('/view_specific_items/' + vendingMachineId, {
        method: 'GET' // Specify the HTTP method (GET in this case)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error: The response was not ok, please check logs for error message.');
        }
        return response.json(); // Parse the JSON response
    })
    .then(data => {
        specificArray = data
        console.log(data + 'data')
        console.log(specificArray)

        if (specificArray.length === 0) {
            var currentMachineId = new URLSearchParams(location.search);
            var id = currentMachineId.get("id");
            
            var ifNullItems = document.getElementById('dynamicSpecificItemDataList');
            var backupContent = "<div class='backup-outer-container'><div class='backup-message'><h2 style='color: white;'>It seems there are no items in this vending machine...<br> Would you like to add some?" +
            "<div class='bird-image'><img src=img/birdimage.png></div>" + "<div class='backup-buttons-container'>" +
            "<button class='confirm' type='button' onclick='backToGetVending(this)'>Back</button><br>" +
            "<button class='add' type='button' onclick='navigateToItemNotInVending(this)' restId='" + id + "'>Add More Items</button>" +
            "</div></div>";

            ifNullItems.innerHTML = backupContent;

        }else{
            insertSpecificDynamicItems(specificArray)
        }
        
    })
    .catch(error => {
        console.log(vendingMachineId)
        console.log(params)
        console.log(specificArray)
        console.error('Error:', error); // Handle errors
    });
}

function insertSpecificDynamicItems(arrayOfItems) {
    var dynamicSpecificItemList = document.getElementById('dynamicSpecificItemDataList');

    
    var newContent = "<div class='flex-container'>";

    newContent += "<div class='items-container'><table><tr>";

    for (var i = 0; i < arrayOfItems.length; i++) {
        console.log(arrayOfItems[i]);

        newContent +=
            "<td><div class='individual-container'><h4>" + arrayOfItems[i].item_name + "</h4>" +
            "<div class='image-container'> <img src='" + arrayOfItems[i].item_image + "' ></div>" +
            "<p>Item Cost: $" + arrayOfItems[i].item_cost + "</p>" +
            "<p>Availability: " + arrayOfItems[i].availability + "</p></div>" +
            "<button class='delete' type='button' onclick='removeItemFromMachine(this)' restId='" + arrayOfItems[i].item_id + "'>Remove Item</button>" +
            "</div></td>";

        if ((i + 1) % 3 === 0 && i < arrayOfItems.length - 1) {
            newContent += "</tr><tr>";
        }
    }

    newContent += "</tr></table></div>"; 

   
    newContent +=
        "<div class='buttons-container'>" +
        
        "<button class='confirm' type='button' onclick='backToGetVending(this)'>Back</button><br>" +
        "<button class='add' type='button' onclick='navigateToItemNotInVending(this)' restId='" + arrayOfItems[0].vending_machine_id + "'>Add More Items</button>" +
        "</div>";

    newContent += "</div>"; 
    
    dynamicSpecificItemList.innerHTML = newContent;
}

function goToSpecific(btnElement){
    var vendID = btnElement.getAttribute('restId')
    location.href = "/view_specific_items.html?id="+vendID;
    console.log(vendID)
}


function viewVendingItems(btnElement){
    params = new URLSearchParams(location.search)
    
    var id = params.get("id")
    location.href = "/view_specific_items.html?id="+id;
}

function backToGetVending(){
    location.href = "/get_vending.html"
}



function viewNewItems(){
    var excludedItemArray = []
    params = new URLSearchParams(location.search)
    console.log('point')
    const searchVendingID = params.get("id")
    
   

    fetch("/viewNonAddedItems/"+searchVendingID, {
        method: 'GET',
        
    })
    .then(response => {
        if(!response.ok)
    {
        Error('Error: The response was not ok, please check logs for error message.');
    }
    
        return response.json()// or response.text() if you expect a text
    })
    .then(data => {
        excludedItemArray = data
        displayNonAddedItems(excludedItemArray)
        
    })
    .catch(error => {
        console.error('Error:', error);
    });
}

function displayNonAddedItems(arrayOfItems) {
    var DisplayNewItems = document.getElementById('displayItemsNotInMachine');

    console.log('succeed')
    var newContent = "<div class='flex-container'>";

   
    newContent += "<div class='items-container'><table><tr>";

    for (var i = 0; i < arrayOfItems.length; i++) {
        console.log(arrayOfItems[i]);

        newContent +=
            "<td><div class='individual-container'><h4>" + arrayOfItems[i].item_name + "</h4>" +
            "<div class='image-container'><img src='" + arrayOfItems[i].item_image + "'></div>" +
            "<p>Item Cost: $" + arrayOfItems[i].item_cost + "</p>" +
            "<p>Availability: " + arrayOfItems[i].availability + "</p>" +
            "<button class='add' type='button' onclick='grabMachineItemID(this)' restId='" + arrayOfItems[i].item_id + "'>Add Item To Machine</button>" +
            "</div></td>";

        if ((i + 1) % 3 === 0 && i < arrayOfItems.length - 1) {
            newContent += "</tr><tr>";
        }
    }

    newContent += "</tr></table></div>"; 

    
    newContent +=
        "<div class='buttons-container'>" + 
        "<button class='confirm' type='button' onclick='viewVendingItems()'>Back</button>" +
        "</div>";   

    newContent += "</div>";
 
    DisplayNewItems.innerHTML = newContent;
}


function navigateToItemNotInVending(btnElement) {
    
    var id = btnElement.getAttribute("restId");
    
    location.href = "/updateItemInVending.html?id="+id;
    console.log('test')
}

