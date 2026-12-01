document.querySelector(`.mess-with-me`).style.fontSize = '40px';

document.querySelector(`p.mess-with-me`).style.backgroundColor = 'green';

document.querySelector('#hide-me').style.display = 'none';

document.querySelector('#triceratops').style.width = '324px';



document.querySelector('.mess-with-me').addEventListener("click", changeFontToOrange);
function changeFontToOrange(){
    document.querySelector('.mess-with-me').style.color = 'orange';
}      



// Added in 2026: these two event listener challenges were missing.
document.querySelector('#triceratops').addEventListener('click', addRedBorder);
function addRedBorder(){
    document.querySelector('#triceratops').style.border = '3px solid red';
}

document.querySelector('#feathers').addEventListener('click', makeHalfTransparent);
function makeHalfTransparent(){
    document.querySelector('#feathers').style.opacity = '0.5';
}



document.querySelector('#biggify').addEventListener("mouseover", changeDinoWidth);
function changeDinoWidth(){
    document.querySelector('#biggify').style.width = '200px';
}  

document.querySelector('#biggify').addEventListener("mouseout", changeDinoWidth2);
function changeDinoWidth2(){
    document.querySelector('#biggify').style.width = '162px';
}  



//toggle color
const button = document.querySelector('button')

button.addEventListener('click', toggleRowColor);
function toggleRowColor(){
    const color = document.querySelector('#row');
    if(color.style.backgroundColor === 'red'){
        color.style.backgroundColor = 'white'
    }
    else{
        color.style.backgroundColor = 'red'
    }
}



 

