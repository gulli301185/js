const result = document.getElementById("result");
const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const vch = document.getElementById("submit");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
action = "+";


plusBtn.onclick=function(){
    console.log("+");
    
    action="+"
}
minusBtn.onclick=function(){
    action="-"
}

vch.onclick = function () {
    let sum
action=="+" ? sum=Number(input1.value)+Number(input2.value) : sum=Number(input1.value)-Number(input2.value)
sum>0 ? result.style.color="green" : result.style.color="red"
result.textContent=sum

};

console.log();
