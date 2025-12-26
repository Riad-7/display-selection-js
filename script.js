const btn = document.getElementById('menuBtn');
let menu = document.getElementById('menu');
let option = document.getElementById('selection')
let items = document.querySelectorAll('.item')

btn.addEventListener('click', (e) => {
    menu.style.display = 'block';
    e.stopPropagation();
});

items.forEach(item => {
    item.addEventListener('click', (e) => {
        const text = item.textContent;
        option.textContent = text
        menu.style.display = 'none';
        e.stopPropagation();
    })
});

document.addEventListener('click', () => {
    menu.style.display = 'none';
})