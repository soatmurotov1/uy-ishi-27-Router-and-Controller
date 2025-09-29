import fs from "node:fs"
import express from "express"

let posts = []

async function getPost(req, res) {
    res.status(200).json(posts)
}

async function getOnePost(req, res) {
    const id =req.params.id
    const post = posts.find((post) => post.id == id)
    if(!post) {
        res.status(404).json({ message: "Post not found"})

    }
    res.json(post)
}

async function createPost(req, res) {
    const { title, content, cartegory, tags } = req.body
    if(!title || !content) {
        res.status(400).json({ message: "title and content required"})

    }
    const newPost = {
        id: Date.now(),
        title,
        content,
        cartegory: cartegory,
        tags: tags,

    }
    posts.push(newPost)
    res.status(201).json(newPost)
}

async function updatePost(req, res) {
    const post = posts.find((post) => post.id == req.params.id)

    if(!post){
        res.status(404).json({ message: "Post not found"})
    }
    const { title, content, cartegory, tags } = req.body
    if(!title || !content) {
        res.status(400).json({ message: "title and content required"})

    }
    post.title = title
    post.content = content
    post.cartegory = cartegory 
    post.tags = tags


    res.json(post)
}

async function delatePost(req, res) {
    const id = posts.findIndex((post) => post.id == req.params.id)
    if(id == -1) {
        res.status(404).json({ message: "Post not found"})

    }
    
    posts.splice(id, 1)

    res.status(204).json({ message: "Post delated"})

    
}


async function searchPost(req, res) {
    const { matn } = req.query;
    let result = posts;

    if (matn) {
        result = posts.filter((post) => post.title.includes(matn) || post.content.includes(matn) || post.category.includes(matn) || post.tags.some(tag => tag.includes(matn)) || post.id.toString().includes(matn)
        );
    }

    return res.json(result);
}


export {getPost, getOnePost, createPost, updatePost, delatePost, searchPost }