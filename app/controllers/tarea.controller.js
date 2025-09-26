const db = require('../models')
const Tarea = db.tareas
const Op = db.Sequelize.Op

exports.create = (req, res) => {
    if (!req.body.titulo) {
        res.status(400).send({
            message: 'El contenido no puede estar vacio!',
        })
        return
    }

    const tarea = {
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        estado: req.body.estado ? req.body.estado : 'pendiente',
        responsable: req.body.responsable,
        fecha_inicio: req.body.fecha_inicio,
        fecha_fin: req.body.fecha_fin,
        fecha_limite: req.body.fecha_limite,
    }

    Tarea.create(tarea)
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al crear la tarea.',
            })
        })
}

exports.findAll = (req, res) => {
    const titulo = req.query.titulo
    var condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null

    Estudiante.findAll({ where: condition })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al recuperar las tareas.',
            })
        })
}

exports.findOne = (req, res) => {
    const id = req.params.id

    Tarea.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data)
            } else {
                res.status(404).send({
                    message: `No se puede encontrar la tarea con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al recuperar la tarea con id=' + id,
            })
        })
}

exports.update = (req, res) => {
    const id = req.params.id

    Tarea.update(req.body, {
        where: { id: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'La tarea fue actualizada correctamente.',
                })
            } else {
                res.send({
                    message: `No se puede actualizar la tarea con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'Error al actualizar la tarea con id=' + id,
            })
        })
}

exports.delete = (req, res) => {
    const id = req.params.id

    Tarea.destroy({
        where: { id: id },
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: 'La tarea fue eliminada correctamente.',
                })
            } else {
                res.send({
                    message: `No se puede eliminar la tarea con id=${id}.`,
                })
            }
        })
        .catch(err => {
            res.status(500).send({
                message: 'No se pudo eliminar la tarea con id=' + id,
            })
        })
}

exports.deleteAll = (req, res) => {
    Tarea.destroy({
        where: {},
        truncate: false,
    })
        .then(nums => {
            res.send({ message: `${nums} Tareas fueron eliminadas correctamente` })
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al eliminar las tareas.',
            })
        })
}

exports.findAllStatus = (req, res) => {
    Tarea.findAll({ where: { estado: 'completada' } })
        .then(data => {
            res.send(data)
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || 'Ocurrio un error al recuperar las tareas.',
            })
        })
}
