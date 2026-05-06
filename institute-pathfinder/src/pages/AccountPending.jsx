import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function AccountPending() {
  const location = useLocation();
  const email = location?.state?.email;

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="w-full max-w-md">
        <div className="card-elevated p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold text-foreground">Your account is under review</h1>
            <p className="text-sm text-muted-foreground mt-2">
              You will be able to access the dashboard after admin approval.
            </p>
            {email ? (
              <p className="text-xs text-muted-foreground mt-3">
                Account: <span className="font-medium text-foreground">{email}</span>
              </p>
            ) : null}
          </div>

          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link to="/login">Back to Login</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/register">Register another account</Link>
            </Button>
          </div>

          <div className="mt-6 p-3 rounded-md bg-muted text-xs text-muted-foreground">
            If you are the admin, login using <span className="font-medium">admin@ticrm.com</span> and convert this inquiry.
          </div>
        </div>
      </div>
    </div>
  );
}

