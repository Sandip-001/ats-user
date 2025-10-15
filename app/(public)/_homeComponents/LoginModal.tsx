"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useAuth } from "@/app/provider";
import { Lock, Mail } from "lucide-react";

export default function LoginModal() {
  const { openLoginModal, setOpenLoginModal, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <Dialog open={openLoginModal} onOpenChange={setOpenLoginModal}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50 text-white shadow-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-emerald-400">
            Welcome Back 👋
          </DialogTitle>
          <p className="text-center text-sm text-gray-400 mt-1">
            Please login to continue
          </p>
        </DialogHeader>

        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <div className="relative">
            <Mail className="absolute left-3 top-2 w-5 h-5 text-gray-400" />
            <Input
              type="email"
              placeholder="Email address"
              className="pl-10 bg-gray-800/70 border-gray-700 focus:ring-emerald-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-2 w-5 h-5 text-gray-400" />
            <Input
              type="password"
              placeholder="Password"
              className="pl-10 bg-gray-800/70 border-gray-700 focus:ring-emerald-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            Login
          </Button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-3">
          Forgot password?{" "}
          <a href="#" className="text-emerald-400 hover:underline">
            Reset here
          </a>
        </p>
      </DialogContent>
    </Dialog>
  );
}
