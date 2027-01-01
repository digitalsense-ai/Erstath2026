import { createHandler } from '../lib/eh-ai-demo/core.mjs';
export const POST = createHandler();
export function GET(){return Response.json({ok:false,code:'post_only'},{status:405,headers:{'Cache-Control':'no-store'}});}
