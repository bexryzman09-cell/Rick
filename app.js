const list = document.querySelector('.rikus__list');


async function getAllCharacters() {
    try {
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data = await response.json();
        return data.results;

    } catch (error) {
        console.error(error);
    }
}


getAllCharacters();

function renderCharacters(characters) {
    characters.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('rikus__item');
        const img = document.createElement('img');
        const name = document.createElement('a');
        const status = document.createElement('p');
        status.classList.add('rikus__text');
        const species = document.createElement('p');
        const div = document.createElement('div');
        div.classList.add('rikus__div');
        const divri = document.createElement('div');
        divri.classList.add('rik__divri');
        img.src = item.image;
        name.href = item.url;
        name.textContent = item.name;
        name.setAttribute('target', '_blank');
        status.textContent = item.status;
        species.textContent = item.species;

        div.append(name, status, species, divri);
        divri.append(status, species);
        li.append(img, div);
        list.append(li);
    });
}

async function init() {
    const characters = await getAllCharacters(); // Ждем данные
    renderCharacters(characters);               // Запускаем отрисовку
}

init();