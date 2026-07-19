let images=document.querySelectorAll(".gallery img");
let lightbox=document.getElementById("lightbox");
let lightboxImg=document.getElementById("lightbox-img");
let close=document.getElementById("close");

images.forEach(function(img){
    img.addEventListener("click",function(){
        lightbox.style.display="flex";
        lightboxImg.src=this.src;
    });
});

close.onclick=function(){
    lightbox.style.display="none";
}

lightbox.onclick=function(e){
    if(e.target==lightbox){
        lightbox.style.display="none";
    }
}