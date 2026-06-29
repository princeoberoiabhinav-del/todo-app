function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    ${text}
    <span class="delete">✖</span>
  `;

  li.querySelector(".delete").onclick = () => {
    li.remove();
  };

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
