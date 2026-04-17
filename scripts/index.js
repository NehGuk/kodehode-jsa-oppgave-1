const obj1 = document.querySelector(".object-1")
let x = 0
let y = 0
let maxX = window.innerWidth
let maxY = window.innerHeight

document.addEventListener("click", (e) => moveObjectOnClick(e))
window.addEventListener("keydown", (e) => moveObjectWithArrows(e))

function moveObjectWithArrows(direction) {
  if (direction.key === "ArrowRight" && x < maxX / 2) {
    x += 50
  }
  if (direction.key === "ArrowLeft" && x > -maxX / 2) {
    x -= 50
  }
  if (direction.key === "ArrowDown" && y < maxY / 2) {
    y += 50
  }
  if (direction.key === "ArrowUp" && y > -maxY / 2) {
    y -= 50
  }

  obj1.style.top = `calc(50% - 3.5rem + ${y}px)`
  obj1.style.left = `calc(50% - 3.5rem + ${x}px)`
}

function moveObjectOnClick(position) {
  x = position.clientX - maxX / 2
  y = position.clientY - maxY / 2
  obj1.style.top = `calc(50% - 3.5rem + ${y}px)`
  obj1.style.left = `calc(50% - 3.5rem + ${x}px)`
}
