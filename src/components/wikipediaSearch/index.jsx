import { useEffect, useState } from "react";

const Search = ({ onResult }) => {
  const [query, setQuery] = useState("");

  const fetchArticleInfo = async (articleName) => {
    try {
      const response = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${articleName}&format=json&origin=*`
      );
      const data = await response.json();

      if (Array.isArray(data.query.search)) {
        onResult(data.query.search);
      } else {
        onResult([]);
      }
    } catch (error) {
      console.log("Error fetching data", error);
      onResult([]);
    }
  };

  useEffect(() => {
    if (query.trim() === "") {
      onResult([]);
      return;
    }

    const timer = setTimeout(() => {
      fetchArticleInfo(query);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div>
      <input
        placeholder="Search on wikipedia..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={() => fetchArticleInfo(query)}>Search</button>
    </div>
  );
};

const Result = ({ articles }) => {
  const calculateReadingTime = (wordCount) => {
    const wordsPerMinute = 200;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `Average reading time: ${minutes} mins`;
  };

  return (
    <ul className="articles-list">
      {articles.length === 0 && <h3>You haven't searched yet !</h3>}
      {articles.map((item) => (
        <li className="articles-item" key={item.pageid}>
          <a
            href={`https://en.wikipedia.org/?curid=${item.pageid}`}
            target="_blank"
            rel="noopener noreferrer">
            <h4>{item.title}</h4>
          </a>
          <p
            dangerouslySetInnerHTML={{ __html: item.snippet }}
            className="articles-snippet"
          />
          <p className="articles-time">
            {calculateReadingTime(item.wordcount)}
          </p>
        </li>
      ))}
    </ul>
  );
};

const WikipediaSearch = () => {
  const [articles, setArticles] = useState([]);

  return (
    <div className="container">
      <h1>Search On Wikipedia !</h1>
      <Search onResult={setArticles} />
      <Result articles={articles} />
    </div>
  );
};

export default WikipediaSearch;
