function showStatistics() {

    let totalTasks = tasks.length;

    let completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pendingTasks = totalTasks - completedTasks;

    console.log("Total Tasks:", totalTasks);
    console.log("Completed Tasks:", completedTasks);
    console.log("Pending Tasks:", pendingTasks);
}