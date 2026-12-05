# Bitcoin Cash Node (BCHN, MIT), offizielles Release-Binary.
# Das Binary ist mit statisch eingebundenen Bibliotheken gebaut, ohne jemalloc (anders als das offizielle eCash-Binary), und hat
# 64-KB-Segmentausrichtung. Es sollte daher auch auf dem Raspberry Pi 5 (16-KB-Speicherseiten) laufen. NOCH NICHT auf dem Pi geprueft.
# URL und SHA256 sind PFLICHT-Build-Argumente (siehe bitcoincash-node/versions.env). Falsche Pruefsumme = Abbruch.
FROM debian:bookworm-slim

ARG TARGETARCH
ARG BCH_URL_AMD64
ARG BCH_URL_ARM64
ARG BCH_SHA256_AMD64
ARG BCH_SHA256_ARM64

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends ca-certificates curl tini openssl libatomic1; \
    case "${TARGETARCH}" in \
      amd64) url="${BCH_URL_AMD64}"; sum="${BCH_SHA256_AMD64}" ;; \
      arm64) url="${BCH_URL_ARM64}"; sum="${BCH_SHA256_ARM64}" ;; \
      *) echo "Unsupported TARGETARCH=${TARGETARCH}" >&2; exit 1 ;; \
    esac; \
    test -n "${url}" && test -n "${sum}"; \
    curl -fsSL "${url}" -o /tmp/bchn.tgz; \
    echo "${sum}  /tmp/bchn.tgz" | sha256sum -c -; \
    mkdir -p /opt/bchn; \
    tar -xzf /tmp/bchn.tgz -C /opt/bchn; \
    rm -f /tmp/bchn.tgz; \
    for b in bitcoind bitcoin-cli; do \
      p="$(find /opt/bchn -type f -name "$b" | head -n 1)"; \
      test -n "$p"; \
      ln -sf "$p" "/usr/local/bin/$b"; \
    done; \
    (ldd /usr/local/bin/bitcoind | grep -i "not found" && exit 1 || true); \
    apt-get purge -y curl; apt-get autoremove -y; \
    rm -rf /var/lib/apt/lists/*

# Gleiche UID/GID in allen Containern, damit /secrets (0600) gemeinsam lesbar ist.
RUN groupadd -g 1500 bch && useradd -u 1500 -g 1500 -m bch \
    && mkdir -p /data /secrets && chown 1500:1500 /data /secrets

COPY --chmod=0755 entrypoint.sh /usr/local/bin/entrypoint.sh
COPY --chmod=0755 healthcheck.sh /usr/local/bin/healthcheck.sh

USER bch
VOLUME ["/data", "/secrets"]
# P2P 8333 (Mainnet). RPC 8332 wird NIE veroeffentlicht.
EXPOSE 8333
HEALTHCHECK --interval=60s --timeout=20s --start-period=600s --retries=5 CMD ["/usr/local/bin/healthcheck.sh"]
ENTRYPOINT ["/usr/bin/tini", "--", "/usr/local/bin/entrypoint.sh"]
