//npm i express body-parser ejs mysql2 slashes@2.0.0 md5 cookie-parser
const port = 7827;
const express = require('express');
const app = express();
app.use(express.json());
//מפעיל שרת Express על פורט 7827 ומאפשר קבלת בקשות בפורמט JSON

const bodyParser = require('body-parser');
const path = require("path");
app.use(bodyParser.urlencoded({extended: false}));
//מאפשר קבלת נתונים מטפסים (POST HTML)

var cookieParser = require('cookie-parser');
app.use(cookieParser());
global.jwt = require('jsonwebtoken');
//מאפשר קריאה וכתיבה של קוקיות (למשל לזיהוי משתמשים עם JWT)


//let db_M = require('./database');
//global.db_pool = db_M.pool;
//מתחבר למודול database.js שלך — כאן יהיה הקוד שמתחבר ל־MySQL.

app.set("view engine", "ejs");
app.set('views', path.join(__dirname, "./views"));
//מגדיר שימוש במנוע התבניות EJS ונתיב לתיקיית התצוגות.

app.use(express.static(path.join(__dirname, 'public')));

const indexRouter = require('./Routers/index');
app.use('/', indexRouter);


app.get('/login', (req, res) => res.send('דף כניסת משתמש (זמני)'));
app.get('/admin/login', (req, res) => res.send('דף כניסת מנהל (זמני)'));

global.addSlashes    = require('slashes').addSlashes;
global.stripSlashes  = require('slashes').stripSlashes;
//מוסיף פונקציות לניקוי מחרוזות (שימושי למניעת תקלות ב־SQL).

global.was_logged = false;
//משתנה גלובלי שיכול לשמש לבדוק אם משתמש מחובר


app.listen(port, () => {
    console.log(`Now listening on port http://localhost:${port}`);
});
//מפעיל את השרת בפועל




