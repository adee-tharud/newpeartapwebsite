export const supportEmail = 'hello@peartap.app'

export const navigation = [
  { label: 'How it works', href: '#how' },
  { label: 'Secure Vault', href: '#vault' },
  { label: 'Stories', href: '#stories' },
  { label: 'FAQ', href: '#faq' },
]

type AppStore = {
  name: string
  label: string
  downloadUrl?: string
}

export const appStores: Record<'apple' | 'google', AppStore> = {
  apple: { name: 'App Store', label: 'Download on the' },
  google: { name: 'Google Play', label: 'Get it on' },
}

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
  { time: '8:30 PM', message: 'Hey Adeesha, just a nudge. Tap when you get a sec.' },
  { time: '9:15 PM', message: 'Still there? One tap and we’re all good.' },
]

export const stories = [
  {
    quote: 'I used to text Mum every night and she hated it. Now she taps once, I hear nothing, and we actually talk about real things when we call.',
    initials: 'NP',
    name: 'Nimali P.',
    description: 'In her mum’s trusted circle',
  },
  {
    quote: 'I moved to a new city for work and know nobody here yet. Two seconds a day and my sister stops worrying.',
    initials: 'KS',
    name: 'Kavindu S.',
    description: 'Lives alone, 29',
  },
  {
    quote: 'It never feels like being watched. It feels like someone has my back if I take a fall.',
    initials: 'ML',
    name: 'Margaret L.',
    description: 'Retired teacher, 74',
  },
]

export const faqs = [
  {
    id: 'forgot-check-in',
    question: 'What happens if I just forget to check in?',
    answer: 'Nothing alarming. A grace period starts and PearTap sends you a few friendly reminders first. Your circle only hears from us if that grace period runs out with no reply.',
  },
  {
    id: 'tracking',
    question: 'Does PearTap track my location or activity?',
    answer: 'No. PearTap only knows whether you tapped “I’m okay.” When you check in, nothing is sent to anyone and your day stays private.',
  },
  {
    id: 'alerts',
    question: 'Who gets alerted, and what do they see?',
    answer: 'Only the caregivers and loved ones you add to your trusted circle. They’re told you haven’t checked in and when your last check-in was, so they can call or stop by.',
  },
  {
    id: 'schedule',
    question: 'Can I change when and how often I check in?',
    answer: 'Yes. Set your own rhythm and reminder time in the app, and check in early whenever it suits you.',
  },
  {
    id: 'vault-privacy',
    question: 'How private is the Secure Vault?',
    answer: 'Vault notes are encrypted on your device with end-to-end, client-side encryption before they leave it. They’re delivered to the recipients you chose only if your full escalation plan triggers.',
  },
]
