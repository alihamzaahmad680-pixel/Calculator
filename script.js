const input = document.getElementById("input");
const buttons = document.querySelectorAll("button");
let String="";
buttons.forEach(button => {
    button.addEventListener("click" , function(e) {
        const value =e.target.innerHTML.trim();
        
        if(value=="="){
            try{
            String=eval(String);
            input.value=String;
        }
        catch{
            input.value="error"
        }
    }
        else if (value == "AC"){
            String=""
            input.value=String;
            
        }
        else if (value == "DEL"){
        String = String.substring(0,String.length-1);
        input.value = String ;
        }
        else{
            String+=value;
            input.value = String;
        }
});
});
