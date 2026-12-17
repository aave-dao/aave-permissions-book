import { Pools } from '../constants.js';
import { NetworkConfig } from '../../types.js';
import { createV4 } from '../poolBuilder.js';
import { mergeAddressNames } from '../addresses/index.js';

// ============================================================================
// Aave V4
// ============================================================================
// Tempo addresses are inlined until @aave-dao/aave-address-book publishes
// AaveV4Tempo and MiscTempo. Once released, swap these for the address book
// imports, as the other V4 networks do.
const V4_SECURITY_COUNCIL = '0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9';
const V4_SECURITY_COUNCIL_EXECUTOR =
  '0x74516924b6385F7F2290c5d8edd809aFeAe88429';
const RISK_COUNCIL = '0x2D076d4715b34DB795F9E0F3440DBB8a40177a6B';

const aaveV4 = createV4({
  accessManagerBlock: 54270235,
  aclBlock: 53825929,
  tokenizationSpokesAddressBook: {
    CORE_OUSD_TOKENIZATION_SPOKE: '0x9970c662ebfffE0A1c765071739D839979F9FB1F',
  },
  addressBook: {
    ACCESS_MANAGER: '0x0a5E3925ba7d67013d3041297AB904A2204c011a',
    HUB_CONFIGURATOR: '0xBc4aF653F60Ca0be24AcB34A8738dFeA65c4d55E',
    SPOKE_CONFIGURATOR: '0x5c3ffB984c2eea678E0457f9F1403B8052caBb69',
    POOL_ADDRESSES_PROVIDER: '0x1847569b129f6f494E9Af445128601B084150834',
    ACL_MANAGER: '0xeD1706A278980ea6d12c2415cA2Fd538351a80F7',
    RISK_STEWARD: '0x2Ce400703dAcc37b7edFA99D228b8E70a4d3831B',
    CORE_HUB: '0x75c61FC40bB17f74008ae035996842Fa734228bC',
    TREASURY_SPOKE: '0xC80fdca153c7f09f4599a584847299BADc29859F',
    MAIN_SPOKE: '0x4BD03a51f49E67eD111Fa4BE31c0a3896296ae12',
    GIVER_POSITION_MANAGER: '0x8Cfa9d40A4C9CfdfF65ae3778B042594b1cbCDD0',
    TAKER_POSITION_MANAGER: '0x5fD307C0B29cf3AF8d5173Ab6f30E5a67aF1ffCB',
    CONFIG_POSITION_MANAGER: '0x68e27377d6C09DE95C8334Fd447357a5685A9304',
    SIGNATURE_GATEWAY: '0xAFF381A71495dF64bFa64E4043E2e2c9C85EC4C4',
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
    [V4_SECURITY_COUNCIL]: 'V4 Security Council',
    [V4_SECURITY_COUNCIL_EXECUTOR]: 'V4 Security Council Executor',
    [RISK_COUNCIL]: 'Risk Council',
  }),
  pools: {
    [Pools.V4]: aaveV4,
  },
};
