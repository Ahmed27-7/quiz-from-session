const connection = require("../../database/connection");

const signup = (req, res) => {
  let { name, email, password } = req.body;
  connection.query(
    `INSERT INTO users (name , email , password)VALUES ('${name}' , '${email}' , '${password}')`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.affectedRows > 0) {
          res.json({ message: "user added successfully" });
        } else {
          res.json({ message: "user registration failed" });
        }
      }
    }
  );
};

const login = (req, res) => {
  let { email, password } = req.body;
  connection.query(
    `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server error" });
      } else {
        if (result.length > 0) {
          res.json({ message: "login successfully", result });
        } else {
          res.json({ message: "login failed" });
        }
      }
    }
  );
};

const getUserProfile = (req, res) => {
  let { id } = req.params;
  connection.query(
    `SELECT name ,email , id FROM users WHERE id =${id}`,
    (err, result) => {
      if (err) {
        console.log(err);
        res.json({ message: "internal server errror" });
      } else {
        if (result.length > 0) {
          res.json({ message: "user profile fetched successfully", result });
        } else {
          res.json({ message: "user not found" });
        }
      }
    }
  );
};

module.exports = { signup, login, getUserProfile };
