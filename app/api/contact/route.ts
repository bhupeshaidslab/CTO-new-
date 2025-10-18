import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIdentifier(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const [first] = forwardedFor.split(",");
    if (first) {
      return first.trim();
    }
  }

  const realIp = request.headers.get("x-real-ip") ?? request.headers.get("cf-connecting-ip");
  if (realIp) {
    return realIp.trim();
  }

  return request.ip ?? "anonymous";
}

export async function POST(request: NextRequest) {
  const identifier = getClientIdentifier(request);
  const rateLimit = checkRateLimit(identifier);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: "We have received quite a few messages from you. Please wait a moment before trying again."
      },
      {
        status: 429,
        headers: rateLimit.retryAfter ? { "Retry-After": String(rateLimit.retryAfter) } : undefined
      }
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "We could not read your request payload. Please try submitting the form again."
      },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(payload);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;

    if (fieldErrors.honeypot) {
      // Silently accept honeypot submissions to avoid signalling spam detection.
      return NextResponse.json({ success: true, message: "Thanks for reaching out." });
    }

    const errors = Object.entries(fieldErrors).reduce<Record<string, string>>((accumulator, [key, messages]) => {
      if (!messages || messages.length === 0) {
        return accumulator;
      }

      if (key === "honeypot") {
        return accumulator;
      }

      accumulator[key] = messages[0];
      return accumulator;
    }, {});

    return NextResponse.json(
      {
        success: false,
        message: "Please review the highlighted fields and try again.",
        errors
      },
      { status: 422 }
    );
  }

  const submission = parsed.data;

  // Placeholder: enqueue an email, store in CRM, etc.
  void submission;

  return NextResponse.json({
    success: true,
    message: "Thanks for your note. The Aurora team will be in touch within two business days.",
    data: { receivedAt: new Date().toISOString() }
  });
}
