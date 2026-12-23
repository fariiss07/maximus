import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Better Auth ovdje prima zahtjeve za prijavu i odjavu.
export const { GET, POST } = toNextJsHandler(auth);
