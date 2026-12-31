import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { PartnerApplicationValues } from "./partnerApplicationRules";
import { sendNotification, sendEmailTo, isEmailConfigured } from "./email";
import { ORG, FDACS_DISCLOSURE, FL_REG_LINE, TAX_NOTE } from "./site";

export type ContactSubmission = {
  name: string;
  email: string;
  phone?: string;
  intent: string;
  message: string;
};

/**
 * Persist a contact/volunteer/partner submission to Supabase (the source of
 * truth). If Resend is also configured, send an inbox notification too. Falls
 * back to a server log when nothing is configured, so the form always succeeds
 * in dev. Throws only on a real, configured-backend failure.
 */
export async function saveContactSubmission(sub: ContactSubmission) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const { error } = await supabase!.from("contact_submissions").insert({
      name: sub.name,
      email: sub.email,
      phone: sub.phone || null,
      intent: sub.intent,
      message: sub.message,
    });
    if (error) throw new Error(`Supabase insert failed: ${error.message}`);
    stored = true;
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: `Website contact · ${sub.intent} · ${sub.name}`,
      replyTo: sub.email,
      text: [
        `New contact form submission`,
        `Intent: ${sub.intent}`,
        `Name: ${sub.name}`,
        `Email: ${sub.email}`,
        `Phone: ${sub.phone || "(not provided)"}`,
        ``,
        sub.message,
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] No storage configured: contact submission logged only:\n${JSON.stringify(
        sub,
        null,
        2,
      )}`,
    );
  }
  return { stored };
}

export type PartnerRequest = {
  orgName: string;
  contactName: string;
  email: string;
  phone?: string;
  is501c3: boolean;
  childDetails?: string;
  goodsNeeded: string;
  urgency: string;
  fulfillmentPref?: string;
  message?: string;
};

/**
 * Persist a partner goods request (the direct, in-kind provision channel) to
 * Supabase, and notify the inbox if Resend is configured. Mirrors
 * saveContactSubmission, with one addition: if the `partner_requests` table
 * doesn't exist yet (migration 0004 not run — Postgres error 42P01), we degrade
 * to the log/notify path instead of throwing, so the form keeps working on a
 * fresh deploy before the table is created.
 */
export async function savePartnerRequest(req: PartnerRequest) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const { error } = await supabase!.from("partner_requests").insert({
      org_name: req.orgName,
      contact_name: req.contactName,
      email: req.email,
      phone: req.phone || null,
      is_501c3: req.is501c3,
      child_details: req.childDetails || null,
      goods_needed: req.goodsNeeded,
      urgency: req.urgency,
      fulfillment_pref: req.fulfillmentPref || null,
      message: req.message || null,
    });
    // Migration 0004 not run yet → the table is missing. Postgres reports this
    // as 42P01 (undefined_table); PostgREST reports PGRST205 ("not in the schema
    // cache"). Treat either as a soft miss and fall through to the notify/log
    // path rather than failing the submission.
    const missingTable =
      error?.code === "42P01" ||
      error?.code === "PGRST205" ||
      /schema cache|could not find the table|does not exist/i.test(
        error?.message ?? "",
      );
    if (error && !missingTable) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: `Partner request · ${req.orgName} · ${req.urgency}`,
      replyTo: req.email,
      text: [
        `New partner goods request`,
        `Organization: ${req.orgName}`,
        `501(c)(3) attested: ${req.is501c3 ? "yes" : "no / not confirmed"}`,
        `Contact: ${req.contactName}`,
        `Email: ${req.email}`,
        `Phone: ${req.phone || "(not provided)"}`,
        `Urgency: ${req.urgency}`,
        `Fulfillment preference: ${req.fulfillmentPref || "(not specified)"}`,
        ``,
        `Child details: ${req.childDetails || "(none provided)"}`,
        `Goods needed: ${req.goodsNeeded}`,
        ``,
        req.message || "(no additional message)",
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Partner request not persisted (table missing or no storage): logged only:\n${JSON.stringify(
        req,
        null,
        2,
      )}`,
    );
  }
  return { stored };
}

/** True when the error means the target table hasn't been migrated yet:
 *  Postgres 42P01 (undefined_table) or PostgREST PGRST205 (schema cache). */
function isMissingTable(error: { code?: string; message?: string } | null) {
  return (
    error?.code === "42P01" ||
    error?.code === "PGRST205" ||
    /schema cache|could not find the table|does not exist/i.test(
      error?.message ?? "",
    )
  );
}

export type BinHostRequest = {
  orgName: string;
  contactName: string;
  email: string;
  phone?: string;
  orgType: string;
  /** 'bin' (standing bin) or 'drive' (one-time drive, e.g. Fill a Duffel). */
  requestType: string;
  location: string;
  indoorOk: boolean;
  footTraffic?: string;
  timing?: string;
  message?: string;
};

/** Persist a host-a-bin request; degrades to notify/log pre-migration. */
export async function saveBinHostRequest(req: BinHostRequest) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const row = {
      org_name: req.orgName,
      contact_name: req.contactName,
      email: req.email,
      phone: req.phone || null,
      org_type: req.orgType,
      request_type: req.requestType,
      location: req.location,
      indoor_ok: req.indoorOk,
      foot_traffic: req.footTraffic || null,
      timing: req.timing || null,
      message: req.message || null,
    };
    let { error } = await supabase!.from("bin_host_requests").insert(row);
    // Pre-migration-0014 fallback: retry without request_type if the column
    // does not exist yet (same graceful pattern as the designation column).
    if (error && /request_type/.test(error.message)) {
      const { request_type: _omit, ...withoutType } = row;
      void _omit;
      ({ error } = await supabase!.from("bin_host_requests").insert(withoutType));
    }
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: `${req.requestType === "drive" ? "Drive request" : "Bin host request"} · ${req.orgName} (${req.orgType})`,
      replyTo: req.email,
      text: [
        req.requestType === "drive"
          ? `New one-time DRIVE request`
          : `New host-a-bin request`,
        `Organization: ${req.orgName} (${req.orgType})`,
        `Contact: ${req.contactName}`,
        `Email: ${req.email}`,
        `Phone: ${req.phone || "(not provided)"}`,
        `Location: ${req.location}`,
        `Indoor placement available: ${req.indoorOk ? "yes" : "no"}`,
        `Foot traffic: ${req.footTraffic || "(not provided)"}`,
        `Timing: ${req.timing || "(not provided)"}`,
        ``,
        req.message || "(no additional message)",
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Bin host request not persisted: logged only:\n${JSON.stringify(req, null, 2)}`,
    );
  }
  return { stored };
}

export type PickupRequest = {
  name: string;
  email: string;
  phone?: string;
  pickupArea: string;
  items: string;
  volume?: string;
  windows?: string;
  message?: string;
};

/** Persist a donor pickup request (bin QR target); degrades pre-migration. */
/**
 * Confirmation email to the pickup requester (added 9/8, founder-approved).
 * Carries the same coverage contract as /pickup: in-area requests get a
 * scheduling reply, farther-away requests are welcomed as expansion signal
 * with nothing promised. NOT a donation receipt (no goods received yet, so
 * no receipt number and no tax language). FDACS disclosure included per the
 * regulator's guidance that it extends to acknowledgment emails; the URL
 * stays plain text, never linked or tracked.
 */
function buildPickupConfirmation(req: PickupRequest) {
  return [
    `Hi ${req.name},`,
    ``,
    `We received your pickup request. Thank you for giving your family's outgrown things a second purpose.`,
    ``,
    `What you told us:`,
    `Pickup area: ${req.pickupArea}`,
    `Items: ${req.items}`,
    ``,
    `If you are in Martin County, we will reply to this email to confirm a time that works. Outside Martin County? We'll make arrangements whenever we can. Pickups run as volunteer capacity allows.`,
    ``,
    `Farther away? Thank you all the more. We are growing, and knowing where donors are helps us decide where we go next.`,
    ``,
    `When we receive your goods, we will make sure you get your donation receipt.`,
    ``,
    FDACS_DISCLOSURE,
    ``,
    `The Children's Collective of Florida`,
    `ChildrensCollectiveFL.org | (772) 202-0554 | ${ORG.email}`,
  ].join("\n");
}

export async function savePickupRequest(req: PickupRequest) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const { error } = await supabase!.from("pickup_requests").insert({
      name: req.name,
      email: req.email,
      phone: req.phone || null,
      pickup_area: req.pickupArea,
      items: req.items,
      volume: req.volume || null,
      windows: req.windows || null,
      message: req.message || null,
    });
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  // Requester confirmation is best-effort: a failed send must never fail the
  // request (the row and the org notification are the critical path).
  if (isEmailConfigured()) {
    try {
      await sendEmailTo({
        to: req.email,
        subject: "We received your pickup request",
        replyTo: ORG.email,
        text: buildPickupConfirmation(req),
      });
    } catch (err) {
      console.error("[forms] Pickup confirmation email failed:", err);
    }
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: `Pickup request · ${req.name} · ${req.pickupArea}`,
      replyTo: req.email,
      text: [
        `New goods pickup request`,
        `Name: ${req.name}`,
        `Email: ${req.email}`,
        `Phone: ${req.phone || "(not provided)"}`,
        `Pickup area: ${req.pickupArea}`,
        `Items: ${req.items}`,
        `Approximate volume: ${req.volume || "(not provided)"}`,
        `Preferred windows: ${req.windows || "(not provided)"}`,
        ``,
        req.message || "(no additional message)",
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Pickup request not persisted: logged only:\n${JSON.stringify(req, null, 2)}`,
    );
  }
  return { stored };
}

export type VolunteerSignup = {
  name: string;
  email: string;
  phone?: string;
  interests: string[];
  availability: string;
  adult: boolean;
  message?: string;
};

/** Persist a volunteer interest signup; degrades pre-migration. */
export async function saveVolunteerSignup(req: VolunteerSignup) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const { error } = await supabase!.from("volunteer_signups").insert({
      name: req.name,
      email: req.email,
      phone: req.phone || null,
      interests: req.interests.join(", "),
      availability: req.availability,
      adult: req.adult,
      message: req.message || null,
    });
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: `Volunteer interest · ${req.name}`,
      replyTo: req.email,
      text: [
        `New volunteer interest signup`,
        `Name: ${req.name}`,
        `Email: ${req.email}`,
        `Phone: ${req.phone || "(not provided)"}`,
        `Interests: ${req.interests.join(", ") || "(none selected)"}`,
        `Availability: ${req.availability}`,
        `18 or older: ${req.adult ? "yes" : "NO (follow up required)"}`,
        ``,
        req.message || "(no additional message)",
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Volunteer signup not persisted: logged only:\n${JSON.stringify(req, null, 2)}`,
    );
  }
  return { stored };
}

/**
 * Everything the hardened application collects (rules module shape), plus the
 * fields the API derives: is501c3 (true once the typed signature is complete),
 * the optional free-text message, and gated logo permission.
 */
export type PartnerApplication = PartnerApplicationValues & {
  is501c3: boolean;
  message?: string;
  logoUsePermitted: boolean;
};

const PUBLICITY_LABELS: Record<string, string> = {
  may_name: "Yes, may name publicly",
  may_name_with_review: "Yes, with review before publishing",
  do_not_name: "Do NOT name publicly",
};

/** Persist a formal 501(c)(3) partnership application; degrades pre-migration. */
export async function savePartnerApplication(req: PartnerApplication) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    // Columns that existed before migration 0015. The insert retries with
    // only these if 0015 has not run yet (PostgREST reports an unknown
    // column), so the form never breaks while the migration is pending;
    // the notification email below always carries every field regardless.
    const baseRow = {
      org_legal_name: req.orgLegalName,
      ein: req.ein,
      fdacs_reg: req.fdacsReg || null,
      website: req.website || null,
      mission: req.mission,
      counties: req.counties,
      contact_name: req.contactName,
      contact_title: req.contactTitle,
      email: req.email,
      phone: req.phone || null,
      is_501c3: req.is501c3,
      needs: req.needs,
      volume_estimate: req.volumeEstimate || null,
      vetting_ack: req.vettingAck,
      message: req.message || null,
      publicity_preference: req.publicityPreference,
      logo_use_permitted: req.logoUsePermitted,
      // Media approvals go through the authorized signer (founder ruling
      // 2026-10-16); the 0008 media_contact columns stay for legacy rows.
    };
    const fullRow = {
      ...baseRow,
      fdacs_status: req.fdacsStatus || null,
      fdacs_exemption_basis: req.fdacsExemptionBasis || null,
      sunbiz_doc: req.sunbizDoc || null,
      street_address: req.streetAddress || null,
      city: req.city || null,
      state: req.state || null,
      zip: req.zip || null,
      referral_sources: req.referralSources || null,
      goods_direct_ack: req.goodsDirectAck,
      child_privacy_ack: req.childPrivacyAck,
      related_party: req.relatedParty === "yes",
      related_party_detail: req.relatedPartyDetail || null,
      irs_letter_url: req.irsLetterUrl || null,
      signer_name: req.signerName || null,
      signer_title: req.signerTitle || null,
      signer_date: req.signerDate || null,
    };
    let { error } = await supabase!
      .from("partner_applications")
      .insert(fullRow);
    if (error && /column|schema cache/i.test(error.message)) {
      ({ error } = await supabase!
        .from("partner_applications")
        .insert(baseRow));
    }
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  if (isEmailConfigured()) {
    // Field order fixed by the form-hardening brief (2026-10-15). Required
    // values the route validated print as given; a gap that slips through a
    // degrade path is flagged loudly, never hidden.
    const req_ = (v: string) => v || "(NOT PROVIDED)";
    const opt = (v: string | undefined) => v || "(not provided)";
    const fdacsLine =
      req.fdacsStatus === "exempt"
        ? `Exemption claimed: ${req_(req.fdacsExemptionBasis)}`
        : req_(req.fdacsReg);
    await sendNotification({
      subject: `Partnership APPLICATION · ${req.orgLegalName}`,
      replyTo: req.email,
      text: [
        `New 501(c)(3) partnership application`,
        `Organization legal name: ${req_(req.orgLegalName)}`,
        `EIN: ${req_(req.ein)}`,
        `FDACS reg: ${fdacsLine}`,
        `Sunbiz #: ${opt(req.sunbizDoc)}`,
        `Address: ${req_(req.streetAddress)}, ${req_(req.city)}, ${req_(req.state)} ${req_(req.zip)}`,
        `Phone: ${req_(req.phone)}`,
        `Website: ${opt(req.website)}`,
        `Counties served: ${req_(req.counties)}`,
        `Contact: ${req_(req.contactName)} (${req_(req.contactTitle)})`,
        `Email: ${req_(req.email)}`,
        ``,
        `Referral sources: ${req_(req.referralSources)}`,
        ``,
        `Volume estimate: ${opt(req.volumeEstimate)}`,
        `Goods given to children/families, never sold/traded/exchanged: ${req.goodsDirectAck ? "yes" : "NO (NOT PROVIDED)"}`,
        `Child privacy (ages and sizes only): ${req.childPrivacyAck ? "yes" : "NO (NOT PROVIDED)"}`,
        `Related party: ${
          req.relatedParty === "yes"
            ? `YES: ${req_(req.relatedPartyDetail)}`
            : req.relatedParty === "no"
              ? "no"
              : "(NOT PROVIDED)"
        }`,
        `IRS determination letter: ${req.irsLetterUrl || "not provided (verify via EIN)"}`,
        `Signed: ${req_(req.signerName)}, ${req_(req.signerTitle)}, ${req_(req.signerDate)}`,
        `501(c)(3) attested: ${req.is501c3 ? "yes (typed signature)" : "NO"}`,
        `Vetting acknowledged: ${req.vettingAck ? "yes" : "NO (NOT PROVIDED)"}`,
        ``,
        `Publicity: ${PUBLICITY_LABELS[req.publicityPreference] || req.publicityPreference}`,
        `Logo use permitted: ${req.logoUsePermitted ? "yes" : "no"}`,
        `Media approvals: the authorized signer (see Signed line)`,
        ``,
        `Mission & population: ${req_(req.mission)}`,
        ``,
        `Needs: ${req_(req.needs)}`,
        ``,
        req.message || "(no additional message)",
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Partner application not persisted: logged only:\n${JSON.stringify(req, null, 2)}`,
    );
  }
  return { stored };
}

/** Persist a launch-list email signup to Supabase (idempotent on email). */
export async function saveLaunchSignup(email: string) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const { error } = await supabase!.from("launch_signups").insert({ email });
    // 23505 = unique violation (already subscribed) — treat as success.
    if (error && error.code !== "23505") {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    stored = true;
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: "New launch-list signup",
      replyTo: email,
      text: `Follow-our-launch signup: ${email}`,
    });
    stored = true;
  }

  if (!stored) {
    console.warn(`[forms] No storage configured: signup logged only: ${email}`);
  }
  return { stored };
}

export const GOODS_CATEGORIES = [
  { value: "clothing", label: "Children's clothing" },
  { value: "shoes", label: "Shoes" },
  { value: "toys-games", label: "Toys and games" },
  { value: "books", label: "Books" },
  { value: "baby-gear", label: "Baby gear" },
  { value: "school-supplies", label: "School supplies" },
  { value: "other", label: "Other" },
] as const;

export const GOODS_QUANTITY_BANDS = [
  { value: "few-items", label: "A few items" },
  { value: "one-bag", label: "About one bag" },
  { value: "two-three-bags", label: "Two or three bags" },
  { value: "more", label: "More than three bags" },
] as const;

export type GoodsDonation = {
  firstName: string;
  lastName?: string;
  email: string;
  categories: string[];
  otherDescription?: string;
  quantityBand?: string;
  binSlug?: string;
  zip?: string;
  emailOptIn: boolean;
};

function goodsCategoryLabel(value: string) {
  return GOODS_CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

function goodsQuantityLabel(value: string) {
  return GOODS_QUANTITY_BANDS.find((q) => q.value === value)?.label ?? value;
}

/** Plain-text in-kind receipt. NEVER states or implies a dollar value: for
 *  non-cash gifts the donor determines fair market value, not the charity.
 *  Exported for the /admin backfill route, which resends receipts that the
 *  interim email mode declined; `receivedAt` keeps the receipt dated to the
 *  original donation, not the resend. */
export function buildGoodsReceipt(
  d: GoodsDonation,
  receiptNumber: string,
  receivedAt: Date = new Date(),
) {
  const date = receivedAt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  });
  const donor = [d.firstName, d.lastName].filter(Boolean).join(" ");
  const lines = [
    ORG.legalName,
    "DBA The Collective Kids Closet",
    `EIN ${ORG.ein}`,
    `${ORG.streetAddress}, ${ORG.cityStateZip}`,
    FL_REG_LINE,
    ``,
    `DONATION RECEIPT`,
    `Receipt number: ${receiptNumber}`,
    `Date received: ${date}`,
    `Donor: ${donor}`,
    ``,
    `Description of donated goods, as reported by the donor:`,
    ...d.categories.map((c) =>
      c === "other" && d.otherDescription
        ? `- Other: ${d.otherDescription}`
        : `- ${goodsCategoryLabel(c)}`,
    ),
  ];
  if (d.quantityBand) {
    lines.push(`Approximate quantity: ${goodsQuantityLabel(d.quantityBand)}`);
  }
  if (d.binSlug) {
    lines.push(`Donation bin: ${d.binSlug}`);
  }
  lines.push(
    ``,
    `No goods or services were provided in exchange for this contribution.`,
    ``,
    `The IRS requires donors to determine the value of donated goods. Please keep this receipt for your records. For donations valued over $500 you may need IRS Form 8283, and over $5,000 a qualified appraisal may be required. We are glad to answer questions about what you gave, but we cannot assign it a value.`,
    ``,
    `Thank you for giving with such generosity. Your donation supports Florida children in foster care, kinship homes, and families navigating crisis, through direct provision with our partner nonprofits and our community resale program that funds local children's causes.`,
    ``,
    FDACS_DISCLOSURE,
    ``,
    `The Children's Collective of Florida`,
    `ChildrensCollectiveFL.org | (772) 202-0554 | ${ORG.email}`,
  );
  return lines.join("\n");
}

/**
 * Full goods-donation intake: sequential receipt number (RPC), donor receipt
 * email, durable row (receipt_sent_at reflects the send outcome), optional
 * email-list capture, internal notification. Every step degrades softly so a
 * donor standing at a bin never sees a failure the org can absorb.
 */
export async function saveGoodsDonation(d: GoodsDonation) {
  let stored = false;
  let receiptNumber = "";

  const supabase = isSupabaseConfigured() ? getSupabase() : null;

  if (supabase) {
    const { data, error } = await supabase.rpc("next_receipt_number");
    if (!error && typeof data === "string") receiptNumber = data;
  }
  if (!receiptNumber) {
    // Provisional fallback (pre-migration or RPC failure): unique enough to
    // answer a donor question, visibly not part of the sequential series.
    receiptNumber = `CCOF-${new Date().getFullYear()}-P${Date.now()
      .toString(36)
      .slice(-5)
      .toUpperCase()}`;
  }

  const receipt = await sendEmailTo({
    to: d.email,
    subject: "Your donation receipt from The Children's Collective of Florida",
    replyTo: ORG.email,
    text: buildGoodsReceipt(d, receiptNumber),
  });

  if (supabase) {
    const { error } = await supabase.from("goods_donations").insert({
      first_name: d.firstName,
      last_name: d.lastName || null,
      email: d.email,
      categories: d.categories,
      other_description: d.otherDescription || null,
      quantity_band: d.quantityBand || null,
      bin_slug: d.binSlug || null,
      zip: d.zip || null,
      email_opt_in: d.emailOptIn,
      receipt_number: receiptNumber,
      receipt_sent_at: receipt.delivered ? new Date().toISOString() : null,
    });
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;

    // Email-list capture (quiet: no extra notification; duplicates are fine).
    if (d.emailOptIn) {
      const { error: signupError } = await supabase
        .from("launch_signups")
        .insert({ email: d.email });
      if (
        signupError &&
        signupError.code !== "23505" &&
        !isMissingTable(signupError)
      ) {
        console.warn(`[forms] goods donor list capture failed: ${signupError.message}`);
      }
    }
  }

  if (isEmailConfigured()) {
    await sendNotification({
      subject: `Goods donation · ${d.firstName} ${d.lastName || ""} · ${d.binSlug || "no bin"}`.trim(),
      replyTo: d.email,
      text: [
        `New goods donation recorded`,
        `Receipt: ${receiptNumber} (receipt email ${receipt.delivered ? "sent" : "NOT sent"})`,
        `Donor: ${[d.firstName, d.lastName].filter(Boolean).join(" ")}`,
        `Email: ${d.email} (updates opt-in: ${d.emailOptIn ? "yes" : "no"})`,
        `Categories: ${d.categories.map(goodsCategoryLabel).join(", ")}`,
        d.categories.includes("other") && d.otherDescription
          ? `Other description: ${d.otherDescription}`
          : ``,
        `Quantity: ${d.quantityBand ? goodsQuantityLabel(d.quantityBand) : "(not provided)"}`,
        `Bin: ${d.binSlug || "(not provided)"}`,
        `ZIP: ${d.zip || "(not provided)"}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Goods donation not persisted: logged only:\n${JSON.stringify(
        { ...d, receiptNumber },
        null,
        2,
      )}`,
    );
  }
  return { stored, receiptNumber, receiptSent: receipt.delivered };
}

// ---------------------------------------------------------------------------
// Money donations (Stripe webhook + admin offline entry)
// ---------------------------------------------------------------------------

export type MoneyDonation = {
  donorName?: string;
  /** Self-reported business/organization attribution; never the donor of record. */
  organization?: string;
  donorEmail: string;
  amountCents: number;
  currency?: string; // ISO code, default usd
  method: "card" | "cash" | "check" | "other";
  frequency?: "one-time" | "monthly";
  receivedAt?: Date;
  stripeSessionId?: string;
  stripePaymentIntent?: string;
  stripeInvoiceId?: string;
};

export const MONEY_METHOD_LABELS: Record<MoneyDonation["method"], string> = {
  card: "Card payment through our secure online checkout",
  cash: "Cash",
  check: "Check",
  other: "Other",
};

export function formatMoneyAmount(amountCents: number, currency = "usd") {
  const amount = (amountCents / 100).toFixed(2);
  return currency.toLowerCase() === "usd"
    ? `$${amount} (USD)`
    : `${amount} ${currency.toUpperCase()}`;
}

/**
 * Monetary receipt. Two deliberate differences from the goods receipt: it
 * STATES the amount (IRS Pub 1771 requires the amount of a cash contribution
 * in the written acknowledgment; goods receipts must never carry values), and
 * it names the payment method. Everything else mirrors the goods receipt:
 * no-goods-or-services statement, tax-deductibility note, and the FDACS
 * disclosure verbatim.
 */
export function buildMoneyReceipt(
  d: MoneyDonation,
  receiptNumber: string,
  receivedAt: Date = new Date(),
) {
  const date = receivedAt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  });
  const lines = [
    ORG.legalName,
    "DBA The Collective Kids Closet",
    `EIN ${ORG.ein}`,
    `${ORG.streetAddress}, ${ORG.cityStateZip}`,
    FL_REG_LINE,
    ``,
    `DONATION RECEIPT`,
    `Receipt number: ${receiptNumber}`,
    `Date received: ${date}`,
    `Donor: ${d.donorName || d.donorEmail}`,
    ``,
    `Amount received: ${formatMoneyAmount(d.amountCents, d.currency)}`,
    `Method: ${MONEY_METHOD_LABELS[d.method]}`,
  ];
  if (d.frequency === "monthly") {
    lines.push(
      `This receipt covers the monthly gift payment received on the date above.`,
    );
  }
  lines.push(
    ``,
    `No goods or services were provided in exchange for this contribution.`,
    ``,
    `${TAX_NOTE} Please keep this receipt for your records.`,
    ``,
    `Thank you for giving with such generosity. Your donation supports Florida children in foster care, kinship homes, and families navigating crisis, through direct provision with our partner nonprofits and our community resale program that funds local children's causes.`,
    ``,
    FDACS_DISCLOSURE,
    ``,
    `The Children's Collective of Florida`,
    `ChildrensCollectiveFL.org | (772) 202-0554 | ${ORG.email}`,
  );
  return lines.join("\n");
}

/**
 * Full money-donation intake: webhook-safe idempotency (Stripe retries must
 * not double-record or double-email), sequential CCOF-M receipt number (RPC),
 * donor receipt email, durable row (receipt_sent_at reflects the send
 * outcome), internal notification. Soft-degrades like the goods flow: a
 * payment is never lost over a bookkeeping failure the org can absorb.
 */
export async function saveMoneyDonation(
  d: MoneyDonation,
  opts: { emailReceipt?: boolean } = {},
) {
  // emailReceipt false records the gift WITHOUT the receipt email, for gifts
  // the founder has already acknowledged personally (receipt_sent_at stays
  // null, honestly: no system receipt went out; the /admin button remains).
  const emailReceipt = opts.emailReceipt !== false;
  const receivedAt = d.receivedAt ?? new Date();
  const supabase = isSupabaseConfigured() ? getSupabase() : null;

  if (supabase && (d.stripeSessionId || d.stripeInvoiceId)) {
    const { data: dup, error: dupError } = await supabase.rpc(
      "money_donation_exists",
      {
        p_session_id: d.stripeSessionId ?? null,
        p_invoice_id: d.stripeInvoiceId ?? null,
      },
    );
    if (!dupError && dup === true) {
      return {
        stored: false,
        duplicate: true as const,
        receiptNumber: "",
        receiptSent: false,
      };
    }
  }

  let receiptNumber = "";
  if (supabase) {
    const { data, error } = await supabase.rpc("next_money_receipt_number");
    if (!error && typeof data === "string") receiptNumber = data;
  }
  if (!receiptNumber) {
    // Provisional fallback (pre-migration or RPC failure): unique enough to
    // answer a donor question, visibly not part of the sequential series.
    receiptNumber = `CCOF-M-${new Date().getFullYear()}-P${Date.now()
      .toString(36)
      .slice(-5)
      .toUpperCase()}`;
  }

  const receipt = emailReceipt
    ? await sendEmailTo({
        to: d.donorEmail,
        subject:
          "Your donation receipt from The Children's Collective of Florida",
        replyTo: ORG.email,
        text: buildMoneyReceipt(d, receiptNumber, receivedAt),
      })
    : { delivered: false as const };

  let stored = false;
  if (supabase) {
    const row = {
      received_at: receivedAt.toISOString(),
      donor_name: d.donorName || null,
      organization: d.organization || null,
      donor_email: d.donorEmail,
      amount_cents: d.amountCents,
      currency: (d.currency || "usd").toLowerCase(),
      method: d.method,
      frequency: d.frequency || "one-time",
      stripe_session_id: d.stripeSessionId || null,
      stripe_payment_intent: d.stripePaymentIntent || null,
      stripe_invoice_id: d.stripeInvoiceId || null,
      receipt_number: receiptNumber,
      receipt_sent_at: receipt.delivered ? new Date().toISOString() : null,
    };
    let { error } = await supabase.from("money_donations").insert(row);
    if (error && (error.code === "42703" || error.code === "PGRST204")) {
      // The organization column isn't deployed yet (migration 0016): record
      // the payment without it rather than lose the row.
      const { organization: _omit, ...withoutOrganization } = row;
      void _omit;
      ({ error } = await supabase
        .from("money_donations")
        .insert(withoutOrganization));
    }
    if (error && error.code === "23505") {
      // Lost a race with a concurrent webhook retry: the payment is already
      // recorded under an earlier receipt number.
      return {
        stored: false,
        duplicate: true as const,
        receiptNumber,
        receiptSent: receipt.delivered,
      };
    }
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  // Internal notification is best-effort: the receipt and the row are the
  // critical path, and the row is already visible at /admin.
  if (isEmailConfigured()) {
    try {
      await sendNotification({
        subject: `Money donation: ${formatMoneyAmount(d.amountCents, d.currency)} from ${d.donorName || d.donorEmail}`,
        text: [
          `New money donation recorded`,
          ``,
          `Receipt: ${receiptNumber} (${
            receipt.delivered
              ? "receipt email sent"
              : emailReceipt
                ? "receipt email NOT sent, use the /admin Send receipt button"
                : "receipt email skipped by choice (acknowledged manually)"
          })`,
          `Donor: ${d.donorName || "(no name)"}`,
          ...(d.organization ? [`Organization: ${d.organization}`] : []),
          `Email: ${d.donorEmail}`,
          `Amount: ${formatMoneyAmount(d.amountCents, d.currency)}`,
          `Method: ${MONEY_METHOD_LABELS[d.method]}`,
          `Frequency: ${d.frequency || "one-time"}`,
          `Date received: ${receivedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "America/New_York" })}`,
          d.stripeSessionId ? `Stripe session: ${d.stripeSessionId}` : ``,
          ``,
          `Stored in Supabase: ${stored ? "yes" : "NO, see server logs"}`,
        ]
          .filter((line, i, arr) => line !== `` || arr[i - 1] !== ``)
          .join("\n"),
      });
    } catch (err) {
      console.error("[forms] Money donation notification failed:", err);
    }
  }

  if (!stored) {
    console.warn(
      `[forms] Money donation not persisted: logged only:\n${JSON.stringify(
        { ...d, receiptNumber },
        null,
        2,
      )}`,
    );
  }
  return {
    stored,
    duplicate: false as const,
    receiptNumber,
    receiptSent: receipt.delivered,
  };
}

export type PartnerMouSignature = {
  mouVersion: string;
  orgLegalName: string;
  ein: string;
  signerName: string;
  signerTitle: string;
  email: string;
  signedDate: string; // YYYY-MM-DD
  recognizeName: boolean;
  recognizeLogo: boolean;
  recognizeWording: boolean;
  website?: string;
  signatureIntent: boolean;
};

/**
 * Persist a signed partner MOU (migration 0016). Same graceful pattern as
 * every form: a missing table is a soft miss, and the notification email to
 * info@ (which forwards to Stephanie) always carries every field, so no
 * signature is lost before the migration runs.
 */
export async function savePartnerMouSignature(req: PartnerMouSignature) {
  let stored = false;

  if (isSupabaseConfigured()) {
    const supabase = getSupabase();
    const { error } = await supabase!.from("partner_mou_signatures").insert({
      mou_version: req.mouVersion,
      org_legal_name: req.orgLegalName,
      ein: req.ein,
      signer_name: req.signerName,
      signer_title: req.signerTitle,
      email: req.email,
      signed_date: req.signedDate,
      recognize_name: req.recognizeName,
      recognize_logo: req.recognizeLogo,
      recognize_wording: req.recognizeWording,
      website: req.website || null,
      signature_intent: req.signatureIntent,
    });
    if (error && !isMissingTable(error)) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    if (!error) stored = true;
  }

  const yn = (b: boolean) => (b ? "YES" : "no");
  if (isEmailConfigured()) {
    await sendNotification({
      subject: `Partner MOU signed · ${req.orgLegalName}`,
      replyTo: req.email,
      text: [
        `A partner signed the MOU online.`,
        `MOU version: ${req.mouVersion}`,
        ``,
        `Organization (legal name): ${req.orgLegalName}`,
        `EIN: ${req.ein}`,
        `Signed by: ${req.signerName}, ${req.signerTitle}`,
        `Email: ${req.email}`,
        `Date signed: ${req.signedDate}`,
        `Electronic signature attestation: ${yn(req.signatureIntent)}`,
        ``,
        `Section 8 recognition choices:`,
        `  Name us publicly: ${yn(req.recognizeName)}`,
        `  Display our logo: ${yn(req.recognizeLogo)}`,
        `  Relationship wording: ${yn(req.recognizeWording)}`,
        `Website: ${req.website || "(not provided)"}`,
        ``,
        `Next: confirm this organization is board-approved, countersign, and email them a copy.`,
        req.recognizeLogo ? `They approved logo use: watch for the logo file at info@.` : ``,
      ].join("\n"),
    });
    stored = true;
  }

  if (!stored) {
    console.warn(
      `[forms] Partner MOU signature not persisted: logged only:\n${JSON.stringify(req, null, 2)}`,
    );
  }
  return { stored };
}
