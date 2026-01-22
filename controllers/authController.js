const bcrypt = require("bcryptjs")
const { hashPassword, comparePassword } = require("../utils/hash")

const users = []

const register = async (req, res) => {
    const { username, password } = req.body
    if (users.find(user => user.username === username)) {
        return res.status(400).json({ message: "Usuario ya existe" })
    }

    const hashedPassword = await hashPassword(password)
    users.push({ username, password: hashedPassword })
    res.status(201).json({ message: "Usuario registrado satisfactoriamente" })
}

const login = async (req, res) => {
    const { username, password } = req.body
    const user = users.find(user => user.username === username)
    if (!user || !(await comparePassword(password, user.password))) {
        return res.status(401).json({ message: "Credenciales incorrectas" })
    }
    res.json({ message: "Login satisfactorio" })
}

module.exports = { register, login }