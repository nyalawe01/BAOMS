import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { SignInPage } from '@/features/auth/pages/SignInPage';

const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const PasswordResetPage = lazy(() => import('@/features/auth/pages/PasswordResetPage').then((m) => ({ default: m.PasswordResetPage })));
const AccountDeactivatedPage = lazy(() => import('@/features/auth/pages/AccountDeactivatedPage').then((m) => ({ default: m.AccountDeactivatedPage })));
const AccessDeniedPage = lazy(() => import('@/features/auth/pages/AccessDeniedPage').then((m) => ({ default: m.AccessDeniedPage })));
const UserManagementPage = lazy(() => import('@/features/users/UserManagementPage').then((m) => ({ default: m.UserManagementPage })));
const DocumentsPage = lazy(() => import('@/features/documents/pages/DocumentsPage').then((m) => ({ default: m.DocumentsPage })));
const UploadDocumentPage = lazy(() => import('@/features/documents/pages/UploadDocumentPage').then((m) => ({ default: m.UploadDocumentPage })));
const ProjectsPage = lazy(() => import('@/features/projects/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const ProjectWorkspacePage = lazy(() => import('@/features/projects/pages/ProjectWorkspacePage').then((m) => ({ default: m.ProjectWorkspacePage })));
const ProjectEnginePage = lazy(() => import('@/features/projects/dynamic/ProjectEnginePage').then((m) => ({ default: m.ProjectEnginePage })));
const RegisterProjectPage = lazy(() => import('@/features/projects/pages/RegisterProjectPage').then((m) => ({ default: m.RegisterProjectPage })));
const RecordActivityPage = lazy(() => import('@/features/projects/pages/RecordActivityPage').then((m) => ({ default: m.RecordActivityPage })));
const ActivityCalendarPage = lazy(() => import('@/features/projects/pages/ActivityCalendarPage').then((m) => ({ default: m.ActivityCalendarPage })));
const FinancePage = lazy(() => import('@/features/finance/pages/FinancePage').then((m) => ({ default: m.FinancePage })));
const CreateFinancialRequestPage = lazy(() => import('@/features/finance/pages/CreateFinancialRequestPage').then((m) => ({ default: m.CreateFinancialRequestPage })));
const RecordPaymentPage = lazy(() => import('@/features/finance/pages/RecordPaymentPage').then((m) => ({ default: m.RecordPaymentPage })));
const ProcurementPage = lazy(() => import('@/features/procurement/pages/ProcurementPage').then((m) => ({ default: m.ProcurementPage })));
const IssuePurchaseOrderPage = lazy(() => import('@/features/procurement/pages/IssuePurchaseOrderPage').then((m) => ({ default: m.IssuePurchaseOrderPage })));
const RegisterVendorPage = lazy(() => import('@/features/procurement/pages/RegisterVendorPage').then((m) => ({ default: m.RegisterVendorPage })));
const HrPage = lazy(() => import('@/features/hr/pages/HrPage').then((m) => ({ default: m.HrPage })));
const RegisterStaffPage = lazy(() => import('@/features/hr/pages/RegisterStaffPage').then((m) => ({ default: m.RegisterStaffPage })));
const HrDepartmentsPage = lazy(() => import('@/features/hr/pages/HrDepartmentsPage').then((m) => ({ default: m.HrDepartmentsPage })));
const HrOnboardingPage = lazy(() => import('@/features/hr/pages/HrOnboardingPage').then((m) => ({ default: m.HrOnboardingPage })));
const HrLeavePage = lazy(() => import('@/features/hr/pages/HrLeavePage').then((m) => ({ default: m.HrLeavePage })));
const HrContractsPage = lazy(() => import('@/features/hr/pages/HrContractsPage').then((m) => ({ default: m.HrContractsPage })));
const HrPerformancePage = lazy(() => import('@/features/hr/pages/HrPerformancePage').then((m) => ({ default: m.HrPerformancePage })));
const HrDocumentsPage = lazy(() => import('@/features/hr/pages/HrDocumentsPage').then((m) => ({ default: m.HrDocumentsPage })));
const HrApprovalsPage = lazy(() => import('@/features/hr/pages/HrApprovalsPage').then((m) => ({ default: m.HrApprovalsPage })));
const HrReportsPage = lazy(() => import('@/features/hr/pages/HrReportsPage').then((m) => ({ default: m.HrReportsPage })));
const NotificationsPage = lazy(() => import('@/pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage })));
const CorrespondencePage = lazy(() => import('@/features/correspondence/pages/CorrespondencePage').then((m) => ({ default: m.CorrespondencePage })));
const ReportsPage = lazy(() => import('@/features/reporting/pages/ReportsPage').then((m) => ({ default: m.ReportsPage })));
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const OrganizationPage = lazy(() => import('@/features/organization/pages/OrganizationPage').then((m) => ({ default: m.OrganizationPage })));
const MonitoringEvaluationPage = lazy(() => import('@/features/me/pages/MonitoringEvaluationPage').then((m) => ({ default: m.MonitoringEvaluationPage })));
const ApprovalsPage = lazy(() => import('@/features/approvals/pages/ApprovalsPage').then((m) => ({ default: m.ApprovalsPage })));
const SampleDashboard = lazy(() => import('@/components/dashboard/SampleDashboard').then((m) => ({ default: m.SampleDashboard })));
const ProjectManagerDashboard = lazy(() => import('@/components/dashboard/ProjectManagerDashboard').then((m) => ({ default: m.ProjectManagerDashboard })));
const DesignSystemPreview = lazy(() => import('@/components/preview/DesignSystemPreview').then((m) => ({ default: m.DesignSystemPreview })));
const FoundationDashboard = lazy(() => import('@/components/FoundationDashboard').then((m) => ({ default: m.FoundationDashboard })));

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[50vh] w-full items-center justify-center p-6">
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="h-9 w-9 rounded-full border-2 border-slate-200 border-t-[#D68904] animate-spin" />
      <p className="text-xs font-medium text-slate-500">Loading module...</p>
    </div>
  </div>
);

const AuthenticatedShellLayout: React.FC = () => {
  return (
    <ProtectedRoute>
      <AppShell>
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </AppShell>
    </ProtectedRoute>
  );
};

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Standalone Authentication & Lifecycle Routes */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reset-password" element={<PasswordResetPage />} />
        <Route path="/account-deactivated" element={<AccountDeactivatedPage />} />

      {/* Authenticated Application Shell Routes */}
      <Route element={<AuthenticatedShellLayout />}>
        <Route path="/" element={<SampleDashboard />} />
        <Route path="/dashboard" element={<SampleDashboard />} />
        <Route path="/dashboard/pm" element={<ProjectManagerDashboard />} />
        <Route path="/dashboard/project-manager" element={<ProjectManagerDashboard />} />
        <Route
          path="/design-system"
          element={
            <ProtectedRoute requiredRoles={['system_admin']}>
              <DesignSystemPreview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/foundation"
          element={
            <ProtectedRoute requiredRoles={['system_admin']}>
              <FoundationDashboard />
            </ProtectedRoute>
          }
        />

        {/* Administrator User Management with Server-authoritative Guard */}
        <Route
          path="/users"
          element={
            <ProtectedRoute requiredPermissions={['users.view']}>
              <UserManagementPage />
            </ProtectedRoute>
          }
        />

        <Route path="/access-denied" element={<AccessDeniedPage />} />

        {/* Organization Governance Module */}
        <Route
          path="/organization"
          element={
            <ProtectedRoute requiredPermissions={['departments.view']}>
              <OrganizationPage />
            </ProtectedRoute>
          }
        />

        {/* Centralized Executive Approvals Inbox */}
        <Route
          path="/approvals"
          element={
            <ProtectedRoute>
              <ApprovalsPage />
            </ProtectedRoute>
          }
        />

        {/* M&E & Impact Module */}
        <Route
          path="/me-impact"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <MonitoringEvaluationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/me"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <MonitoringEvaluationPage />
            </ProtectedRoute>
          }
        />

        {/* Documents & Records Management Module */}
        <Route
          path="/documents"
          element={
            <ProtectedRoute requiredPermissions={['documents.view']}>
              <DocumentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/documents/upload"
          element={
            <ProtectedRoute requiredPermissions={['documents.upload']}>
              <UploadDocumentPage />
            </ProtectedRoute>
          }
        />
        {/* Projects & Programs Management Module */}
        <Route
          path="/projects"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/new"
          element={
            <ProtectedRoute requiredPermissions={['projects.create']}>
              <RegisterProjectPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/planning"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="planning" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/activities"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="activities" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/tasks"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="tasks" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/field-updates"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="field-updates" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/team"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="team" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/beneficiaries"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="beneficiaries" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/risks"
          element={<Navigate to="/projects" replace />}
        />
        <Route
          path="/projects/budgets"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="budgets" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/reports"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="reports" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/documents"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectsPage initialTab="documents" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/:id/engine"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectEnginePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/:id/activities/new"
          element={
            <ProtectedRoute requiredPermissions={['projects.report']}>
              <RecordActivityPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/activities/new"
          element={
            <ProtectedRoute requiredPermissions={['projects.report']}>
              <RecordActivityPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/calendar"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ActivityCalendarPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ActivityCalendarPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute requiredPermissions={['projects.view']}>
              <ProjectWorkspacePage />
            </ProtectedRoute>
          }
        />
        {/* Finance & Budget Management Module */}
        <Route
          path="/finance"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/budgets"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="budgets" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/income"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="income" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/expenditure"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="requests" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/transactions"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="transactions" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/projects"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="projects" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/procurement"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="procurement" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/approvals"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="approvals" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/documents"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="documents" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/reports"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="reports" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/statutory"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <FinancePage initialTab="statutory" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/requisitions/new"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <CreateFinancialRequestPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance/payments/new"
          element={
            <ProtectedRoute requiredPermissions={['finance.view']}>
              <RecordPaymentPage />
            </ProtectedRoute>
          }
        />
        {/* Procurement & Supply Chain Module */}
        <Route
          path="/procurement"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/requests"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="requests" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/plans"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="plans" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/quotations"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="quotations" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/vendors"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="vendors" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/orders"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="orders" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/receiving"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="receiving" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/inventory"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="inventory" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/evaluation"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="evaluation" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/approvals"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="approvals" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/invoices"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="invoices" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/documents"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="documents" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/reports"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <ProcurementPage initialTab="reports" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/orders/new"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <IssuePurchaseOrderPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/procurement/vendors/new"
          element={
            <ProtectedRoute requiredPermissions={['procurement.view']}>
              <RegisterVendorPage />
            </ProtectedRoute>
          }
        />
        {/* Human Resources & Staff Administration Module */}
        <Route
          path="/hr"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/staff/new"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <RegisterStaffPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/departments"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrDepartmentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/onboarding"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrOnboardingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/leave"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrLeavePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/contracts"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrContractsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/performance"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrPerformancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/documents"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrDocumentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/approvals"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrApprovalsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/reports"
          element={
            <ProtectedRoute requiredPermissions={['hr.view']}>
              <HrReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <NotificationsPage />
            </ProtectedRoute>
          }
        />
        {/* Correspondence & Meetings Module */}
        <Route
          path="/correspondence"
          element={
            <ProtectedRoute requiredPermissions={['correspondence.view']}>
              <CorrespondencePage />
            </ProtectedRoute>
          }
        />
        {/* Reports & Analytics Engine */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute requiredPermissions={['reports.view']}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/audit-logs" element={<Navigate to="/" replace />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/:userId" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};
