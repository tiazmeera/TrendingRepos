import React, { useEffect, useState } from "react";
import axios from "axios";
import InfiniteScroll from "react-infinite-scroll-component";
import dayjs from "dayjs";
import RepoCard from "../components/RepoCard";
import Loader from "../components/Loader";

const RepoList = () => {
  const [repos, setRepos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchRepos = async () => {
    const date = dayjs().subtract(10, "day").format("YYYY-MM-DD");
    const url = `https://api.github.com/search/repositories?q=created:>${date}&sort=stars&order=desc&page=${page}`;
    try {
      const { data } = await axios.get(url);
      const newRepos = data.items;
      setRepos((prev) => [...prev, ...newRepos]);
      if (newRepos.length === 0) setHasMore(false);
    } catch (err) {
      console.error("Error fetching repos", err);
      setHasMore(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, [page]);

  const fetchMoreData = () => setPage((p) => p + 1);

  return (
    <div className="repo-list">
      <InfiniteScroll
        dataLength={repos.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={<Loader />}
        endMessage={<p className="end-message">No more repos to display.</p>}
      >
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </InfiniteScroll>
    </div>
  );
};

export default RepoList;
