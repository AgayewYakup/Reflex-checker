const container = document.querySelector(".container")
const letter = document.querySelector(".d1")


let randomNum = Math.round(Math.random() * 10000 + 1000)
let ms = 0;
let reset = false
setTimeout(() => {
    container.style.backgroundColor = 'aquamarine'
    letter.innerHTML = 'Click me!'
    const interval = setInterval(() => {
        ms++
        container.onclick = () => {
            clearInterval(interval)
            letter.innerHTML = `${ms}ms</br><button class="btn1" onclick="reload()">Click to Continue!</button>`
            reset = true;
        }
        
    }, 1);
}, randomNum);

function reload(){
    location.reload()
}
