const bg = document.getElementById("bg_img")
document.addEventListener("scroll", () => {
    bg.style.transform = `translateY(${-window.scrollY * 0.15}px)`
})
function updateTask(event) {
    const task = event.target.parentElement
    if (task.classList.contains('task-completed')) {
        task.classList.remove('task-completed')
    } else {
        task.classList.add('task-completed')
    }
}
function scrollExecute (yCord) {
    window.scroll({
        top: yCord,
        left: 0,
        behavior: "smooth"
    })
}