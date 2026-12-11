let display = document.querySelector('.msg');

function addvalue(value){
    if(display.value === '0' || display.value ==='Error'){
        display.value = value;
    } else{
        display.value += value;
    }
}
function allclear(){
    display.value = '0';
}
function deletevalue(){
    display.value = 
    display.value.slice(0,-1) || '0'  
}

function calculator(){
    try {
        let expresion = display.value;
        if(!/^[0-9+\-*/%. ]+$/.test(expresion)){
            throw new Error('Invalid');
        }    
    

let result = function () {
    "use strict";
    return (new Function("return (" + expresion + ")"))();
}();
if(!Number.isFinite(result)){
    throw new Error ('Invalid')
}
display.value = Number(result.toFixed(8));

    }
catch {
    display.value = 'Error';
}
}

   