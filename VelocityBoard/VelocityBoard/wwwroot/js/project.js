var _id = 0;
var dTable = null;

$(document).ready(function () {

    Manager.GetDataForTable(0);

    $('#StartDate, #EndDate').datetimepicker({
        timepicker: false,
        format: 'd-m-Y'
    });

    $("#btn-add-project").on('click', function () {
        Manager.Reset();
        $("#project-form-modal").modal("show");
    });

    $('#project-btn-save').on('click', function () {
        Manager.Save();
    });

    $("#btnAddTask").click(function () {
        var newRow = `
        <tr>
            <td><input type="text" class="form-control taskName" placeholder="Task Name" required></td>
            <td>
                <select class="form-select taskStatus">
                    <option value="">Select Status</option>
                    <option value="0">In Progress</option>
                    <option value="1">Completed</option>
                    <option value="2">Pending</option>
                </select>
            </td>
            <td>
                <select class="form-select taskPriority">
                    <option value="">Select Priority</option>
                    <option value="0">High</option>
                    <option value="1">Low</option>
                    <option value="2">Normal</option>
                </select>
            </td>

            <td class="text-center"><button type="button" class="btn btn-danger btn-sm btnRemove"><i class="fa fa-trash"></i></button></td>
        </tr>`;

        $("#taskItemTable tbody").append(newRow);

        var $userDropdown = $("#taskItemTable tbody tr:last").find(".assignedUser");
        Manager.GetUserDropdown($userDropdown);

    });

});

var Manager = {

    Save: function () {
        if (!$('#Name').val()) {
            alert("Project Name is required");
            return;
        }
        if (!$('#StartDate').val()) {
            alert("Start Date is required");
            return;
        }

        var projectObj = {
            Name: $("#project-form [name='Name']").val(),
            Description: $("#project-form [name='Description']").val(),
            StartDate: new Date($("#project-form [name='StartDate']").val().split('-').reverse().join('-')).toISOString(),
            EndDate: $("#project-form [name='EndDate']").val() ? new Date($("#project-form [name='EndDate']").val().split('-').reverse().join('-')).toISOString() : null,
            TaskItems: []
        };

        var hasError = false;
        $("#taskItemTable tbody tr").each(function () {
            var taskName = $(this).find(".taskName").val();
            var status = $(this).find(".taskStatus").val();
            var priority = $(this).find(".taskPriority").val();
        

            if (!taskName) {
                alert("Task Name is required");
                hasError = true;
                return false;
            }
            if (status === "") {
                alert("Status is required");
                hasError = true;
                return false;
            }
            if (priority === "") {
                alert("Priority is required");
                hasError = true;
                return false;
            }

            projectObj.TaskItems.push({
                Name: taskName,
                Status: parseInt(status),
                Priority: parseInt(priority)
            });
        });

        if (hasError) return;

        if (projectObj.TaskItems.length === 0) {
            alert("At least one task item is required before saving.");
            return;
        }

        if (confirm("Do you want to save this project?")) {

            var serviceURL = "/api/ProjectApi/create";

            $.ajax({
                type: "POST",
                url: serviceURL,
                data: JSON.stringify(projectObj),
                contentType: "application/json; charset=utf-8",

                success: function (jsonData) {
                    if (jsonData.payload == "0") {
                        alert("Failed to save.");
                    } else {
                        alert("Successfully saved.");
                        window.location.href = "/Dashboard/Dashboard";
                        Manager.GetDataForTable(1);
                        Manager.Reset();
                    }
                },
                error: function (xhr) {
                    var msg = "Error occurred while saving.";
                    if (xhr.responseJSON && xhr.responseJSON.message) {
                        msg = xhr.responseJSON.message;
                    }
                    alert(msg);
                }
            });
        }
    },

    GetUserDropdown: function ($dropdown) {
        if (!$dropdown || $dropdown.length === 0) return;

        var serviceURL = "/api/AccountApi/get-user-dropdown";
        AjaxManager.HttpGet(serviceURL, "", onSuccess, onFailed);

        function onSuccess(jsonData) {
            var userList = jsonData.payload;
            $dropdown.empty();
            $dropdown.append(`<option value="">Select User</option>`);
            $.each(userList, function (i, item) {
                var id = item.id || 0;
                var name = item.name || "";
                $dropdown.append(`<option value="${id}">${name}</option>`);
            });
        }

        function onFailed(xhr, status, err) {
            Message.Exception(xhr);
        }
    },

    Reset: function () {
        $("#project-form")[0].reset();
        _id = 0;
        $("#taskItemTable tbody").empty();

        var newRow = `
        <tr>
            <td><input type="text" class="form-control taskName" placeholder="Task Name" required></td>
            <td>
                <select class="form-select taskStatus">
                    <option value="">Select Status</option>
                    <option value="0">In Progress</option>
                    <option value="1">Completed</option>
                    <option value="2">Pending</option>
                </select>
            </td>
            <td>
                <select class="form-select taskPriority">
                    <option value="">Select Priority</option>
                    <option value="0">High</option>
                    <option value="1">Low</option>
                    <option value="2">Normal</option>
                </select>
            </td>
            <td class="text-center"><button type="button" class="btn btn-danger btn-sm btnRemove"><i class="fa fa-trash"></i></button></td>
        </tr>`;
        $("#taskItemTable tbody").append(newRow);
        var $userDropdown = $("#taskItemTable tbody tr:last").find(".assignedUser");
        Manager.GetUserDropdown($userDropdown);
    },

    GetDataForTable: function (refresh) {
        var serviceURL = "/api/ProjectApi/get-all-project";
        AjaxManager.HttpGet(serviceURL, "", onSuccess, onFailed);

        function onSuccess(jsonData) {
            Manager.LoadDataTable(jsonData.payload, refresh);
        }

        function onFailed(xhr, status, err) {
            Message.Exception(xhr);
        }
    },

    LoadDataTable: function (data, refresh) {
        if (refresh == "0") {
            dTable = $('#project-table-element').DataTable({
                lengthMenu: [[5, 10, 15, 20], [5, 10, 15, 20, "All"]],
                lengthChange: false,
                paging: true,
                searching: false,
                columnDefs: [
                    { visible: false, targets: [] },
                    { className: "dt-center", targets: [] }
                ],
                columns: [
                    {
                        data: 'name',
                        title: 'Project Name'
                    },
                    {
                        data: 'startDate',
                        title: 'Start Date',
                        render: function (data) {
                            if (!data) return '';
                            return data.split('T')[0];
                        }
                    },
                    {
                        data: 'endDate',
                        title: 'End Date',
                        render: function (data) {
                            if (!data) return '';
                            return data.split('T')[0];
                        }
                    },
                    {
                        data: 'taskItems',
                        title: 'Tasks',
                        render: function (data) {
                            if (!data || data.length === 0) return '';
                            return data.map(i => `Name: ${i.name}, Status: ${StatusText(i.status)}, Priority: ${PriorityText(i.priority)}`).join('<br/>');
                        }
                    }
                ],
                data: data
            });
        } else {
            dTable.clear().rows.add(data).draw();
        }
    }
};

function StatusText(status) {
    switch (status) {
        case 0: return '<span class="badge bg-warning text-dark">In Progress</span>';
        case 1: return '<span class="badge bg-primary">Completed</span>';
        case 2: return '<span class="badge bg-danger">Pending</span>';
        default: return '<span class="badge bg-secondary">Unknown</span>';
    }
}

function PriorityText(priority) {
    switch (priority) {
        case 0: return 'High';
        case 1: return 'Low';
        case 2: return 'Normal';
        default: return '';
    }
}

$("#taskItemTable").on("click", ".btnRemove", function () {
    $(this).closest("tr").remove();
});
