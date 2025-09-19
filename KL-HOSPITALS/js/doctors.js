function addDoctor() {
  let name = document.getElementById("dname").value;
  let special = document.getElementById("dspecial").value;
  let contact = document.getElementById("dcontact").value;

  let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
  doctors.push({ id: Date.now(), name, special, contact });
  localStorage.setItem("doctors", JSON.stringify(doctors));
  displayDoctors();
  return false;
}
function displayDoctors() {
  let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
  let table = document.getElementById("doctorsTable");
  table.innerHTML = "<tr><th>Name</th><th>Specialization</th><th>Contact</th><th>Action</th></tr>";
  doctors.forEach((d, i) => {
    table.innerHTML += `<tr><td>${d.name}</td><td>${d.special}</td><td>${d.contact}</td>
    <td><button onclick="deleteDoctor(${i})">🗑️ Delete</button></td></tr>`;
  });
}
function deleteDoctor(index) {
  let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
  doctors.splice(index, 1);
  localStorage.setItem("doctors", JSON.stringify(doctors));
  displayDoctors();
}
window.onload = displayDoctors;