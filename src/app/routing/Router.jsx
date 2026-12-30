import {BrowserRouter, Routes, Route} from 'react-router-dom';
import ProtectedRoute from "./ProtectedRoute.jsx";
import RoleProtectedRoute from "./RoleProtectedRoute.jsx";
import {useAuthStore} from "@/entities/user/model";

import BaseLayout from "@/app/layouts/BaseLayout/BaseLayout.jsx";
import HomeLayout from "@/app/layouts/HomeLayout/HomeLayout.jsx";
import ListLayout from "@/app/layouts/ListLayout/ListLayout.jsx";

import LoginPage from "@/pages/login";
import HomePage from '@/pages/home';
import AsnListPage from "@/pages/asn-list";
import ReceiptPage from "@/pages/receipt";
import CreateAsnPage from "@/pages/create-asn";

const Router = () => {
  const user = useAuthStore((state) => state.user);
  const isLoggedIn = Boolean(user);
  return (
    // следит за адресной строкой через HistoryAPI; Routes - контейнер, смотрит на текущий URL
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<BaseLayout />}>

            <Route element={<HomeLayout />}>
              <Route path="/" element={<HomePage />}/>
            </Route>

            <Route element={<ListLayout />}>
              <Route element={<RoleProtectedRoute allowedRoles={['MANAGER', 'ADMIN']} />}>
                <Route path="/asn" element={<AsnListPage />} />
                <Route path="/asn/create" element={<CreateAsnPage />} />
                {/*<Route path="/receipts" element={<ReceiptListPage />} />*/}
              </Route>
              <Route path="/receipt" element={<ReceiptPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={isLoggedIn? <div>404 Page not found</div> : <LoginPage />} />
        {/*<Route path="*" element={<Navigate to="/login" replace />} />*/}
      </Routes>
    </BrowserRouter>
  );
};

export default Router;