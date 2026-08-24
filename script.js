const username = "coalition";
const password = "skills-test";

const auth = btoa(`${username}:${password}`);

fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
    headers: {
        Authorization: `Basic ${auth}`
    }
})
.then(response => response.json())
.then(data => {

    const patient = data.find(
        person => person.name === "Jessica Taylor"
    );
    document.getElementById("patientProfile").innerHTML = `
    <img src="${patient.profile_picture}" 
         style="width:150px;height:150px;border-radius:50%;margin:auto;display:block;">

    <h2>${patient.name}</h2>

    <p><strong>Date of Birth:</strong> ${patient.date_of_birth}</p>
    <p><strong>Gender:</strong> ${patient.gender}</p>
    <p><strong>Age:</strong> ${patient.age}</p>
    <p><strong>Phone:</strong> ${patient.phone_number}</p>
    <p><strong>Emergency Contact:</strong> ${patient.emergency_contact}</p>
    <p><strong>Insurance:</strong> ${patient.insurance_type}</p>

    <button class="show-btn">Show All Information</button>
`;
    const labels = patient.diagnosis_history
    .slice(0, 6)
    .reverse()
    .map(item => item.month);

const systolic = patient.diagnosis_history
    .slice(0, 6)
    .reverse()
    .map(item => item.blood_pressure.systolic.value);

const diastolic = patient.diagnosis_history
    .slice(0, 6)
    .reverse()
    .map(item => item.blood_pressure.diastolic.value);

// console.log(labels);
// console.log(systolic);
// console.log(diastolic);
const ctx = document.getElementById("bpChart");

new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [
            {
                label: "Systolic",
                data: systolic,
                borderColor: "#E66FD2",
                backgroundColor: "#E66FD2",
                tension: 0.4
            },
            {
                label: "Diastolic",
                data: diastolic,
                borderColor: "#7E6EF6",
                backgroundColor: "#7E6EF6",
                tension: 0.4
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "top"
            }
        }
    }
});
const tbody = document.querySelector("#diagnosisTable tbody");

patient.diagnostic_list.forEach(item => {

    tbody.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>${item.description}</td>
            <td>${item.status}</td>
        </tr>
    `;

});
const labList = document.getElementById("labList");

patient.lab_results.forEach(result => {

    labList.innerHTML += `
        <li>
            ${result}
        </li>
    `;

});


//   document.getElementById("patientProfile").innerHTML = `
//     <div style="text-align:center">

//         <img src="${patient.profile_picture}"
//              style="width:180px;border-radius:50%;">

//         <h2>${patient.name}</h2>

//     </div>

//     <hr>

//     <p><strong>Gender:</strong> ${patient.gender}</p>
//     <p><strong>Age:</strong> ${patient.age}</p>
//     <p><strong>Date of Birth:</strong> ${patient.date_of_birth}</p>
//     <p><strong>Phone:</strong> ${patient.phone_number}</p>
//     <p><strong>Emergency Contact:</strong> ${patient.emergency_contact}</p>
//     <p><strong>Insurance:</strong> ${patient.insurance_type}</p>
// `;
console.log(patient);
})
.catch(error => console.log(error));
