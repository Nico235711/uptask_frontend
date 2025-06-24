import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import DashboardView from "./views/DashboardView";
import CreateProjectsView from "./views/projects/CreateProjectsView";
import NotFoundView from "./views/404/NotFoundView";

export default function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route element={<DashboardView />} index />
          <Route path="/projects/create" element={<CreateProjectsView />} />
          <Route path="/notFound" element={<NotFoundView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
