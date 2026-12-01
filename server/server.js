const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(cors());
app.use(express.json());

//Custom request logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

//In-memory collection
const items = [
    {   
        "id": 1, 
        "title": "Dwarf Fortress", 
        "image": "../images/dwarf-fort.jpg", 
        "category": "Colony Management", 
        "description": "A simulation game about managing a dwarven colony.", 
        "platforms": ["PC"], 
        "favorite": false 
    },
    {   
        "id": 2, 
        "title": "RimWorld", 
        "image": "../images/rimworld.jpg", 
        "category": "Colony Management", 
        "description": "A colony simulation game where you control a group of survivors.", 
        "platforms": ["PC"], 
        "favorite": false 
    },
    {   
        "id": 3, 
        "title": "Slay the Spire 2", 
        "image": "../images/slay-spi2.jpg", 
        "category": "Roguelike", 
        "description": "A deck-building roguelike game.", 
        "platforms": ["PC"], 
        "favorite": false 
    },
    {   
        "id": 4, 
        "title": "The Legend of Zelda: Breath of the Wild", 
        "image": "../images/Breath.jpg", 
        "category": "Action-Adventure", 
        "description": "An open-world action-adventure game.", 
        "platforms": ["Nintendo"], 
        "favorite": false 
    },
    {   
        "id": 5, 
        "title": "The Witcher 3", 
        "image": "../images/Witcher3.jpg", 
        "category": "RPG", 
        "description": "A role-playing game set in a fantasy world.", 
        "platforms": ["PC", "PlayStation", "Xbox"], 
        "favorite": false 
    },
    {   
        "id": 6,
        "title":"Stardew Valley",
        "image":"../images/stardew.jpg",
        "category":"Farming",
        "description":"A farming simulation game.",
       "platforms":["PC","PlayStation","Xbox","Nintendo"],
       "favorite": false
    }
];

// Implement your REST endpoints here
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.get('/api/items', (req, res) => {
  res.status(200).json(items);
});

app.get('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id);
  const item = items.find(i => i.id === itemId);
    if (item) {
        res.status(200).json(item);
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});

app.post('/api/items', (req, res) => {
  const newItem = req.body;
  newItem.id = items.length + 1;
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id);
  const itemIndex = items.findIndex(i => i.id === itemId);
    if (itemIndex !== -1) {
        items[itemIndex] = { ...items[itemIndex], ...req.body };
        res.status(200).json(items[itemIndex]);
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});
app.delete('/api/items/:id', (req, res) => {
  const itemId = parseInt(req.params.id);
  const itemIndex = items.findIndex(i => i.id === itemId);
    if (itemIndex !== -1) {
        const deletedItem = items.splice(itemIndex, 1);
        res.status(200).json(deletedItem[0]);
    } else {
        res.status(404).json({ error: 'Item not found' });
    }
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});