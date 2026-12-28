import { FaInstagram, FaLinkedin, FaTiktok, FaXTwitter } from 'react-icons/fa6'

export const supportEmail = 'support@peartap.com'

export const socialLinks = [
  { label: 'X', href: 'https://x.com/peartapapp', Icon: FaXTwitter },
  { label: 'Instagram', href: 'https://www.instagram.com/peartap.app/', Icon: FaInstagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/@peartap.app', Icon: FaTiktok },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/peartap/posts/', Icon: FaLinkedin },
]

export const betaSteps = [
  {
    title: 'Join our testers group',
    instruction: 'Open the group and select',
    action: 'Join group',
    label: 'Join the testers group',
    href: 'https://groups.google.com/g/peartaptesters',
  },
  {
    title: 'Become a tester',
    instruction: 'Open this page and select',
    action: 'Become a tester',
    label: 'Become a tester',
    href: 'https://play.google.com/apps/testing/com.peartap.app',
  },
  {
    title: 'Install PearTap',
    instruction: 'Download the app from Google Play.',
    label: 'Install on Android',
    href: 'https://play.google.com/store/apps/details?id=com.peartap.app',
  },
]

export const navigation = [
  { label: 'How it works', href: '#how' },
  { label: 'Secure Vault', href: '#vault' },
  { label: 'Caregivers', href: '#caregivers' },
  { label: 'FAQ', href: '#faq' },
]

export const timeline = [
  {
    id: 'check-in',
    label: 'Every day · 8:00 PM',
    title: 'One tap a day',
    body: 'Open PearTap and tap “I’m okay.” That’s the whole routine. Check in early whenever you like.',
  },
  {
    id: 'protection',
    label: 'Once you’ve tapped',
    title: 'Silent protection',
    body: 'Nothing is sent and nobody is told. No location, no activity feed. Your day carries on in private.',
  },
  {
    id: 'reminders',
    label: 'If you miss it',
    title: 'A gentle grace period',
    body: 'PearTap doesn’t panic. You get friendly reminders first, in case you’re just busy or your phone was in another room.',
  },
  {
    id: 'alert',
    label: 'When the grace period ends',
    title: 'Your trusted circle steps in',
    body: 'Only then do the caregivers and loved ones you chose get an alert, so someone can check on you.',
  },
] as const

export const reminders = [
  { time: '8:30 PM', message: 'Hey Arthur, just a nudge. Tap when you get a sec.' },
  { time: '9:15 PM', message: 'Still there? One tap and we’re all good.' },
]

export const caregiverSteps = [
  'Install PearTap on your phone.',
  'Create an account and choose the caregiver role.',
  'Paste the invite link you received into PearTap to connect.',
]

export const faqs = [
  {
    id: 'forgot-check-in',
    question: 'What happens if I miss a check-in?',
    answer: 'PearTap gives you a grace period and sends friendly reminders. If the grace period ends without a check-in, PearTap alerts the people you’ve chosen.',
  },
  {
    id: 'offline',
    question: 'What if my phone dies or I lose internet access?',
    answer: 'If your phone is off or offline, PearTap may not receive your check-in. If the grace period ends before PearTap receives it, your trusted circle gets an alert.',
  },
  {
    id: 'alerts',
    question: 'Who gets alerted, how are they contacted, and what do they see?',
    answer: 'PearTap sends an alert to the people you’ve connected with in your trusted circle. It tells them you missed a check-in and shows when you last checked in, so they can call or stop by.',
  },
  {
    id: 'caregiver-account',
    question: 'Do the people in my trusted circle need to install PearTap?',
    answer: 'Yes. To join your trusted circle, your caregiver needs to install PearTap and create a caregiver account. Then they paste the invite link you send them into the app to connect with you.',
  },
  {
    id: 'tracking',
    question: 'Does PearTap track my location or activity?',
    answer: 'No. Your check-in tells PearTap you’re okay. When you check in, your trusted circle gets no notification.',
  },
  {
    id: 'schedule',
    question: 'Can I change my check-in time or frequency?',
    answer: 'Yes. You can choose your check-in schedule and reminder time in the app. You can also check in early whenever it suits you.',
  },
  {
    id: 'vault-privacy',
    question: 'Who can read my Secure Vault notes, and when?',
    answer: 'Your notes are encrypted on your device before they leave it. PearTap can’t read them. Only your chosen recipients receive the notes you’ve shared with them, and only after every step of your missed check-in plan has run without a check-in.',
  },
  {
    id: 'emergency-response',
    question: 'Is PearTap an emergency response service?',
    answer: 'PearTap is a daily check-in app that alerts the people you trust so they can check on you. If you need urgent help, contact your local emergency services directly.',
  },
  {
    id: 'pricing',
    question: 'Is PearTap free?',
    answer: 'Yes. The Android beta is free, and PearTap will be free to download and use when it launches.',
  },
]
