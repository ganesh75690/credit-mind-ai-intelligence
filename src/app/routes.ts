import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Intro from "./pages/Intro";
import Welcome from "./pages/Welcome";
import OTPVerification from "./pages/OTPVerification";
import MainLayout from "./components/MainLayout";
import ApplicationManagerLayout from "./components/ApplicationManagerLayout";
import Dashboard from "./pages/shared/Dashboard";
import CaseManagement from "./pages/credit-officer/CaseManagement";
import LoanCaseDetails from "./pages/credit-officer/LoanCaseDetails";
import ApplicationManagerDashboard from "./pages/application-manager/ApplicationManagerDashboard";
import ApplicationManagement from "./pages/application-manager/ApplicationManagement";
import ApplicationManagerReports from "./pages/application-manager/ApplicationManagerReports";
import ApplicationManagerProfile from "./pages/application-manager/ApplicationManagerProfile";
import Reports from "./pages/shared/Reports";
import Profile from "./pages/shared/Profile";
import DocumentUpload from "./pages/credit-officer/DocumentUpload";
import CaseDocuments from "./pages/application-manager/CaseDocuments";
import AIProcessing from "./pages/credit-officer/AIProcessing";
import AIAnalysis from "./pages/credit-officer/AIAnalysis";
import CreditIntelligence from "./pages/credit-officer/CreditIntelligence";
import ExplainableAI from "./pages/credit-officer/ExplainableAI";
import CAMReport from "./pages/credit-officer/CAMReport";
import CreditAppraisalMemo from "./pages/credit-officer/CreditAppraisalMemo";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Intro,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/otp-verification",
    Component: OTPVerification,
  },
  {
    path: "/welcome",
    Component: Welcome,
  },
  {
    path: "/dashboard",
    Component: MainLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "case-management", Component: CaseManagement },
      { path: "loan-case-details", Component: LoanCaseDetails },
      { path: "loan-case-details/:caseId", Component: LoanCaseDetails },
      { path: "reports", Component: Reports },
      { path: "profile", Component: Profile },
      { path: "documents", Component: DocumentUpload },
      { path: "documents/:caseId", Component: DocumentUpload },
      { path: "ai-processing", Component: AIProcessing },
      { path: "ai-analysis", Component: AIAnalysis },
      { path: "ai-analysis/:caseId", Component: AIAnalysis },
      { path: "credit-appraisal-memo", Component: CreditAppraisalMemo },
      { path: "credit-intelligence/:caseId", Component: CreditIntelligence },
      { path: "explainable-ai/:caseId", Component: ExplainableAI },
      { path: "cam-report/:caseId", Component: CAMReport },
    ],
  },
  {
    path: "/application-manager",
    Component: ApplicationManagerLayout,
    children: [
      { index: true, Component: ApplicationManagerDashboard },
      { path: "dashboard", Component: ApplicationManagerDashboard },
      { path: "applications", Component: ApplicationManagement },
      { path: "applications/:caseId/documents", Component: CaseDocuments },
      { path: "document-tracking", Component: CaseDocuments },
      { path: "reports", Component: ApplicationManagerReports },
      { path: "profile", Component: ApplicationManagerProfile },
    ],
  },
]);
