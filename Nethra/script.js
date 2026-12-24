// Updates the dashboard clock

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock)
        clock.textContent = new Date().toLocaleTimeString();

}

// Run once now
updateClock();

// Repeat every 1000 milliseconds
setInterval(updateClock, 1000);
