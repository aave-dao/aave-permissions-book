import { AaveV4Tempo, MiscTempo } from '@aave-dao/aave-address-book';
import { Pools } from '../constants.js';
import { NetworkConfig } from '../../types.js';
import { createV4, deduplicateByAddress } from '../poolBuilder.js';
import { mergeAddressNames } from '../addresses/index.js';

// ============================================================================
// Aave V4
// ============================================================================
const deduplicatedV4Addresses = deduplicateByAddress(
  AaveV4Tempo.HUBS as Record<string, string>,
  AaveV4Tempo.SPOKES as Record<string, string>,
  AaveV4Tempo.TOKENIZATION_SPOKES as Record<string, string>,
);

const tokenizationSpokeKeys = new Set(Object.keys(AaveV4Tempo.TOKENIZATION_SPOKES));
const v4TokenizationSpokesAddressBook: Record<string, string> = {};
const v4MainAddressBook: Record<string, string> = {};
for (const [key, address] of Object.entries(deduplicatedV4Addresses)) {
  if (tokenizationSpokeKeys.has(key)) {
    v4TokenizationSpokesAddressBook[key] = address;
  } else {
    v4MainAddressBook[key] = address;
  }
}

const aaveV4 = createV4({
  accessManagerBlock: 54270235,
  aclBlock: 53825929,
  tokenizationSpokesAddressBook: v4TokenizationSpokesAddressBook,
  addressBook: {
    ACCESS_MANAGER: AaveV4Tempo.ACCESS_MANAGER,
    HUB_CONFIGURATOR: AaveV4Tempo.HUB_CONFIGURATOR,
    SPOKE_CONFIGURATOR: AaveV4Tempo.SPOKE_CONFIGURATOR,
    POOL_ADDRESSES_PROVIDER: MiscTempo.POOL_ADDRESSES_PROVIDER,
    ACL_MANAGER: MiscTempo.ACL_MANAGER,
    RISK_STEWARD: AaveV4Tempo.RISK_STEWARD,
    ...v4MainAddressBook,
    ...(AaveV4Tempo.POSITION_MANAGERS as Record<string, string>),
  },
});

// ============================================================================
// Network Config Export
// ============================================================================
export const tempoConfig: NetworkConfig = {
  name: 'Tempo',
  rpcUrl: process.env.RPC_TEMPO,
  explorer: 'https://explore.tempo.xyz',
  addressesNames: mergeAddressNames({
    [MiscTempo.V4_SECURITY_COUNCIL]: 'V4 Security Council',
    [MiscTempo.V4_SECURITY_COUNCIL_EXECUTOR]: 'V4 Security Council Executor',
    [AaveV4Tempo.RISK_COUNCIL]: 'Risk Council',
  }),
  pools: {
    [Pools.V4]: aaveV4,
  },
};
