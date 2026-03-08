const input = document.querySelector("#search");
const button = document.querySelector("#enter");
const ul = document.querySelector("#list");
const buttonAll = document.querySelectorAll(".delete");
const list = document.querySelectorAll("li");

console.log(list);

function addListItem() {
  if (input.value.length > 0) {
    const li = document.createElement("li");
    li.addEventListener("click", function () {
      li.classList.add("complete");
    });
    const textNode = document.createTextNode(input.value);
    const button = document.createElement("button");
    button.classList.add("delete");
    button.addEventListener("click", function () {
      button.parentElement.remove();
    });
    const textDelete = document.createTextNode("delete");
    button.appendChild(textDelete);
    li.appendChild(textNode);
    li.appendChild(button);
    ul.appendChild(li);
    input.value = "";
  }
}

button.addEventListener("click", function () {
  console.log("click is working");
  addListItem();
});

input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    console.log("Enter Dab Gaya");
    addListItem();
  }
});

buttonAll.forEach((btn) => {
  btn.addEventListener("click", function () {
    btn.parentElement.remove();
  });
});

// for (let i = 0; i < buttonAll.length; i++) {
//   buttonAll[i].addEventListener("click", function () {
//     buttonAll[i].parentElement.remove();
//   });
// }

// delete li
console.log(list);
list.forEach((li) => {
  li.addEventListener("click", function () {
    li.classList.add("complete");
  });
});
