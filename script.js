const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const addBtn = document.getElementById("addUser");
const container = document.getElementById("cardContainer");

addBtn.addEventListener("click", () => {
  const name = nameInput.value;
  const role = roleInput.value;

  if(name === "" || role === ""){
    alert("Please fill all fields");
    return;
  }

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${name}</h3>
    <p>${role}</p>
    <button class="delete">Delete</button>
  `;

  // delete button
  card.querySelector(".delete").addEventListener("click", () => {
    card.remove();
  });

  container.appendChild(card);

  nameInput.value = "";
  roleInput.value = "";
});