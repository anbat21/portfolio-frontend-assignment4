import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import projectsApi from "../../api/projectsApi";
import { useAuth } from "../../context/AuthContext";

function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth(); // kiểm tra đã đăng nhập hay chưa

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await projectsApi.getAll();
      setProjects(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this project?");
    if (!ok) return;
    try {
      await projectsApi.remove(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete project.");
    }
  };

  const formatDate = (value) => {
    if (!value) return "";
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString();
  };

  return (
    <div>
      <div className="top-actions">
        <h2>Projects</h2>
        {user && (
          <Link to="/projects/add">
            <button className="btn-primary">+ Add Project</button>
          </Link>
        )}
      </div>

      {loading ? (
        <p>Loading projects...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Completion</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{formatDate(p.completion)}</td>
                <td>{p.description}</td>
                <td>
                  <div className="table-actions">
                    {user ? (
                      <>
                        <Link
                          to={`/projects/edit/${p._id}`}
                          className="btn-link"
                        >
                          Edit
                        </Link>
                        <button
                          className="btn-danger"
                          onClick={() => handleDelete(p._id)}
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <span
                        style={{ fontSize: "0.85rem", color: "#888888" }}
                      >
                        Sign in to manage
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProjectsList;
