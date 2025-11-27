// Configuration constants for IPFS deployment

export const DOMAIN_NAME = 'somerandomweb.space';

export const IPFS_GATEWAYS = {
    DWEB: 'dweb.link',
    IPFS_IO: 'ipfs.io',
    PINATA: 'gateway.pinata.cloud',
    CLOUDFLARE: 'cloudflare-ipfs.com'
} as const;

export const DEPLOYMENT = {
    DOMAIN: DOMAIN_NAME,
    DNSLINK_RECORD: `_dnslink.${DOMAIN_NAME}`,
    PRIMARY_GATEWAY: `https://${DOMAIN_NAME}.ipfs.${IPFS_GATEWAYS.DWEB}/`,
    IPNS_GATEWAY: `https://${IPFS_GATEWAYS.DWEB}/ipns/${DOMAIN_NAME}/`,
    DWEB_DIRECT: (cid: string) => `https://${IPFS_GATEWAYS.DWEB}/ipfs/${cid}/`,
    IPFS_IO_DIRECT: (cid: string) => `https://${IPFS_GATEWAYS.IPFS_IO}/ipfs/${cid}/`,
    PINATA_DIRECT: (cid: string) => `https://${IPFS_GATEWAYS.PINATA}/ipfs/${cid}/`
} as const;

export type GatewayType = keyof typeof IPFS_GATEWAYS;

