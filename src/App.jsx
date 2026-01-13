import React, { useEffect, useState } from "react";

/*
  NOTE:
  - SSR & SSG are SIMULATED
  - React = Client Side Rendering ONLY
*/

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      <SSRExample />
      <hr />

      <SSGExample />
      <hr />

      <DynamicSSG />
      <hr />

      <CompareSSRvsSSG />
      <hr />

      <MiniProjectBlog />
      <hr />

      <MiniProjectProducts />
      <hr />

      <MiniProjectUser />
      <hr />

      <MiniProjectNews />
    </div>
  );
}

//////////////////////////////////////////////////////
// 4️⃣ SSR Example (Simulated using API + Loading)
//////////////////////////////////////////////////////

function SSRExample() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  if (!posts) return <h3>Loading SSR Data...</h3>;

  return (
    <>
      <h2>SSR Example (Simulated)</h2>
      {posts.map(p => (
        <p key={p.id}>{p.title}</p>
      ))}
    </>
  );
}

//////////////////////////////////////////////////////
// 5️⃣ SSG Example (Static Data)
//////////////////////////////////////////////////////

const staticPosts = [
  { id: 1, title: "Static Post One" },
  { id: 2, title: "Static Post Two" }
];

function SSGExample() {
  return (
    <>
      <h2>SSG Example (Static Data)</h2>
      {staticPosts.map(p => (
        <p key={p.id}>{p.title}</p>
      ))}
    </>
  );
}

//////////////////////////////////////////////////////
// 6️⃣ Dynamic SSG (Simulated)
//////////////////////////////////////////////////////

function DynamicSSG() {
  const products = [
    { id: 1, name: "Product A" },
    { id: 2, name: "Product B" }
  ];

  return (
    <>
      <h2>Dynamic SSG (Simulated)</h2>
      {products.map(p => (
        <p key={p.id}>{p.name}</p>
      ))}
    </>
  );
}

//////////////////////////////////////////////////////
// 7️⃣ Compare SSR vs SSG
//////////////////////////////////////////////////////

function CompareSSRvsSSG() {
  return (
    <>
      <h2>SSR vs SSG (React Comparison)</h2>
      <ul>
        <li>SSR → API call + Loading delay</li>
        <li>SSG → Instant static data</li>
      </ul>
    </>
  );
}

//////////////////////////////////////////////////////
// 8️⃣ Mini Project 1: Blog Listing (SSR)
//////////////////////////////////////////////////////

function MiniProjectBlog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <>
      <h2>Mini Project 1 – Blog (SSR Simulated)</h2>
      {blogs.map(b => (
        <p key={b.id}>{b.title}</p>
      ))}
    </>
  );
}

//////////////////////////////////////////////////////
// 9️⃣ Mini Project 2: Product Catalog (SSG)
//////////////////////////////////////////////////////

function MiniProjectProducts() {
  const products = [
    { id: 1, name: "Shoes" },
    { id: 2, name: "Bag" }
  ];

  return (
    <>
      <h2>Mini Project 2 – Product Catalog (SSG)</h2>
      {products.map(p => (
        <p key={p.id}>{p.name}</p>
      ))}
    </>
  );
}

//////////////////////////////////////////////////////
// 🔟 Mini Project 3: User Profile (SSR)
//////////////////////////////////////////////////////

function MiniProjectUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  if (!user) return <p>Loading User...</p>;

  return (
    <>
      <h2>Mini Project 3 – User Profile</h2>
      <p>{user.name}</p>
    </>
  );
}

//////////////////////////////////////////////////////
// 1️⃣1️⃣ Mini Project 4: News Website
//////////////////////////////////////////////////////

function MiniProjectNews() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then(res => res.json())
      .then(data => setNews(data));
  }, []);

  return (
    <>
      <h2>Mini Project 4 – News Website</h2>
      {news.map(n => (
        <p key={n.id}>{n.title}</p>
      ))}
    </>
  );
}
