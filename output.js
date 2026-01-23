const params = new URLSearchParams(window.location.search);
const exam = params.get("exam");
const roll = params.get("roll");

const resultBox = document.getElementById("resultBox");

const student = seatPlans.find(
    item => item.exam === exam && item.roll === roll
);

if(student){
    resultBox.innerHTML = `
        <div class="card">
            <h3>${student.exam} - Seat Plan</h3>
            <p><b>Name:</b> ${student.name}</p>
            <p><b>Roll:</b> ${student.roll}</p>
            <p><b>Center:</b> ${student.center}</p>
            <p><b>Room:</b> ${student.room}</p>
            <p><b>Seat:</b> ${student.seat}</p>
        </div>
    `;
} else {
    resultBox.innerHTML = `
        <div class="card">
            <h3>No Result Found</h3>
            <p>Please check your roll number and exam.</p>
        </div>
    `;
}
