function displayNum(num){
        console.log(num);
        document.getElementById("data").value += num;
}

function clearData(){
    document.getElementById("data").value="";
}

function del(){
    document.getElementById("data").value= (document.getElementById("data").value).slice(0,-1)
}

function eq(){
    document.getElementById("data").value= eval(document.getElementById("data").value)
}