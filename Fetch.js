fetch("https://jsonplaceholder.typicode.com/todos")
.then(response => response.json())
.then(data => {
    data.forEach(todo => {
        if (todo.completed === true) {
            console.log("ID:", todo.id);
            console.log("Title:", todo.title);
            console.log("Completed:", todo.completed);
        }
    });
})
.catch(error => console.log("Error:", error));