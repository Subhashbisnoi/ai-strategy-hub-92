import { GoogleOAuthProvider } from "@react-oauth/google";
import Login from "./Login";

/** Google's sign-in script loads only here, so public pages do not contact it. */
const LoginRoute = () => (
  <GoogleOAuthProvider clientId="426227223924-a2sqq0hug114ljvo3iqgidliufrihntf.apps.googleusercontent.com">
    <Login />
  </GoogleOAuthProvider>
);

export default LoginRoute;
