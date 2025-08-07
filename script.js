const inputNewTask = document.querySelector("#entradaTarefa")
const taskListContainer = document.querySelector("#listaTarefas")
const buttonContainer = document.querySelector(".btn-group")

let filtroAtual = 'todas'

function adicionarTarefa() {
    const title = inputNewTask.value
    const listItem = createListItem(title)

    taskListContainer.appendChild(listItem)
}

function createFlexBox() {
    const flexBox = document.createElement("span")
    flexBox.classList.add("d-flex", "justify-content-between")

    return flexBox
}

function createListItem(title) {
    const listItem = document.createElement("li")
    listItem.classList.add("list-group-item")

    const flexBox = createFlexBox()

    const p = createTextElement(title)
    AddDoneUndoneEvent(p)
    flexBox.appendChild(p)

    const button = createRemoveButton()
    flexBox.appendChild(button)

    listItem.appendChild(flexBox)

    return listItem
}

function createRemoveButton() {
    const removeButton = document.createElement("button")
    removeButton.classList.add("btn", "btn-danger")
    removeButton.textContent = "Remover"
    removeButton.addEventListener("click", (event) => {
        event.target.parentElement.parentElement.remove()
    })

    return removeButton
}

function createTextElement(title) {
    const p = document.createElement("p")
    p.classList.add("pendente")
    p.textContent = title

    return p
}

function AddDoneUndoneEvent(element) {
    element.addEventListener("click", (event) => {
        if(event.target.classList.contains("concluida")) {
            event.target.classList.remove("concluida")
            event.target.classList.add("pendente")

            return atualizarLista()
        }

        event.target.classList.remove("pendente")
        event.target.classList.add("concluida")

        atualizarLista()
    })
}

function atualizarLista() {
    changeStyleSelectedFilter(filtroAtual)

    unhideTasks()

    if(filtroAtual != "todas") hideFilteredTasks(filtroAtual)
}

function changeStyleSelectedFilter(selectedFilter) {
    const buttons = buttonContainer.children;

    for(let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active")
    }

    document.querySelector(`#${selectedFilter}`).classList.add("active")
}

function unhideTasks() {
    const listItems = taskListContainer.children

    for(let i = 0; i < listItems.length; i++) {
        listItems[i].removeAttribute("hidden")
    }
}

function hideFilteredTasks(selectedFilter) {
    const listItems = taskListContainer.children

    for(let i = 0; i < listItems.length; i++) {
        if(selectedFilter === "concluidas" && !listItems[i].firstChild.firstChild.classList.contains("concluida")) {
            listItems[i].setAttribute("hidden", true)
        }

        if(selectedFilter === "pendentes" && !listItems[i].firstChild.firstChild.classList.contains("pendente")) {
            listItems[i].setAttribute("hidden", true)
        }
    }
}

function limparConcluidas() {
    const doneTasks = document.querySelectorAll(".concluida")

    for(let i = 0; i < doneTasks.length; i++) {
        doneTasks[i].parentElement.parentElement.remove()
    }
}
