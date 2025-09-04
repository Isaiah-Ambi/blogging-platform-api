const express = require('express');
const app = express();
const mongoose = require('mongoose');
// const { Schema } = mongoose;

require('dotenv').config();


const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blogging_platform';

const blogPost = new mongoose.Schema({
    "title": String,
    "content": String,
    "category": String,
    "tags": [String],
    "createdAt": { type: Date, default: Date.now },
    "updatedAt": { type: Date, default: Date.now },
})

const BlogPost = mongoose.model('BlogPost', blogPost);

const db = async() => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
};

db();   

app.use(express.json());

app.post('/', async (req, res) => {
    try {
        const { title, content, category, tags } = req.body;
        const newPost = new BlogPost({ title, content, category, tags });
        const savedPost = await newPost.save();
        res.status(201).json(savedPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

app.get('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const post = await BlogPost.findById(id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

app.get('/', async (req, res) => {
    try {
        const posts = await BlogPost.find();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

app.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, category, tags } = req.body;
        const updatedPost = await BlogPost.findByIdAndUpdate(id, { title, content, category, tags }, { new: true });
        if (!updatedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json(updatedPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

app.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedPost = await BlogPost.findByIdAndDelete(id);
        if (!deletedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})


app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});