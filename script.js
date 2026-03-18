gsap.registerPlugin(ScrollTrigger);

//Varibale de la sección
//Variable de la mascara

let section = document.getElementById("poem-section");
let masks = document.querySelectorAll(".poem-mask")
//Busca a CSS, busca todos los elementos .poem-mask

let timeline; //Variable vacia

timeline = gsap.timeline({
    //Se pone una linea de tiempo la cual es regida sobre:
    scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom", //Una vez que termine de sumar hasta 2500 se acaba el trigger
        scrub: 1,
        pin:true,//Cundo entra se vuelve verdadero y cuando sale se vuelve falso 
        //markers:true
    }
});

timeline.to(masks, {
    xPercent: 102,
    stagger: 1, //marca aqui un delay para que no se muestre las lineas al mismo tiempo
    //Proporcional a la cantidad de lineas .1 x c/u
    ease:"none",
});
