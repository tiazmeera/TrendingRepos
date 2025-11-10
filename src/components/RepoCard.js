import React from "react";
import { FaStar } from "react-icons/fa";

const RepoCard = ({ repo }) => {
  return (
    <div className="repo-card">
      <div className="repo-content">
        <h3 className="repo-title">{repo.name}</h3>
        <p className="repo-description">
          {repo.description || "No description available."}
        </p>
        <div className="repo-footer">
          <div className="repo-owner">
            <img src={repo.owner.avatar_url} alt={repo.owner.login} />
            <span>{repo.owner.login}</span>
          </div>
          <div className="repo-stars">
            <FaStar />{" "}
            <span>{(repo.stargazers_count / 1000).toFixed(1)}k</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepoCard;
