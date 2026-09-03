import { createBrowserRouter } from "react-router";

import OpeningPage from "./src/pages/OpeningPage";
import OperatorHome from "./src/pages/Operator/OperatorHome";
import OperatorLogin from "./src/pages/Operator/OperatorLogin";
import OperatorOverview from "./src/pages/Operator/OperatorOverview";
import OperatorSlotManagement from "./src/pages/Operator/OperatorSlotManagement";



import AdminHome from "./src/pages/Admin/AdminHome";
import AdminLogin from "./src/pages/Admin/AdminLogin";
import AdminOperators from "./src/pages/Admin/AdminOperators";
import AdminCreateOperator from "./src/pages/Admin/AdminCreateOperator";
import AdminCreateCentre from "./src/pages/Admin/AdminCreateCentre";
import AdminCentres from "./src/pages/Admin/AdminCentres";
import AdminProcurementReport from "./src/pages/Admin/AdminProcurementReport";
import AdminBookings from "./src/pages/Admin/AdminBookings";
import AdminCentreAnalytics from "./src/pages/Admin/AdminCentreAnalytics";

import FarmerLogin from "./src/pages/Farmer/FarmerLogin";
import FarmerRegister from "./src/pages/Farmer/FarmerRegister";
import FarmerHome from "./src/pages/Farmer/FarmerHome";
import FarmerCentres from "./src/pages/Farmer/FarmerCentres";
import FarmerSlots from "./src/pages/Farmer/FarmerSlots";
import FarmerBookings from "./src/pages/Farmer/FarmerBookings";

import AdminProtectedRoute from "./src/components/AdminProtectedRoute";
import OperatorProtectedRoute from "./src/components/OperatorProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <OpeningPage />,
  },

  {
    path: "/farmer/login",
    element: <FarmerLogin />,
  },

  {
    path: "/farmer/register",
    element: <FarmerRegister />,
  },

  {
    path: "/farmer",
    element: <FarmerHome />,
  },

  {
    path: "/farmer/centres",
    element: <FarmerCentres />,
  },

  {
    path: "/farmer/slots/:centreId",
    element: <FarmerSlots />,
  },

  {
    path: "/farmer/bookings",
    element: <FarmerBookings />,
  },


{
  path: "/operator",
  element: (
    <OperatorProtectedRoute>
      <OperatorHome />
    </OperatorProtectedRoute>
  ),
},


  {
  path: "/admin",
  element: (
    <AdminProtectedRoute>
      <AdminHome />
    </AdminProtectedRoute>
  ),
  },

  {
  path: "/admin/login",
  element: <AdminLogin />,
  },
  {
  path: "/admin/operators",
  element: (
    <AdminProtectedRoute>
      <AdminOperators />
    </AdminProtectedRoute>
  ),
  },

  {
  path: "/admin/operators/create",
  element: (
    <AdminProtectedRoute>
      <AdminCreateOperator />
    </AdminProtectedRoute>
  ),
  },

  {
  path: "/admin/centres",
  element: (
    <AdminProtectedRoute>
      <AdminCentres />
    </AdminProtectedRoute>
  ),
},
{
  path: "/admin/centres/create",
  element: (
    <AdminProtectedRoute>
      <AdminCreateCentre />
    </AdminProtectedRoute>
  ),
},
{
  path: "/admin/procurement-report",
  element: (
    <AdminProtectedRoute>
      <AdminProcurementReport />
    </AdminProtectedRoute>
  ),
},

{
  path: "/admin/bookings",
  element: (
    <AdminProtectedRoute>
      <AdminBookings />
    </AdminProtectedRoute>
  ),
},

{
  path: "/admin/centre-analytics",
  element: (
    <AdminProtectedRoute>
      <AdminCentreAnalytics />
    </AdminProtectedRoute>
  ),
},

{
  path: "/operator/login",
  element: <OperatorLogin />,
},

{
  path: "/operator/overview",
  element: (
    <OperatorProtectedRoute>
      <OperatorOverview />
    </OperatorProtectedRoute>
  ),
},

{
  path: "/operator/slots/:slotId",
  element: (
    <OperatorProtectedRoute>
      <OperatorSlotManagement />
    </OperatorProtectedRoute>
  ),
},


]);