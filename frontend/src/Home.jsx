import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "./config";

export default function Home() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const token = localStorage.getItem("token");

  const [tweets, setTweets] = useState([]);
  const [newTweet, setNewTweet] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }
    fetchTweets();
  }, []);

  const fetchTweets = async () => {
    try {
      const res = await fetch(API_BASE + "/tweet/", {
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setTweets(data.tweet);
      } else {
        alert(data.message || "Failed to fetch tweets");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const postTweet = async () => {
    if (!newTweet.trim()) return;

    try {
      const res = await fetch(API_BASE+"/tweet/tweets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ tweet: newTweet }),
      });

      const data = await res.json();

      if (res.ok) {
        setNewTweet("");
        fetchTweets();
      } else {
        alert(data.message || "Tweet failed");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const deleteTweet = async (id) => {
    if (!window.confirm("Delete this tweet?")) return;

    try {
      const res = await fetch(API_BASE + "/tweet/tweets/" + id, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const data = await res.json();

      if (res.ok) {
        fetchTweets();
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (err) {
      console.log(err);
    }
  };


  const likeTweet = async (id) => {
    try {
      const res = await fetch(API_BASE + "/tweet/tweets/" + id + "/like", {
        method: "PATCH",
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const data = await res.json();

      if (res.ok) {
        fetchTweets();
      } else {
        alert(data.message || "Like failed");
      }
    } catch (err) {
      console.log(err);
    }
  };


  return (
    <div className="home">
      {/* 🔥 Top Bar */}
      <div className="topbar">
        <span className="top-user">@{username}</span>
        <h2>Tweet Wall</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {/* 📰 Feed */}
      <div className="feed">
        {loading && <p style={{ textAlign: "center" }}>Loading tweets...</p>}

        {!loading && tweets.length === 0 && (
          <p style={{ textAlign: "center" }}>No tweets yet 🚀</p>
        )}

        {tweets.map((tweet) => (
          <div className="tweet-card" key={tweet.id}>
            <div className="tweet-header">
              <b>@{tweet.username}</b>
              <span>
                {new Date(tweet.created_at).toLocaleString()}
              </span>
            </div>

            <p className="tweet-text">{tweet.tweet}</p>

            <div className="tweet-actions">
              {/* ❤️ Like (UI only for now) */}
              <button className="icon-btn" onClick={() => likeTweet(tweet.id)}>
                <i className={tweet.liked ? "fa-solid fa-heart liked" : "fa-regular fa-heart"}></i>
                <span>{tweet.likes}</span>
              </button>

              {/* 🗑 Delete button (only yours later) */}
              {tweet.username === username && (
                <button 
                  className="icon-btn delete" 
                  onClick={() => deleteTweet(tweet.id)}
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              )}

            </div>
          </div>
        ))}
      </div>

      {/* ✍ Tweet box */}
      <div className="tweet-box">
        <div className="tweet-box-inner">
          <label className="image-upload">
            <i className="fa-regular fa-image"></i>
            <input type="file" accept="image/*" hidden />
          </label>

          <textarea
            placeholder="What's happening?"
            value={newTweet}
            onChange={(e) => setNewTweet(e.target.value)}
          />

          <button onClick={postTweet}>Post</button>
        </div>
      </div>
    </div>
  );
}
