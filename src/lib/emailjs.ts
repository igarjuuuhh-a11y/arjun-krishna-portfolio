import emailjs from '@emailjs/browser';

const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

export async function sendContactMessage(params: {
  name: string;
  email: string;
  message: string;
  title: string;
}) {
  if (!publicKey || !serviceId || !templateId) {
    throw new Error('EmailJS is not configured.');
  }
  await emailjs.send(serviceId, templateId, {
    ...params,
    time: new Date().toLocaleString()
  }, { publicKey });
}
