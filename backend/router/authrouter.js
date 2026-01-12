import express from "express";
import bcrypt from "bcrypt";
import db from "../db.js"
import jwt from "jsonwebtoken"


const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  try {
    const getuser = db.prepare(`SELECT * FROM users WHERE username = ?`)
    const user = getuser.get(username)

    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }

    const ismatch = bcrypt.compareSync(password, user.password);

    if (!ismatch) {
      return res.status(401).json({ message: "incorrect password" });
    }

    const token = jwt.sign({ id:user.id}, process.env.JWT_SECRET , {expiresIn : '24h'})

    res.status(200).json({ message: "login successful ✅" , token });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "server error" });
  }
});


router.post("/register",(req, res) => {
  const { username, password } = req.body;

  const hashedpassword = bcrypt.hashSync(password , 8)

  try{
    const Insertuser = db.prepare(
      `INSERT INTO users (username,password) VALUES(?,?)`
    )

    const result = Insertuser.run(username,hashedpassword)

    const token = jwt.sign({id : result.lastInsertRowid} , process.env.JWT_SECRET , {expiresIn : '24h'})

    res.status(200).json({ message: "Registration successful" , token });
  }
  catch(err){
    console.log(err.message);
    res.status(500).json({ message: "server error" });
  }
  
});



export default router;
