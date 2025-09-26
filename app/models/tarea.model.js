module.exports = (sequelize, Sequelize) => {
    const Tarea = sequelize.define('tarea', {
        titulo: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        descripcion: {
            type: Sequelize.STRING,
        },
        estado: {
            type: Sequelize.ENUM('pendiente', 'en progreso', 'completada'),
        },
        responsable: {
            type: Sequelize.STRING,
        },
        fecha_inicio: {
            type: Sequelize.DATE,
        },
        fecha_fin: {
            type: Sequelize.DATE,
        },
        fecha_limite: {
            type: Sequelize.DATE,
        },
    })
    return Tarea
}
