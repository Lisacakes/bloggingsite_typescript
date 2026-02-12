const {Router} = require('express');
const postsRoutes = require('./post.route.js');
const router = Router();


//use the posts routes

router.use(postsRoutes);

module.exports = router;

