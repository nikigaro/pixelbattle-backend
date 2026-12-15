/** Shared WebSocket close codes. Client-defined codes use 4000–4099. */
export const SocketCloseCode = {
    /** Another session took over. Stop reconnecting. */
    DUPLICATE_SESSION: 4101,
    /** Reconnect to renew the connection. */
    SERVICE_RESTART: 1012,
    /** The server has temporarily blocked this connection. */
    LOCKED_OUT: 1013,
    /** Retry after a backoff. */
    TRY_AGAIN: 4100,

    /** The client timed out waiting for an acknowledgement. */
    CLIENT_ACK_TIMEOUT: 4000,
    /** The client is reconnecting with a refreshed session. */
    CLIENT_REAUTH: 4001,
    /** The client could not complete the initial challenge. */
    CLIENT_POW_FAILED: 4008,
} as const;

export type SocketCloseCode =
    (typeof SocketCloseCode)[keyof typeof SocketCloseCode];
