import { supportEmail } from './site'

const privacyEmail = <a href={`mailto:${supportEmail}`}>{supportEmail}</a>

export const privacyPolicy = {
  effectiveDate: '2026-12-13',
  effectiveDateLabel: 'December 13, 2026',
  introduction: (
    <>
      PearTap helps you check in and asks people you choose to check on you if you stay overdue after
      reminders. This policy covers members, caregivers, invitees, and Secret Message recipients.
      PearTap is operated by Adeesha Tharud in Kurnegala, Sri Lanka. You can reach us at {privacyEmail}.
    </>
  ),
  sections: [
    {
      id: 'what-we-collect',
      heading: 'What we collect and why',
      content: (
        <ul>
          <li>
            <strong>Account and sign-in.</strong> We use your name, email address, password, and account
            information to create, verify, secure, and recover your account.
          </li>
          <li>
            <strong>Check-ins and caregivers.</strong> We use your check-in history, reminder settings,
            and time zone to run your safety plan. Members enter caregiver names and email addresses,
            and can add phone numbers or relationship details. We use that information for invitations,
            reminders, and welfare-check requests. We record caregiver responses.
          </li>
          <li>
            <strong>Secret Messages.</strong> If you write a Secret Message, we store its encrypted body,
            the recipient’s name, email address and any other contact details you enter, and the delivery
            settings and status. Your safety plan and chosen delay determine when the message can be sent.
          </li>
          <li>
            <strong>Notifications, support, and diagnostics.</strong> We use a device token to send push
            notifications if you enable them. We use delivery and security logs to operate the service
            and prevent abuse, and information you send us to respond to support requests. If crash
            reporting is enabled, we send technical details such as your app version, device model,
            and crash information to help diagnose problems.
          </li>
        </ul>
      ),
    },
    {
      id: 'who-receives-information',
      heading: 'Who receives your information',
      content: (
        <>
          <p>
            Invited caregivers receive an invitation and may get reminders. Connected caregivers can see
            your display name and recent check-in status. We send Secret Messages to the recipients you choose.
          </p>
          <p>
            We use service providers to host PearTap, manage sign-ins, send notifications and emails,
            and diagnose crashes when crash reporting is enabled. We require these providers to protect
            the information they handle for us. We may also disclose information when required by law.
          </p>
          <p>
            When bot protection is enabled, we use Cloudflare Turnstile to protect sign-in and
            account creation against automated abuse. Cloudflare processes technical signals such
            as your IP address and browser information to perform this check.{' '}
            <a href="https://developers.cloudflare.com/turnstile/reference/turnstile-privacy-addendum/">
              Cloudflare Turnstile Privacy Addendum
            </a>
          </p>
          <p>
            PearTap encrypts Secret Messages on your phone before uploading them. An active message can
            become eligible if a caregiver reports an emergency or the response window ends without the
            required confirmations that you’re safe. When the message is due and the safety checks allow
            it, PearTap decrypts it and sends the readable message and the recipient’s email address to
            our email delivery provider in the United States. Recipients can keep or forward emails they receive.
          </p>
        </>
      ),
    },
    {
      id: 'where-we-process-information',
      heading: 'Where we process information',
      content: (
        <p>
          Our database and backups are hosted in Japan. Where applicable, we process personal data to
          perform a contract with you, based on your consent, to pursue our legitimate interests, or
          to comply with legal obligations. We use Standard Contractual Clauses (SCCs) and applicable
          adequacy frameworks for international transfers.
        </p>
      ),
    },
    {
      id: 'data-retention',
      heading: 'How long we keep your information',
      content: (
        <>
          <p>We keep account, check-in, caregiver, and message records while needed to run your account and safety plan.</p>
          <ul>
            <li>Database backups expire after <strong>14 days</strong>.</li>
            <li>We keep security and operational logs for <strong>1 day</strong>.</li>
            <li>We keep email content and delivery logs for <strong>30 days</strong>.</li>
          </ul>
          <p>We may keep limited records longer for security or legal reasons.</p>
        </>
      ),
    },
    {
      id: 'delete-account',
      heading: 'How to delete your account',
      content: (
        <>
          <div className="space-y-2">
            <h3>In the app</h3>
            <ol>
              <li>Open PearTap and tap <strong>Profile</strong>.</li>
              <li>Go to <strong>Account › Delete account</strong>.</li>
              <li>Confirm to delete your account immediately from the live service.</li>
            </ol>
          </div>
          <div className="space-y-2">
            <h3>Without the app</h3>
            <p>
              Email us from the address you use to sign in, with the subject “Delete my account.”
              We’ll check your request, delete your account within 7 days (usually the same day),
              and reply to confirm.
            </p>
            <p><a href={`mailto:${supportEmail}?subject=Delete%20my%20account`}>{supportEmail}</a></p>
          </div>
          <p>
            Once deletion is complete, we close your account, stop your safety plan, end your caregiver
            links, and remove the records your account owns from the live service. Other members may
            still have contact details they provided or records of earlier welfare checks. Backup and
            provider records follow the retention periods above. Emails already sent can remain in
            the recipient’s inbox.
          </p>
        </>
      ),
    },
    {
      id: 'your-choices-and-rights',
      heading: 'Your choices and rights',
      content: (
        <>
          <p>
            You can change your reminders, cancel pending invitations, remove caregivers, and turn off
            push notifications in device settings. If we rely on your consent, you can withdraw it by
            contacting us. Depending on the law that applies to you, you may also have the right to access,
            correct, delete, or obtain a copy of your data, object to or restrict its use, or complain to
            your data protection authority.
          </p>
          <p>
            To make a request, email {privacyEmail}. You can contact us even if you’ve never had a PearTap
            account. We may verify your identity before acting on a request.
          </p>
        </>
      ),
    },
    {
      id: 'age-and-updates',
      heading: 'Age and policy updates',
      content: (
        <p>
          You must be at least 13 to create a PearTap account. If you believe someone younger has
          provided personal information, email {privacyEmail}. We’ll post updates to this policy here
          with a new effective date.
        </p>
      ),
    },
  ],
}
