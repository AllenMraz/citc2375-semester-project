Game Collection


## Project Deployment

- Github repository: https://github.com/AllenMraz/citc2375-semester-project
- Live Site: https://citc2375-semester-amraz-project.onrender.com
- Description: this is an application that will log and keep track of games. They will be catogrized by genre of game
- Technology: React, TypeScript, Bite, Dode.js, Express, CORS, GitHub, and Render
- Local Setup: use Node.js in the terminal for server and type npm init -y, npm install express cors then npm start and for the front end in client type  npm install react-router then npm run dev
- API Endpoints: See examples at the bottom
 - GET /api/health
 - GET /api/items
 - GET /api/items/:id
 - POST /api/items
 - PUT /api/items
 - DELETE /api/items/:id
- Backend: https://citc2375-am-project-api.onrender.com
- VITI_API_URL allows for front end to comunitcate with the backend
- Known Limitation: sinse API uses in-memory storage all modifications will belost on reset of the server.  


## Planned Data Model

    Fields
    - Title
    - discription
    - genre
    - platforms avalible 
      -- PC
      -- Xbox
      -- Playstation
      -- Switch 2
    - link to relivent store pages for the game

## Project Progress Week 3
Added maltiple css class to more efficintly style with css. On the main page the there is a game-card class that is used as the infomation blocks for each of the games. Both home and about shair basic structer classes such as page-discription these classes will be used in most pages. main and header will be consistent bettwen all pages no need to make a new class for them.

## Project Progress Week 4
Implemented flexbox to help with the layout of the indivudal item cards for better wraping and orintation. Each card now has a drop shadow that now lights up when you hover over it. Also Added some variabels for easy reuse of colors. changed the link buttons so they would expand and fit more of the screen will ajust acordingly when more pages are add.

## Project Progress Week 5
Added an add page using a form that will later on be the main way of adding new iteams cards on the main page. The form asks for the title of the game, an image, the genere, platforms it is on, and corisponding links to the respective stores.Added a tabel in the about page that displays the number of games for each gaming platform.

## Project Progress Week 6
Added a js page called apps and added some basic js lines. these js lines inclued a template for adding more games into a total count of games, a sentence displaying the number of games, and a check to see if there is games in the colection.

## Project Progress Week 9
Added a js page called data that stores a array of game objects that contains the information that the cards contain. This js page also has three funchions on to grab a spicifice item by id, one that collects an array of games by genre, and the last one caluelates how many games there are for indvidual platforms. converst items into json the terns it back into js code. updated app.js so it calls the functions from data.js.

## Project Progress Week 10
Changed the display for the cards from flex box to grid. The grid will adjust its columns to fit the screen. Added a quirey select that checks to see if the screen is a sertent size to help provent the columns from being pushed off screen. Added a few utitlity classes for consistent desine. Implemented a few of those utitlity classes for sertent elements.

## Project Progress Week 11
Removed the example cards and replaced them with a JovaScript code that will render the items list from data.js instead. Added a search filter bar that will allow the user to search by genre, platform, and by title. Added event handers for the search bar items that will call the respectied getGamesBy funchions to create a list of games fitting the filter, and then update the display. Added a favorit button to the game cards this allows the user to mark a game as a favorite. The favorite button uses localStorage to store the users input to save there favorits. Currently the only indicator that a game is in favorites is that the button will change from "Add to Favorites" to "Remove from Favorites" later use of the favorite list will be added. Also uses the localStorage to store the users last used filter for genre and platform. Currently changing one filter will clear all other filters. A system to have both the genre and platform filters active will be added later. Currently the links to the stores are not inclued but will be added back later into development. Some miner changes to the style were made mostly when it comes to the new additons, but the input button in add now has a border and the images are now stored in the system resther then pulling them from online.

## Project Progress Week 12
Started to convert the project into react. Got the index built using react. tranferid old project to client-static to keep as a template. fixed a logic issue in the old verion that would provent game cards from loading when there was nothing in the locale storge for faviorate games. The new version of index now dose not need to clear filters and now combines all three filters for better search potential. add and about pages still need to be built using react. 

## Project Progress Week 13
Fully converted website to react. Both add and about are rebuilt using react. add is now full functional and adds to the list of iteams instad of just doing nothing with the submit. The table in about now currectly updates based on the games in the collection.

## Project Progress Week 14
Stoped reading form data.js deractily and used api.ts to load all of my items. incoperated type script into the project as well as some asincrinist functions.

## Project Progress Week 15/16
Updated webapp to use a backend api server. The server now stores all of the game information in side of it and will keep it intill the serever is shut down.

# Examples:
- GET /api/health
{"status":"OK"}

- GET /api/items
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 1197
ETag: W/"4ad-CUAga17nU6NisPH4OYu8vfXQmL8"
Date: Wed, 25 Nov 2026 19:50:31 GMT
Connection: close
[
  {
    "id": 1,
    "title": "Dwarf Fortress",
    "image": "../images/dwarf-fort.jpg",
    "category": "Colony Management",
    "description": "A simulation game about managing a dwarven colony.",
    "platform": [
      "PC"
    ],
    "favorite": false
  },
  {
    "id": 2,
    "title": "RimWorld",
    "image": "../images/rimworld.jpg",
    "category": "Colony Management",
    "description": "A colony simulation game where you control a group of survivors.",
    "platform": [
      "PC"
    ],
    "favorite": false
  },
  {
    "id": 3,
    "title": "Slay the Spire 2",
    "image": "../images/slay-spi2.jpg",
    "category": "Roguelike",
    "description": "A deck-building roguelike game.",
    "platform": [
      "PC"
    ],
    "favorite": false
  },
  {
    "id": 4,
    "title": "The Legend of Zelda: Breath of the Wild",
    "image": "../images/Breath.jpg",
    "category": "Action-Adventure",
    "description": "An open-world action-adventure game.",
    "platform": [
      "Nintendo"
    ],
    "favorite": false
  },
  {
    "id": 5,
    "title": "The Witcher 3",
    "image": "../images/Witcher3.jpg",
    "category": "RPG",
    "description": "A role-playing game set in a fantasy world.",
    "platform": [
      "PC",
      "PlayStation",
      "Xbox"
    ],
    "favorite": false
  },
  {
    "id": 6,
    "title": "Stardew Valley",
    "image": "../images/stardew.jpg",
    "category": "Farming",
    "description": "A farming simulation game.",
    "platform": [
      "PC",
      "PlayStation",
      "Xbox",
      "Nintendo"
    ],
    "favorite": false
  }
]
- POST /api/items 
HTTP/1.1 201 Created
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 144
ETag: W/"90-OIIA+jGRRGDTJx34BqZy+DJGQEw"
Date: Wed, 25 Nov 2026 19:52:06 GMT
Connection: close

{
  "title": "Test",
  "image": "test",
  "category": "Test",
  "description": "Test",
  "platform": [
    "PC",
    "PlayStation",
    "Xbox",
    "Nintendo"
  ],
  "favorite": false,
  "id": 7
}

- GET /api/items/:id
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 144
ETag: W/"90-OIIA+jGRRGDTJx34BqZy+DJGQEw"
Date: Wed, 25 Nov 2026 19:53:12 GMT
Connection: close

{
  "title": "Test",
  "image": "test",
  "category": "Test",
  "description": "Test",
  "platform": [
    "PC",
    "PlayStation",
    "Xbox",
    "Nintendo"
  ],
  "favorite": false,
  "id": 7
}

- PUT /api/items
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 169
ETag: W/"a9-/e3Y0ElGqf7P59YfcdxipyH6mVA"
Date: Wed, 25 Nov 2026 19:53:58 GMT
Connection: close

{
  "title": "Test",
  "image": "test",
  "category": "Test",
  "description": "Test Modified via PUT request",
  "platform": [
    "PC",
    "PlayStation",
    "Xbox",
    "Nintendo"
  ],
  "favorite": false,
  "id": 7
}

- DELETE /api/items/:id
HTTP/1.1 200 OK
X-Powered-By: Express
Access-Control-Allow-Origin: *
Content-Type: application/json; charset=utf-8
Content-Length: 169
ETag: W/"a9-/e3Y0ElGqf7P59YfcdxipyH6mVA"
Date: Wed, 25 Nov 2026 19:54:51 GMT
Connection: close

{
  "title": "Test",
  "image": "test",
  "category": "Test",
  "description": "Test Modified via PUT request",
  "platform": [
    "PC",
    "PlayStation",
    "Xbox",
    "Nintendo"
  ],
  "favorite": false,
  "id": 7
}