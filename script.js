let students = JSON.parse(localStorage.getItem("students")) || [];

function login() {
  let user = document.getElementById("username").value;
  if(user === "") return alert("Enter username");

  document.getElementById("loginPage").style.display = "none";
  document.getElementById("app").style.display = "block";
}

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
  let name = document.getElementById("studentName").value;
  if(name === "") return;

  students.push({name, present:false});
  document.getElementById("studentName").value="";
  saveData();
  display();
}

function toggle(index){
  students[index].present = !students[index].present;
  saveData();
  display();
}

function del(index){
  students.splice(index,1);
  saveData();
  display();
}

function display(){
  let list = document.getElementById("studentList");
  list.innerHTML="";

  let present=0;

  students.forEach((s,i)=>{
    if(s.present) present++;

    let li=document.createElement("li");
    li.innerHTML=`
      ${s.name}
      <div>
        <span class="${s.present?'present':'absent'}">
          ${s.present?'Present':'Absent'}
        </span>
        <button onclick="toggle(${i})">Toggle</button>
        <button onclick="del(${i})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });

  document.getElementById("total").innerText=students.length;
  document.getElementById("presentCount").innerText=present;
  let percent=students.length?((present/students.length)*100).toFixed(1):0;
  document.getElementById("percentage").innerText=percent+"%";

  drawChart(present, students.length-present);
}

function drawChart(p,a){
  let ctx=document.getElementById("chart");

  new Chart(ctx,{
    type:'doughnut',
    data:{
      labels:['Present','Absent'],
      datasets:[{
        data:[p,a]
      }]
    }
  });
}

display();