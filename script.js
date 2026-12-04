
// ==================================
// 1. 기본 데이터 설정
// ==================================

let todos = [];

let nextId = 1;

const STORAGE_KEY = "todos";


// ==================================
// 2. LocalStorage에 데이터 저장
// ==================================

function saveTodos() {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos)
    );

  } catch (error) {

    console.log("데이터 저장 오류:", error);

    alert("데이터를 저장하지 못했습니다.");

  }

}


// ==================================
// 3. LocalStorage에서 데이터 불러오기
// ==================================

function loadTodos() {

  try {

    let savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return;
    }

    let parsedData = JSON.parse(savedData);

    if (!Array.isArray(parsedData)) {
      throw new Error("잘못된 데이터 형식입니다.");
    }

    todos = parsedData.filter(function(todo) {

      return (
        todo !== null &&
        typeof todo === "object" &&
        Number.isInteger(todo.id) &&
        typeof todo.text === "string" &&
        typeof todo.completed === "boolean"
      );

    });

    let maxId = 0;

    for (let i = 0; i < todos.length; i++) {

      if (todos[i].id > maxId) {
        maxId = todos[i].id;
      }

    }

    nextId = maxId + 1;

  } catch (error) {

    console.log("데이터 불러오기 오류:", error);

    todos = [];
    nextId = 1;

  }

}


// ==================================
// 4. 할 일 추가
// ==================================

function addTodo() {

  let input = document.getElementById("todoInput");

  let text = input.value.trim();

  if (text === "") {

    alert("할 일을 입력하세요.");

    input.focus();

    return;

  }

  let todo = {

    id: nextId,

    text: text,

    completed: false

  };

  todos.push(todo);

  nextId++;

  saveTodos();

  input.value = "";

  renderTodos();

  input.focus();

}


// ==================================
// 5. 할 일 삭제
// ==================================

function deleteTodo(id) {

  todos = todos.filter(function(todo) {

    return todo.id !== id;

  });

  saveTodos();

  renderTodos();

}


// ==================================
// 6. 완료 상태 변경
// ==================================

function toggleTodo(id) {

  let todo = todos.find(function(item) {

    return item.id === id;

  });

  if (todo) {

    todo.completed = !todo.completed;

  }

  saveTodos();

  renderTodos();

}


// ==================================
// 7. 전체 초기화
// ==================================

function resetTodos() {

  // 초기화 여부 확인
  let confirmReset = confirm(
    "정말 모든 할 일을 삭제하시겠습니까?"
  );

  // 취소를 누르면 아무것도 실행하지 않음
  if (confirmReset === false) {

    return;

  }

  try {

    // LocalStorage에서 todos 데이터 삭제
    localStorage.removeItem(STORAGE_KEY);

  } catch (error) {

    console.log("초기화 오류:", error);

    alert("저장된 데이터를 삭제하지 못했습니다.");

    return;

  }

  // 객체 배열 초기화
  todos = [];

  // 다음 ID 초기화
  nextId = 1;

  // 화면 다시 출력
  renderTodos();

}


// ==================================
// 8. 객체 배열을 화면에 표시
// ==================================

function renderTodos() {

  let list = document.getElementById("todoList");

  list.innerHTML = "";

  let completedCount = 0;

  for (let i = 0; i < todos.length; i++) {

    let todo = todos[i];

    let li = document.createElement("li");

    li.classList.add("todo-item");


    // 완료 상태 확인
    if (todo.completed) {

      li.classList.add("completed");

      completedCount++;

    }


    // 할 일 버튼 생성
    let taskButton = document.createElement("button");

    taskButton.type = "button";

    taskButton.classList.add("todo-text");

    taskButton.setAttribute(
      "aria-pressed",
      String(todo.completed)
    );


    // 체크 표시 영역
    let status = document.createElement("span");

    status.classList.add("todo-status");

    status.setAttribute("aria-hidden", "true");


    // 할 일 텍스트
    let label = document.createElement("span");

    label.classList.add("todo-label");

    label.textContent = todo.text;


    taskButton.append(status, label);


    // 완료 상태 변경 이벤트
    taskButton.addEventListener("click", function() {

      toggleTodo(todo.id);

    });


    // 삭제 버튼 생성
    let deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.classList.add("delete-button");

    deleteButton.textContent = "삭제";

    deleteButton.setAttribute(
      "aria-label",
      todo.text + " 삭제"
    );


    // 삭제 이벤트
    deleteButton.addEventListener("click", function() {

      deleteTodo(todo.id);

    });


    li.append(taskButton, deleteButton);

    list.append(li);

  }


  // 전체 개수 표시
  document.getElementById("totalCount").textContent =
    todos.length;


  // 완료 개수 표시
  document.getElementById("doneCount").textContent =
    completedCount;


  // 목록이 비어 있는지 확인
  let emptyState = document.getElementById("emptyState");

  if (todos.length === 0) {

    emptyState.style.display = "block";

  } else {

    emptyState.style.display = "none";

  }

}


// ==================================
// 9. 이벤트 처리
// ==================================

// 할 일 추가 이벤트
let form = document.querySelector(".input-area");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  addTodo();

});


// 전체 초기화 버튼 이벤트
let resetButton = document.getElementById("resetButton");

resetButton.addEventListener("click", function() {

  resetTodos();

});


// ==================================
// 10. 프로그램 처음 실행
// ==================================

loadTodos();

renderTodos();
