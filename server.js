const express = require('express'); // "require" the Express module
const app = express(); // obtain the "app" object
const path = require('path');
const HTTP_PORT = process.env.PORT || 8080; // assign a port

app.use(express.static('public'));


app.get('/', (req, res) => {
   // res.send('<h1>Hello World!</h1>');
   res.sendFile(path.join(__dirname, '/views/home.html'));
});

app.get('/about', (req, res) => {
   // res.send('About the Company');
   // res.json({message: 'About the Company'});
   res.sendFile(path.join(__dirname, '/views/about.html'));
});

app.get("/members", (req,res) => {
   let members = [
      {
         "name": "John Smith",
         "age": 23,
         "photoUrl": "https://reqres.in/img/faces/8-image.jpg",
         "occupation": "student",
         "company": "Seneca Polytechnic"
      },
      {
         "name": "Steve Wong",
         "age": 32,
         "photoUrl": "http://localhost:8080/images/Express.js.png",
         "occupation": "developer",
         "company": "Newnham Inc."
      }
   ];

   res.json(members);
})

app.get("/members/by-name", (req,res) => {
   let member = {
      "name": "John Smith",
      "age": 23,
      "photoUrl": "https://reqres.in/img/faces/8-image.jpg",
      "occupation": "student",
      "company": "Seneca Polytechnic"
   }

   res.json(member);
})

// start the server on the port and output a confirmation ot the console
app.listen(HTTP_PORT, () => console.log(`server listening on: ${HTTP_PORT}`));
