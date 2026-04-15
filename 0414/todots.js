class TodoApp {
    todos = [];
    nextId = 1;
    addTodo(text) {
        const todo = {
            id: this.nextId++,
            text: text, //속성과 변수명이 같아서 text만 써도 됨.
            completed: false,
        };
        this.todos.push(todo);
    }
    //할일 목록 출력
    listTodos() {
        console.log('📌 Todo List');
        this.todos.forEach((todo) => {
            console.log(`[${todo.completed ? '✅' : ''}]
                (${todo.id})${todo.text}`);
        });
    }
    //완료처리
    toggleTodo(id) {
        const todo = this.todos.find((t) => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
        }
    }
    //삭제
    removeTodo(id) {
        this.todos = this.todos.filter((to) => to.id !== id);
    }
}
//실행예제
const app = new TodoApp();
app.addTodo('TypeScript 공부하기');
app.addTodo('운동하기');
app.listTodos();
app.toggleTodo(1);
app.listTodos();
app.removeTodo(2);
app.listTodos();
export {};
