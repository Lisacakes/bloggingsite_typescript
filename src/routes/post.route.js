const {Router} = require('express');
const router = Router();
const postsController = require('../controllers/post.controller');


//POSTS
// Route to create a new post
router.post('/posts', postsController.createPosts);
//route to publish a post
router.post('/posts/publish/:id', postsController.publishPosts);
//route to get to all posts
router.get('/posts', postsController.getAllPosts);
//route to edit a post
router.patch('/posts/:id', postsController.editPosts);
//route to delete a post
router.delete('/posts/:id', postsController.deletePosts);
//route to fetch post by id
router.get('/posts/id/:id', postsController.getPostById);
//route to fetch post by author
router.get('/posts/author/:author', postsController.getPostByAuthor); 
//route to get post by title
router.get('/posts/title/:title', postsController.getPostByTitle);
//route to get posts by keyword
router.get('/posts/search', postsController.getPostsByKeyword);



//USERS
//route to create a new user
router.post('/users', postsController.createNewUser);
//route to fetch all users
router.get('/users', postsController.getAllUsers)
//route to fetch posts by username
router.get('/users/:username/posts', postsController.getPostsByUser);
//route to delete a user
router.delete('/users/:id', postsController.deleteUsers);
//route to edit a user
router.patch('/users/:id', postsController.editUsers);
//route to get user by username
router.get('/users/username/:username', postsController.getUserByUsername);
//route to get user by id
router.get('/users/id/:id', postsController.getUserById);


//NOTES
//route to create notes
router.post('/notes', postsController.createNotes);
//route to publish notes
router.post('/notes/publish/:id', postsController.publishNotes);
//route to get all notes
router.get('/notes', postsController.getAllNotes);
//router to get notes by keyword
router.get('/notes/search', postsController.getNotesByKeyword);
//route to edit a note
router.patch('/notes/:id', postsController.editNotes);
//route to delete a note
router.delete('/notes/:id', postsController.deleteNotes);
//route to get note by id
router.get('/notes/:id', postsController.getNoteById);
//router to get notes by author 
router.get('/notes/author/:author', postsController.getNotesByAuthor)

//routes for comments
//route to create comments
router.post('/comments', postsController.createComments);
//route to publish comments
router.post('/comments/publish/:id', postsController.publishComments);
//route to get all comments
router.get('/comments', postsController.getAllComments);
//route to edit a comment
router.patch('/comments/:id', postsController.editComments);
//route to delete a comment
router.delete('/comments/:id', postsController.deleteComments);
//route to get comment by comment id
router.get('/comments/:id', postsController.getCommentsByCommentId);
//route to get comments made under a post by a specific post by id
router.get('/comments/post/:postId', postsController.getCommentsUnderPostbyPostId);
//route to get all comments made by a user using user id
router.get('/comments/user/:userId/made', postsController.getAllCommentsMadeByUser);
//route to get comments received by a user using user id
router.get('/comments/user/:userId/received', postsController.getAllCommentsRecievedByUser);
//route to get all parent comments
router.get('/comments/parent', postsController.getAllParentComments);
//route to get all parent comments under a post by post id
router.get('/comments/post/:postId/parent', postsController.getAllParentCommentsByPostId);
//route to get all replies to a comment by parent comment id
router.get('/comments/parent/:parentCommentId/replies', postsController.getCommentsByParentId);


module.exports = router;