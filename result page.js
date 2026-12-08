<!DOCTYPE html>
<html>
<head>
<title>Student Result</title>
<style>
* { box-sizing: border-box; }
body {
    margin: 0;
    padding: 20px;
    font-family: Arial;
    background: linear-gradient(135deg,#ead8ff,#fff,#e8d5ff);
    color: #241044;
}
.header{
       background:linear-gradient(90deg,#7416c9,#3e087e);
    color: white;
    padding: 10px;
    border-radius: 10px;
    text-align: center;
}
.result-card {
    max-width: 600px;
    margin: 35px auto;
    padding: 25px;
    background: white;
    border-radius: 25px;
    box-shadow: 0 8px 25px #b98be5;
    text-align: center;
}
.trophy { font-size: 65px; }
.heading {
    background: linear-gradient(90deg,#8d27df,#510b9c);
    color: white;
    padding: 15px;
    border-radius: 15px;
}
.name {
    background: #f0e3ff;
    padding: 15px;
    border-radius: 12px;
    font-size: 21px;
    font-weight: bold;
}
table {
    width: 100%;
    border-collapse: collapse;
    font-size: 18px;
}
th { background: #6411b3; color: white; }
th, td { padding: 13px; border: 1px solid #d9b9fa; }
tr:nth-child(even) { background: #f3eaff; }
.summary {
    display: flex;
    gap: 12px;
    margin-top: 20px;
}
.summary-box {
    flex: 1;
    padding: 18px;
    background: #eee0ff;
    border: 2px solid #d5adff;
    border-radius: 18px;
}
.summary-box h3 { color: #6411b3; }
.summary-box p { font-size: 25px; font-weight: bold; }
.status {
    margin-top: 20px;
    padding: 18px;
    border-radius: 18px;
    background: #e0f8e9;
    color: #07883c;
    font-size: 35px;
    font-weight: bold;
}
.btn {
    display: inline-block;
    margin-top: 20px;
    padding: 15px 30px;
    background: #6411b3;
    color: white;
    text-decoration: none;
    border-radius: 30px;
}
@media(max-width:550px) {
    .summary { flex-direction: column; }
}
</style>
</head>

<body>
<div class="header">
    <h1>🧮 SMART CALCULATOR</h1>
    <p>Calculate • Save • Analyze</p>
</div>

<div class="result-card">
    <div class="trophy">🏆</div>
    <h1 class="heading">🎉 STUDENT RESULT 🎉</h1>
    <div class="name" id="studentName"></div>

    <table>
        <tr><th>Subject</th><th>Marks</th></tr>
        <tr><td>DM</td><td id="dm"></td></tr>
        <tr><td>EM3</td><td id="em3"></td></tr>
        <tr><td>UHV</td><td id="uhv"></td></tr>
        <tr><td>PD</td><td id="pd"></td></tr>
        <tr><td>DS</td><td id="ds"></td></tr>
        <tr><td>DEM</td><td id="dem"></td></tr>
    </table>

    <div class="summary">
        <div class="summary-box">
            <h3>Total</h3>
            <p id="total"></p>
            <small>Out of 480</small>
        </div>
        <div class="summary-box">
            <h3>Percentage</h3>
            <p id="percentage"></p>
        </div>
    </div>

    <div class="status" id="result"></div>
    <p id="message"></p>

    <a href="calculator.html" class="btn">↻ Calculate Again</a>
</div>

<script>
document.getElementById("studentName").innerText =
"🎓 Name: " + (localStorage.getItem("studentName") || "");

document.getElementById("dm").innerText = localStorage.getItem("m1") || 0;
document.getElementById("em3").innerText = localStorage.getItem("m2") || 0;
document.getElementById("uhv").innerText = localStorage.getItem("m3") || 0;
document.getElementById("pd").innerText = localStorage.getItem("m4") || 0;
document.getElementById("ds").innerText = localStorage.getItem("m5") || 0;
document.getElementById("dem").innerText = localStorage.getItem("m6") || 0;
document.getElementById("total").innerText = localStorage.getItem("total") || 0;
document.getElementById("percentage").innerText =
(localStorage.getItem("percentage") || "0") + "%";

var result = localStorage.getItem("result") || "Fail";

document.getElementById("result").innerText =
result === "Pass" ? "✅ PASS" : "❌ FAIL";

document.getElementById("message").innerText =
result === "Pass" ? "🎉 Congratulations! 🎉" : "Keep learning and try again!";
</script>
</body>
</html>