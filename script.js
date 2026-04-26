let data = JSON.parse(localStorage.getItem("students")) || [];

function save() {
  localStorage.setItem("students", JSON.stringify(data));
}

function addData(e) {
  e.preventDefault();

  let subject = document.getElementById("subject").value;
  let marks = Number(document.getElementById("marks").value);

  data.push({ subject, marks });
  save();

  window.location.href = "dashboard.html";
}

function display() {
  let list = document.getElementById("list");
  if (!list) return;

  list.innerHTML = "";
  let total = 0;

  data.forEach((item, i) => {
    total += item.marks;

    let li = document.createElement("li");
    li.innerHTML = `
      ${item.subject} - ${item.marks}
      <button onclick="deleteData(${i})">Delete</button>
    `;
    list.appendChild(li);
  });

  let avg = data.length ? (total / data.length).toFixed(2) : 0;
  document.getElementById("avg").innerText = avg;

  loadChart();
}

function deleteData(i) {
  data.splice(i, 1);
  save();
  display();
}

function searchData() {
  let val = document.getElementById("search").value.toLowerCase();
  let list = document.getElementById("list");

  list.innerHTML = "";

  data.filter(d => d.subject.toLowerCase().includes(val))
    .forEach(d => {
      let li = document.createElement("li");
      li.innerHTML = `${d.subject} - ${d.marks}`;
      list.appendChild(li);
    });
}

function sortMarks(type) {
  if (type === "low") data.sort((a,b)=>a.marks-b.marks);
  if (type === "high") data.sort((a,b)=>b.marks-a.marks);
  display();
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

function loadChart() {
  let ctx = document.getElementById("chart");
  if (!ctx) return;

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.map(d => d.subject),
      datasets: [{
        label: "Marks",
        data: data.map(d => d.marks)
      }]
    }
  });
}

display();