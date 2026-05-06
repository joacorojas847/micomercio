//1. importamos la libreria Express para usarla
const express = require('express');
const mongoose = require('mongoose');

//conectamos la aplicacion a la base de datos

//importamos las librerias hbs y path para usar plantillas y rutas 
const hbs = require('hbs'); 
const path = require('path'); 
//2. creamos una aplicacin o una app para uso de los metodos de Express
const app = express();
mongoose.connect('mongodb://127.0.0.1:27017/escuela')
.then(console.log('conexion a la base de datos exitosa'),
(err) => console.log('error al conectar a la base de datos: ' + err)
);

//3. definimos el puerto en el que se ejecutara rl servidor
const PORT = 3000; //3000 o el 8000

//4. respondemos a una peticion en el que se ejecutara el servidor


//5. dwfinimos el puerto en el que se ejecutara el servidor
const port = 3000; //3000 o el 8000

//6. configuramos el motor de plantillas de hbs 
app.set('view engine', 'hbs');
//ruta de las vistas
app.set('views', path.join(__dirname, 'views'))
//registramos los partials 
hbs.registerPartials(path.join(__dirname,'views/parials')
)
//7. archivos estaticos o css de estilo 
app.use(express.static(path.join(__dirname, 'public')));

//6. respondemos a una peticion GET a la raiz del servidor
app.get('/', (req, res)=>{
    res.render('home')
});

//7. ejecutamos el servidor en el puerto definido
app.listen(PORT, () =>{
    console.log(`Estoy vivo en el puerto: http://localhost:${PORT}`);
    });

