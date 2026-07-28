// ===========================
// EMPLOYEE MANAGEMENT SYSTEM
// ===========================


// Variables

const employeeForm = document.getElementById("employeeForm");

const employeeTable = document.getElementById("employeeTable");

const totalEmployee = document.getElementById("totalEmployee");

const presentEmployee = document.getElementById("presentEmployee");

const themeBtn = document.getElementById("themeBtn");

const dateTime = document.getElementById("dateTime");


// Employee Array

let employees = JSON.parse(localStorage.getItem("employees")) || [];



// ===========================
// DISPLAY EMPLOYEES
// ===========================


function displayEmployees(){


    employeeTable.innerHTML = "";


    employees.forEach((employee,index)=>{


        let row = `

        <tr>

            <td>${index+1}</td>

            <td>${employee.name}</td>

            <td>${employee.email}</td>

            <td>${employee.department}</td>

           <td>${employee.position || "Not Available"}</td>

            <td>₹${employee.salary}</td>

           <td>${employee.status || "Present"}</td>


         <td>

<button 
class="editBtn"
onclick="editEmployee(${index})">

Edit

</button>


<button 
class="deleteBtn"
onclick="deleteEmployee(${index})">

Delete

</button>

</td>


        </tr>

        `;


        employeeTable.innerHTML += row;


    });



    updateDashboard();


}



// ===========================
// ADD EMPLOYEE
// ===========================


employeeForm.addEventListener("submit",(e)=>{


    e.preventDefault();



  let employee = {

    name: document.getElementById("name").value,

    email: document.getElementById("email").value,

    department: document.getElementById("department").value,

    position: document.getElementById("position").value,

    salary: document.getElementById("salary").value,

    status: document.getElementById("status").value

};



    employees.push(employee);



    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );



    employeeForm.reset();



    displayEmployees();



});

// ===========================
// DELETE EMPLOYEE
// ===========================


function deleteEmployee(index){


    let confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );


    if(confirmDelete){


        employees.splice(index,1);



        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );



        displayEmployees();


    }


}




// ===========================
// UPDATE DASHBOARD
// ===========================


function updateDashboard(){


    totalEmployee.innerText = employees.length;



    let present = employees.filter(
        employee => employee.status === "Present"
    );



    presentEmployee.innerText = present.length;



}




// ===========================
// DATE AND TIME
// ===========================


function updateDateTime(){


    let now = new Date();



    dateTime.innerText = 
    now.toLocaleString();



}



setInterval(updateDateTime,1000);

updateDateTime();





// ===========================
// DARK LIGHT MODE
// ===========================


themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("dark");



    if(document.body.classList.contains("dark")){


        themeBtn.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;


    }

    else{


        themeBtn.innerHTML =
        `<i class="fa-solid fa-moon"></i>`;


    }



});





// ===========================
// LOAD DATA WHEN PAGE OPEN
// ===========================


displayEmployees();

// ===========================
// EDIT EMPLOYEE
// ===========================


function editEmployee(index){


    let employee = employees[index];


    document.getElementById("name").value = employee.name;

    document.getElementById("email").value = employee.email;

    document.getElementById("department").value = employee.department;

    document.getElementById("position").value = employee.position;

    document.getElementById("salary").value = employee.salary;

    document.getElementById("status").value = employee.status;



    employees.splice(index,1);



    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );



}