// 1. IMPORTACIONES
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PORT } = require("./config"); // Asegúrate de tener este archivo config.js
const sequelize = require('./db'); // <-- AÑADIDO: Tu conexión a la DB

// Importa todos tus modelos
const User = require('./models/User');
const News = require('./models/News');
const Category = require('./models/Category');
const Profile = require('./models/Profile');
const State = require('./models/State');

const app = express();

// 2. MIDDLEWARE
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// 3. DEFINICIÓN DE RELACIONES (¡No olvides esto!)
User.belongsTo(Profile, { foreignKey: 'profileId' });
Profile.hasMany(User, { foreignKey: 'profileId' });
User.belongsTo(State, { foreignKey: 'stateId' });
State.hasMany(User, { foreignKey: 'stateId' });
News.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(News, { foreignKey: 'userId' });
News.belongsTo(Category, { foreignKey: 'categoryId' });
Category.hasMany(News, { foreignKey: 'categoryId' });
News.belongsTo(State, { foreignKey: 'stateId' });

/// app.js - Nombres corregidos ✅
const profile_routes = require('./routes/profiles'); // o './routes/profiles.js'
const state_routes = require('./routes/states');
const category_routes = require('./routes/categories');
const new_routes = require('./routes/news');
const user_routes = require('./routes/users');
const auth_routes = require('./routes/auth');

// Usar las rutas con el prefijo /api
app.use('/api/profiles', profile_routes);
app.use('/api/states', state_routes);
app.use('/api/categories', category_routes);
app.use('/api/news', new_routes);
app.use('/api/users', user_routes);
app.use('/api/auth', auth_routes);


// 5. INICIAR EL SERVIDOR
app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);

    // Sincroniza los modelos con la base de datos
    sequelize.sync({ force: false }).then(() => {
        console.log('Tablas sincronizadas');
    }).catch(error => {
        console.error('Error al sincronizar las tablas:', error);
    });
});

module.exports = app;