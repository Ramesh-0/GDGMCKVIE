import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

const HomePage = lazy(() => import("./pages/HomePage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const JoinPage = lazy(() => import("./pages/JoinPage"));

function PageFallback() {
  return (
    <div className="mx-auto flex min-h-[65vh] w-[92%] max-w-7xl items-center justify-center">
      <div className="glass-card inline-flex items-center gap-2 px-4 py-3 text-sm text-slate-300">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gBlue" />
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gRed [animation-delay:0.2s]" />
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gYellow [animation-delay:0.4s]" />
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-gGreen [animation-delay:0.6s]" />
        Loading experience...
      </div>
    </div>
  );
}

function withSuspense(Component) {
  return (
    <Suspense fallback={<PageFallback />}>
      <Component />
    </Suspense>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={withSuspense(HomePage)} />
        <Route path="/events" element={withSuspense(EventsPage)} />
        <Route path="/team" element={withSuspense(TeamPage)} />
        <Route path="/gallery" element={withSuspense(GalleryPage)} />
        <Route path="/join" element={withSuspense(JoinPage)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
