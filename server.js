const express = require('express')
const app = express()
const mysql = require('mysql2')
const bcrypt = require('bcrypt')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'finance',
    password: '@Vo1le2n3#'
})
db.connect((err) => {
    if (err) {
        console.error('retry cant connect to the database:', err)
        process.exit(1)
    }
    console.log('connected to the database')
});
app.use(express.urlencoded({ extended: true }))
app.use(express.static(__dirname))

app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/register.html')
});
app.post('/register', (req, res) => {
    try {
        const { fname, lname, gender, email, username, password, confirm_password } = req.body
        const sql = 'INSERT INTO users (fname, lname, gender,email,username,password) VALUES (?,?,?,?,?,?)'
        if (fname && lname && gender && email && username && password && confirm_password) {
            if (password === confirm_password) {
                db.query(sql, [fname, lname, gender, email, username, password], (err, result) => {
                    if (err) {
                        console.log('Error occurred while inserting user:', err)
                        console.error('Error occurred while inserting user:', err)
                        res.status(500).send('Internal Server Error')
                    }
                    else {
                        console.log('User registered successfully')
                        res.sendFile(__dirname + '/login_page.html')
                    }
                });
            }
            else {
                return res.status(400).send('Password and confirm password do not match');
            }
        }
        else {
            return res.status(400).send('Please fill all the fields');
        }
    } catch (err) {
        console.error('Error occurred while processing registration:', err)
        res.status(500).send('Internal Server Error')
    }
});
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/login_page.html')
});
app.post('/login', (req, res) => {
    try {
        const { username, password } = req.body
        const sql = 'SELECT username FROM users WHERE username = ? AND password = ?'

        if (!username || !password) {
            return res.status(400).send('Please fill all the fields')
        }

        db.query(sql, [username, password], (err, rows) => {
            if (err) {
                console.error('Error occurred while querying login:', err)
                return res.status(500).send('Internal Server Error')
            }

            if (rows.length > 0) {
                console.log('login successfully')
                res.sendFile(__dirname + '/dashboard.html')
            } else {
                console.log('login failed')
                res.status(401).send('username or password is incorrect')
            }
        })
    } catch (err) {
        console.error('Error occurred while processing login:', err)
        res.status(500).send('Internal Server Error')
    }
});
app.get('/addingexpense', (req, res));
app.post('/addingexpense', (req, res) => {
    try {
        const { DoS, category, amount } = req.body
        const sql = 'INSERT INTO expentiture values(?,?,?)'
        if (!DOS || !catergory || !amount) {
            return res.status(400).send('please fill all the field')
        }
    }
})
app.listen(3300, () => {
    console.log('server is running on port 3300')
})
