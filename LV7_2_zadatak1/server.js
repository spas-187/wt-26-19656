const express = require('express');
const app = express();

// sve datoteke iz foldera public dostupne su preko web servera
app.use(express.static(__dirname + "/public"));

app.listen(80);
