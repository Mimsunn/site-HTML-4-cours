function parallax() {
    const bg = document.querySelector(".parallax-bg");
    const main = document.querySelector("main");

    window.addEventListener("scroll", () => {
        const rect = main.getBoundingClientRect();

        const scroll = -rect.top;

        const maxMovement = bg.offsetHeight - main.offsetHeight;

        const movement = Math.max(
            0,
            Math.min(scroll * 0.3, maxMovement)
        );

        bg.style.transform = `translate3d(0, ${movement}px, 0)`;
    }, { passive: true });
}

parallax();


function scroll_phones() {
    const img_phones = document.querySelector('#img-phones');

    setTimeout(() => {
        img_phones.classList.add('pos2');

        setTimeout(() => {
            img_phones.classList.remove('pos2');
            img_phones.classList.add('pos3');

            setTimeout(() => {
                img_phones.classList.remove('pos3');
                img_phones.classList.add('pos1');
                scroll_phones();
            }, 8000);

        }, 8000);

    }, 8000);
}
scroll_phones();


const button = document.querySelector('.item-button')

button.addEventListener('click', ()=>{
    button.classList.add('active');
    setTimeout(()=>{
        window.location.href = "index.html";
        button.classList.remove('active');
    },200)
})
