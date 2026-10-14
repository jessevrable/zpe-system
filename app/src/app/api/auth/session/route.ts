import { createSessionEndpoint } from "../../../../server/auth/session-endpoint";

export const runtime = "nodejs";
export const { GET, POST, DELETE } = createSessionEndpoint();
