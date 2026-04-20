window.onload = function () {
    loadData();
    updateProgress();
};

function addSubject() {
    let subject = document.getElementById("subject").value;
    let priority = document.getElementById("priority").value;

    if (subject === "") {
        alert("Please enter a subject");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="markComplete(this)">${subject} (${priority})</span>
        <button onclick="deleteItem(this)">Delete</button>
    `;

    document.getElementById("list").appendChild(li);

    document.getElementById("subject").value = "";

    saveData();
    updateProgress();
}

function deleteItem(button) {
    button.parentElement.remove();
    saveData();
    updateProgress();
}

function markComplete(element) {
    if (element.style.textDecoration === "line-through") {
        element.style.textDecoration = "none";
        element.style.color = "black";
    } else {
        element.style.textDecoration = "line-through";
        element.style.color = "gray";
    }
    saveData();
    updateProgress();
}

function saveData() {
    let list = document.getElementById("list").innerHTML;
    localStorage.setItem("studyData", list);
}

function loadData() {
    let data = localStorage.getItem("studyData");
    if (data) {
        document.getElementById("list").innerHTML = data;
    }
}

function updateProgress() {
    let total = document.querySelectorAll("#list li span").length;
    let completed = 0;

    document.querySelectorAll("#list li span").forEach((item) => {
        if (item.style.textDecoration === "line-through") {
            completed++;
        }
    });

    document.getElementById("progress").textContent =
        "Progress: " + completed + " / " + total;
}

function generatePlan() {
    let days = document.getElementById("days").value;

    if (days === "" || days <= 0) {
        alert("Enter valid number of days");
        return;
    }

    let subjects = document.querySelectorAll("#list li span");
    let planList = document.getElementById("plan");

    planList.innerHTML = "";

    let day = 1;

    subjects.forEach((sub) => {
        let li = document.createElement("li");
        li.textContent = "Day " + day + ": " + sub.textContent;

        planList.appendChild(li);

        day++;
        if (day > days) day = 1;
    });
}