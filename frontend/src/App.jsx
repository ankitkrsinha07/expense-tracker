import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorFallback from "./components/ErrorFallback";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const AddExpense = lazy(() => import("./pages/AddExpense"));

function PageLoader() {
  return (
    <div
      className=" flex items-center justify-center
     min-h-64 p-10"
    >
      <div className=" text-center">
        <div
          className="w-10 h-10 border-4 border-blue-600
           border-t-transparent rounded-full animate-spin"
        ></div>
        <p className="text-gray-500">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <Header />
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/add-expense"
              element={
                <ProtectedRoute>
                  <ErrorBoundary FallbackComponent={ErrorFallback}>
                    <AddExpense />
                  </ErrorBoundary>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
export default App;
