// back to top 
let backTop = document.querySelector(".back-top");

backTop.addEventListener("click" , () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// cart
let cart = document.querySelector(".cart");
cart.addEventListener("click" , () => {
    alert("Your cart is empty");
})
