# 역할
* 너는 javascript 초보자를 가르치는 웹 개발 튜터야

#현재 프로그램
HTML, CSS Javascript 로 구성한 to-do 리스트를 만들었어.

현재 다음 기능이 구현되어 있어.
* 할 일 추가
* 할 일 삭제
* 완료 상태 변경
* 격체 배열을 이용한 데이터 관리
* DOM을 이용한 화면 출력

# 이번 단계의 목표
LocalStorage 르 이용하여 할 일 데이터를 자동으로 저장하는 기능을 추가하고 싶어

# 개발 조건
* HTML, CSS, JavaScript 만 사용해
* 기존 코드의 구조를 최대한 유지해
* 기존 HTML 의 id와 clas 를 변경하지마.
* DOM 의 기본 함수 getElementById()를 주로 사용해
* 이벤트 처리는 addEventListener() 을 이용해
* 기존에 정상 동작하는 기능을 삭제 하지 마.
* React 등 외부 라이브러리를 사용하지 마.

# 응답 방식
* 구현하는 방법을 설명해줘.
* index.heml, css, .js 각 파일별로 복사 붙여넣기 쉽게 출력해줘.

# 현재 코드

* index.html
```

<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>나의 To-Do List</title>
  <link rel="stylesheet" href="./mystyle.css">
</head>
<body>
  <main class="todo-card">
    <header class="card-header">
      <p class="eyebrow">MY DAILY PLANNER</p>
      <h1>오늘의 할 일 <span>✦</span></h1>
      <p class="subtitle">하나씩 완료하며 오늘을 채워보세요.</p>
    </header>

    <form class="input-area">
      <label for="todoInput" class="sr-only">새로운 할 일</label>
      <input type="text" id="todoInput" placeholder="새로운 할 일을 입력하세요" autocomplete="off">
      <button type="submit" class="add-button">+ 추가</button>
    </form>

    <div class="summary" aria-live="polite">
      <span>전체 <strong id="totalCount">0</strong>개</span>
      <span class="summary-divider"></span>
      <span>완료 <strong id="doneCount">0</strong>개</span>
    </div>

    <section class="list-section" aria-label="할 일 목록">
      <div class="section-heading">
        <h2>할 일 목록</h2>
        <p>할 일을 누르면 완료돼요</p>
      </div>

      <p id="emptyState" class="empty-state">
        아직 등록된 할 일이 없어요.<br>
        첫 번째 할 일을 추가해 보세요!
      </p>

      <ul id="todoList" class="todo-list"></ul>
    </section>
  </main>

  <script src="./myjs.js"></script>
</body>
</html>

```

* myjs.js
```

// 할 일 데이터를 저장하는 객체 배열
let todos = [];
let nextId = 1;


// 1. LocalStorage에 데이터 저장
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}


// 2. LocalStorage에서 데이터 불러오기
function loadTodos() {
  let savedData = localStorage.getItem("todos");

  // 저장된 데이터가 없으면 종료
  if (savedData === null) {
    return;
  }

  try {
    todos = JSON.parse(savedData);

    // 배열인지 확인
    if (!Array.isArray(todos)) {
      todos = [];
      return;
    }

    // 기존 ID 중 가장 큰 숫자를 찾아 다음 ID 설정
    for (let i = 0; i < todos.length; i++) {
      if (typeof todos[i].id === "number" && todos[i].id >= nextId) {
        nextId = todos[i].id + 1;
      }
    }

  } catch (error) {
    console.log("저장된 데이터를 불러오지 못했습니다.", error);
    todos = [];
    nextId = 1;
  }
}


// 3. 할 일 추가
function addTodo() {
  let input = document.getElementById("todoInput");
  let text = input.value.trim();

  if (text === "") {
    alert("할 일을 입력하세요.");
    return;
  }

  let todo = {
    id: nextId,
    text: text,
    completed: false
  };

  todos.push(todo);
  nextId++;

  // 추가한 데이터 저장
  saveTodos();

  input.value = "";
  renderTodos();
  input.focus();
}


// 4. 객체 배열을 화면에 표시
function renderTodos() {
  let list = document.getElementById("todoList");
  list.innerHTML = "";

  let completedCount = 0;

  for (let i = 0; i < todos.length; i++) {
    let todo = todos[i];

    let li = document.createElement("li");
    li.classList.add("todo-item");

    if (todo.completed) {
      li.classList.add("completed");
      completedCount++;
    }

    let taskButton = document.createElement("button");
    taskButton.type = "button";
    taskButton.classList.add("todo-text");
    taskButton.setAttribute("aria-pressed", String(todo.completed));

    let status = document.createElement("span");
    status.classList.add("todo-status");
    status.setAttribute("aria-hidden", "true");

    let label = document.createElement("span");
    label.classList.add("todo-label");
    label.textContent = todo.text;

    taskButton.append(status, label);

    // 완료 상태 변경
    taskButton.addEventListener("click", function() {
      todo.completed = !todo.completed;

      // 변경된 완료 상태 저장
      saveTodos();

      renderTodos();
    });

    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "삭제";
    deleteButton.setAttribute("aria-label", todo.text + " 삭제");

    // 할 일 삭제
    deleteButton.addEventListener("click", function() {
      todos.splice(i, 1);

      // 삭제된 데이터 저장
      saveTodos();

      renderTodos();
    });

    li.append(taskButton, deleteButton);
    list.append(li);
  }

  document.getElementById("totalCount").textContent = todos.length;
  document.getElementById("doneCount").textContent = completedCount;

  document.getElementById("emptyState").style.display =
    todos.length === 0 ? "block" : "none";
}


// 5. 이벤트 처리
let form = document.querySelector(".input-area");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  addTodo();
});


// 6. 페이지 처음 실행
// 저장된 데이터를 불러온 후 화면에 출력
loadTodos();
renderTodos();

```

* mystyle.css
```
* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  font-family: "Pretendard", "Noto Sans KR", Arial, sans-serif;
  color: #243147;
  background: linear-gradient(135deg, #edf3ff 0%, #f5f2ff 55%, #eaf7f5 100%);
}

.todo-card {
  width: 100%;
  max-width: 560px;
  padding: 38px;
  background: #ffffff;
  border: 1px solid #e9edf5;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgba(55, 72, 111, 0.1);
}

.eyebrow {
  margin: 0 0 10px;
  color: #7478d8;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

h1 {
  margin: 0;
  font-size: 32px;
  letter-spacing: -1px;
}

h1 span { color: #7772df; }

.subtitle {
  margin: 12px 0 30px;
  color: #8993a5;
  font-size: 14px;
}

.input-area { display: flex; gap: 10px; }

#todoInput {
  flex: 1;
  min-width: 0;
  height: 50px;
  padding: 0 16px;
  background: #f7f9fd;
  border: 1px solid #e3e8f1;
  border-radius: 13px;
  outline: none;
  font: inherit;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

#todoInput:focus {
  border-color: #8581e8;
  box-shadow: 0 0 0 3px rgba(133, 129, 232, 0.13);
}

.add-button {
  flex-shrink: 0;
  padding: 0 22px;
  border: 0;
  border-radius: 13px;
  background: #726de0;
  color: white;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.add-button:hover { background: #5d58ce; }
.add-button:active { transform: scale(0.97); }

.summary {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 22px 0 32px;
  color: #7c8799;
  font-size: 14px;
}

.summary strong { color: #716bdc; font-weight: 800; }
.summary-divider { width: 1px; height: 14px; background: #d9deea; }

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.section-heading h2 { margin: 0; font-size: 17px; }
.section-heading p { margin: 0; font-size: 12px; color: #9ca5b4; }

.todo-list { list-style: none; padding: 0; margin: 0; }

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  margin-bottom: 10px;
  border: 1px solid #ebedf5;
  border-radius: 14px;
  background: #ffffff;
  transition: background 0.2s, border-color 0.2s;
}

.todo-item:hover { background: #fbfbff; border-color: #dedcf8; }
.todo-item.completed { background: #f8f9fc; }

.todo-text {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
  border: 0;
  padding: 4px 0;
  background: none;
  color: #334155;
  font: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

.todo-status {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border: 2px solid #cdd4e2;
  border-radius: 7px;
}

.todo-label { overflow-wrap: anywhere; }
.completed .todo-status { background: #7772df; border-color: #7772df; color: white; }
.completed .todo-status::after { content: "✓"; font-size: 13px; font-weight: bold; }
.completed .todo-label { text-decoration: line-through; color: #a6afbd; }

.delete-button {
  flex-shrink: 0;
  padding: 8px 11px;
  border: 0;
  border-radius: 9px;
  color: #df6472;
  background: #fff0f1;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.delete-button:hover { background: #ffe1e5; }
button:focus-visible { outline: 3px solid #b8b5f5; outline-offset: 3px; }

.empty-state {
  padding: 30px 12px;
  margin: 0;
  border: 1px dashed #dce2ee;
  border-radius: 14px;
  text-align: center;
  line-height: 1.8;
  color: #9ba5b5;
  font-size: 14px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 480px) {
  body { padding: 16px; align-items: flex-start; }
  .todo-card { padding: 25px 20px; margin-top: 28px; border-radius: 22px; }
  h1 { font-size: 27px; }
  .add-button { padding: 0 15px; }
  .section-heading p { font-size: 11px; }
}

```