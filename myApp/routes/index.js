var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* GET Login */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'login'});
});

/* GET Contacto */
router.get('/contacto', function(req, res, next) {
  res.render('contacto', { title: 'contacto'});
});

module.exports = router;
