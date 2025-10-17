import {Router} from "express";
import * as Post from "../data/post.js"

const router = Router();

router.get("/", (req, res) => {
      const posts = Post.getPosts();
      res.json(posts);
});
router.get("/:id",(req,res) => {
      const post = Post.getPostById(req.params.id);
      res.json(post)
})
router.post("/", (req,res) => {
      const {userId, title, content} = req.body;
      if(!userId || !title || !content){
            res.status(404).json({message: "Hiba"})
      }
      const saved = Post.savePost(userId, title, content);
      const post = Post.getPostById(saved.lastInsertRowid);
      res.status(201).json(post);
})
router.put("/:id", (req,res)=>{
      const {userId, title, content } = req.body;
      const id = req.params.id;
      let post = Post.getPostById(id);
      if (!userId ||!title || !content) {
      return res.status(400).json({ message: "No data" });
      }
      if (!post) {
      return res.status(404).json({ message: "Post not found" });
      }
      Post.updatePost(id,userId,title,content)
      post = Post.getPostById(id)
      res.status(200).json(post)
})
router.delete("/:id",(req,res)=>{
      const id = req.params.id
      let post = Post.getPostById(id)
      if(!post){
            res.status(404).json({message: "Post not found"})
      }
      Post.deletePost(id);
      res.status(200).json({message: "Delete successful"})
})

export default router;
