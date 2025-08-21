// src/data/articles.js
// Create 27 dummy articles with alternating statuses and staggered dates
const titles = [
  "The Art of Storytelling: Captivating Your Audience",
  "Crafting Compelling Characters: A Step‑by‑Step Approach",
  "Mastering Dialogue for Realistic Conversations",
  "Building Worlds Readers Believe In",
  "Pacing: Keep Your Chapters Turning",
  "Show, Don’t Tell — When Each Works",
  "Hooks: First Lines that Grip",
  "Revisions that Actually Improve Your Draft",
  "Finding Your Narrative Voice",
];

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

export const ARTICLES = Array.from({ length: 27 }).map((_, i) => {
  const title = titles[i % titles.length];
  const status = i % 3 === 0 ? "Draft" : "Published";
  const edited = daysAgo(i + 2); // spread across dates
  return {
    id: i + 1,
    title,
    status,
    edited, // Date object
  };
});
