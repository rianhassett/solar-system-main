import express from 'express';
const planets = (await import('npm-solarsystem')).default;
const asteroids = planets.getAsteroids()
const comets = planets.getComets()

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
//todays date
//routes
//root route

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

app.get('/', async (req, res) => {
   let randomImageResponse = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar system')
   let randomImageData = await randomImageResponse.json()
   let randomImageURL =  randomImageData.hits[getRandomInt(0,randomImageData.hits.length)].largeImageURL;

   res.render('home.ejs', { image: randomImageURL })

});



app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet;
   
   let planetInfo = planets[`get${planet}`]();
   // console.log(planetInfo)
   res.render('planet.ejs', {planetInfo, name: planet})
});

app.get('/POD', async (req, res) => {
   let randomImageResponse = await fetch(`https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=${getDateFormat()}`)
   if (!randomImageResponse){
      randomImageResponse = "https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2026-03-16"
   }
   let randomImageData = await randomImageResponse.json()
   let randomImageURL = randomImageData['url']
   res.render('POD.ejs', { image: randomImageURL })
});

app.get('/Asteroids', async (req, res) => {
   
   res.render('asteroids.ejs', asteroids)
});

app.get('/Comets', async (req, res) => {
   
   res.render('comets.ejs', comets)
});



// app.get('/mercury', (req, res) => {
//    let mercuryInfo = planets.getMercury();
//    console.log(mercuryInfo);
//    res.render('mercury.ejs', {mercuryInfo})
// });

//SPLIT THIS DATE UP AND ADD HYPGEN - INSTEAD OF /

function getDateFormat(){
   const today = new Date();

   const todayLocale = today.toLocaleDateString('en-CA');
   return todayLocale
}

console.log(getDateFormat())

app.listen(3000, () => {
   console.log('server started');
});
