function changeColor() {
    const el = document.getElementsByClassName('box')[0]
    el.style.background = "#"+100000*Math.floor(9*Math.random())
}

const btn = document.getElementById('btn')
btn.onclick = changeColor


