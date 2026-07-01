const time = document.getElementById("time")
const start = document.getElementById("start")
const stop = document.getElementById("stop")
const restart = document.getElementById("reset") // HTML dagi id bilan moslashtiring

let timeleft = 1500;
let interval;

const updatatime = () => {
    const minut = Math.floor(timeleft / 60);
    const secound = timeleft % 60;
    time.innerHTML = `${minut.toString().padStart(2,"0")}:${secound.toString().padStart(2,"0")}`;
}

const startTime = () => {
    interval = setInterval(() => {
        timeleft--;
        updatatime();

        if (timeleft === 0) {
            clearInterval(interval);
            alert("Time's up!")
            timeleft = 1500
            updatatime()
        }
    }, 1000)
}

const stoptime = () => clearInterval(interval);

const resttime = () => {
    clearInterval(interval);
    timeleft = 1500;
    updatatime();
}

start.addEventListener("click", startTime)
stop.addEventListener("click", stoptime)
restart.addEventListener("click", resttime)