import type { GetStaticProps } from "next";

interface AboutProps {
  fetchedAt: string;
}

export default function About({ fetchedAt }: AboutProps) {
  return (
    <main>
      <h1>About (SSG)</h1>
      <p>Данные получены: {fetchedAt}</p>
    </main>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      fetchedAt: new Date().toISOString(),
    },
  };
};

