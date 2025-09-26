import fs from "node:fs/promises"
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
        title,
        content,
        cartegory: cartegory,
        tags: tags,

    }
    posts.push(newPost)
    res.status(201).json(newPost)
}

async function updatePost(req, res) {
    const post = posts.find((post) => post.id == req.params)
    if(!post){
        res.status(404).json({ message: "Post not found"})
    }
    const { title, content, cartegory, tags } = req.body
    if(!title || !content) {
        res.status(400).json({ message: "Title and content required"})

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
    res.status(204).send()
}

async function sreachPost(req, res) {
    const { matn } = req.query
    if(!matn) {
        res.json(posts)

    }
    const kichik = matn.toLowercase()
    const result = posts.filter((post)=>post.title.inludes(search) || post.content.inludes(search) || post.category.includes(search))
    if(!result) {
        res.status(404).json({ message: "Post not found"})
    }
}


export {getPost, getOnePost, createPost, updatePost, delatePost, sreachPost }