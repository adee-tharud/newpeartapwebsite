import { supportEmail } from './site'

export const terms = {
  effectiveDate: '2026-12-11',
  effectiveDateLabel: 'December 11, 2026',
  introduction: (
    <>
      These Terms apply when you agree to them and use PearTap. Your agreement is with
      Adeesha Tharud. Our <a href="/privacy/">Privacy Policy</a> explains how we handle your information.
    </>
  ),
  sections: [
    {
      id: 'your-account',
      heading: 'Your account',
      content: (
        <p>
          You must be at least 13 and able to enter into this agreement under the law that
          applies to you. Use an email address you control, keep your account details current,
          and protect your password and verification codes. Contact us if you think someone
          else has accessed your account.
        </p>
      ),
    },
    {
      id: 'check-ins-and-caregivers',
      heading: 'Check-ins and caregivers',
      content: (
        <>
          <p>
            PearTap reminds you if you miss a scheduled check-in. If you stay overdue after your
            reminder windows, PearTap can ask your connected caregivers to check on you. A caregiver
            becomes connected after accepting your invitation.
          </p>
          <p>
            Invite people who are willing to help and keep their details up to date. If you’re a
            caregiver, use the member’s information to check on them, respect their privacy, and
            respond based on what you know.
          </p>
          <p>
            <strong>In an emergency, contact local emergency services directly.</strong> PearTap’s
            reminders and alerts depend on your settings, device permissions, network access, and
            delivery services. Alerts can arrive late or fail to arrive.
          </p>
        </>
      ),
    },
    {
      id: 'secret-messages',
      heading: 'Secret Messages',
      content: (
        <>
          <p>
            To activate a Secret Message, you must complete a check-in and have a connected caregiver.
            A message can become eligible for delivery if a caregiver reports an emergency or the
            36-hour response window ends without the required confirmations that you’re safe.
            If you choose the extra 48-hour wait, it starts when standard delivery would become eligible.
          </p>
          <p>
            Delivery pauses if you lose your last connected caregiver. A new check-in or the required
            caregiver confirmations that you’re safe can stop a pending send. A message already being
            sent may still reach the recipient.
          </p>
          <p>
            A Secret Message can be delivered while you’re alive if the delivery conditions are met.
            Check the recipient’s email address and your timing choice before activating it. Recipients
            can keep or forward delivered emails. Use the formal legal process for any will, medical
            directive, or transfer of property.
          </p>
          <p>
            You keep ownership of your messages. You give PearTap permission to store them and to
            decrypt and email them when your delivery conditions are met.
          </p>
        </>
      ),
    },
    {
      id: 'fair-use-and-account-closure',
      heading: 'Fair use and account closure',
      content: (
        <>
          <p>
            Use PearTap lawfully. Harassment, spam, impersonation, deliberate false alerts, and
            unauthorized access to another person’s account are prohibited. We may restrict or close
            an account to address serious misuse, protect users, or comply with the law.
          </p>
          <p>
            PearTap is currently free to use, with a limit of two caregivers and two stored Secret Messages
            per member account. To close your account, tap <strong>Profile</strong> in the app and go
            to <strong>Account › Delete account</strong>, or follow the{' '}
            <a href="/privacy/#delete-account">account deletion instructions</a>. Closing your account
            stops your safety plan and ends your caregiver connections.
          </p>
        </>
      ),
    },
    {
      id: 'changes-consumer-rights-and-contact',
      heading: 'Changes, consumer rights, and contact',
      content: (
        <>
          <p>
            We’ll post updated Terms with an effective date. We’ll notify you of significant changes
            and ask you to accept them where required.
          </p>
          <p>
            These Terms are governed by the laws of Sri Lanka, subject to the mandatory consumer
            rights and protections that apply where you live. For questions or complaints, contact{' '}
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
          </p>
        </>
      ),
    },
  ],
}
