
let tasks = [
  {
    title: "Reading book",
    date: "2025/10/21",
    isDone: true,
  },
  {
    title: "Finish Final Project",
    date: "2025/10/21",
    isDone: false,
  },
  {
    title: "Finish javaScript Course",
    date: "2025/10/21",
    isDone: false,
  },
];

 function getTaskFromStorage(){
  let retrievedTasks = JSON.parse(localStorage.getItem("tasks"))
  tasks = retrievedTasks ?? [] 
} 
getTaskFromStorage()

function fillTaskOnThePage(){
document.getElementById("tasks").innerHTML= ""
let index =0
 for( element of tasks)
  {
    let content =
   `
    <!--start task-->
    <div class="task  ${element.isDone ? 'done' : ''}">
        <!--start task Info-->
        <div style="width:70%;">
          <h2 style="font-size: 25px;">${element.title}</h2>
          <div>
             <i class='bxr  bx-calendar-alt'></i> 
            <span>${element.date}</span>
          </div>
        </div>
        <!--end task Info-->

        <!--start task Actions-->
        <div id="task_action" style="width:30%;">
            ${element.isDone ? 
            `
                <button onclick="toggleTaskCompletion(${index})" class="circel" style="background-color: rgba(55, 16, 148, 1);">
                   <i class='bxr  bx-x'></i> 
                </button>
            `
               : 
            `
              <button onclick="toggleTaskCompletion(${index})" class="circel" style="background-color: rgb(49, 213, 49);">
              <i class='bxr  bx-check'></i> 
               </button>
            `
          }
        
            <button onclick="editTask(${index})" class="circel" style="background-color: rgb(51, 119, 214);">
             <i class='bxr  bx-edit-alt'></i> 
            </button>

            <button onclick="DeleteTask(${index})" class="circel" style="background-color: rgb(227, 38, 38);">
             <i class='bxr  bx-trash'></i> 
            </button>
        </div>
        <!--end task Actions--> 
    </div>
    <!--end task--> 
   `
    document.getElementById("tasks").innerHTML += content
    index++
  }
}
fillTaskOnThePage()
document.getElementById("add-btn").addEventListener("click", function(){
   let nowDate= new Date()
   let date = nowDate.getFullYear()+ "/"+ (nowDate.getMonth()+1)+ "/" +  nowDate.getDate() 
   let taskTitle = prompt("Enter Task Title") //prompt which will return what user input//
   // taskObj:object that has the same parameters as the array tasks //
   let taskObj= {
    "title": taskTitle,
    "date": date,
    "isDone":false
   }
   tasks.push(taskObj)
   storTask()
   fillTaskOnThePage()
})

function DeleteTask(index){
  let task = tasks[index]
 let isConfirmed = confirm("Are you sure you want to delete: " + task.title)
 if(isConfirmed)
   {
    tasks.splice(index, 1)
    storTask()
    fillTaskOnThePage()
   } 
}
function editTask(index){
  let task = tasks[index]
  let newTaskTitle = prompt("Enter the new task name",task.title )
  task.title = newTaskTitle
  storTask()
  fillTaskOnThePage()
}
 function toggleTaskCompletion(index){
  let task = tasks[index]
  task.isDone = !task.isDone
  storTask()
  fillTaskOnThePage()
}


//========Storage Function========//
function storTask(){
   let taskString = JSON.stringify(tasks)
   localStorage.setItem("tasks",taskString)
}