"use server"

import { db } from "@/lib/db"
import { signups } from "@/lib/db/schema"
import { Resend } from "resend"

type SignupResult = { success: boolean; error?: string }

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function notify(source: string, email: string, name?: string) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.NOTIFY_EMAIL
  // Skip silently if email isn't configured — the signup is still saved.
  if (!apiKey || !to) {
    console.log("[v0] Email notification skipped: RESEND_API_KEY or NOTIFY_EMAIL not set")
    return
  }

  try {
    const resend = new Resend(apiKey)
    const label = source === "signup" ? "New account signup" : "New waitlist signup"
    await resend.emails.send({
      from: "CleanCode AI <onboarding@resend.dev>",
      to,
      subject: `${label}: ${email}`,
      text: `${label}\n\nEmail: ${email}${name ? `\nName: ${name}` : ""}\nSource: ${source}\nTime: ${new Date().toISOString()}`,
    })
  } catch (err) {
    console.log("[v0] Failed to send notification email:", (err as Error).message)
  }
}

export async function joinWaitlist(email: string): Promise<SignupResult> {
  const clean = email.trim().toLowerCase()
  if (!emailRegex.test(clean)) {
    return { success: false, error: "Please enter a valid email address." }
  }

  try {
    await db.insert(signups).values({ email: clean, source: "waitlist" }).onConflictDoNothing()
    await notify("waitlist", clean)
    return { success: true }
  } catch (err) {
    console.log("[v0] joinWaitlist error:", (err as Error).message)
    return { success: false, error: "Something went wrong. Please try again." }
  }
}

export async function registerSignup(input: {
  name: string
  email: string
}): Promise<SignupResult> {
  const name = input.name.trim()
  const email = input.email.trim().toLowerCase()
  if (!name) return { success: false, error: "Please enter your name." }
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address." }
  }

  try {
    await db.insert(signups).values({ name, email, source: "signup" }).onConflictDoNothing()
    await notify("signup", email, name)
    return { success: true }
  } catch (err) {
    console.log("[v0] registerSignup error:", (err as Error).message)
    return { success: false, error: "Something went wrong. Please try again." }
  }
}
