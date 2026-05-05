let display = document.getElementById('display')
let buttons = document.querySelectorAll("button")

display.addEventListener("keypress", (e) => {
    if(e.key === "Enter"){
        display.value = eval(display.value)
    }
})

buttons.forEach(button => {
    button.addEventListener("click", function(){
        let value = this.innerText

        if(value === 'C'){
            display.value = ""
        }
        else if(value === '='){
            try{
                display.value = eval(display.value)
            }
            catch{
                display.value = "Error"
            }
        }
        else{
            display.value += value
        }
    })
})