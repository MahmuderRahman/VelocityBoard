document.addEventListener("DOMContentLoaded", function () {

    const priorityMap = { 0: "High", 1: "Low", 2: "Normal" };
    const statusMap = { 0: "In Progress", 1: "Completed", 2: "Pending" };


    // Fetch metrics
    fetch("/api/summary")
        .then(res => res.json())
        .then(data => {
            document.getElementById("total-projects").innerText = data.totalProjects;
            document.getElementById("tasks-inprogress").innerText = data.tasksInProgress;
            document.getElementById("tasks-completed").innerText = data.tasksCompleted;
            document.getElementById("tasks-pending").innerText = data.tasksPending;
        });

    // Fetch tasks table
    fetch("/api/tasks")
        .then(res => res.json())
        .then(tasks => {
            const tbody = document.querySelector("#tasks-table tbody");
            tbody.innerHTML = "";
            tasks.forEach(task => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${task.name}</td>
                    <td>${task.projectName}</td>
                   <td>${priorityMap[task.priority]}</td>
                <td>${statusMap[task.status]}</td>
                `;
                tbody.appendChild(tr);
            });
        });

    fetch("/api/dashboard/charts")
        .then(res => res.json())
        .then(data => {
            const ctxStatus = document.getElementById("tasksStatusChart").getContext("2d");
            new Chart(ctxStatus, {
                type: "pie",
                data: {
                    labels: ["Pending", "In Progress", "Completed"],
                    datasets: [{
                        data: [data.pending, data.inProgress, data.completed],
                        backgroundColor: ["#dc3545", "#ffc107", "#28a745"]
                    }]
                }
            });

            const ctxProject = document.getElementById("tasksPerProjectChart").getContext("2d");
            new Chart(ctxProject, {
                type: "bar",
                data: {
                    labels: data.projects.map(p => p.name),
                    datasets: [{
                        label: "Tasks per Project",
                        data: data.projects.map(p => p.taskCount),
                        backgroundColor: "#007bff"
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        });


});

