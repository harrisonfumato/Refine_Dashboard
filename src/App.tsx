import { Refine, Authenticated } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import { notificationProvider, RefineSnackbarProvider, Layout, ErrorComponent } from "@refinedev/mui";
import dataProvider from "@refinedev/simple-rest";
import { CssBaseline, GlobalStyles } from "@mui/material";
import { BrowserRouter, Route, Routes, Outlet } from "react-router-dom";
import routerBindings, { NavigateToResource, CatchAllNavigate, UnsavedChangesNotifier } from "@refinedev/react-router-v6";
import axios from "axios";
import SettingsIcon from "@mui/icons-material/Settings";
import RateReviewIcon from "@mui/icons-material/RateReview";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import HistoryIcon from "@mui/icons-material/History";
import WebIcon from "@mui/icons-material/Web";
import { SiteContentEdit } from "pages/site-content/edit";
import { ColorModeContextProvider } from "./contexts/color-mode";
import { Header } from "./components/header";
import { Login } from "pages/login";
import { authProvider } from "./components/authProvider";
import { accessControlProvider } from "./components/accessControl";
import { SettingsList } from "pages/settings/list";
import { ReviewsList } from "pages/reviews/list";
import { PurchasesList } from "pages/purchases/list";
import { PhotographersList } from "pages/photographers/list";
import { AuditList } from "pages/audit/list";
import { API } from "./config";
import { InviteAdmin } from "pages/admins/invite";
import { AcceptInvite } from "pages/admins/accept-invite";

const axiosInstance = axios.create();
axiosInstance.interceptors.request.use((request) => {
  const token = localStorage.getItem("token");
  if (token) {
    request.headers = { ...request.headers, Authorization: `Bearer ${token}` } as typeof request.headers;
  } // never send "Bearer null"
  return request;
});

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ColorModeContextProvider>
          <CssBaseline />
          <GlobalStyles styles={{ html: { WebkitFontSmoothing: "auto" } }} />
          <RefineSnackbarProvider>
            <Refine
              dataProvider={dataProvider(`${API}/api/admin`, axiosInstance)}
              notificationProvider={notificationProvider}
              routerProvider={routerBindings}
              authProvider={authProvider}
              accessControlProvider={accessControlProvider}
              resources={[
                { name: "settings", list: "/settings", meta: { label: "Platform settings", icon: <SettingsIcon /> } },
                { name: "reviews", list: "/reviews", meta: { label: "Reviews", icon: <RateReviewIcon /> } },
                { name: "purchases", list: "/purchases", meta: { label: "Purchases", icon: <ReceiptLongIcon /> } },
                { name: "photographers", list: "/photographers", meta: { label: "Photographers", icon: <CameraAltIcon /> } },
                { name: "audit", list: "/audit", meta: { label: "Audit log", icon: <HistoryIcon /> } },
                { name: "admins", list: "/admins/invite", meta: { label: "Invite admin" } },
                { name: "site-content", list: "/site-content", meta: { label: "Home page content", icon: <WebIcon /> } },
              ]}
              options={{ syncWithLocation: true, warnWhenUnsavedChanges: true }}
            >
              <Routes>
                <Route
                  element={
                    <Authenticated key="protected" fallback={<CatchAllNavigate to="/login" />}>
                      <Layout Header={Header}>
                        <Outlet />
                      </Layout>
                    </Authenticated>
                  }
                >
                  <Route index element={<NavigateToResource resource="settings" />} />
                  <Route path="/settings" element={<SettingsList />} />
                  <Route path="/reviews" element={<ReviewsList />} />
                  <Route path="/purchases" element={<PurchasesList />} />
                  <Route path="/photographers" element={<PhotographersList />} />
                  <Route path="/audit" element={<AuditList />} />
                  <Route path="/site-content" element={<SiteContentEdit />} />
                  
                  <Route path="/admins/invite" element={<InviteAdmin />} />
                </Route>
                <Route element={<Authenticated key="public" fallback={<Outlet />}><NavigateToResource /></Authenticated>}>
                  <Route path="/login" element={<Login />} />
                  <Route path="/accept-invite" element={<AcceptInvite />} />
                </Route>
                <Route
                  element={
                    <Authenticated key="catch-all">
                      <Layout Header={Header}>
                        <Outlet />
                      </Layout>
                    </Authenticated>
                  }
                >
                  <Route path="*" element={<ErrorComponent />} />
                </Route>
              </Routes>
              <RefineKbar />
              <UnsavedChangesNotifier />
            </Refine>
          </RefineSnackbarProvider>
        </ColorModeContextProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;