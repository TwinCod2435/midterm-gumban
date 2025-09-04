const express = require('express')
const app = express()
const port = 6969
app.use(express.json())

const data = {
    "video_games": [
        {id: 201, title: "The Witcher 3: Wild Hunt", platform: "PC, PlayStation, XBox", genre: "RPG", release_year: "2015", quantity: "250", publisher: "CD Projekt Red"},
        {id: 202, title: "Grand Theft Auto V", platform: "PC, PlayStation, XBox", genre: "Action-Adventure", release_year: "2013", quantity: "300", publisher: "Rockstar Games"},
        {id: 203, title: "Minecraft: Bedrock Edition", platform: "Multi-platform", genre: "Sandbox", release_year: "2011", quantity: "500", publisher: "Mojang Studios"},
        {id: 204, title: "Red Dead Redemption II", platform: "PC, PlayStation, XBox", genre: "Action-Adventure", release_year: "2018", quantity: "180", publisher: "Rockstar Games"},
        {id: 205, title: "The Legend of Zelda: Breath of the Wild", platform: "Nintendo Switch", genre: "Action-Adventure", release_year: "2017", quantity: "220", publisher: "Nintendo"},
        {id: 206, title: "Cyberpunk 2077", platform: "PC, PlayStation, XBox", genre: "RPG", release_year: "2020", quantity: "150", publisher: "CD Projekt Red"},
        {id: 207, title: "Elden Ring", platform: "PC, PlayStation, XBox", genre: "Action RPG", release_year: "2022", quantity: "190", publisher: "Bandai Namco Entertainment"},
        {id: 208, title: "Stardew Valley", platform: "Multi-platform", genre: "Simulation RPG", release_year: "2016", quantity: "280", publisher: "ConcernedApe"},
        {id: 209, title: "Animal Crossing: New Horizons", platform: "Nintendo Switch", genre: "Simulation", release_year: "2020", quantity: "175", publisher: "Nintendo"}
    ]
}

app.get('/test', (req, res) => {
  res.send('test success, lock in my guy--ur not on steam')
})

app.get('/api/developer',(req, res) => {
  res.send("Neil P. Gumban");
});

app.get('/api/video_games',(req, res) => {
  res.status(200).json(data.video_games);
});

app.get('/api/video_games/most-released',(req, res) => {
  const video_games = data.video_games;
  const most_released = video_games.filter((video_game) => video_game.quantity >= "200");
  console.log(most_released);
  res.status(200).json(most_released);
});

app.post("/api/video_games/add", (req, res) => {
  const newVideo_game = req.body;
  console.log(req.body)
  data.video_games = [...data.video_games, newVideo_game];
  res.status(200).json({"message": "Software added successfully."});
});

app.put("/api/video_games/:id", (req, res) => {
  const id = req.params.id;
  const updatedCatalog = req.body;

  const index = data.video_games.findIndex(video_games => video_games.id === id);
  if (index === -1){
    return res.status(404).json({message: "ID not found."});
  }

  data.video_games[index].publisher = updatedCatalog.publisher;
  data.video_games[index].title = updatedCatalog.title;
  data.video_games[index].platform = updatedCatalog.platform;
  data.video_games[index].genre = updatedCatalog.genre;
  data.video_games[index].release_year = updatedCatalog.release_year;
  data.video_games[index].quantity = updatedCatalog.quantity;
  data.video_games[index].id = updatedCatalog.id;

  res.status(200).json(data.video_games[index]);
});

app.listen(port, () => {
  console.log(`Steam Library listening on port http://localhost:${port}`)
})