import type { GetServerSideProps } from "next";

interface AboutSsrProps {
  fetchedAt: string;
}

export default function AboutSsr({ fetchedAt }: AboutSsrProps) {
  return (
    <main>
      <h1>About (SSR)</h1>
      <p>Данные получены: {fetchedAt}</p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  return {
    props: {
      fetchedAt: new Date().toISOString(),
    },
  };
};

