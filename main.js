let hexARRAY=['0','1','2','3','4','5','6','7','8','9',
              'A','B','C','D','E','F'];
let colorPart=[];

for(let i=0 ; i < 6 ; i++){
    colorPart.push(hexARRAY[Math.floor(Math.random()*hexARRAY.length)]);
}

let finalColor = `#${colorPart.join("")}`;

let item = document.getElementById('item');

item.innerHTML = finalColor;
document.body.style.backgroundColor = finalColor;