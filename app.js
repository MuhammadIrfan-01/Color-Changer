var changeColor = document.getElementById('box')


function colorRed(){
    changeColor.style.backgroundColor = 'red';
    changeColor.innerHTML = 'I am Red'
}
function colorGrey(){
    changeColor.style.backgroundColor = 'grey';
    changeColor.innerHTML = 'I am Grey'
}
function colorGreen(){
    changeColor.style.backgroundColor = 'green';
    changeColor.innerHTML = 'I am Green'
}
function colorPink(){
    changeColor.style.backgroundColor = 'pink';
    changeColor.innerHTML = 'I am Pink'
}
function colorYellow(){
    changeColor.style.backgroundColor = 'yellow'
    changeColor.innerHTML = 'I am Yellow'
}
function colorClear(){
    changeColor.removeAttribute('style');
    changeColor.innerHTML = ''
}