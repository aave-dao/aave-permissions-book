import {
  AaveSafetyModule,
  AaveV2Ethereum,
  AaveV2EthereumAMM,
  AaveV3Ethereum,
  AaveV3EthereumLido,
  AaveV3EthereumEtherFi,
  AaveV3EthereumHorizon,
  AaveV4Ethereum,
  AaveV4EthereumSentoraCurated,
  GovernanceV3Ethereum,
  MiscEthereum,
  GhoEthereum,
  UmbrellaEthereum,
} from '@aave-dao/aave-address-book';
import { Pools } from '../constants.js';
import { NetworkConfig } from '../../types.js';
import {
  createV3Pool,
  createV2Pool,
  createV2AmmPool,
  createGhoPool,
  createSafetyPool,
  createV4,
  deduplicateByAddress,
} from '../poolBuilder.js';
import { mergeAddressNames } from '../addresses/index.js';

// ============================================================================
// V3 Main Pool
// ============================================================================
const v3Pool = createV3Pool({
  aclBlock: 16291117,
  emissionManagerBlock: 16291117,
  collectorBlock: 21765718,
  crossChainControllerBlock: 18090380,
  granularGuardianBlock: 20324867,
  umbrellaBlock: 22346140,
  umbrellaIncentivesBlock: 22346130,
  clinicStewardBlock: 21967120,
  addressBook: {
    ...AaveV3Ethereum,
    ...MiscEthereum,
    ...GhoEthereum,
    // Until the aave-address-book release with the Ethereum LlamaGuard caps entries ships.
    LLAMARISK_CAPS_RISK_ORACLE: '0x1dc77289a6f6A03419d6773047A479b1A42dfE41',
    LLAMARISK_CAPS_PARAMETER_REGISTRY: '0xf2482741fD460ED5177eF252B0BD33641D721019',
    LLAMARISK_CAPS_RANGE_VALIDATION_MODULE: '0x0668c12F4B50FFb124CCB0aDD2f3C0E5097fEEcE',
    LLAMARISK_CAPS_REDUCER_ORACLE: '0x4523904BC22C54468C9D5622705Bf507a8cd3420',
    LLAMARISK_CAPS_RAISE_AGENT: '0xC85f0960d56C4634F3BE6dd3630533995210ce32',
    LLAMARISK_CAPS_CUT_AGENT: '0x6e73d99Ff60384771e04091Eb9d16C165FD5cf17',
    LLAMARISK_CAPS_BORROW_FORWARDER: '0x8E2E0b82046B6eB4E7970E3a7fE646a86E1aD616',
  },
  governanceAddressBook: GovernanceV3Ethereum,
  umbrellaAddressBook: UmbrellaEthereum,
  ppcPermissionsJson: './statics/functionsPermissionsPpcV1.json',
  ppcAddressBook: { ...UmbrellaEthereum, ...MiscEthereum },
  functionsPermissionsLlamaRiskJson: './statics/functionsPermissionsLlamaRisk.json',
  addresses: {
    '0x2a323be63e08E08536Fc3b5d8C6f24825e68895e': 'LayerZeroAdapter',
    '0x6Abb61beb5848B476d026C4934E8a6415e2E75a8': 'HyperLaneAdapter',
  },
});

// ============================================================================
// Lido Pool
// ============================================================================
const lidoPool = createV3Pool({
  aclBlock: 20262410,
  emissionManagerBlock: 20262410,
  collectorBlock: 21765718,
  clinicStewardBlock: 21967120,
  addressBook: {
    ...AaveV3EthereumLido,
    ...MiscEthereum,
    COLLECTOR: AaveV3Ethereum.COLLECTOR,
  },
});

// ============================================================================
// EtherFi Pool
// ============================================================================
const etherFiPool = createV3Pool({
  aclBlock: 20625515,
  emissionManagerBlock: 20625515,
  collectorBlock: 21765718,
  addressBook: {
    ...AaveV3EthereumEtherFi,
    ...MiscEthereum,
    COLLECTOR: AaveV3Ethereum.COLLECTOR,
  },
});

// ============================================================================
// Horizon Pool
// ============================================================================
const horizonPool = createV3Pool({
  aclBlock: 23125535,
  emissionManagerBlock: 23125533,
  collectorBlock: 21765718,
  rwaATokenManagerBlock: 23125534,
  functionsPermissionsHorizonJson: './statics/functionsPermissionsHorizon.json',
  addressBook: {
    ...AaveV3EthereumHorizon,
    PROXY_ADMIN: MiscEthereum.PROXY_ADMIN,
  },
});

// ============================================================================
// GHO Pool
// ============================================================================
const ghoPool = createGhoPool({
  ghoBlock: 17698470,
  addressBook: { ...AaveV3Ethereum, ...MiscEthereum, ...GhoEthereum },
  gsmBlocks: {
    GSM_USDC: 23678520,
    GSM_USDT: 23678520,
  },
  addresses: {
    [AaveV3Ethereum.GHO_DIRECT_MINTER]: 'Gho Core Direct Minter',
    [AaveV3EthereumLido.GHO_DIRECT_MINTER]: 'Gho Lido Direct Minter',
    [AaveV3EthereumHorizon.GHO_DIRECT_MINTER]: 'Gho Horizon Direct Minter',
  },
});

// ============================================================================
// V2 Pools
// ============================================================================
const v2Pool = createV2Pool({
  addressBook: AaveV2Ethereum,
  collectorBlock: 21765718,
});

const v2AmmPool = createV2AmmPool({
  addressBook: AaveV2EthereumAMM,
  collectorBlock: 21765718,
});

const v2MiscPool = {
  permissionsJson: './statics/functionsPermissionsV2Misc.json',
  addressBook: MiscEthereum,
  addresses: {
    LEND_TO_AAVE_MIGRATOR: '0x317625234562B1526Ea2FaC4030Ea499C5291de4',
    AAVE_MERKLE_DISTRIBUTOR: '0xa88c6D90eAe942291325f9ae3c66f3563B93FE10',
  },
};

// ============================================================================
// Aave V4
// ============================================================================
const deduplicatedV4Addresses = deduplicateByAddress(
  AaveV4Ethereum.HUBS as Record<string, string>,
  AaveV4Ethereum.SPOKES as Record<string, string>,
  AaveV4Ethereum.TOKENIZATION_SPOKES as Record<string, string>,
);

const tokenizationSpokeKeys = new Set(Object.keys(AaveV4Ethereum.TOKENIZATION_SPOKES));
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
  accessManagerBlock: 24720870,
  tokenizationSpokesAddressBook: v4TokenizationSpokesAddressBook,
  addressBook: {
    ACCESS_MANAGER: AaveV4Ethereum.ACCESS_MANAGER,
    HUB_CONFIGURATOR: AaveV4Ethereum.HUB_CONFIGURATOR,
    SPOKE_CONFIGURATOR: AaveV4Ethereum.SPOKE_CONFIGURATOR,
    POOL_ADDRESSES_PROVIDER: AaveV3Ethereum.POOL_ADDRESSES_PROVIDER,
    ACL_MANAGER: AaveV3Ethereum.ACL_MANAGER,
    RISK_STEWARD: AaveV4Ethereum.RISK_STEWARD,
    ...v4MainAddressBook,
    ...(AaveV4Ethereum.POSITION_MANAGERS as Record<string, string>),
  },
});

// ============================================================================
// Aave V4 Sentora
// ============================================================================
const aaveV4Sentora = createV4({
  accessManagerBlock: 26190776,
  aclBlock: 26177038,
  ppcPermissionsJson: './statics/functionsPermissionsPpcV2.json',
  ppcAddressBook: {
    PERMISSIONED_PAYLOADS_CONTROLLER: AaveV4EthereumSentoraCurated.PERMISSIONED_PAYLOADS_CONTROLLER,
    PERMISSIONED_PAYLOADS_CONTROLLER_EXECUTOR:
      AaveV4EthereumSentoraCurated.PERMISSIONED_PAYLOADS_CONTROLLER_EXECUTOR,
  },
  addressBook: {
    ACCESS_MANAGER: AaveV4EthereumSentoraCurated.ACCESS_MANAGER,
    HUB_CONFIGURATOR: AaveV4EthereumSentoraCurated.HUB_CONFIGURATOR,
    SPOKE_CONFIGURATOR: AaveV4EthereumSentoraCurated.SPOKE_CONFIGURATOR,
    POOL_ADDRESSES_PROVIDER: AaveV4EthereumSentoraCurated.POOL_ADDRESSES_PROVIDER,
    ACL_MANAGER: AaveV4EthereumSentoraCurated.ACL_MANAGER,
    RISK_STEWARD: AaveV4EthereumSentoraCurated.RISK_STEWARD,
    REDUCE_RISK_STEWARD_WRAPPER: AaveV4EthereumSentoraCurated.REDUCE_RISK_STEWARD_WRAPPER,
    ...deduplicateByAddress(AaveV4EthereumSentoraCurated.HUBS, AaveV4EthereumSentoraCurated.SPOKES),
    ...AaveV4EthereumSentoraCurated.POSITION_MANAGERS,
  },
});

// ============================================================================
// Safety Module
// ============================================================================
const safetyPool = createSafetyPool(AaveSafetyModule);

// ============================================================================
// Network Config Export
// ============================================================================
export const mainnetConfig: NetworkConfig = {
  name: 'Ethereum',
  rpcUrl: process.env.RPC_MAINNET,
  explorer: 'https://etherscan.io',
  addressesNames: mergeAddressNames({
    '0xCA76Ebd8617a03126B6FB84F9b1c1A0fB71C2633': 'Aave Guardian Ethereum',
    '0x23c155C1c1ecB18a86921Da29802292f1d282c68': 'Aave Arc DAO',
    '0x33B09130b035d6D7e57d76fEa0873d9545FA7557': 'Aave Arc Guardian',
    '0xB9062896ec3A615a4e4444DF183F0531a77218AE': 'Legacy Emergency Admin',
    '0x36fEDC70feC3B77CAaf50E6C524FD7e5DFBD629A': 'ParaSwap',
    '0x00907f9921424583e7ffBfEdf84F92B7B2Be4977': 'GHO aToken',
    '0xb812d0944f8F581DfAA3a93Dda0d22EcEf51A9CF': 'BGD',
    [AaveV3Ethereum.RISK_COUNCIL]: 'Risk Council',
    '0xF60BDDE9077Be3226Db8109432d78afD92a8A003': 'Mediator',
    '0xef6beCa8D9543eC007bceA835aF768B58F730C1f': 'GSM_USDC_ORACLE_SWAP_FREEZER',
    '0x71381e6718b37C12155CB961Ca3D374A8BfFa0e5': 'GSM_USDT_ORACLE_SWAP_FREEZER',
    '0x2CFe3ec4d5a6811f4B8067F0DE7e47DfA938Aa30': 'Aave Protocol Guardian Ethereum',
    '0xCe52ab41C40575B072A18C9700091Ccbe4A06710': 'Aave Governance Guardian Ethereum',
    '0xb9481a29f0f996BCAc759aB201FB3844c81866c4': 'GHO Steward v2',
    '0x98217A06721Ebf727f2C8d9aD7718ec28b7aAe34': 'Core GHO Aave Steward',
    '0x7571F419F7Df2d0622C1A20154a0D4250B2265cC': 'Lido ClinicSteward',
    '0x9b24C168d6A76b5459B1d47071a54962a4df36c3': 'Old VotingPortal_Eth_Pol',
    '0x33aCEf7365809218485873B7d0d67FeE411B5D79': 'Old VotingPortal_Eth_Avax',
    '0xf23f7De3AC42F22eBDA17e64DC4f51FB66b8E21f': 'Old VotingPortal_Eth_Eth',
    '0x617332a777780F546261247F621051d0b98975Eb': 'Old VotingMachine',
    '0x8513e6F37dBc52De87b166980Fa3F50639694B60': 'Gho Risk Council',
    '0x6c1DC85f2aE71C3DAcd6E44Bb57DEeF61b540a5A': 'Deficit Offset Clinic Steward',
    [AaveV3Ethereum.GHO_DIRECT_MINTER]: 'Gho Core Direct Minter',
    '0x46Aa1063e5265b43663E81329333B47c517A5409': 'Gho Bucket Steward',
    '0x29F8c924B7aB50649c9597B8811d08f9Ef0310c3': 'USDC Oracle Swap Freezer',
    '0xD1E856a947CdF56b4f000ee29d34F5808E0A6848': 'Gho Gsm Steward',
    '0x6439DA186BD3d37fE7Fd36036543b403e9FAbaE7': 'USDT Oracle Swap Freezer',
    [AaveV3EthereumLido.GHO_DIRECT_MINTER]: 'Gho Lido Direct Minter',
    '0x5C905d62B22e4DAa4967E517C4a047Ff6026C731': 'Lido Gho Aave Steward',
    '0x1EBdbE77bbDDD284BdCE8D7981D7eD26D6af58cA': 'Etherfi Caps Plus Risk Steward',
    '0x834a5aC6e9D05b92F599A031941262F761c34859': 'Lido Aave Steward Injector',
    '0x15885A83936EB943e98EeFFb91e9A49040d93993': 'AaveStewardInjectorDiscountRate',
    '0x83ab600cE8a61b43e1757b89C0589928f765c1C4': 'AaveStewardInjectorEMode',
    '0x6A14eBe9A934c8EFE15C3811a999149472876b56': 'ClinicStewardV2',
    '0xE1e62c3ee0c581F715fBb0e23CDA536Fc29eeB2c': 'ClinicStewardV2 AMM',
    '0xff37939808EcF199A2D599ef91D699Fb13dab7F7': 'BGD Injector Guardian',
    '0xb7D402138Cb01BfE97d95181C849379d6AD14d19': 'SwapSteward',
    '0x6e51936e0ED4256f9dA4794B536B619c88Ff0047': 'USDC Chainlink Oracle Swap Freezer',
    '0x733AB16005c39d07FD3D9d1A350AA6768D10125b': 'USDT Chainlink Oracle Swap Freezer',
    '0x2bd010Ab5393AB51b601B99C4B33ba148d9466e9': 'Gho direct facilitator plasma',
    '0xE9ac5231fAecb633dA0Fe85Fcb2785b8363427d2': 'Gho direct facilitator mainnet',
    '0x187AAE17d4931310B3fc75743e7F16Bdc9eD77e9': 'V4 Security Council',
    '0x14339e2178A954d5FB839D5Ff31644fE0F25F517': 'V4 Security Council Executor',
    [AaveV4EthereumSentoraCurated.PERMISSIONED_PAYLOADS_CONTROLLER]: 'Sentora PermissionedPayloadsController',
    [AaveV4EthereumSentoraCurated.PERMISSIONED_PAYLOADS_CONTROLLER_EXECUTOR]: 'Sentora Executor',
    [AaveV4EthereumSentoraCurated.ACL_MANAGER]: 'Sentora ACL Manager',
    [AaveV4EthereumSentoraCurated.POOL_ADDRESSES_PROVIDER]: 'Sentora PoolAddressesProvider',
    [AaveV4EthereumSentoraCurated.SENTORA_OPERATOR]: 'Sentora Operator',
    [AaveV4EthereumSentoraCurated.SENTORA_EMERGENCY_ADMIN]: 'Sentora Emergency Admin',
    [AaveV4EthereumSentoraCurated.SENTORA_FEE_ADMIN]: 'Sentora Fee Admin',
    [AaveV4EthereumSentoraCurated.REDUCE_RISK_STEWARD_WRAPPER]: 'Sentora Reduce Risk Steward Wrapper',
    '0x043a48d1Bd61c59f67C09215D5Eae6b743Fe533d': 'Sentora Deployer (to be relinquished)',
    '0x13B57382c36BAB566E75C72303622AF29E27e1d3': 'Aave Horizon Emergency Multisig',
    '0xE6ec1f0Ae6Cd023bd0a9B4d0253BDC755103253c': 'Aave Horizon Ops Multisig',
    '0x09e8E1408a68778CEDdC1938729Ea126710E7Dda': 'Horizon Phase-One Listing Executor',
    [AaveV3EthereumHorizon.GHO_DIRECT_MINTER]: 'Gho Horizon Direct Minter',
    '0xad309BB6f13074128b4F23EF9EA2fe8552AfCA83': 'Superstate USTB Authorized Address',
    '0x8abC89D9b56dFD90dA18e8E18CFaC9111100bDd1': 'Superstate USCC Authorized Address',
    '0x7Bf090B97f896fB77e852CC98aa52A8Cb7DC02eC': 'Centrifuge JTRSY/JAAA Authorized Address',
    '0x0C607d48fAe9ac1D3eA0c035864Ba3bAfB09D2d9': 'Securitize ACRED/VBILL Authorized Address',
    '0x8003544D32eE074aA8A1fb72129Fa8Ef7fe02E5f': 'Midas mGLOBAL/mWIN Authorized Address',
    '0x59c1eAcEc450c57Dcb9b8725d0F96635C2b676Ee': 'Securitize HINC Authorized Address',
  }),
  pools: {
    [Pools.V3]: v3Pool,
    [Pools.LIDO]: lidoPool,
    [Pools.ETHERFI]: etherFiPool,
    [Pools.HORIZON]: horizonPool,
    [Pools.GHO]: ghoPool,
    [Pools.V2]: v2Pool,
    [Pools.V2_AMM]: v2AmmPool,
    [Pools.SAFETY_MODULE]: safetyPool,
    [Pools.V2_MISC]: v2MiscPool,
    [Pools.V4]: aaveV4,
    [Pools.V4_SENTORA]: aaveV4Sentora,
  },
};
