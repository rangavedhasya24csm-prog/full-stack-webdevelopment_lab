const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

let rooms = [
    { id: 101, name: "Single Room", price: 1500, status: "Available" },
    { id: 102, name: "Single Room", price: 1500, status: "Available" },
    { id: 103, name: "Single Room", price: 1500, status: "Available" },
    { id: 104, name: "Single Room", price: 1500, status: "Available" },
    { id: 105, name: "Single Room", price: 1500, status: "Available" },

    { id: 201, name: "Double Room", price: 2500, status: "Available" },
    { id: 202, name: "Double Room", price: 2500, status: "Available" },
    { id: 203, name: "Double Room", price: 2500, status: "Available" },
    { id: 204, name: "Double Room", price: 2500, status: "Available" },
    { id: 205, name: "Double Room", price: 2500, status: "Available" },

    { id: 301, name: "Deluxe Room", price: 4000, status: "Available" },
    { id: 302, name: "Deluxe Room", price: 4000, status: "Available" },
    { id: 303, name: "Deluxe Room", price: 4000, status: "Available" },
    { id: 304, name: "Deluxe Room", price: 4000, status: "Available" },
    { id: 305, name: "Deluxe Room", price: 4000, status: "Available" }
];

let bookings = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/rooms", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "rooms.html"));
});

app.get("/api/rooms", (req, res) => {
    res.json(rooms);
});

app.post("/book", (req, res) => {

    const {
        customerName,
        phone,
        email,
        room,
        checkin,
        checkout,
        guests
    } = req.body;

    const selectedRoom = rooms.find(
        roomItem => roomItem.id == room
    );

    if (!selectedRoom) {
        return res.send(`
            <h1>Room Not Found</h1>
            <a href="/rooms">Back to Rooms</a>
        `);
    }

    if (selectedRoom.status === "Allotted") {
        return res.send(`
            <h1>Room Already Allotted</h1>
            <p>Room ${selectedRoom.id} is already booked.</p>
            <a href="/rooms">Back to Rooms</a>
        `);
    }

    selectedRoom.status = "Allotted";

    const booking = {
        id: bookings.length + 1,
        customerName,
        phone,
        email,
        room: selectedRoom.id,
        roomType: selectedRoom.name,
        checkin,
        checkout,
        guests
    };

    bookings.push(booking);

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Booking Successful</title>
        </head>

        <body style="
            font-family: Arial;
            text-align: center;
            padding: 100px;
            background: #f5f5f5;
        ">

            <h1 style="color:#16a34a;">
                Booking Successful!
            </h1>

            <p>
                Room ${selectedRoom.id} has been allotted successfully.
            </p>

            <p>
                Customer: ${customerName}
            </p>

            <a href="/rooms"
               style="
               display:inline-block;
               margin:10px;
               padding:12px 25px;
               background:#111827;
               color:white;
               text-decoration:none;
               border-radius:25px;
               ">
                View Rooms
            </a>

            <a href="/admin/bookings"
               style="
               display:inline-block;
               margin:10px;
               padding:12px 25px;
               background:#b8860b;
               color:white;
               text-decoration:none;
               border-radius:25px;
               ">
                View Booking Details
            </a>

        </body>
        </html>
    `);
});

app.get("/admin/bookings", (req, res) => {

    let rows = "";

    if (bookings.length === 0) {

        rows = `
            <tr>
                <td colspan="9">
                    No bookings available
                </td>
            </tr>
        `;

    } else {

        bookings.forEach(booking => {

            rows += `
                <tr>
                    <td>${booking.id}</td>
                    <td>${booking.customerName}</td>
                    <td>${booking.phone}</td>
                    <td>${booking.email}</td>
                    <td>${booking.room}</td>
                    <td>${booking.roomType}</td>
                    <td>${booking.checkin}</td>
                    <td>${booking.checkout}</td>
                    <td>${booking.guests}</td>
                </tr>
            `;

        });

    }

    res.send(`
        <!DOCTYPE html>
        <html>

        <head>

            <title>Booking Details - THE SHIAORA</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    background: #f5f5f5;
                    margin: 0;
                    padding: 40px;
                }

                h1 {
                    text-align: center;
                    color: #111827;
                    margin-bottom: 30px;
                }

                .table-container {
                    width: 95%;
                    margin: auto;
                    overflow-x: auto;
                    background: white;
                    padding: 20px;
                    border-radius: 15px;
                    box-shadow: 0 5px 20px rgba(0,0,0,0.12);
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    min-width: 1000px;
                }

                th {
                    background: #111827;
                    color: white;
                    padding: 14px;
                }

                td {
                    padding: 12px;
                    text-align: center;
                    border-bottom: 1px solid #ddd;
                }

                tr:hover {
                    background: #f9fafb;
                }

                .back {
                    display: block;
                    width: 150px;
                    margin: 30px auto;
                    padding: 12px;
                    text-align: center;
                    background: #b8860b;
                    color: white;
                    text-decoration: none;
                    border-radius: 25px;
                }

            </style>

        </head>

        <body>

            <h1>
                THE SHIAORA - Customer Booking Details
            </h1>

            <div class="table-container">

                <table>

                    <tr>
                        <th>ID</th>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Room</th>
                        <th>Room Type</th>
                        <th>Check-in</th>
                        <th>Check-out</th>
                        <th>Guests</th>
                    </tr>

                    ${rows}

                </table>

            </div>

            <a href="/" class="back">
                Back to Home
            </a>

        </body>

        </html>
    `);
});

app.post("/login", (req, res) => {

    const username = String(req.body.username || "").trim().toLowerCase();
    const password = String(req.body.password || "").trim();
    const role = String(req.body.role || "").trim().toLowerCase();

    if (
        username === "vedhasya" &&
        password === "ved...123" &&
        role === "admin"
    ) {

        res.send(`
            <!DOCTYPE html>
            <html>

            <head>
                <title>Admin Dashboard</title>
            </head>

            <body style="
                font-family: Arial;
                text-align: center;
                padding: 80px;
                background: #f5f5f5;
            ">

                <h1>
                    Admin Login Successful!
                </h1>

                <p>
                    Welcome to THE SHIAORA Admin Panel.
                </p>

                <a href="/admin/bookings"
                   style="
                   display:inline-block;
                   margin:15px;
                   padding:15px 25px;
                   background:#111827;
                   color:white;
                   text-decoration:none;
                   border-radius:25px;
                   ">
                    View Customer Booking Details
                </a>

                <br>

                <a href="/"
                   style="
                   display:inline-block;
                   margin:15px;
                   padding:15px 25px;
                   background:#b8860b;
                   color:white;
                   text-decoration:none;
                   border-radius:25px;
                   ">
                    Go to Home
                </a>

            </body>

            </html>
        `);

    } else if (role === "customer") {

        res.send(`
            <!DOCTYPE html>
            <html>

            <head>
                <title>Customer Login</title>
            </head>

            <body style="
                font-family: Arial;
                text-align: center;
                padding: 100px;
            ">

                <h1>
                    Customer Login Successful!
                </h1>

                <a href="/">
                    Go to Home
                </a>

            </body>

            </html>
        `);

    } else {

        res.send(`
            <!DOCTYPE html>
            <html>

            <head>
                <title>Invalid Login</title>
            </head>

            <body style="
                font-family: Arial;
                text-align: center;
                padding: 100px;
            ">

                <h1>
                    Invalid Login
                </h1>

                <p>
                    Please check your username, password and role.
                </p>

                <a href="/login.html">
                    Try Again
                </a>

            </body>

            </html>
        `);
    }
});

app.listen(PORT, () => {

    console.log(
        "Hotel Management System running at http://localhost:3000"
    );

});