import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/app/guards/ProtectedRoute";

import PublicLayout from "@/layouts/PublicLayout";
import MemberLayout from "@/layouts/MemberLayout";
import TrainerLayout from "@/layouts/TrainerLayout";
import AdminLayout from "@/layouts/AdminLayout";

import HomePage from "@/features/public/pages/HomePage";
import MembershipPage from "@/features/public/pages/MembershipPage";
import ClassesPage from "@/features/public/pages/ClassesPage";
import TrainersPage from "@/features/public/pages/TrainersPage";
import NutritionPage from "@/features/public/pages/NutritionPage";
import SuccessStoriesPage from "@/features/public/pages/SuccessStoriesPage";
import ContactPage from "@/features/public/pages/ContactPage";
import LoginPage from "@/features/public/pages/LoginPage";
import SignupPage from "@/features/public/pages/SignupPage";
import ForgotPasswordPage from "@/features/public/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/features/public/pages/ResetPasswordPage";

import MemberDashboard from "@/features/member/pages/MemberDashboard";
import MemberMembership from "@/features/member/pages/MemberMembership";
import MemberClasses from "@/features/member/pages/MemberClasses";
import MemberWorkouts from "@/features/member/pages/MemberWorkouts";
import MemberMeals from "@/features/member/pages/MemberMeals";
import MemberProgress from "@/features/member/pages/MemberProgress";
import MemberMessages from "@/features/member/pages/MemberMessages";
import MemberBilling from "@/features/member/pages/MemberBilling";
import MemberSettings from "@/features/member/pages/MemberSettings";

import TrainerDashboard from "@/features/trainer/pages/TrainerDashboard";
import TrainerClients from "@/features/trainer/pages/TrainerClients";
import TrainerWorkouts from "@/features/trainer/pages/TrainerWorkouts";
import TrainerMeals from "@/features/trainer/pages/TrainerMeals";
import TrainerProgress from "@/features/trainer/pages/TrainerProgress";
import TrainerMessages from "@/features/trainer/pages/TrainerMessages";

import AdminDashboard from "@/features/admin/pages/AdminDashboard";
import AdminMembers from "@/features/admin/members/pages/AdminMembers";
import AdminTrainers from "@/features/admin/pages/AdminTrainers";
import AdminPlans from "@/features/admin/pages/AdminPlans";
import AdminMemberships from "@/features/admin/memberships/pages/AdminMemberships";
import AdminClasses from "@/features/admin/pages/AdminClasses";
import AdminBookings from "@/features/admin/pages/AdminBookings";
import AdminWorkouts from "@/features/admin/pages/AdminWorkouts";
import AdminMeals from "@/features/admin/pages/AdminMeals";
import AdminPayments from "@/features/admin/pages/AdminPayments";
import AdminNotifications from "@/features/admin/pages/AdminNotifications";
import AdminReports from "@/features/admin/pages/AdminReports";
import AdminRoles from "@/features/admin/pages/AdminRoles";
import AdminCRM from "@/features/admin/pages/AdminCRM";
import AdminAnalytics from "@/features/admin/pages/AdminAnalytics";
import AdminAuditLog from "@/features/admin/pages/AdminAuditLog";
import AdminBranches from "@/features/admin/pages/AdminBranches";
import AdminCheckin from "@/features/admin/pages/AdminCheckin";

import NotFound from "@/app/pages/NotFound";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/trainers" element={<TrainersPage />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        <Route path="/success-stories" element={<SuccessStoriesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["member"]} />}>
        <Route element={<MemberLayout />}>
          <Route path="/member" element={<MemberDashboard />} />
          <Route path="/member/membership" element={<MemberMembership />} />
          <Route path="/member/classes" element={<MemberClasses />} />
          <Route path="/member/workouts" element={<MemberWorkouts />} />
          <Route path="/member/meals" element={<MemberMeals />} />
          <Route path="/member/progress" element={<MemberProgress />} />
          <Route path="/member/messages" element={<MemberMessages />} />
          <Route path="/member/billing" element={<MemberBilling />} />
          <Route path="/member/settings" element={<MemberSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["trainer"]} />}>
        <Route element={<TrainerLayout />}>
          <Route path="/trainer" element={<TrainerDashboard />} />
          <Route path="/trainer/clients" element={<TrainerClients />} />
          <Route path="/trainer/workouts" element={<TrainerWorkouts />} />
          <Route path="/trainer/meals" element={<TrainerMeals />} />
          <Route path="/trainer/progress" element={<TrainerProgress />} />
          <Route path="/trainer/messages" element={<TrainerMessages />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/members" element={<AdminMembers />} />
          <Route path="/admin/trainers" element={<AdminTrainers />} />
          <Route path="/admin/plans" element={<AdminPlans />} />
          <Route path="/admin/memberships" element={<AdminMemberships />} />
          <Route path="/admin/classes" element={<AdminClasses />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/workouts" element={<AdminWorkouts />} />
          <Route path="/admin/meals" element={<AdminMeals />} />
          <Route path="/admin/payments" element={<AdminPayments />} />
          <Route path="/admin/crm" element={<AdminCRM />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/checkin" element={<AdminCheckin />} />
          <Route path="/admin/branches" element={<AdminBranches />} />
          <Route path="/admin/notifications" element={<AdminNotifications />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/audit" element={<AdminAuditLog />} />
          <Route path="/admin/roles" element={<AdminRoles />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}