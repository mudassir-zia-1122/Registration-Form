document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("status").innerText = "Submitting...";

    setTimeout(function () {
        window.location.href = "result.html";
    }, 2000); // 2 seconds delay
});
