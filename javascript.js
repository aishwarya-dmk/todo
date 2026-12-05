function markcomplete(newtask)
{
    newtask.addEventListener("click",function()
{
    newtask.classList.toggle("completed");
});
}