var express = require("express");
var db = require('./db-connections');
var app = express();
app.use(express.json());
 //static files are to be served from the public folder - for eg. html, images, css
app.use(express.static("./public"));

app.route("/get_vending").get(function (req,res){
    // SQL query to fetch all records from the 'RESTAURANT' table
    var sql =  `SELECT 
    vending_machine.vending_machine_id,
    vending_machine.vendor_name,
    location.school,
    location.block,
    location.floor,
    status.status_name,
    GROUP_CONCAT(DISTINCT payment_method.payment_name SEPARATOR ', ') AS payment_methods
FROM 
    vending_machine.vending_machine
JOIN 
    vending_machine.location
    ON vending_machine.location_id = vending_machine.location.location_id
JOIN 
    vending_machine.status
    ON vending_machine.status_id = vending_machine.status.status_id
LEFT JOIN 
    vending_machine.vending_payment
    ON vending_machine.vending_machine_id = vending_machine.vending_payment.vending_id
LEFT JOIN 
    vending_machine.payment_method
    ON vending_machine.vending_payment.payment_id = vending_machine.payment_method.payment_id
GROUP BY 
    vending_machine.vending_machine_id, 
    vending_machine.vendor_name, 
    vending_machine.location.school, 
    vending_machine.location.block, 
    vending_machine.location.floor, 
    vending_machine.status.status_name;


`;
    // Perform database query
    db.query(sql, function(error, result){ // Execute the query on the database
        if(error) // Check for any errors in the query
        {
            throw error; // If there is an error, throw it (this will crash the app)
        }
        else{
            res.json(result);// If the query is successful, send the results as a JSON response
        }
    });

});


app.route("/view_items").get(function (req,res){
    
    var sql =  "SELECT * FROM VENDING_MACHINE.ITEM";
    // Perform database query
    db.query(sql, function(error, result){ // Execute the query on the database
        if(error) // Check for any errors in the query
        {
            throw error; // If there is an error, throw it (this will crash the app)
        }
        else{
            res.json(result);// If the query is successful, send the results as a JSON response
        }
    });

});


app.route("/add_item").post(function (req,res){
    // SQL query to fetch all records from the 'RESTAURANT' table
    var sql =  "INSERT INTO vending_machine.item (item_id, item_name, item_cost, item_image, availability, item_quantity) VALUES (0,?,?,?,?,?);";

    var parameter = [req.body.item_name, req.body.item_cost, req.body.item_image, req.body.availability, req.body.item_quantity];
    // Perform database query
    db.query(sql, parameter, function(error, result){ // Execute the query on the database
        if(error) // Check for any errors in the query
        {
            throw error; // If there is an error, throw it (this will crash the app)
        }
        else{
            res.json(result);// If the query is successful, send the results as a JSON response
        }
    });

});

app.route("/view_items/:item_id").delete(function (req,res){
    var sql = "DELETE FROM VENDING_MACHINE.ITEM WHERE item_id = ?";
    var parameter = [req.params.item_id];
    //Perform database query
    db.query(sql, parameter, function(error, result){
        if(error)
        {
            throw error;
        }
        else{
            res.json(result);
        }
    });
    
});

app.route("/view_items/:item_id").get(function (req,res){
    
    var sql = "SELECT * FROM VENDING_MACHINE.ITEM WHERE item_id = ?";
    
    var parameter = [req.params.item_id];
    
    //Perform database query
    db.query(sql, parameter, function(error, result){
        if(error)
        {
            throw error;
        }
        else{
            res.json(result);
        }
    });
    
});

app.route("/view_items/:item_id").put(function (req,res){
    var sql = "UPDATE VENDING_MACHINE.ITEM SET item_name = ?, item_cost = ? , item_image = ?, availability = ? , item_quantity = ? WHERE item_id = ?";

    var parameter = [req.body.item_name, req.body.item_cost, req.body.item_image, req.body.availability, req.body.item_quantity, req.params.item_id]

    //Perform database query
    db.query(sql, parameter, function(error, result){
        if(error)
        {
            throw error;
        }
        else{
            res.json(result);
        }
    });

});
//specific_items/:vending_machine.vending_machine_id
app.route("/view_specific_items/:vending_machine_id").get(function (req,res){
    
    var sql = `SELECT 
    vending_machine.vending_machine_id,
    vending_machine.vendor_name,
    vending_machine.location.school,
    vending_machine.location.block,
    vending_machine.location.floor,
    vending_machine.status.status_name,
    GROUP_CONCAT(vending_machine.payment_method.payment_name SEPARATOR ', ') AS payment_methods,
    item.item_name,
    item.item_id,
    item.item_cost,
    item.item_image,
    item.availability
FROM 
    vending_machine.vending_machine
JOIN 
    vending_machine.location
    ON vending_machine.location_id = vending_machine.location.location_id
JOIN 
    vending_machine.vending_payment
    ON vending_machine.vending_machine_id = vending_machine.vending_payment.vending_id
JOIN 
    vending_machine.payment_method
    ON vending_machine.vending_payment.payment_id = vending_machine.payment_method.payment_id
JOIN 
    vending_machine.status
    ON vending_machine.status_id = vending_machine.status.status_id
JOIN 
    vending_machine.vending_item
    ON vending_machine.vending_machine_id = vending_machine.vending_item.vending_machine_id
JOIN 
    vending_machine.item
    ON vending_machine.vending_item.item_id = vending_machine.item.item_id
WHERE 
    vending_machine.vending_machine_id = ?
GROUP BY 
    vending_machine.vending_machine_id, 
    item.item_id;

`
    
    var parameter = [req.params.vending_machine_id];
    
    //Perform database query
    db.query(sql, parameter, function(error, result){
        if(error)
        {
            throw error;
        }
        else{
            res.json(result);
        }
    });
    
});


// app.route("/get_vending").get(function (req,res){
//     // SQL query to fetch all records from the 'RESTAURANT' table
//     var sql =  "SELECT * FROM vending_machine.location";
//     // Perform database query
//     db.query(sql, function(error, result){ // Execute the query on the database
//         if(error) // Check for any errors in the query
//         {
//             throw error; // If there is an error, throw it (this will crash the app)
//         }
//         else{
//             res.json(result);// If the query is successful, send the results as a JSON response
//         }
//     });

// });

app.route("/viewNonAddedItems/:vending_machine_id").get(function (req,res){
    var sql = `SELECT 
    item.item_id, 
    item.item_image,
    item.item_name, 
    item.item_cost, 
    item.availability
FROM 
    vending_machine.item AS item
WHERE 
    item.item_id NOT IN (
        SELECT vending_item.item_id 
        FROM vending_machine.vending_item AS vending_item
        WHERE vending_item.vending_machine_id = ?
    );

`;
    var parameter = [req.params.vending_machine_id];
    //Perform database query
    db.query(sql, parameter, function(error, result){
        if(error)
        {
            throw error;
        }
        else{
            res.json(result);
        }
    });
    
});



// app.route("/add_new_vendingitem").put(function (req,res){
    
//     var sql = "INSERT INTO VENDING_MACHINE.VENDING_ITEM (vending_machine_id, item_id) VALUES (?,?);";
    
//     var parameter = [req.body.vending_machine_id, req.body.item_id];
    
//     //Perform database query
//     db.query(sql, parameter, function(error, result){
//         if(error)
//         {
//             throw error;
//         }
//         else{
//             res.json(result);
//         }
//     });
    
// });


app.route("/add_new_vendingitem").put(function (req, res) {
    // Step 1: Find the max vending_item_id
    var getMaxIdSql = "SELECT MAX(vending_item_id) AS max_id FROM VENDING_MACHINE.VENDING_ITEM";

    db.query(getMaxIdSql, function (error, result) {
        if (error) {
            console.error("Error fetching max ID: ", error);
            res.status(500).json({ error: "Database error" });
        } else {
            // Step 2: Calculate the next vending_item_id
            var nextId = (result[0].max_id || 0) + 1;

            // Step 3: insert the new record
            var insertSql = "INSERT INTO VENDING_MACHINE.VENDING_ITEM (vending_item_id, vending_machine_id, item_id) VALUES (?, ?, ?)";
            var parameter = [nextId, req.body.vending_machine_id, req.body.item_id];

            db.query(insertSql, parameter, function (error, result) {
                if (error) {
                    console.error( error);
                   
                } else {
                    res.json(result);
                }
            });
        }
    });
});


app.route("/delete_current_item").delete(function (req,res){
    
    var sql = "DELETE FROM VENDING_ITEM WHERE ITEM_ID = ? AND VENDING_MACHINE_ID = ?";
    
    var parameter = [req.body.item_id, req.body.vending_machine_id];
    
    //Perform database query
    db.query(sql, parameter, function(error, result){
        if(error)
        {
            console.log(error);
        }
        else{
            res.json(result);
        }
    });
    
});

//filter
app.route("/filterVendingMachines").get(function (req, res) {
    const { block, floor, school } = req.query;  // Destructuring assignment to extract parameters

    let sql = `
        SELECT
            vending_machine.vending_machine_id,  
            vending_machine.vendor_name,          
            location.block,
            location.school,
            location.floor,
            GROUP_CONCAT(payment_method.payment_name SEPARATOR ', ') AS payment_methods,
            status.status_name
        FROM vending_machine
        JOIN location ON vending_machine.location_id = location.location_id
        LEFT JOIN vending_payment ON vending_machine.vending_machine_id = vending_payment.vending_id
        LEFT JOIN payment_method ON vending_payment.payment_id = payment_method.payment_id
        JOIN status ON vending_machine.status_id = status.status_id
        WHERE 1=1
    `;

    let params = [];

    // Dynamically add filter conditions
    if (block && block !== "all") {
        sql += " AND location.block = ?";
        params.push(block);
    }

    if (floor && floor !== "all") {
        sql += " AND location.floor = ?";
        params.push(floor);
    }

    if (school && school !== "all") {
        sql += " AND location.school = ?";
        params.push(school);
    }

    // Remove redundant GROUP BY, as it's already included at the end of the query
    sql += `
        GROUP BY
            vending_machine.vending_machine_id,
            vending_machine.vendor_name,
            location.block,
            location.school,
            location.floor,
            status.status_name;
    `;

    // Log for debugging purposes
    console.log("SQL Query:", sql);
    console.log("Parameters:", params);

    db.query(sql, params, function (error, results) {
        if (error) {
            console.error("Error fetching vending machines:", error);
            res.status(500).json({ error: "Database error while fetching vending machines" });
        } else {
            res.json(results);
        }
    });
});




//adding vending machine

app.post('/api/addVendingMachine', async (req, res) => {
    const { vendor_name, block, floor, school, status_id, payment_types } = req.body; // Include payment types

    if (!vendor_name || !block || !floor || !school || !status_id || !payment_types) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        // Step 1: Check if the location exists
        let locationSql = `
            SELECT location_id 
            FROM location 
            WHERE block = ? AND floor = ? AND school = ?;
        `;
        const [locationResult] = await db.promise().query(locationSql, [block, floor, school]);

        let location_id;

        if (locationResult.length > 0) {
            // Location exists, use existing location_id
            location_id = locationResult[0].location_id;
        } else {
            // Location does not exist, insert a new location
            let insertLocationSql = `
                INSERT INTO location (block, floor, school)
                VALUES (?, ?, ?);
            `;
            const [insertResult] = await db.promise().query(insertLocationSql, [block, floor, school]);
            location_id = insertResult.insertId;
        }

        // Step 2: Insert the vending machine
        let vendingMachineSql = `
            INSERT INTO vending_machine (vendor_name, location_id, status_id)
            VALUES (?, ?, ?);
        `;
        const [vendingMachineResult] = await db.promise().query(vendingMachineSql, [vendor_name, location_id, status_id]);
        const vending_machine_id = vendingMachineResult.insertId;

        // Step 3: Associate payment types with the vending machine
        let paymentSql = `
            SELECT payment_id, payment_name
            FROM payment_method
            WHERE payment_name IN (?);
        `;
        const [paymentResults] = await db.promise().query(paymentSql, [payment_types]);

        if (paymentResults.length > 0) {
            let vendingPaymentSql = `
                INSERT INTO vending_payment (vending_id, payment_id)
                VALUES (?, ?);
            `;

            // Insert each payment type into the vending_payment table
            for (const payment of paymentResults) {
                await db.promise().query(vendingPaymentSql, [vending_machine_id, payment.payment_id]);
            }
        }

        // Step 4: Respond with success
        res.status(201).json({
            message: 'Vending machine added successfully with payment methods',
            vending_machine_id,
        });
    } catch (error) {
        console.error('Error adding vending machine:', error);
        res.status(500).json({ error: 'Database error while adding vending machine' });
    }
});


//search bar

app.get('/searchItems', (req, res) => {
    const { searchQuery } = req.query;

    if (!searchQuery || searchQuery.length < 1 || searchQuery.length > 100) {
        return res.status(400).json({ alert: "Invalid search query. Please provide a valid query." });
    }
    
    

    // Proceed with database query if valid
    const sql = `SELECT * FROM vending_machine.item WHERE item_name LIKE ?`;
    db.query(sql, [`%${searchQuery}%`], (err, results) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ error: "Internal server error." });
        }
        res.json(results);
    });
    
    
});





app.listen(8080, "127.0.0.1");
console.log("Webserver is started on http://127.0.0.1:8080");

