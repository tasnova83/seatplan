function goToResult(){
    const roll = document.getElementById("rollInput").value.trim();
    const exam = document.getElementById("examSelect").value;

    if(roll === "" || exam === ""){
        alert("Please select exam and enter roll number.");
        return;
    }

    // Pass data to result page
    window.location.href = `output.html?exam=${exam}&roll=${roll}`;
}
