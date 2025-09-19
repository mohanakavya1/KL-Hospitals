function addPatient() {
  let name = document.getElementById("pname").value;
  let age = document.getElementById("page").value;
  let disease = document.getElementById("pdisease").value;

  let patients = JSON.parse(localStorage.getItem("patients")) || [];
  patients.push({ id: Date.now(), name, age, disease });
  localStorage.setItem("patients", JSON.stringify(patients));
  displayPatients();
  return false;
}
function displayPatients() {
  let patients = JSON.parse(localStorage.getItem("patients")) || [];
  let table = document.getElementById("patientsTable");
  table.innerHTML = "<tr><th>Name</th><th>Age</th><th>Disease</th><th>Action</th></tr>";
  patients.forEach((p, i) => {
    table.innerHTML += `<tr><td>${p.name}</td><td>${p.age}</td><td>${p.disease}</td>
    <td><button onclick="deletePatient(${i})">🗑️ Delete</button></td></tr>`;
  });
}
function deletePatient(index) {
  let patients = JSON.parse(localStorage.getItem("patients")) || [];
  patients.splice(index, 1);
  localStorage.setItem("patients", JSON.stringify(patients));
  displayPatients();
}
window.onload = displayPatients;