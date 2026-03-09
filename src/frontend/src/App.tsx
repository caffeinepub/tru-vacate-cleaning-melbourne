import Layout from "@/components/layout/Layout";
import { Toaster } from "@/components/ui/sonner";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import HomePage from "@/pages/HomePage";
import ServicesPage from "@/pages/ServicesPage";
import BathroomCleaningPage from "@/pages/services/BathroomCleaningPage";
import BondCleaningPage from "@/pages/services/BondCleaningPage";
import CarpetCleaningPage from "@/pages/services/CarpetCleaningPage";
import OvenCleaningPage from "@/pages/services/OvenCleaningPage";
import VacateCleaningPage from "@/pages/services/VacateCleaningPage";
import WindowCleaningPage from "@/pages/services/WindowCleaningPage";
import SuburbPage from "@/pages/suburbs/SuburbPage";
import {
  Navigate,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Layout />
      <Toaster richColors position="top-right" />
    </>
  ),
});

// Main routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: ServicesPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

// Service detail routes
const vacateCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/vacate-cleaning",
  component: VacateCleaningPage,
});

const bondCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/bond-cleaning",
  component: BondCleaningPage,
});

const carpetCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/carpet-cleaning",
  component: CarpetCleaningPage,
});

const ovenCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/oven-cleaning",
  component: OvenCleaningPage,
});

const windowCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/window-cleaning",
  component: WindowCleaningPage,
});

const bathroomCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/bathroom-cleaning",
  component: BathroomCleaningPage,
});

// Suburb pages
const suburbRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/$suburb",
  component: SuburbPage,
});

// 404 catch-all
const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/*",
  component: () => <Navigate to="/" />,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  servicesRoute,
  aboutRoute,
  contactRoute,
  vacateCleaningRoute,
  bondCleaningRoute,
  carpetCleaningRoute,
  ovenCleaningRoute,
  windowCleaningRoute,
  bathroomCleaningRoute,
  suburbRoute,
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
