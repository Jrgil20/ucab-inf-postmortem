import { lazy } from "react";
import { HashRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Layout } from "./Layout";

const OverviewPage = lazy(() =>
  import("../ui/pages/OverviewPage").then((module) => ({ default: module.OverviewPage })),
);
const PeriodsPage = lazy(() =>
  import("../ui/pages/PeriodsPage").then((module) => ({ default: module.PeriodsPage })),
);
const StudyPlansPage = lazy(() =>
  import("../ui/pages/StudyPlansPage").then((module) => ({ default: module.StudyPlansPage })),
);
const SubjectDetailPage = lazy(() =>
  import("../ui/pages/SubjectDetailPage").then((module) => ({
    default: module.SubjectDetailPage,
  })),
);
const TopicDetailPage = lazy(() =>
  import("../ui/pages/TopicDetailPage").then((module) => ({ default: module.TopicDetailPage })),
);
const NotebooksPage = lazy(() =>
  import("../ui/pages/NotebooksPage").then((module) => ({ default: module.NotebooksPage })),
);
const NotebookDetailPage = lazy(() =>
  import("../ui/pages/NotebookDetailPage").then((module) => ({
    default: module.NotebookDetailPage,
  })),
);
const ClosingPage = lazy(() =>
  import("../ui/pages/ClosingPage").then((module) => ({ default: module.ClosingPage })),
);
const SettingsPage = lazy(() =>
  import("../ui/pages/SettingsPage").then((module) => ({ default: module.SettingsPage })),
);
const NotFoundPage = lazy(() =>
  import("../ui/pages/NotFoundPage").then((module) => ({ default: module.NotFoundPage })),
);

/** Redirige las rutas antiguas /cuadernos a /material. */
function LegacyNotebookRedirect() {
  const { notebookId } = useParams<{ notebookId: string }>();
  return <Navigate to={notebookId ? `/material/${notebookId}` : "/material"} replace />;
}

/** Redirige el índice antiguo /materias a /periodos. */
function LegacySubjectsRedirect() {
  return <Navigate to="/periodos" replace />;
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<OverviewPage />} />
          <Route path="periodos" element={<PeriodsPage />} />
          <Route path="materias" element={<LegacySubjectsRedirect />} />
          <Route path="planes" element={<StudyPlansPage />} />
          <Route path="materias/:subjectId" element={<SubjectDetailPage />} />
          <Route
            path="materias/:subjectId/temas/:topicId"
            element={<TopicDetailPage />}
          />
          <Route path="material" element={<NotebooksPage />} />
          <Route path="material/:notebookId" element={<NotebookDetailPage />} />
          <Route path="cuadernos" element={<LegacyNotebookRedirect />} />
          <Route path="cuadernos/:notebookId" element={<LegacyNotebookRedirect />} />
          <Route path="cierre" element={<ClosingPage />} />
          <Route path="ajustes" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
