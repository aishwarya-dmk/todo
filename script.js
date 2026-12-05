let taskInput=document.getElementById("taskInput");
let button=document.querySelector("button");
let taskList=document.getElementById("taskList");
button.addEventListener("click",function()
{
    if(taskInput.value.trim()==="")
    {
        alert("Please enter something");
        return;
    }
    let newtask=document.createElement("li");
    newtask.innerHTML=taskInput.value;
    taskList.appendChild(newtask);
    taskInput.value="";
    let b=document.createElement("button");
    b.innerHTML="Delete";
    taskList.appendChild(b);
    b.addEventListener("click",function()
{
    newtask.remove();
    b.remove();
})
})
function()
{
    alert("this is another function");
}