function addAppointment() {
  let patientName = document.getElementById("patientName").value;
  let doctorName = document.getElementById("doctorName").value;
  let date = document.getElementById("date").value;

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push({ id: Date.now(), patientName, doctorName, date });
  localStorage.setItem("appointments", JSON.stringify(appointments));
  displayAppointments();
  return false;
}
function displayAppointments() {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  let table = document.getElementById("appointmentsTable");
  table.innerHTML = "<tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Action</th></tr>";
  appointments.forEach((a, i) => {
    table.innerHTML += `<tr><td>${a.patientName}</td><td>${a.doctorName}</td><td>${a.date}</td>
    <td><button onclick="deleteAppointment(${i})">🗑️ Delete</button></td></tr>`;
  });
}
function deleteAppointment(index) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.splice(index, 1);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  displayAppointments();
}
window.onload = displayAppointments;