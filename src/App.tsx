import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import DashboardView from "./views/DashboardView";
import CreateProjectsView from "./views/projects/CreateProjectsView";
import NotFoundView from "./views/404/NotFoundView";
import ProjectDetailsView from "./views/projects/ProjectDetailsView";
import EditProjectView from "./views/projects/EditProjectView";

export default function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route element={<DashboardView />} index />
          <Route path="/projects/create" element={<CreateProjectsView />} />
          <Route path="/projects/:projectId" element={<ProjectDetailsView />} />
          <Route path="/projects/:projectId/edit" element={<EditProjectView />} />
          <Route path="/notFound" element={<NotFoundView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
