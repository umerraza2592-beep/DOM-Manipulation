// Collect user information using prompt()

let fullName = prompt("Enter your Full Name:");
let age = prompt("Enter your Age:");
let city = prompt("Enter your City:");
let profession = prompt("Enter your Profession:");
let email = prompt("Enter your Email:");
let phone = prompt("Enter your Phone Number:");

// Create an object

let user = {
    fullName: fullName,
    age: age,
    city: city,
    profession: profession,
    email: email,
    phone: phone
};

// Retrieve existing data from localStorage

let users = JSON.parse(localStorage.getItem("users")) || [];

// Store object inside array

users.push(user);

// Save array into localStorage

localStorage.setItem("users", JSON.stringify(users));

// Access the div

let userData = document.getElementById("userData");

// Display all users using forEach()

users.forEach(function(user) {
    userData.innerHTML += `
        <div class="card">
            <p><strong>Full Name:</strong> ${user.fullName}</p>
            <p><strong>Age:</strong> ${user.age}</p>
            <p><strong>City:</strong> ${user.city}</p>
            <p><strong>Profession:</strong> ${user.profession}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
        </div>
    `;
});

