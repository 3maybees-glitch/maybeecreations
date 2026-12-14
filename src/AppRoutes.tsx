import { Navigate, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Refund from "./pages/Refund";
import Shipping from "./pages/Shipping";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Faith from "./pages/Faith";
import Freedom from "./pages/Freedom";
import Frontier from "./pages/Frontier";
import Farlands from "./pages/Farlands";
import Future from "./pages/Future";
import SitemapPage from "./pages/SitemapPage";
import Stories from "./pages/Stories";
import StoryPost from "./pages/StoryPost";
import RequestMap from "./pages/RequestMap";
import IntellicityProduct from "./pages/IntellicityProduct";
import JesusWeptProduct from "./pages/JesusWeptProduct";
import JesusWeptSupport from "./pages/JesusWeptSupport";
import SnackersProduct from "./pages/SnackersProduct";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/faith" element={<Faith />} />
    <Route path="/freedom" element={<Freedom />} />
    <Route path="/frontier" element={<Frontier />} />
    <Route path="/farlands" element={<Farlands />} />
    <Route path="/fans" element={<Navigate to="/" replace />} />
    <Route path="/future" element={<Future />} />
    <Route path="/stories" element={<Stories />} />
    <Route path="/stories/:slug" element={<StoryPost />} />
    <Route path="/request-a-map" element={<RequestMap />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/terms" element={<Terms />} />
    <Route path="/refund" element={<Refund />} />
    <Route path="/shipping" element={<Shipping />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/sitemap" element={<SitemapPage />} />
    <Route path="/jesus-wept" element={<JesusWeptProduct />} />
    <Route path="/jesus-wept/support" element={<JesusWeptSupport />} />
    <Route path="/intellicity" element={<IntellicityProduct />} />
    <Route path="/snackers" element={<SnackersProduct />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);