// let hed=document.getElementById('heard').innerHTML+=' helli';
// let tax=document.querySelector('#task').value; 
// function addfrt(){
//     tax.value
// }

function addfrt(){
    let x=document.querySelector('#task');
    let y=document.querySelector('#tc')
    let xx=document.querySelector('#list')
    xx.innerHTML+=`<li style="background:${y.value}">${x.value}</li>`
    
}
