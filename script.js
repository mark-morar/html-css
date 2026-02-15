function createSnowflake() {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * window.innerWidth + "px";

    const size = 10 + Math.random() * 20;
    snowflake.style.fontSize = size + "px";

    const duration = 5 + Math.random() * 5; 
    snowflake.style.animationDuration = duration + "s";

    snowflake.style.opacity = 0.5 + Math.random() * 0.5;

    document.getElementById("snow-container").appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

setInterval(createSnowflake, 150);



