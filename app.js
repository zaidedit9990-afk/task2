// LOGIN BUTTON
function loginUser(event) {
    event.preventDefault();
    let email = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Empty Fields!',
            text: 'Please enter Email & Password',
            confirmButtonColor: '#3085d6'
        });
    } else {
        console.log("Login Email:", email);
        console.log("Login Password:", password);
        window.location.href = "dashboard.html";
    }
}


function signupCheck() {
    let email = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Empty Fields!',
            text: 'Please enter Email & Password before signup',
            confirmButtonColor: '#3085d6'
        });
    } else {
        console.log("Signup Email:", email);
        console.log("Signup Password:", password);
        window.location.href = "dashboard.html";
    }
}


function toggleText(element) {
    const text = element.previousElementSibling;
    text.classList.toggle("show");

    if (text.classList.contains("show")) {
        element.innerText = "See Less";
    } else {
        element.innerText = "See More";
    }
}

function darkmood() {
    document.body.classList.add('dark-mode');
}

function lightmood() {
    document.body.classList.remove('dark-mode');
}



function seemore(btn) {
    let post = btn.closest(".post");
    let text = post.querySelector(".post-text");

    text.classList.toggle("show");

    if (text.classList.contains("show")) {
        btn.innerText = "See Less";
    } else {
        btn.innerText = "See More";
    }
}
