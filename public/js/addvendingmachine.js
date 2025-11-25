function vendingMachineAdding(){
    document.getElementById('addVendingMachineForm').addEventListener('submit', async (event) => {
        event.preventDefault();
    
        // Get the selected status and map it to 1 or 0
        const statusInput = document.querySelector('input[name="status_id"]:checked');
        const status_id = statusInput.value === 'available' ? 1 : 0;
    
        // Collect selected payment types
        const paymentTypes = Array.from(document.querySelectorAll('input[name="payment_types"]:checked')).map(
            (checkbox) => checkbox.value
        );
    
        const data = {
            vendor_name: document.getElementById('vendor_name').value,
            block: document.getElementById('block').value,
            floor: document.getElementById('floor').value,
            school: document.getElementById('school').value,
            status_id: status_id, // Send 1 or 0 to the backend
            payment_types: paymentTypes, // Send selected payment types
        };
    
        // Send the data to the backend
        const response = await fetch('/api/addVendingMachine', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
    
        const result = await response.json();
        if (response.ok) {
            alert(result.message);
        } else {
            alert(result.error);
        }
    });
    
    
}