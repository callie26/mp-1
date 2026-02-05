function addition(){
    // get text inputs: https://www.w3schools.com/jsref/prop_text_value.asp (get the value), https://www.w3schools.com/jsref/jsref_number.asp (cast type to number)
    let first_number = Number(document.getElementById('first-number').value);
    let second_number = Number(document.getElementById('second-number').value);

    // add inputs
    let result = first_number + second_number;

    // return inputs depending on if it is negative or positive: https://www.w3schools.com/jsref/prop_style_color.asp
    let output = document.getElementById('output').innerHTML=String(result);

    if (output < 0) {
        document.getElementById('output').style.color = "red";
    } else {
        document.getElementById('output').style.color = "black";
    }
}

function subtraction(){
    // get text inputs: https://www.w3schools.com/jsref/prop_text_value.asp (get the value), https://www.w3schools.com/jsref/jsref_number.asp (cast type to number)
    let first_number = Number(document.getElementById('first-number').value);
    let second_number = Number(document.getElementById('second-number').value);

    // add inputs
    let result = first_number - second_number;

    // return inputs depending on if it is negative or positive: https://www.w3schools.com/jsref/prop_style_color.asp
    let output = document.getElementById('output').innerHTML=String(result);

    if (output < 0) {
        document.getElementById('output').style.color = "red";
    } else {
        document.getElementById('output').style.color = "black";
    }
}

function multiplication(){
    // get text inputs: https://www.w3schools.com/jsref/prop_text_value.asp (get the value), https://www.w3schools.com/jsref/jsref_number.asp (cast type to number)
    let first_number = Number(document.getElementById('first-number').value);
    let second_number = Number(document.getElementById('second-number').value);

    // add inputs
    let result = first_number * second_number;

    // return inputs depending on if it is negative or positive: https://www.w3schools.com/jsref/prop_style_color.asp
    let output = document.getElementById('output').innerHTML=String(result);

    if (output < 0) {
        document.getElementById('output').style.color = "red";
    } else {
        document.getElementById('output').style.color = "black";
    }
}

function division(){
    // get text inputs: https://www.w3schools.com/jsref/prop_text_value.asp (get the value), https://www.w3schools.com/jsref/jsref_number.asp (cast type to number)
    let first_number = Number(document.getElementById('first-number').value);
    let second_number = Number(document.getElementById('second-number').value);

    // add inputs
    let result = first_number / second_number;

    // return inputs depending on if it is negative or positive: https://www.w3schools.com/jsref/prop_style_color.asp
    let output = document.getElementById('output').innerHTML=String(result);

    if (output < 0) {
        document.getElementById('output').style.color = "red";
    } else {
        document.getElementById('output').style.color = "black";
    }
}

function power(){
    // get text inputs: https://www.w3schools.com/jsref/prop_text_value.asp (get the value), https://www.w3schools.com/jsref/jsref_number.asp (cast type to number)
    let first_number = Number(document.getElementById('first-number').value);
    let second_number = Number(document.getElementById('second-number').value);

    //  raise the value of the first input to the value of the second input using for loops for negative and positive exponents
    let result = 1;
    if (second_number < 0) {
        for (let i = 1; i <= Math.abs(second_number); i++) {
            result *= first_number;
        }
        result = 1/result;
    } else {
        for (let i = 1; i <= second_number; i++) {
            result *= first_number;
        }
    }

    // return inputs depending on if it is negative or positive: https://www.w3schools.com/jsref/prop_style_color.asp
    let output = document.getElementById('output').innerHTML=String(result);

    if (output < 0) {
        document.getElementById('output').style.color = "red";
    } else {
        document.getElementById('output').style.color = "black";
    }
}

function clearInputs(){
    document.getElementById('first-number').value="";
    document.getElementById('second-number').value="";
    document.getElementById('output').innerHTML=String("");
}