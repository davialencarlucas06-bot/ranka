
const form = document.getElementById("rankaForm");
const lista = document.getElementById("lista");

let rankas = JSON.parse(localStorage.getItem("rankas")) || [];

function salvar() {
  localStorage.setItem("rankas", JSON.stringify(rankas));
}

function mostrarRankas() {
  lista.innerHTML = "";

  rankas.sort((a, b) =>
    (a.data + a.hora).localeCompare(b.data + b.hora)
  );

  document.getElementById("total").textContent =
    `${rankas.length} jogos`;

  if (rankas.length === 0) {
    lista.innerHTML =
      '<div class="empty">Nenhuma ranka marcada ainda. Bora organizar a primeira!</div>';
    return;
  }

  rankas.forEach(ranka => {
    const card = document.createElement("div");
    card.className = "game";

    const dataFormatada = ranka.data.split("-").reverse().join("/");

    const titulo = document.createElement("h3");
    titulo.textContent = ranka.nome;

    const data = document.createElement("p");
    data.textContent = `📅 ${dataFormatada}`;

    const hora = document.createElement("p");
    hora.textContent = `🕒 ${ranka.hora}`;

    const local = document.createElement("p");
    local.textContent = `📍 ${ranka.local}`;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editar = document.createElement("button");
    editar.textContent = "EDITAR";
    editar.onclick = () => editarRanka(ranka.id);

    const excluir = document.createElement("button");
    excluir.textContent = "EXCLUIR";
    excluir.className = "delete";
    excluir.onclick = () => excluirRanka(ranka.id);

    actions.append(editar, excluir);
    card.append(titulo, data, hora, local, actions);
    lista.appendChild(card);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("editId").value;

  const ranka = {
    id: id || Date.now().toString(),
    nome: document.getElementById("nome").value.trim(),
    data: document.getElementById("data").value,
    hora: document.getElementById("hora").value,
    local: document.getElementById("local").value.trim()
  };

  if (!ranka.nome || !ranka.data || !ranka.hora || !ranka.local) {
    alert("Preencha todos os campos!");
    return;
  }

  if (id) {
    rankas = rankas.map(item => item.id === id ? ranka : item);
  } else {
    rankas.push(ranka);
  }

  salvar();
  form.reset();
  document.getElementById("editId").value = "";
  document.getElementById("formTitle").textContent = "Marcar uma ranka";
  document.getElementById("saveButton").textContent = "CONFIRMAR RANKA";

  mostrarRankas();
});

function editarRanka(id) {
  const ranka = rankas.find(item => item.id === id);
  if (!ranka) return;

  document.getElementById("editId").value = ranka.id;
  document.getElementById("nome").value = ranka.nome;
  document.getElementById("data").value = ranka.data;
  document.getElementById("hora").value = ranka.hora;
  document.getElementById("local").value = ranka.local;

  document.getElementById("formTitle").textContent = "Editar ranka";
  document.getElementById("saveButton").textContent = "SALVAR ALTERAÇÕES";

  window.scrollTo({top: 0, behavior: "smooth"});
}

function excluirRanka(id) {
  if (!confirm("Deseja excluir essa ranka?")) return;

  rankas = rankas.filter(item => item.id !== id);
  salvar();
  mostrarRankas();
}

mostrarRankas();
