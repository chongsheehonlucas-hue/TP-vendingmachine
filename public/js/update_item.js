
//delete item
function deleteItemData(buttonElement) {
    
    const itemId = buttonElement.getAttribute("restId");

    // Show confirmation dialog
    const userConfirmed = confirm("Are you sure you want to delete this item? This action cannot be undone.");
    
    // deletes if user confirms
    if (userConfirmed) {
        fetch("/view_items/"+itemId, {
            method: "DELETE",
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to delete item.");
            }
            return response.json();
        })
        .then(data => {
            alert("Item deleted successfully!");
            
            location.reload(); // Reload the page to update the item list
        })
        .catch(error => {
            console.error("Error deleting item:", error); //Error handling
            alert("There was an error deleting the item. Please try again.");
        });
    } else {
        // User canceled deletion
        console.log("Deletion canceled.");
    }
}


//brings user to update the item of the respective id
function editItem(btnElement){
    var id = btnElement.getAttribute("restId");
    location.href = "/update_item.html?id="+id;
}

//display items attributes
function loadItemDetail(){
    var itemArray = [];
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    console.log(id)
    var api_url = '/view_items/'+id;
    console.log(api_url)
    fetch(api_url, {
    
        method: 'GET' // Specify the HTTP method (GET in this case)
        })
        .then(response => {
            if (!response.ok) {
                
                throw new Error('Error: The response was not ok, please check logs for error message.');
            }
            return response.json(); // Parse the JSON response
        })
        .then(data => {
            //retrieve response and store it in itemArray
            console.log('data fetched')
            itemArray = data;
            //print out the itemArray in console to see the data.
            // console.log(itemArray)
            setItemDetail(itemArray[0])
        })
        .catch(error => {
            console.error('Error:', error); // Handle errors
        });
}
//preset the details in the edit menu
function setItemDetail(vending_machine){
    document.getElementById('item_name_tb').value = vending_machine.item_name;
    document.getElementById('item_cost_tb').value = vending_machine.item_cost;
    document.getElementById('item_image_tb').value = vending_machine.item_image;
    document.getElementById('availability_tb').value = vending_machine.availability;
    document.getElementById('item_quantity_tb').value = vending_machine.item_quantity;
}
//updates the item data in the db
function updateItemData(){

    var params = new URLSearchParams(location.search);
    var id = params.get("id");

    
    
    var api_url = '/view_items/'+id;

    var formElement = document.getElementById('updateItemForm');
    // Create FormData object from the form
    var formData = new FormData(formElement);
    // Convert FormData to a plain object that is convertible to a JSON string
    var itemData = Object.fromEntries(formData.entries());
    // Convert the object to JSON string to be able to send through the body
    var jsonString = JSON.stringify(itemData)
    //perform API call
    fetch(api_url, {
        method: 'PUT',
        headers: {
        'Content-Type': 'application/json'
        },
        body: jsonString
    })
    .then(response => {
        if(!response.ok)
    {
        Error('Error: The response was not ok, please check logs for error message.');
    }
    
        return response.json()// or response.text() if you expect a text
    })
    .then(data => {
        location.href="/view_items.html";
        
    })
    .catch(error => {
        console.error('Error:', error);
    });
}
