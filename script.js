const item_acc_samsung = document.querySelector('.ia2-2-samsung');
const img_acc_samsung = document.querySelector('.acc-img-samsung');

const item_acc_apple = document.querySelector('.ia2-2-apple');
const img_acc_apple = document.querySelector('.acc-img-apple');

const item_acc_xiaomi = document.querySelector('.ia2-2-xiaomi');
const img_acc_xiaomi = document.querySelector('.acc-img-xiaomi');

item_acc_samsung.addEventListener('mouseenter', ()=>{
    img_acc_samsung.classList.add('active');
})
item_acc_samsung.addEventListener('mouseleave', ()=>{
    img_acc_samsung.classList.remove('active');
})

item_acc_apple.addEventListener('mouseenter', ()=>{
    img_acc_apple.classList.add('active');
})
item_acc_apple.addEventListener('mouseleave', ()=>{
    img_acc_apple.classList.remove('active');
})

item_acc_xiaomi.addEventListener('mouseenter', ()=>{
    img_acc_xiaomi.classList.add('active');
})
item_acc_xiaomi.addEventListener('mouseleave', ()=>{
    img_acc_xiaomi.classList.remove('active');
})

const button = document.querySelector('.item-button')

button.addEventListener('click', ()=>{
    button.classList.add('active');
    setTimeout(()=>{
        window.location.href = "produits.html";
        button.classList.remove('active');
    },200)
})


