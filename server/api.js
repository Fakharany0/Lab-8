import express from "express";

const isText = (value) => typeof value === "string" && value.trim().length > 0;

export function createApi() {
  const api = express();
  const posts = [{ id: 1, name: "First post", content: "Hello!" }];
  let comments = [];
  let nextPostId = 2;
  let nextCommentId = 1;

  api.use(express.json());

  api.param("postId", (req, res, next, postId) => {
    req.post = posts.find((post) => String(post.id) === postId);
    if (!req.post) return res.status(404).json({ error: "Post not found" });
    next();
  });

  api.param("commentId", (req, res, next, commentId) => {
    req.comment = comments.find(
      (comment) => comment.postId === req.post.id && String(comment.id) === commentId,
    );
    if (!req.comment) return res.status(404).json({ error: "Comment not found" });
    next();
  });

  api.get("/posts", (req, res) => {
    res.json(posts);
  });

  api.post("/posts", (req, res) => {
    const { name, content } = req.body ?? {};
    if (!isText(name) || !isText(content)) {
      return res.status(400).json({ error: "Name and content are required" });
    }

    const post = { id: nextPostId++, name, content };
    posts.push(post);
    res.status(201).json(post);
  });

  api.get("/posts/:postId", (req, res) => {
    res.json(req.post);
  });

  api.put("/posts/:postId", (req, res) => {
    const { name, content } = req.body ?? {};
    if (!isText(name) || !isText(content)) {
      return res.status(400).json({ error: "Name and content are required" });
    }

    Object.assign(req.post, { name, content });
    res.json(req.post);
  });

  api.delete("/posts/:postId", (req, res) => {
    posts.splice(posts.indexOf(req.post), 1);
    comments = comments.filter((comment) => comment.postId !== req.post.id);
    res.status(204).end();
  });

  api.get("/posts/:postId/comments", (req, res) => {
    res.json(comments.filter((comment) => comment.postId === req.post.id));
  });

  api.post("/posts/:postId/comments", (req, res) => {
    const { comment } = req.body ?? {};
    if (!isText(comment)) {
      return res.status(400).json({ error: "Comment is required" });
    }

    const newComment = { id: nextCommentId++, postId: req.post.id, comment };
    comments.push(newComment);
    res.status(201).json(newComment);
  });

  api.get("/posts/:postId/comments/:commentId", (req, res) => {
    res.json(req.comment);
  });

  api.put("/posts/:postId/comments/:commentId", (req, res) => {
    const { comment } = req.body ?? {};
    if (!isText(comment)) {
      return res.status(400).json({ error: "Comment is required" });
    }

    req.comment.comment = comment;
    res.json(req.comment);
  });

  api.delete("/posts/:postId/comments/:commentId", (req, res) => {
    comments.splice(comments.indexOf(req.comment), 1);
    res.status(204).end();
  });

  api.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

  api.use((error, req, res, next) => {
    if (error.type === "entity.parse.failed") {
      return res.status(400).json({ error: "Invalid JSON" });
    }
    next(error);
  });

  return api;
}
