const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Programmer’s Nature",
      content:
        "Why do programmers prefer dark mode? Because light attracts bugs.",
    },
    {
      id: 2,
      title: "Debugging Life",
      content: "I told my code to behave… now it has trust issues.",
    },
    {
      id: 3,
      title: "Exam Mode",
      content:
        "My brain during exams works like a free trial — expires too soon.",
    },
    {
      id: 4,
      title: "Relationship Status",
      content:
        "I’m not single, I’m just in a long-term relationship with my laptop.",
    },
    {
      id: 5,
      title: "Coffee Dependency",
      content:
        "I don’t have a caffeine addiction, I have a coffee-driven development process.",
    },
  ];
  res.send(jokes);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
