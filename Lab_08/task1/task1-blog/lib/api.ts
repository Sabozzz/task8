import { Author, Post } from "@/types";

const authors: Author[] = [
  { id: "1", name: "John Doe", bio: "Tech writer", avatar: "/avatars/john.jpg" },
  { id: "2", name: "Jane Smith", bio: "React expert", avatar: "/avatars/jane.jpg" },
];

const posts: Post[] = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    content: "Next.js is a React framework that enables server-side rendering...",
    author: "1",
    date: "2026-03-01",
    tags: ["nextjs", "react"],
    readTime: 5,
  },
  {
    id: "2",
    title: "Understanding SSG and ISR",
    content: "Static Site Generation (SSG) and Incremental Static Regeneration (ISR) help you balance performance and freshness...",
    author: "2",
    date: "2026-03-05",
    tags: ["ssg", "isr", "nextjs"],
    readTime: 7,
  },
  {
    id: "3",
    title: "Routing and Data Fetching Patterns",
    content: "Next.js provides getStaticProps, getStaticPaths and getServerSideProps to model different data lifecycles...",
    author: "1",
    date: "2026-03-09",
    tags: ["routing", "data-fetching", "nextjs"],
    readTime: 6,
  },
];

export async function getAllPosts(): Promise<Post[]> {
  return posts;
}

export async function getPostById(id: string): Promise<Post | undefined> {
  return posts.find((p) => p.id === id);
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
  return authors.find((a) => a.id === id);
}

