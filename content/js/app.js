"use strict"
const $ = document;

const input = $.querySelector('input')
const submitBtn = $.querySelector(".submit-btn")
const Container = $.querySelector(".container")
let list = []

function refreshList() {
    localStorage.setItem("todo-list" , JSON.stringify(list))
    Container.innerHTML = "";
    list.forEach(toDo => {
        Container.insertAdjacentHTML('beforeend', `
            <div class="w-full h-28 sm:h-1/3 flex justify-between items-center p-2 border-b border-b-gray-400">
                <div class="cursor-pointer" onclick="complatedAction(${toDo.id})">${toDo.complated ? "❌" : "✅"}</div>
                <span class="${toDo.complated && "line-through"}">${toDo.title}</span>
                <div onclick="removeBtn(${toDo.id})" class="px-3 py-1.5 cursor-pointer max-sm:text-sm text-white bg-red-500 rounded-lg hover:scale-105 active:scale-100 duration-200">remove</div>
            </div>
        `)
    })
}

function complatedAction(listId) {
    let indexId = list.findIndex(todo => todo.id == listId)
    list[indexId].complated = !list[indexId].complated
    refreshList()
}

function removeBtn(listId) {
    let indexId = list.findIndex(todo => todo.id == listId)
    list.splice(indexId, 1)
    refreshList()
}

function addToDoList() {
    let newToDo = {
        id: list.length,
        title: input.value,
        complated: false
    }
    
    list.push(newToDo)
    input.value = "";
}

window.addEventListener('load', () => {
    if(localStorage.getItem("todo-list")) {
        list = JSON.parse(localStorage.getItem("todo-list"))
        refreshList()
    } else {
        localStorage.setItem("todo-list" , JSON.stringify(list))
    }
})

submitBtn.addEventListener("click", () => {
    input.value && addToDoList()
    refreshList()
})

input.addEventListener('keydown', (e) => {
    if (e.keyCode == 13) {
        input.value && addToDoList()
        refreshList()
    }
})