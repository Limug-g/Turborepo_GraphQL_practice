import { request } from 'graphql-request';
import { graphql } from '../gql';

// 주문서(query) 작성 — codegen이 이걸 읽고 타입을 만들어요
const CatsQuery = graphql(`
  query Cats {
    cats {
      id
      name
      place
      protector {nickname}
    }
  }
`);

export default async function Home() {
  const data = await request('http://localhost:4000/graphql', CatsQuery);

  return (
    <ul>
      {data.cats.map((cat) => (
        <li key={cat.id}>
          {cat.name} — {cat.place} - {cat.protector.nickname}
        </li>
      ))}
    </ul>
  );
}