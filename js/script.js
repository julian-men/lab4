let zipElement = document.querySelector("#zipCode");

zipElement.addEventListener("change", displayCity);

displayStates();

async function displayStates(){
    let url = "https://csumb.space/api/allStatesAPI.php";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error accessing API endpoint");
        }

        const data = await response.json();

        for (let i of data){
            let optionEl = document.createElement("option");
            optionEl.textContent = i.state;
            optionEl.value = i.usps;
            document.querySelector("#state").append(optionEl);
        }

    } catch (err) {
        alert("Error loading states.");
    }
}

async function displayCity(){

    let zipCode = zipElement.value;
    let url = "https://csumb.space/api/cityInfoAPI.php?zip=" + zipCode;

    let response = await fetch(url);
    let data = await response.json();

    if (!data || data === false){
        document.querySelector("#zipError").textContent = "Zip code not found";
        document.querySelector("#city").textContent = "";
        document.querySelector("#latitude").textContent = "";
        document.querySelector("#longitude").textContent = "";
        return;
    }

    document.querySelector("#zipError").textContent = "";
    document.querySelector("#city").textContent = data.city;
    document.querySelector("#latitude").textContent = data.latitude;
    document.querySelector("#longitude").textContent = data.longitude;
}

document.querySelector("#state")
    .addEventListener("change", displayCounties);

async function displayCounties(){

    let state = document.querySelector("#state").value;
    let url = `https://csumb.space/api/countyListAPI.php?state=${state}`;

    let response = await fetch(url);
    let data = await response.json();

    let countyList = document.querySelector("#county");
    countyList.innerHTML = "<option>Select One</option>";

    for (let county of data){
        countyList.innerHTML += `<option>${county.county}</option>`;
    }
}

document.querySelector("#username")
    .addEventListener("change", checkUsername);

async function checkUsername(){

    let username = document.querySelector("#username").value;
    let url = `https://csumb.space/api/usernamesAPI.php?username=${username}`;

    let response = await fetch(url);
    let data = await response.json();

    let msg = document.querySelector("#usernameError");

    if(data.available){
        msg.textContent = "Username Available!";
        msg.style.color = "green";
    } else {
        msg.textContent = "Username Taken!";
        msg.style.color = "red";
    }
}

document.querySelector("#password")
    .addEventListener("focus", suggestPassword);

async function suggestPassword(){

    let url = "https://csumb.space/api/suggestedPassword.php?length=8";

    let response = await fetch(url);
    let data = await response.json();

    document.querySelector("#suggestedPwd")
        .textContent = " Suggested: " + data.password;
}

document.querySelector("#signUpForm")
    .addEventListener("submit", validateForm);

function validateForm(e){

    let username = document.querySelector("#username").value;
    let password = document.querySelector("#password").value;
    let retype = document.querySelector("#retypePassword").value;

    let valid = true;

    if(username.length < 3){
        alert("Username must be at least 3 characters.");
        valid = false;
    }

    if(password.length < 6){
        document.querySelector("#passwordError")
            .textContent = "Password must be at least 6 characters.";
        valid = false;
    }

    if(password !== retype){
        document.querySelector("#passwordError")
            .textContent = "Passwords do not match.";
        valid = false;
    }

    if(!valid){
        e.preventDefault();
    }
}