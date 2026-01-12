const express = require("express");
const app = express();
app.use(express.json());
const userRouter = require("./src/modules/user/user.controller.js");
const blogRouter = require("./src/modules/blogs/blog.controller.js");
app.use("/auth", userRouter);
app.use("/blogs", blogRouter);

app.listen(3005, () => {
  console.log("server is running on port 3005");
});
