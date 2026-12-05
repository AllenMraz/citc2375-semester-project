


export const items = [{ id: 1, name: "Dwarf Fortress", image: "../images/dwarf-fort.jpg", genre: "Colony Management", description: "A simulation game about managing a dwarven colony.", platform: ["PC"], favorite: false },
{ id: 2, name: "RimWorld", image: "../images/rimworld.jpg", genre: "Colony Management", description: "A colony simulation game where you control a group of survivors.", platform: ["PC"], favorite: false },
{ id: 3, name: "Slay the Spire 2", image: "../images/slay-spi2.jpg", genre: "Roguelike", description: "A deck-building roguelike game.", platform: ["PC"], favorite: false },
{ id: 4, name: "The Legend of Zelda: Breath of the Wild", image: "../images/Breath.jpg", genre: "Action-Adventure", description: "An open-world action-adventure game.", platform: ["Nintendo"], favorite: false },
{ id: 5, name: "The Witcher 3", image: "../images/Witcher3.jpg", genre: "RPG", description: "A role-playing game set in a fantasy world.", platform: ["PC", "PlayStation", "Xbox"], favorite: false },
{ id: 6, name: "Stardew Valley", image: "../images/stardew.jpg", genre: "Farming", description: "A farming simulation game.", platform: ["PC", "PlayStation", "Xbox", "Nintendo"], favorite: false }];

function getGameById(id) {
    return items.find(item => item.id === id);
}

function getGamesByName(name) {
    return items.filter(item => item.name.toLowerCase().includes(name.toLowerCase()));
}

function getGamesByGenre(genre, items) {
    if (genre.toLowerCase() === "all".toLowerCase()) {
        return items;
    }
    return items.filter(item => item.genre.toLowerCase() === genre.toLowerCase());
}

function getGamesByPlatform(platform, items) {
    if (platform.toLowerCase() === "all".toLowerCase()) {
        return items;
    }
    return items.filter(item => item.platform.includes(platform));
}


export function getCountByPlatform(platform, items) {
    let count = 0;
    for (let i = 0; i < items.length; i++) {
        if (items[i].platforms.includes(platform)) {
            count++;
        }
    }
    return count;
}

const itemJson = JSON.stringify(items);
const itemJsonParsed = JSON.parse(itemJson);
console.log(itemJsonParsed[0]);