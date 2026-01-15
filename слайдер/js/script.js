
const images = [
    "image/one.jpeg",
    "image/two.jpg",
    "image/risik.jpg"
];
const slider = document.querySelector(".slides");
const slideCount = images.length;
const prevBut = document.querySelector(".prev");
const nextBut = document.querySelector(".next");
let curIndex = 0;
function update(){
    slider.src = images[curIndex];
}
function next(){
    curIndex++
    if(curIndex>=images.length){
        curIndex =0;
    }
    update();
}
function prev(){
    curIndex--;
    if(curIndex<0){
        curIndex = images.length-1;
    }
    update();
}
update();
nextBut.addEventListener("click", next)
prevBut.addEventListener("click", prev)