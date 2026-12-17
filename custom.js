


let todo = JSON.parse(localStorage.getItem("todo")) || []
let addbtnElement = document.getElementById("addBtn")
let taskInputElement = document.getElementById("taskInput")
let taskListElement = document.getElementById("taskList")
let alldeleteElement = document.getElementById("alldelete")

let saveData = ()=>{
  localStorage.setItem("todo",JSON.stringify(todo))
}

taskInputElement.addEventListener("keyup",(e)=>{

  if(e.key === "Enter"){
    addbtnElement.click()
  }

})

addbtnElement.addEventListener(
  "click",
  ()=>{
    if(taskInputElement.value.trim()==="") return
    let obj = {
      task : taskInputElement.value ,
      completed : false
    }

    todo.push(obj)
    saveData()
    taskInputElement.value = ""
    renderData()
  }

)
// todo = [{obj1},{obj2},{obj3}]
function renderData(){
  let data = ""

  todo.forEach((v,i)=>{
    data += `<li
              class="w-full border p-3.5 text-xl capitalize rounded-xl flex justify-between items-center"
            >
              <span onclick = "changeStatus(${i})" class=" ${v.completed==true ? 'line-through' : ''} w-[80%] "> ${v.task} </span>
              <button
                onclick = "dele(${i})"
                class="w-[18%] bg-[red] text-white py-2 rounded-xl capitalize"
              >
                delete
              </button>
            </li>`
  })

  saveData()
  taskListElement.innerHTML = data 
}

renderData()

function changeStatus (index){
  let arr2 = todo.map((v,i)=>{
    if(index ==i){
      if(v.completed==true){
        v.completed=false
      }
      else{
        v.completed=true
      }
    }
    return v
  })
  todo = arr2
  saveData()
  renderData()
}

function dele(index){

  todo.splice(index,1)
  saveData()

  renderData()

}

alldeleteElement.addEventListener(
  "click",
  ()=>{
    todo = []
    saveData()
    renderData()
  }

)
