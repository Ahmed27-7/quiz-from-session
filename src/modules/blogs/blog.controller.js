const express = require("express");
const router = express.Router();
const {
  addBlog,
  getAllBlogs,
  getUserBlog,
  updateBlog,
  deleteBlog,
} = require("./blog.service");

router.post("/add-blog", addBlog);
router.get("/get-all-blogs", getAllBlogs);
router.get("/get-user-blog/:userId", getUserBlog);
router.patch("/update-blog/:blogId", updateBlog);
router.delete("/delete-blog/:blogId", deleteBlog);

module.exports = router;
