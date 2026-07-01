document.getElementById("surveyForm").addEventListener("submit", function(event){

    event.preventDefault();

    var name = document.getElementById("name").value;

    document.getElementById("message").innerHTML =
    "Thank You " + name + "! Your response has been submitted.";

    document.getElementById("surveyForm").reset();

});