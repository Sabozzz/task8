import type { GetStaticPaths, GetStaticProps } from "next";
import { Post } from "@/types";
import { getAllPosts, getAuthorById, getPostById } from "@/lib/api";

interface PostProps {
  post: Post;
  author: { name: string; bio: string };
}

export default function PostPage({ post, author }: PostProps) {
  return (
    <article>
      <h1>{post.title}</h1>
      <p>By {author.name}</p>
      <p>{post.content}</p>
      <div>
        {post.tags.map((tag) => (
          <span key={tag}>#{tag} </span>
        ))}
      </div>
    </article>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();
  return {
    paths: posts.map((post) => ({ params: { id: post.id } })),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = params?.id as string;
  const post = await getPostById(id);
  if (!post) return { notFound: true };

  const author = await getAuthorById(post.author);
  if (!author) return { notFound: true };

  return {
    props: {
      post,
      author: { name: author.name, bio: author.bio },
    },
    revalidate: 60,
  };
};

