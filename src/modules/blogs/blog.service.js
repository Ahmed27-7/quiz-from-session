const connection = require("../../database/connection");

const addBlog = (req, res) => {
  let { title, content, userId } = req.body;
  connection.query(
    `INSERT INTO blogs (title , content , userId)VALUES('${title}','${content}','${userId}')`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "blog added successfully" });
        } else {
          res.json({ message: "blog not found" });
        }
      }
    }
  );
};

const getAllBlogs = (req, res) => {
  connection.query(
    `SELECT * FROM blogs b INNER JOIN users u ON b.userId = u.id`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        res.json({ message: "user profile fetched successfully", result });
      }
    }
  );
};

const getUserBlog = (req, res) => {
  let { userId } = req.params;
  connection.query(
    `SELECT * FROM blogs WHERE userId = ${userId}`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        res.json({ message: "user blog profile fetched successfully", result });
      }
    }
  );
};

const updateBlog = (req, res) => {
  let { blogId } = req.params;
  let { title, content } = req.body;
  connection.query(
    `UPDATE blogs SET title = '${title}' , content = '${content}' WHERE id = '${blogId}'`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "blog update successfully" });
        } else {
          res.json({ message: "blog updated failed" });
        }
      }
    }
  );
};

const deleteBlog = (req, res) => {
  let { blogId } = req.params;
  connection.query(
    `DELETE FROM blogs WHERE id = '${blogId}'`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "blog delete successfully" });
        } else {
          res.json({ message: "blog deletion failed" });
        }
      }
    }
  );
};

module.exports = { addBlog, getAllBlogs, getUserBlog, updateBlog, deleteBlog };
