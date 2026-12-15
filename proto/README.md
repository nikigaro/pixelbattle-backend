# Pixel Battle protocol

The client and server pin this repository at the same revision under `proto/`.
It contains the shared WebSocket messages in `common/v1/` and the TypeScript
close codes exported from `index.ts`. Recording schemas and server policy
belong to their respective components.

## Reading a frame

After the connection handshake each binary WebSocket message contains one
`common.v1.Envelope`. Use the payload and operation oneofs to dispatch it.
A response can set `correlation_id` to the request ID. A broadcast can carry
the same pixel without a correlation ID. Only the sender's acknowledgement
may include a cooldown deadline.

Times are Unix milliseconds. Preserve 64-bit identifiers exactly across the
wire. The canvas covers the half-open ranges `[min_x, min_x + width)` and
`[min_y, min_y + height)`. Coordinates stay fixed when the canvas expands.
A full game state includes `canvas`. Apply partial updates only to the fields
they carry. An empty list of modes clears active modes only on a full state.

## Changing the contract

1. Keep field numbers, types, presence, oneof membership, enum values and
   close codes stable. Reserve the names and numbers of removed fields.
2. Run `buf format -w`, `buf lint` and `buf build` with Buf v2 configuration.
   Run `buf breaking --against '.git#ref=main'` from a feature branch with
   the target branch available locally.
3. Pin the reviewed commit in both applications. In the backend run
   `bun run proto:generate`, `bun run typecheck` and `bun run test`.
   In the frontend run `pnpm proto:generate`, `pnpm typecheck`,
   `pnpm test` and `pnpm build`. Bindings are generated in the consumers.
4. Test old and new clients during rolling upgrades. Check close codes and
   behavioural changes separately. Buf checks protobuf compatibility only.

## License

The schemas and TypeScript definitions are available under the [MIT License](LICENSE).
Include the copyright and permission notice when redistributing them or substantial portions of them.
