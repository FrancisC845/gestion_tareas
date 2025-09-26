const dbConfig = require('../config/db.config.js')

const Sequelize = require('sequelize')

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquiere: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle,

        ssl: {
            rejectUnauthorized: false,
        },
    },
})

const db = {}

db.Sequelize = Sequelize
db.sequelize = sequelize

db.tareas = require('./tarea.model.js')(sequelize, Sequelize)

module.exports = db
