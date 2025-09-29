

import { Router } from "express";
import { getPost, getOnePost, createPost, updatePost, delatePost, searchPost } from "../controller/post.controller.js";


const router = Router()

router.get("/", getPost)
router.get("/:id", getOnePost)
router.post("/", createPost)
router.put("/:id", updatePost)
router.delete("/:id", delatePost)
router.get("/:matn", searchPost)


export default router
