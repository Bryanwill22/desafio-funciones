document.addEventListener("keydown", (event) => {
    const ket = document.getElementById("key");

    if (event.key === "a") {
        console.log("La tecla 'a' ha sido presionada");
        key.style.backgroundColor = "pink";

    } else if (event.key === "s") {
        key.style.backgroundColor = "orange";
        console.log("La tecla 's' ha sido presionada");

    }
    if (event.key === "d") {
        key.style.backgroundColor = "skyblue";
        console.log("La tecla 'd' ha sido presionada");
    }
});

document.addEventListener("keydown", (event) => {
    const key2 = document.getElementById("key2");

    if (event.key === "q") {
        console.log("La tecla 'q' ha sido presionada");
        key2.style.backgroundColor = "purple";

    } else if (event.key === "w") {
        key2.style.backgroundColor = "gray";
        console.log("La tecla 'w' ha sido presionada");
        
    }if (event.key === "e") {
        key2.style.backgroundColor = "brown";
        console.log("La tecla 'e' ha sido presionada");
    }
});