import type { IncomingMessage, ServerResponse } from 'node:http'
import { runVercelEnquiryHandler } from './enquiry.ts'

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  return runVercelEnquiryHandler(req, res, 'feedback')
}
