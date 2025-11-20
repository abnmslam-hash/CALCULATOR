let displayArea = document.getElementById("textContent")
let calcBox = document.getElementById("calcBox")




calcBox.addEventListener("click", (e) => {
    if (e.target.nodeName == "BUTTON") {
        switch (e.target.textContent) {
            case "C": clear()
                break;

            case "DEL": deleteOneValeu()
                break;


            case "=": evalualte()
                break;


            default: addDisplayArea(e.target.textContent)
                break;

        }
    }
})


function clear() {
    displayArea.textContent = "";
}


function addDisplayArea(value) {
    displayArea.textContent += value
}
function deleteOneValeu() {
    let contentValue = displayArea.textContent
    displayArea.textContent = contentValue.substring(0, contentValue.length - 1)
}
function evalualte() {
    try {
        let calculation = math.evaluate(displayArea.textContent)
        displayArea.textContent = calculation
    } catch (error) {
        displayArea.textContent = "NaN"
        console.log(error);


    }
}