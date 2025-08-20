import { getRandomColor } from './utils';
export default function initApp () {
    console.log ('Helo World');
    const butHTML = document.createElement ('button');
    butHTML.className = 'button';
    butHTML.textContent = 'Изиенить цвет страницы';
    document.body.append (butHTML);

    butHTML.addEventListener ('click', () => {
        document.body.style.backgroundColor = getRandomColor();
    })
};