import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Loader2, LogOut, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  ApiRequestError,
  currentUser,
  loginAccount,
  logoutAccount,
  readToken,
  registerAccount,
  storeToken,
  type ApiUser,
} from "@/lib/api";

function messageFor(error: unknown): string {
  if (error instanceof ApiRequestError) {
    if (error.status === 404 || error.status === 405) {
      return "Accounts need the live Div API. This static preview has no server attached.";
    }
    return error.message;
  }
  return "Could not reach the Div API. Please try again.";
}

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<ApiUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const token = readToken();
    if (!token) {
      setChecking(false);
      return;
    }
    currentUser(token)
      .then((result) => setUser(result.user))
      .catch(() => storeToken(null))
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await loginAccount(loginForm);
      storeToken(result.token);
      setUser(result.user);
    } catch (err) {
      setError(messageFor(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await registerAccount(signupForm);
      storeToken(result.token);
      setUser(result.user);
    } catch (err) {
      setError(messageFor(err));
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    const token = readToken();
    storeToken(null);
    setUser(null);
    if (token) {
      logoutAccount(token).catch(() => undefined);
    }
  };

  const displayName = user
    ? user.name ?? ([user.firstName, user.lastName].filter(Boolean).join(" ") || user.email)
    : "";

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow flex items-center justify-center p-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[400px]"
        >
          <div className="text-center mb-8">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Div logo" className="h-12 w-auto mx-auto mb-6" />
            <h1 className="text-3xl font-heading font-bold mb-2">Welcome to Div</h1>
            <p className="text-muted-foreground">The marketplace for human developers.</p>
          </div>
          <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8 shadow-xl">
            {checking ? (
              <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Checking your session…
              </div>
            ) : user ? (
              <div className="space-y-5 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <div>
                  <h2 className="font-heading text-xl font-bold">You are signed in</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{displayName}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Button className="w-full" onClick={() => setLocation("/developers")}>
                    Find a developer
                  </Button>
                  <Button variant="outline" className="w-full gap-2" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" /> Log out
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {error && (
                  <div className="mb-5 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <Tabs defaultValue="login" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-8 h-12 bg-muted/50 p-1">
                    <TabsTrigger value="login" className="rounded-md">Log In</TabsTrigger>
                    <TabsTrigger value="signup" className="rounded-md">Sign Up</TabsTrigger>
                  </TabsList>

                  <TabsContent value="login">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          required
                          className="bg-background"
                          value={loginForm.email}
                          onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                          disabled={busy}
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="password">Password</Label>
                          <span className="text-xs text-muted-foreground">8+ characters</span>
                        </div>
                        <Input
                          id="password"
                          type="password"
                          required
                          className="bg-background"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                          disabled={busy}
                        />
                      </div>
                      <Button type="submit" className="w-full mt-6 h-11" disabled={busy}>
                        {busy ? "Logging in…" : "Log In"}
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First name</Label>
                          <Input
                            id="firstName"
                            required
                            className="bg-background"
                            value={signupForm.firstName}
                            onChange={(e) => setSignupForm((f) => ({ ...f, firstName: e.target.value }))}
                            disabled={busy}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last name</Label>
                          <Input
                            id="lastName"
                            className="bg-background"
                            value={signupForm.lastName}
                            onChange={(e) => setSignupForm((f) => ({ ...f, lastName: e.target.value }))}
                            disabled={busy}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email address</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="you@example.com"
                          required
                          className="bg-background"
                          value={signupForm.email}
                          onChange={(e) => setSignupForm((f) => ({ ...f, email: e.target.value }))}
                          disabled={busy}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          required
                          minLength={8}
                          className="bg-background"
                          value={signupForm.password}
                          onChange={(e) => setSignupForm((f) => ({ ...f, password: e.target.value }))}
                          disabled={busy}
                        />
                      </div>
                      <Button type="submit" className="w-full mt-6 h-11" disabled={busy}>
                        {busy ? "Creating account…" : "Create Account"}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>

                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border"></span>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-4 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button variant="outline" type="button" className="w-full h-11 bg-background hover:bg-muted" asChild>
                  <a href="https://github.com" target="_blank" rel="noreferrer">
                    <Github className="w-5 h-5 mr-2" />
                    GitHub
                  </a>
                </Button>
              </>
            )}
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary">Back to Div</Link>
          </p>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
