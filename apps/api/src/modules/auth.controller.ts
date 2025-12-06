import { Body, Controller, Get, Post, Query, Res } from "@nestjs/common";
import { USERS, OTP_STORE } from "../data/db";
import bcrypt from "bcryptjs";
import type { Response } from "express";

@Controller("/auth")
export class AuthController {
  @Post("/signup")
  signup(@Body() body: { email?: string; phone?: string; password?: string }) {
    const id = `u_${Date.now()}`;
    const passwordHash = body.password ? bcrypt.hashSync(body.password, 10) : undefined;
    const user = { id, email: body.email, phone: body.phone, role: "user" as const, passwordHash };
    USERS.push(user);
    return { user, token: `dev-token-${id}` };
  }

  @Post("/login")
  login(@Body() body: { email?: string; phone?: string }) {
    const user = USERS.find((u) => u.email === body.email || u.phone === body.phone);
    if (!user) {
      return { error: "not_found" };
    }
    return { user, token: `dev-token-${user.id}` };
  }

  @Post("/login/password")
  loginWithPassword(@Body() body: { email?: string; id?: string; password: string }) {
    const email = body.email?.trim();
    const id = body.id?.trim();
    let user = USERS.find((u) => (email ? u.email === email : false) || (id ? u.id === id : false));
    if (!user) {
      if (email) {
        const id = `u_${Date.now()}`;
        const passwordHash = bcrypt.hashSync(body.password, 10);
        const newUser = { id, email, role: "user" as const, passwordHash } as any;
        USERS.push(newUser);
        return { user: newUser, token: `dev-token-${newUser.id}` };
      }
      return { error: "invalid_credentials" };
    }
    if (!user.passwordHash) {
      user.passwordHash = bcrypt.hashSync(body.password, 10);
      return { user, token: `dev-token-${user.id}` };
    }
    const ok = bcrypt.compareSync(body.password, user.passwordHash);
    if (!ok) return { error: "invalid_credentials" };
    return { user, token: `dev-token-${user.id}` };
  }

  @Post("/otp/send")
  sendOtp(@Body() body: { phone: string }) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 5 * 60 * 1000;
    OTP_STORE[body.phone] = { code, expiresAt };
    const dev = process.env.NODE_ENV !== "production";
    return { status: "sent", devCode: dev ? code : undefined, expiresInSec: 300 };
  }

  @Post("/otp/verify")
  verifyOtp(@Body() body: { phone: string; code: string }) {
    const entry = OTP_STORE[body.phone];
    if (!entry || entry.expiresAt < Date.now() || entry.code !== body.code) return { error: "invalid_otp" };
    const user = USERS.find((u) => u.phone === body.phone) || (() => {
      const id = `u_${Date.now()}`;
      const u = { id, phone: body.phone, role: "user" as const };
      USERS.push(u);
      return u;
    })();
    delete OTP_STORE[body.phone];
    return { user, token: `dev-token-${user.id}` };
  }

  @Get("/google")
  google(@Res() res: Response, @Query("redirect") redirect?: string) {
    const id = `u_${Date.now()}`;
    const user = { id, email: `google_user_${id}@example.dev`, role: "user" as const };
    USERS.push(user);
    const token = `dev-token-${user.id}`;
    const base = process.env.WEB_URL || "http://localhost:3000";
    const target = redirect || `${base}/login`;
    res.redirect(`${target}?token=${encodeURIComponent(token)}`);
  }
}

