const express = require("express");
const requireAuth = require("../middleware/auth");
const router = express.Router();

const resources = [
  { id: 1, title: "HTML Basics", category: "Web Development", type: "Notes", description: "Learn the structure of web pages and common HTML elements.", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML" },
  { id: 2, title: "CSS Fundamentals", category: "Web Development", type: "Guide", description: "Understand selectors, layouts, colors and responsive design.", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS" },
  { id: 3, title: "JavaScript Guide", category: "Programming", type: "Tutorial", description: "Practice variables, functions, events and interactive websites.", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
  { id: 4, title: "Mathematics Learning", category: "Mathematics", type: "Learning resource", description: "Explore free mathematics lessons and practice exercises.", url: "https://www.khanacademy.org/math" },
  { id: 5, title: "Science Lessons", category: "Science", type: "Learning resource", description: "Explore science topics with videos and interactive lessons.", url: "https://www.khanacademy.org/science" },
  { id: 6, title: "English Grammar", category: "Languages", type: "Guide", description: "Build grammar, vocabulary and writing skills.", url: "https://learnenglish.britishcouncil.org/grammar" }
];

router.get("/", (req, res) => {
  const search = (req.query.search || "").toLowerCase();
  const category = (req.query.category || "").toLowerCase();

  const filtered = resources.filter((item) => {
    const matchesSearch = [item.title, item.category, item.description]
      .some((value) => value.toLowerCase().includes(search));
    const matchesCategory = !category || item.category.toLowerCase() === category;
    return matchesSearch && matchesCategory;
  });

  res.json({ resources: filtered });
});

router.get("/dashboard", requireAuth, (req, res) => {
  res.json({
    message: `Welcome back, ${req.user.name}!`,
    resourceCount: resources.length,
    categories: [...new Set(resources.map((item) => item.category))]
  });
});

module.exports = router;
