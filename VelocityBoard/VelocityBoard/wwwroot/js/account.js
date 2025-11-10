$(document).ready(function () {
    $('#login-form').on('submit', function (e) {
        e.preventDefault();
        AccountManager.Login();
    });

    $('#form-register').on('submit', function (e) {
        e.preventDefault();
        AccountManager.Register();
    });
});

var AccountManager = {
    Login: function () {
        var userName = $('#user-name').val();
        var password = $('#password').val();
        if (!userName) {
            alert("Username / Email is required");
            return;
        }
        if (!password) {
            alert("Password is required");
            return;
        }

        if (confirm("Do you want to login?")) {
            var serviceURL = "/api/AccountApi/login";

            var formData = {
                UserName: userName,
                Password: password
            };

            AjaxManager.HttpPost(serviceURL, formData, onSuccess, onFailed);
        }

        function onSuccess(jsonData) {
            if (jsonData && jsonData.user) {
                alert(jsonData.message);
                window.location.href = "/Dashboard/Dashboard";
            } else {
                alert(jsonData.message || "Invalid login credentials");
            }
        }

        function onFailed(xhr, status, err) {
            if (xhr.status === 401) {
                alert("Invalid username or password");
            } else if (xhr.status === 400) {
                alert("Please fill in all required fields correctly.");
            } else {
                alert("Something went wrong!");
            }
            console.error(xhr, status, err);
        }

    },

    Register: function () {
        var userName = $('#reg-username').val();
        var email = $('#reg-email').val();
        var phone = $('#reg-phone').val();
        var password = $('#reg-password').val();
        var confirmPassword = $('#reg-confirm-password').val();

        if (!userName) { alert("User Name is required"); return; }
        if (!email) { alert("Email is required"); return; }
        if (!phone) { alert("Phone Number is required"); return; }
        if (!password) { alert("Password is required"); return; }
        if (!confirmPassword) { alert("Confirm Password is required"); return; }
        if (password !== confirmPassword) { alert("Passwords do not match"); return; }

        if (confirm("Do you want to register?")) {
            var serviceURL = "/api/AccountApi/register";

            var formData = {
                UserName: userName,
                Email: email,
                PhoneNumber: phone,
                Password: password,
                ConfirmPassword: confirmPassword
            };

            AjaxManager.HttpPost(serviceURL, formData, onSuccess, onFailed);
        }

        function onSuccess(jsonData) {
           if (jsonData && jsonData.message) {
                alert(jsonData.message);
                window.location.href = "/Account/Login";
            } else {
                alert("Failed to register");
            }
        }
        function onFailed(xhr, status, err) {
            if (xhr.status === 409) {
                alert("User already exists. Try another username or email.");
            } else if (xhr.status === 400) {
                alert("Please fill in all required fields correctly.");
            } else {
                alert("Something went wrong!");
            }
            console.error(xhr, status, err);
        }
    },

    Logout: function () {
        if (confirm("Do you want to logout?")) {
            fetch("/Account/Logout")
                .then(res => {
                    if (res.ok) {
                        window.location.href = "/Account/Login";
                    } else {
                        alert("Logout failed!");
                    }
                })
                .catch(err => {
                    console.error(err);
                    alert("Something went wrong!");
                });
        }
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const registerLink = document.getElementById("link-register");
    const loginLink = document.getElementById("link-login");

    if (registerLink) {
        registerLink.addEventListener("click", function (e) {
            e.preventDefault();
            window.location.href = "/Account/Register";
        });
    }

    if (loginLink) {
        loginLink.addEventListener("click", function (e) {
            e.preventDefault();
            window.location.href = "/Account/Login";
        });
    }
});
