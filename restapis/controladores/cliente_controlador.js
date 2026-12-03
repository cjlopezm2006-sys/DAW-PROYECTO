const Clientes = require("../models/Clientes.js")
const multer = require("multer")
const shortid = require("shortid")

const configurationMulter = {
    storage: fileStorage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, __dirname + '../../uploads/')
        },
        filename: function (req, file, cb) {
            const extension = file.mimetype.split('/')[1]
            cb(null, `${shortid.generate()}.${extension}`)
        }
    }),
    fileFilter(req, file, cb) {
        if (file.mimetype == "image/jpeg" || file.mimetype == "image/png") {
            cb(null, true)
        } else {
            cb(new Error('Formato no válido'))
        }
    }
}

const upload = multer(configurationMulter).single('imagen')

//sube un archivo
exports.subirArchivo = (req, res, next) => {
    upload(req, res, function (error) {
        if (error) {
            res.json({ mensaje: error })
        }
        return next()
    })
}

exports.mostrar_clientes = async (req, res, next) => {
    try {
        const clientes = await Clientes.find({})
        res.json(clientes)

    } catch (error) {
        console.log("error", error)
        next()
    }
}

exports.nuevo_cliente = async (req, res, next) => {
    const nuevocliente = new Clientes(req.body)
    try {
        if (req.file.filename){
            nuevocliente.imagen = req.file.filename
        }
        await nuevocliente.save()
        res.json("Cliente agregado exitosamente :D")


    } catch (error) {
        console.log("error", error)
        next()
    }

}
