const coinImg=document.getElementById('coin');
const resultDisplay=document.getElementById('result');
const randomBtn=document.getElementById('btn');

randomBtn.addEventListener('click',()=>{
    let answers=['Heads','Tails'];
    let randomNum=Math.round(Math.random());
    let result=answers[randomNum];

    coinImg.classList.add('spining');
    setTimeout(()=>{
        coinImg.classList.remove('spining')
        if(randomNum===0){
            coinImg.src='resources/heads.svg';
        }else{
            coinImg.src='resources/tails.svg';  
        }
        resultDisplay.innerHTML=result;
    },3000)
})