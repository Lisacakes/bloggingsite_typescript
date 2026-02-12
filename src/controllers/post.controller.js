
const mockData = {
    posts: [
        {
            id: '1',
            title: 'Eating causes diarrhea',
            content: 'SEDRFTGYUHKJKIDFHGTJVYHKBUJNKRTVYU',
            author: 'Lisa',
            authorId: '1',// change authorId to userId for better nomeclature and clarity.
            comments: ['1', '2'],
            likes:[],
            createdAt: '2024-06-01T10:00:00Z',
            updatedAt: '2024-06-01T10:00:00Z',
            genre: 'Health',
            published: true,
            publishedDate: '2024-06-02',


        },
        {
            id: '2',
            title: 'Dance People',
            content: 'SEDRFTGYUHKJKIDFHGTJVYHKBUJNKRTVYU',
            author: 'Labubu',
            authorId: '3',
            comments:['3'],
            likes:[],
            createdAt: '2024-06-01T10:00:00Z',
            updatedAt: '2024-06-01T10:00:00Z',
            genre: 'Lifestyle',
            published: false,
            publishedDate: '2024-06-02',



        },

        
    ],

    notes: [
        {
            id: '1',
            content: 'SEDRFTGYUHKJKIDFHGTJVYHKBUJNKRTVYU',
            author: 'Lisa',
            authorId: '1',
            likes:[],
            createdAt: '2024-06-01T10:00:00Z',
            updatedAt: '2024-06-01T10:00:00Z',
            published: true,
            publishedDate: '2024-06-02',
        },

        {
            id: '2',
            content: 'SEDRFTGYUHKJKIDFHGTJVYHKBUJNKRTVYU',
            author: 'Labubu',
            authorId: '3',
            likes:[],
            createdAt: '2024-06-01T10:00:00Z',
            updatedAt: '2024-06-01T10:00:00Z',
            published: false,
            publishedDate: '2024-06-02',
        },
        {
            id: '3',
            content: 'SEDRFTGYUHKJKIDFHGTJVYHKBUJNKRTVYU',
            author: 'James',
            authorId: '2',
            likes:[],
            createdAt: '2024-06-01T10:00:00Z',
            updatedAt: '2024-06-01T10:00:00Z',
            published: true,
            publishedDate: '2024-06-02',
        },
    ],


    users: [
        {
            id: '1',
            displayName: 'Lisa',
            username: 'LisatheGreat',
            email: 'lisacakes@gmail.com',
            password: 'password123',
            createdAt: '2023-08-15T11:00:00Z',
            updatedAt: '2023-08-15T11:00:00Z',
            posts: ['1'],
            notes: ['1'],
            bookmarks: [],
            commentsRecieved: ['1', '2'],
            commentsMade: ['2'],

        },

        {
            id: '2',
            displayName: 'James',
            username: "JamesBondinHumanForm",
            email: 'james123@gmail.com',
            password: 'password1453',
            createdAt: '2023-08-15T11:00:00Z',
            updatedAt: '2023-08-15T11:00:00Z',
            posts: [],
            notes: ['3'],
            bookmarks: [],
            commentsRecieved: [],
            commentsMade: ['1'],

        },
        
        {
            id: '3',
            displayName: 'Labubu',
            username: 'ConsumerismBaddie',
            email: 'labubu@gmail.com',
            password: 'password123',
            createdAt: '2023-08-15T11:00:00Z',
            updatedAt: '2023-08-15T11:00:00Z',
            posts: ['2'],
            notes: ['2'],
            bookmarks: [],
            commentsRecieved: ['3'],
            commentsMade: ['3'],

        },

    ],

    comments: [ // also called a schema
        { 
            id: '1',
            author: 'James',
            postId: '1',
            authorId: '2',
            recipientId: '1',//not necessary
            content: 'Great Post!',
            parentCommentId: null,
            createdAt: '2024-06-03T10:00:00Z',
            updatedAt: '2024-06-03T10:00:00Z',
            //create a reply field which is set by default to false, and when you reply, it is set to true.
            //then create a reply function, that updates reply to true, so thatit is set as a reply.
            published: true,
            publishedDate: '2024-06-03T10:00:00Z',
        },

        { 
            id: '2',
            author: 'Lisa',
            postId: '1',
            authorId: '1',
            recipientId: '1',
            content: 'Thanks James!',
            parentCommentId: '1',
            createdAt: '2024-06-03T11:00:00Z',
            updatedAt: '2024-06-03T11:00:00Z',
            published: true,
            publishedDate: '2024-06-03T11:00:00Z',

        },

        { 
            id: '3',
            author: 'Labubu',
            postId: '2',
            authorId: '3',
            recipientId: '3',
            content: 'WOW! I am amazing!',
            parentCommentId: null,
            createdAt: '2024-06-03T11:00:00Z',
            updatedAt: '2024-06-03T11:00:00Z',
            published: true,
            publishedDate: '2024-06-03T11:00:00Z',

        }





    ]

    


};

 const createPosts = async(req, res) => {
    try {
        const { title, content, author, genre, published = false, publishedDate = null } = req.body;
        //find user
        const user = mockData.users.find(user => user.username === author);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }
        const newPost = {
            id: (mockData.posts.length + 1).toString(),
            title,
            content,
            author: user.username,
            authorId: user.id,
            published,
            publishedDate,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            genre,

        };
        mockData.posts.push(newPost);//save posts

        user.posts.push(newPost.id);//adds post id to user

        res.status(201).json(newPost);

    } catch (error) {
        res.status(500).json({error: "Failed to create post"});
    }

 }  

 const publishPosts = async(req, res) =>{
    try{
        const postId = req.params.id;
        const post = mockData.posts.find(post => post.id === postId);
        if(!post){
            return res.status(404).json({error: "Post not found"});
        }

        post.publishedDate = new Date().toISOString();
        post.published = true;
        res.status(200).json(post);

    }catch(error){
        res.status(500).json({error: "Failed to publish post"});
    }

 }

 const editPosts = async(req, res) => {
    try {
        const postId = req.params.id;
        const { title, content, genre, } = req.body;
        const post = mockData.posts.find(post => post.id === postId);
        if(!post){
            return res.status(404).json({error: "Post not found"});
        }
        if (title) post.title = title;
        if (content) post.content = content;
        // if (author) post.author = author;
        // if (createdAt) post.createdAt = createdAt;
        if (genre) post.genre = genre;
        // if (publishedDate) post.publishedDate = publishedDate;
        post.updatedAt = new Date().toISOString();

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({error: "Failed to edit post"});
    }

 }
    
 const deletePosts = (req, res) => {
    try {
       const postId = req.params.id;
       const postIndex = mockData.posts.findIndex(post => post.id === postId);
       
       if(postIndex === -1){
         return res.status(404).json({error: "Post not found"})
       }
       const deletedPost =mockData.posts.splice(postIndex, 1);
       res.status(200).json({
        message: "Post has successfully been deleted",
        deletedPost: deletedPost[0],
       });

    }catch(error){
        res.status(500).json({error: "Failed to delete book"});
    }
}

const getPostById = async(req, res) => {
    try{
        const postId = req.params.id;
        const post = mockData.posts.find(post => post.id === postId);
        
        if(!post){
          return res.status(404).json({error: "Post not found"});
        }
        res.status(200).json(post);
    } catch(error){
        res.status(500).json({error: "Failed to get post"});
    }

}

const getPostByAuthor = async(req, res) => {
    try{
        const postAuthor = req.params.author;
        const post = mockData.posts.filter(post => post.author == postAuthor);
        if(post.length === 0){
            return res.status(404).json({error: "Post not found"});
        }
        res.status(200).json(post);
    } catch(error){
        res.status(500).json({error: "Failed to get post"});
    }

}

const getPostByTitle = async(req, res) => {
    try{
        const postTitle = req.params.title;
        const post = mockData.posts.filter(post => post.title == postTitle);
        if(post.length === 0){
            return res.status(404).json({error: "Post not found"});
        }
        res.status(200).json(post);
    } catch(error){
        res.status(500).json({error: "Failed to get post"});
    }

}

const getPostsByKeyword = (req, res) => {
  try {
    const { keyword } = req.query; // ?keyword=health

    if (!keyword) {
      return res.status(400).json({ error: "Keyword is required" });
    }

    const results = mockData.posts.filter(post =>
      post.title.toLowerCase().includes(keyword.toLowerCase()) ||
      post.content.toLowerCase().includes(keyword.toLowerCase())
    );

    if (results.length === 0) {
      return res.status(404).json({ message: "No posts found" });
    }

    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: "Failed to search posts" });
  }
}

 const getAllPosts = async(req, res) => {
    try {
        res.status(200).json(mockData.posts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch posts' });
    }

 }

 const getPostsByUser = async(req, res) => { // review this
    try{
        const username = req.params.username;

        const user = mockData.users.find(user => user.username === username);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }

        const userPosts = mockData.posts.filter(post => post.authorId === user.id)
        res.status(200).json({
            user: {username: user.username, id: user.id},
            posts: userPosts,

        });
    } catch(error){
        res.status(500).json({error: "Failed to get user posts"});

    }

 } 



 

 //include get post by ID
 //defer to using ID than username
 //tokens are given during login sop it's easier to use ID

//USER CONTROLLERS
 const createNewUser = (req, res) => {
    try {
        const { displayName,username, email, password, bio} = req.body;
         if (!username || !email || !password) {
           return res.status(400).json({ error: "Missing required fields" });
        }

        const existingUser = mockData.users.find(u => u.email === email);
        if (existingUser) {
          return res.status(409).json({ error: "Email already exists" });
        }

        const existingName = mockData.users.find(u => u.username === username);
        if (existingName) {
          return res.status(409).json({ error: "Username already exists" });
        }


        const newUser = {
            id: (mockData.users.length + 1).toString(),
            displayName,
            username,
            email,
            password,
            bio,
            createdAt: new Date().toISOString(),
            
        };

        mockData.users.push(newUser);
        res.status(201).json({message: "User created successfully", user: newUser});
        // if(username) newUser.username = username;
        // if(email) newUser.email = email;
    } catch (error) {
        res.status(500).json({error: "Failed to create user"});
    }

 }
  
const editUsers = async(req, res) => {
    try {
        const userId = req.params.id;
        const { displayName, username, email, password, bio } = req.body;
        const user = mockData.users.find(user => user.id === userId);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }

        
        if (email) {
          const existingEmail = mockData.users.find(u => u.email === email);
            if (existingEmail) {
                return res.status(409).json({ error: "Email already exists" });
            }
          
        }

        
        if (username) {
            const existingName = mockData.users.find(u => u.username === username);
            if (existingName) {
                return res.status(409).json({ error: "Username already exists" });
            }
        }

        if (displayName) user.displayName = displayName;
        if (username) user.username = username;
        if (email) user.email = email;
        if (password) user.password = password;
        if (bio) user.bio = bio;
        user.updatedAt = new Date().toISOString();

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({error: "Failed to edit user"});
    }

 } 

const deleteUsers = (req, res) => {
     try {
        const userId = req.params.id;
        const userIndex = mockData.users.findIndex(user => user.id === userId);

        if(userIndex === -1){
          return res.status(404).json({error: "User not found"})
        }
        const deletedUser =mockData.users.splice(userIndex, 1);
        
        res.status(200).json({
        message: "User has successfully been deleted",
        });
    } catch(error){
        res.status(500).json({error: "Failed to delete user"});
    }
  }

const getAllUsers = async(req, res) => {
    try {
        res.status(200).json(mockData.users);
    } catch (error) {
        res.status(501).json({ error: 'Failed to fetch users' });
    }

 }

 const getUserById = async(req, res) => {
    try{
        const userId = req.params.id;
        const user = mockData.users.find(user => user.id === userId);
        
        if(!user){
          return res.status(404).json({error: "User not found"});
        }
        res.status(200).json(user);
    } catch(error){
        res.status(500).json({error: "Failed to get user"});
    }

}

const getUserByUsername = async(req, res) => {
    try{
        const userUsername = req.params.username;
        const user = mockData.users.find(user => user.username == userUsername);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }
        res.status(200).json(user);
    } catch(error){
        res.status(500).json({error: "Failed to get user"});
    }

}


//you should create a publish post, and publish note function separetely from the create fnctions, so that they work sperately,
// and you can create a post, and keep it in drafts without publishing it immediately



//NOTE CONTROLLERS

const createNotes = async(req, res) => {
      try {
        const { content, author, published = false, publishedDate = null } = req.body;
        //find user
        const user = mockData.users.find(user => user.username === author);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }
        const newNotes = {
            id: (mockData.notes.length + 1).toString(),
            content,
            author: user.username,
            authorId: user.id,
            published,
            publishedDate,
            createdAt: new Date().toISOString(), // co
            updatedAt: new Date().toISOString(),

        };
        mockData.notes.push(newNotes);//save notes

        user.notes.push(newNotes.id);//adds note id to user

        res.status(201).json(newNotes);
    } catch (error) {
        res.status(500).json({error: "Failed to create post"});
    }

}

const publishNotes = async(req, res) =>{
    try{
        const noteId = req.params.id;
        const note = mockData.notes.find(note => note.id === noteId);
        if(!note){
            return res.status(404).json({error: "Note not found"});
        }

        note.publishedDate = new Date().toISOString();
        note.published = true;
        res.status(200).json(note);

    }catch(error){
        res.status(500).json({error: "Failed to publish note"});
    }

 }

 const deleteNotes = async(req, res) => {
    try {
    const noteId = req.params.id;
    const noteIndex = mockData.notes.findIndex(note => note.id === noteId);

    if(noteIndex === -1){
        return res.status(404).json({error: "Note not found"});
    }
    const deletedNote =mockData.notes.splice(noteIndex, 1);

    res.status(200).json({
        message: "Note has successfully been deleted",
        deletedNote: deletedNote[0],
    });
    }catch(error){
        res.status(500).json({error: "Failed to delete note"});
    }


 }

const editNotes = async(req, res) => {

    try {
        const noteId = req.params.id;
        const { content, createdAt, publishedDate} = req.body;
        const notes = mockData.notes.find(note => note.id === noteId);
        if(!notes){
            return res.status(404).json({error: "Note not found"});
        }
        if (content) notes.content = content;
        if (createdAt) notes.createdAt = createdAt;
        if (publishedDate) notes.publishedDate = publishedDate;
        notes.updatedAt = new Date().toISOString();

        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({error: "Failed to edit note"});
    }

}

const getAllNotes = async(req, res) => {
    try {
        console.log("hey");
        res.status(200).json(mockData.notes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch notes' });
    }

}

const getNoteById = async(req, res) => {
    try{
        const noteId = req.params.id;
        const notes = mockData.notes.find(note => note.id == noteId);

        if(!notes){
            return res.status(404).json({error: "Note was not found"});
        }
        res.status(200).json(notes);
    } catch(error){
        res.status(500).json({error: "Failed to get note"});
    }
}

const getNotesByKeyword = (req, res) => {
  try {
    const { keyword } = req.query; // ?keyword=health

    if (!keyword) {
      return res.status(400).json({ error: "Keyword is required" });
    }

    const result = mockData.notes.filter(note =>
      note.author.toLowerCase().includes(keyword.toLowerCase()) ||
      note.content.toLowerCase().includes(keyword.toLowerCase())
    );

    if (result.length === 0) {
      return res.status(404).json({ message: "No posts found" });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Failed to search posts" });
  }
}

const getNotesByAuthor = async(req, res) => {
    try{
        const noteAuthor = req.params.author;
        const notes = mockData.notes.filter(note => note.author == noteAuthor);
        if(notes.length === 0){
          return res.status(404).json({error: "Note not found"});
        }

        res.status(200).json(notes);
    } catch(error){
        res.status(500).json({error: "Failed to get note"});
    }

}


///COMMENT CONTROLLERS
const createComments = async(req, res) => {
      try {
        const { author, content, postId, parentCommentId = null, published = false, publishedDate = null } = req.body;
        //find user
        const user = mockData.users.find(user => user.username === author);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }
        const newComment = {
            id: (mockData.comments.length + 1).toString(),
            content,
            author: user.username,
            authorId: user.id,
            postId,
            recipientId: mockData.posts.find(post => post.id === postId)?.authorId || null,
            createdAt: new Date().toISOString(), 
            updatedAt: new Date().toISOString(),
            parentCommentId,
            published,
            publishedDate,

        };
        mockData.comments.push(newComment);//save comments

        user.commentsMade.push(newComment.id);//adds comment id to user

        res.status(201).json(newComment);
    } catch (error) {
        res.status(500).json({error: "Failed to create comment"});
    }

}

const publishComments = async(req, res) =>{
    try{
        const commentId = req.params.commentId;
        const comment = mockData.comments.find(comment => comment.id === commentId);
        if(!comment){
            return res.status(404).json({error: "Comment not found"});
        }

        comment.publishedDate = new Date().toISOString();
        comment.published = true;
        res.status(200).json(comment);

    }catch(error){
        res.status(500).json({error: "Failed to publish comment"});
    }

 }

const editComments = async(req, res) => {
    try {
        const commentId = req.params.commentId;
        const {content} = req.body;
        const comment = mockData.comments.find(comment => comment.id === commentId);
        if(!comment){
            return res.status(404).json({error: "Comment not found"});
        }
        if (content) comment.content = content;
        comment.updatedAt = new Date().toISOString();
        res.status(200).json(comment);
    } catch (error) {
        res.status(500).json({error: "Failed to edit comment"});
    }
 }  

const deleteComments = async(req, res) => {
    try {
    const commentId = req.params.commentId;
    const commentIndex = mockData.comments.findIndex(comment => comment.id === commentId);

    if(commentIndex === -1){
        return res.status(404).json({error: "Comment not found"});
    }
    const deletedComment =mockData.comments.splice(commentIndex, 1);

    res.status(200).json({
        message: "Comment has successfully been deleted",
        deletedComment: deletedComment[0],
    });
    }catch(error){
        res.status(500).json({error: "Failed to delete comment"});
    }


}

const getAllComments = async(req, res) => {
    try {
        res.status(200).json(mockData.comments);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch comments' });
    }

}

const getCommentsByCommentId = async(req, res) => {
    try{
        const commentId = req.params.commentId;
        const comments = mockData.comments.find(comment => comment.id == commentId);

        if(!comments){
            return res.status(404).json({error: "Comment was not found"});
        }
        res.status(200).json(comments);
    } catch(error){
        res.status(500).json({error: "Failed to get comment"});
    }

}


 const getCommentsUnderPostbyPostId = async(req, res) => {
    try{
        const postId = req.params.postId;
        const comments = mockData.comments.filter(comment => comment.postId == postId);

        if(comments.length === 0){
            return res.status(404).json({error: "Comments not found"});
        }
        res.status(200).json(comments);
    }catch(error){
        res.status(500).json({error: "Failed to get comments"});

    }
 }



const getAllCommentsMadeByUser = async(req, res) => {
    try{
        const userId = req.params.userId;
        const comments = mockData.comments.filter(comment => comment.authorId === userId);
        if(comments.length === 0){
            return res.status(404).json({error: "No comments found by user"});
        }
        res.status(200).json(comments);

    }catch(error){
        res.status(500).json({error: "Failed to get comments"});
    }


}

const getAllCommentsRecievedByUser = async(req, res) => {
    try{
        const userId = req.params.userId;
        const user = mockData.users.find(user => user.id === userId);
        if(!user){
            return res.status(404).json({error: "User not found"});
        }
        const comments = mockData.comments.filter(comment => comment.recipientId === userId);

        if(comments.length === 0){
            return res.status(404).json({error: "No comments received by user"});
        }
        res.status(200).json(comments);

    }catch(error){
        res.status(500).json({error: "Failed to get comments received by user"});
    }


}

const getAllParentComments = async(req, res) =>{
    try{
        const parentComments = mockData.comments.filter(comment => comment.parentCommentId === null);
        res.status(200).json(parentComments);

    }catch(error){
        res.status(500).json({error: "Failed to get parent comments"});
    }
}

const getAllParentCommentsByPostId = async(req, res) =>{
    try{
        const postId = req.params.postId;
        const parentComments = mockData.comments.filter(comment => comment.postId === postId && comment.parentCommentId === null);
        if(parentComments.length === 0){
            return res.status(404).json({error: "No parent comments found for this post"});
        }
        res.status(200).json(parentComments);
    }catch(error){
        res.status(500).json({error: "Failed to get parent comments by post ID"});
    }
}


const getCommentsByParentId = async(req, res) =>{
    try{
        const parentCommentId = req.params.parentCommentId;
        const parentComments = mockData.comments.filter(comment => comment.parentCommentId === parentCommentId);
        if(parentComments.length === 0){
            return res.status(404).json({error: "No replies found for this comment"});
        }
        res.status(200).json(parentComments);

    }catch(error){
        res.status(500).json({error: "Failed to get parent comments"});
    }
}


//  const getUserByGenre = async(req, res) => {}






 module.exports = {
    //Posts
    createPosts,
    publishPosts,
    getAllPosts,
    editPosts,
    deletePosts,
    getPostById,
    getPostByAuthor,
    getPostsByUser,
    getPostByTitle,
    getPostsByKeyword,

    //Users
    createNewUser,
    getAllUsers,
    deleteUsers,
    editUsers,  
    getUserByUsername,
    getUserById,

    //Notes
    createNotes,
    publishNotes,
    deleteNotes,
    editNotes,
    getAllNotes,
    getNoteById,
    getNotesByKeyword,
    getNotesByAuthor,

    //Comments
    createComments,
    publishComments,
    editComments,
    deleteComments,
    getAllComments,
    getCommentsByCommentId,
    getCommentsUnderPostbyPostId,
    getAllCommentsMadeByUser,
    getAllCommentsRecievedByUser,
    getAllParentComments,
    getAllParentCommentsByPostId,
    getCommentsByParentId,
};