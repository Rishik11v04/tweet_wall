import express from "express" 
import {verifyToken} from "../middleware/authmiddleware.js"
import db from "../db.js"

const router = express.Router();

router.get('/',verifyToken,(req,res)=>{

    try{
        const getTweet = db.prepare(`
          SELECT 
            tweet.id,
            tweet.tweet,
            tweet.created_at,
            users.username,
            COUNT(tweet_likes.id) AS likes,
            MAX(CASE WHEN tweet_likes.user_id = ? THEN 1 ELSE 0 END) AS liked
          FROM tweet
          JOIN users ON tweet.user_id = users.id
          LEFT JOIN tweet_likes ON tweet.id = tweet_likes.tweet_id
          GROUP BY tweet.id
          ORDER BY tweet.created_at DESC`)
        const tweet = getTweet.all(req.user.id);
        res.status(200).json({message:"successful", tweet})
    }
    catch(err){
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
})

router.post("/tweets", verifyToken, (req, res) => {
  const { tweet } = req.body;

  if (!tweet) {
    return res.status(400).json({ message: "Tweet cannot be empty" });
  }

  try {
    const insertTweet = db.prepare(
      `INSERT INTO tweet (user_id, tweet) VALUES (?, ?)`
    );

    insertTweet.run(req.user.id, tweet);

    res.status(201).json({ message: "Tweet added successfully" });
  } 
  catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/tweets/:id/like", verifyToken, (req, res) => {
  const tweetId = req.params.id;
  const userId = req.user.id;

  try {
    const check = db.prepare(
      "SELECT * FROM tweet_likes WHERE user_id = ? AND tweet_id = ?"
    ).get(userId, tweetId);

    if (check) {
      db.prepare(
        "DELETE FROM tweet_likes WHERE user_id = ? AND tweet_id = ?"
      ).run(userId, tweetId);

      return res.json({ message: "Unliked" });
    } else {
      db.prepare(
        "INSERT INTO tweet_likes (user_id, tweet_id) VALUES (?, ?)"
      ).run(userId, tweetId);

      return res.json({ message: "Liked" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});



router.delete("/tweets/:id", verifyToken, (req, res) => {
  const tweetId = req.params.id;
  const userId = req.user.id;

  try {
    const result = db.prepare(
      "DELETE FROM tweet WHERE id = ? AND user_id = ?"
    ).run(tweetId, userId);

    if (result.changes === 0) {
      return res.status(403).json({ message: "Not allowed or tweet not found" });
    }

    res.status(200).json({ message: "Tweet deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});



export default router;
