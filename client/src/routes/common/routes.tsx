import ForgotPassword from "@/page/auth/ForgotPassword";
import GoogleOAuthFailure from "@/page/auth/GoogleOAuthFailure";
import Home from "@/page/home/Home";
import PrivacyPolicy from "@/page/policies/PrivacyPolicy";
import Profile from "@/page/profile/Profile";
import ResetPassword from "@/page/auth/ResetPassword";
import SignIn from "@/page/auth/Sign-in";
import SignUp from "@/page/auth/Sign-up";
import TermsOfService from "@/page/policies/TermsOfService";
import VerifyEmail from "@/page/auth/VerifyEmail";
import WorkspaceDashboard from "@/page/workspace/Dashboard";
import Members from "@/page/workspace/Members";
import ProjectDetails from "@/page/workspace/ProjectDetails";
import Settings from "@/page/workspace/Settings";
import Tasks from "@/page/workspace/Tasks";
import { AUTH_ROUTES, BASE_ROUTE, PROTECTED_ROUTES } from "./routePaths";
import InviteUser from "@/page/invite/InviteUser";

export const authenticationRoutePaths = [
  { path: AUTH_ROUTES.SIGN_IN, element: <SignIn /> },
  { path: AUTH_ROUTES.SIGN_UP, element: <SignUp /> },
  { path: AUTH_ROUTES.GOOGLE_OAUTH_CALLBACK, element: <GoogleOAuthFailure /> },
];

export const protectedRoutePaths = [
  { path: PROTECTED_ROUTES.WORKSPACE, element: <WorkspaceDashboard /> },
  { path: PROTECTED_ROUTES.TASKS, element: <Tasks /> },
  { path: PROTECTED_ROUTES.MEMBERS, element: <Members /> },
  { path: PROTECTED_ROUTES.SETTINGS, element: <Settings /> },
  { path: PROTECTED_ROUTES.PROJECT_DETAILS, element: <ProjectDetails /> },
  { path: PROTECTED_ROUTES.PROFILE, element: <Profile /> },
];

export const baseRoutePaths = [
  { path: BASE_ROUTE.HOME, element: <Home /> },
  { path: BASE_ROUTE.TERMS, element: <TermsOfService /> },
  { path: BASE_ROUTE.PRIVACY, element: <PrivacyPolicy /> },
  { path: BASE_ROUTE.FORGOT_PASSWORD, element: <ForgotPassword /> },
  { path: BASE_ROUTE.RESET_PASSWORD, element: <ResetPassword /> },
  { path: BASE_ROUTE.VERIFY_EMAIL, element: <VerifyEmail /> },
  { path: BASE_ROUTE.INVITE_URL, element: <InviteUser /> },
];
