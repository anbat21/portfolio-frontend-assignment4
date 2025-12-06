import React from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import UsersList from "./pages/users/UsersList";
import UserForm from "./pages/users/UserForm";
import ProjectsList from "./pages/projects/ProjectsList";
import ProjectForm from "./pages/projects/ProjectForm";
import ServicesList from "./pages/services/ServicesList";
import ServiceForm from "./pages/services/ServiceForm";
import ContactsList from "./pages/contacts/ContactsList";
import ContactForm from "./pages/contacts/ContactForm";
import SignUp from "./pages/auth/SignUp";
import SignIn from "./pages/auth/SignIn";
import { useAuth } from "./context/AuthContext";

function App() {
  const { user, signOut } = useAuth();

  return (
    <div className="app-container">
  <header>
   <h1>Portfolio</h1>
  <nav>
    <NavLink to="/projects" className={({ isActive }) => (isActive ? "active-link" : "")}>
      Projects
    </NavLink>
    <NavLink to="/services" className={({ isActive }) => (isActive ? "active-link" : "")}>
      Services
    </NavLink>
    <NavLink to="/contacts" className={({ isActive }) => (isActive ? "active-link" : "")}>
      Contacts
    </NavLink>
    <NavLink to="/users" className={({ isActive }) => (isActive ? "active-link" : "")}>
      Users
    </NavLink>
  </nav>

  
  <div className="auth-status">
  {user ? (
    <button onClick={signOut}>Sign Out</button>
  ) : (
    <>
      <NavLink to="/signup" className={({ isActive }) => (isActive ? "active-link" : "")}>
        Sign Up
      </NavLink>
      <NavLink to="/signin" className={({ isActive }) => (isActive ? "active-link" : "")}>
        Sign In
      </NavLink>
    </>
  )}
</div>

</header>

      <main>
        <Routes>
          <Route path="/" element={<ProjectsList />} />

          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/projects/add" element={<ProjectForm />} />
          <Route path="/projects/edit/:id" element={<ProjectForm />} />

          <Route path="/services" element={<ServicesList />} />
          <Route path="/services/add" element={<ServiceForm />} />
          <Route path="/services/edit/:id" element={<ServiceForm />} />

          <Route path="/contacts" element={<ContactsList />} />
          <Route path="/contacts/add" element={<ContactForm />} />
          <Route path="/contacts/edit/:id" element={<ContactForm />} />

          <Route path="/users" element={<UsersList />} />
          <Route path="/users/add" element={<UserForm />} />
          <Route path="/users/edit/:id" element={<UserForm />} />

          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
