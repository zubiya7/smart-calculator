function loginUser(event) {

    event.preventDefault();

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email == "rakhi@gmail.com" && password == "12345") {

        alert("Login Successful");

        window.location.href = "calculator.html";
        window.location.href = "result.html";


    }
    else {

        document.getElementById("message").innerHTML =
        "Invalid Email or Password";

    }
}
function calculateMarks() {

    var m1 = Number(document.getElementById("m1").value);
    var m2 = Number(document.getElementById("m2").value);
    var m3 = Number(document.getElementById("m3").value);
    var m4 = Number(document.getElementById("m4").value);
    var m5 = Number(document.getElementById("m5").value);
    var m6 = Number(document.getElementById("m6").value);

    var total = m1 + m2 + m3 + m4 + m5 + m6;

    var percentage = total / 480 * 100;

    if (m1 >= 28 && m2 >= 28 && m3 >= 28 &&
        m4 >= 28 && m5 >= 28 && m6 >= 28) {

        const resultWindow = window.open("", "_blank");

resultWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
    <title>Result</title>
    <style>
        body{
            font-family: Arial, sans-serif;
            text-align:center;
            padding:50px;
        }
        .box{
            border:1px solid #ccc;
            padding:20px;
            width:300px;
            margin:auto;
            border-radius:10px;
        }
    </style>
</head>
<body>
    <div class="box">
        <h2>Student Result</h2>
        <p><strong>Total Marks:</strong> ${total}</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p><strong>Result:</strong> ${result}</p>
    </div>
</body>
</html>
    